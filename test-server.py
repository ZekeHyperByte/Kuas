#!/usr/bin/env python3
"""
Simple HTTP Server for KUAS Website Preview
Serves the website on http://localhost:8000
"""

import http.server
import socketserver
import webbrowser

PORT = 8000

Handler = http.server.SimpleHTTPRequestHandler

print(f"Starting server on http://localhost:{PORT}")
print(f"Press Ctrl+C to stop")

with socketserver.TCPServer(("", PORT), Handler) as httpd:
    # Auto-open browser
    webbrowser.open(f"http://localhost:{PORT}")

    # Serve forever
    httpd.serve_forever()
