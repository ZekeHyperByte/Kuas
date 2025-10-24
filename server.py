#!/usr/bin/env python3
"""
KUAS Website Clone - Local Development Server
============================================
Simple HTTP server for testing the KUAS website clone locally.

Features:
- Serves static files from the current directory
- Auto-opens default browser on startup
- Provides clean console output with access URLs
- Handles keyboard interrupt gracefully
- Works with both Python 3.x

Usage:
    python server.py [port]

Default port: 8000
"""

import http.server
import socketserver
import webbrowser
import os
import sys
from pathlib import Path


class CustomHTTPRequestHandler(http.server.SimpleHTTPRequestHandler):
    """
    Custom HTTP request handler with improved logging
    """

    def log_message(self, format, *args):
        """
        Override to provide cleaner log messages
        """
        # Extract status code
        status = args[1]

        # Color code based on status
        if status.startswith('2'):
            status_color = '\033[92m'  # Green for success
        elif status.startswith('3'):
            status_color = '\033[93m'  # Yellow for redirects
        elif status.startswith('4') or status.startswith('5'):
            status_color = '\033[91m'  # Red for errors
        else:
            status_color = '\033[0m'   # Default

        reset_color = '\033[0m'

        # Print formatted log
        print(f"{status_color}[{args[1]}]{reset_color} {args[0]}")

    def end_headers(self):
        """
        Add custom headers to prevent caching during development
        """
        self.send_header('Cache-Control', 'no-store, no-cache, must-revalidate')
        self.send_header('Expires', '0')
        super().end_headers()


def get_local_ip():
    """
    Get the local IP address of the machine
    """
    import socket
    try:
        # Create a socket to determine local IP
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
        s.connect(("8.8.8.8", 80))
        local_ip = s.getsockname()[0]
        s.close()
        return local_ip
    except Exception:
        return "127.0.0.1"


def print_banner(port, local_ip):
    """
    Print a nice banner with server information
    """
    banner = f"""
╔════════════════════════════════════════════════════════════════╗
║                                                                ║
║              🎓 KUAS Website Clone - Dev Server               ║
║                                                                ║
╚════════════════════════════════════════════════════════════════╝

Server running at:
  ➜ Local:    http://localhost:{port}
  ➜ Network:  http://{local_ip}:{port}

📁 Serving files from: {os.getcwd()}

Press Ctrl+C to stop the server
"""
    print(banner)


def main():
    """
    Main function to start the HTTP server
    """
    # Get port from command line argument or use default
    port = 8000
    if len(sys.argv) > 1:
        try:
            port = int(sys.argv[1])
        except ValueError:
            print(f"❌ Invalid port number: {sys.argv[1]}")
            print("Usage: python server.py [port]")
            sys.exit(1)

    # Check if port is available
    try:
        # Change to script directory
        script_dir = Path(__file__).parent.absolute()
        os.chdir(script_dir)

        # Get local IP
        local_ip = get_local_ip()

        # Create server
        Handler = CustomHTTPRequestHandler

        with socketserver.TCPServer(("", port), Handler) as httpd:
            # Print banner
            print_banner(port, local_ip)

            # Open browser automatically
            url = f"http://localhost:{port}"
            print(f"🌐 Opening browser at {url}...\n")
            webbrowser.open(url)

            # Start serving
            print("📡 Server logs:")
            print("-" * 60)

            try:
                httpd.serve_forever()
            except KeyboardInterrupt:
                print("\n\n" + "=" * 60)
                print("🛑 Server stopped by user")
                print("=" * 60)
                sys.exit(0)

    except OSError as e:
        if e.errno == 48 or e.errno == 98:  # Address already in use
            print(f"❌ Error: Port {port} is already in use")
            print(f"Try a different port: python server.py {port + 1}")
        else:
            print(f"❌ Error starting server: {e}")
        sys.exit(1)

    except Exception as e:
        print(f"❌ Unexpected error: {e}")
        sys.exit(1)


if __name__ == "__main__":
    main()
