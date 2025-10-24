/**
 * ============================================================================
 * KUAS Website - Component Loader
 * ============================================================================
 * This script dynamically loads reusable HTML components (header and footer)
 * into each page and handles interactive functionality.
 * ============================================================================
 */

/**
 * Load HTML component from external file
 * @param {string} componentPath - Path to the component HTML file
 * @param {string} targetSelector - CSS selector for the target element
 * @returns {Promise} - Resolves when component is loaded
 */
async function loadComponent(componentPath, targetSelector) {
    try {
        const response = await fetch(componentPath);

        if (!response.ok) {
            throw new Error(`Failed to load component: ${componentPath} (${response.status})`);
        }

        const html = await response.text();
        const targetElement = document.querySelector(targetSelector);

        if (targetElement) {
            targetElement.innerHTML = html;
            return true;
        } else {
            console.warn(`Target element not found: ${targetSelector}`);
            return false;
        }
    } catch (error) {
        console.error('Error loading component:', error);
        return false;
    }
}

/**
 * Initialize header functionality
 */
function initializeHeader() {
    // Mobile menu toggle
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (mobileMenuToggle && mainNav) {
        mobileMenuToggle.addEventListener('click', () => {
            mainNav.classList.toggle('active');
            mobileMenuToggle.classList.toggle('active');

            // Update ARIA attribute
            const isExpanded = mainNav.classList.contains('active');
            mobileMenuToggle.setAttribute('aria-expanded', isExpanded);

            // Prevent body scroll when menu is open
            document.body.style.overflow = isExpanded ? 'hidden' : '';
        });
    }

    // Mobile dropdown toggle
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        const dropdown = item.querySelector('.nav-dropdown');

        if (dropdown && window.innerWidth <= 767) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                item.classList.toggle('active');
            });
        }
    });

    // Search toggle functionality
    const searchToggle = document.getElementById('search-toggle');
    const searchDropdown = document.getElementById('search-dropdown');
    const searchOverlay = document.getElementById('search-overlay');
    const searchClose = document.getElementById('search-close');

    if (searchToggle) {
        searchToggle.addEventListener('click', (e) => {
            e.stopPropagation();

            // Mobile: Show overlay
            if (window.innerWidth <= 767 && searchOverlay) {
                searchOverlay.classList.add('active');
                document.body.style.overflow = 'hidden';

                // Focus on search input
                setTimeout(() => {
                    const mobileSearchInput = searchOverlay.querySelector('.search-input-mobile');
                    if (mobileSearchInput) mobileSearchInput.focus();
                }, 100);
            }
            // Desktop: Show dropdown
            else if (searchDropdown) {
                searchDropdown.classList.toggle('active');

                // Focus on search input
                if (searchDropdown.classList.contains('active')) {
                    const searchInput = searchDropdown.querySelector('.search-input');
                    if (searchInput) searchInput.focus();
                }
            }
        });
    }

    // Close search overlay
    if (searchClose && searchOverlay) {
        searchClose.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
            document.body.style.overflow = '';
        });
    }

    // Close search dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (searchDropdown && !e.target.closest('.search-container')) {
            searchDropdown.classList.remove('active');
        }
        if (!e.target.closest('.language-selector')) {
            const languageDropdown = document.getElementById('language-dropdown');
            if (languageDropdown) {
                languageDropdown.classList.remove('active');
            }
        }
    });

    // Language selector toggle
    const languageToggle = document.getElementById('language-toggle');
    const languageDropdown = document.getElementById('language-dropdown');

    if (languageToggle && languageDropdown) {
        languageToggle.addEventListener('click', (e) => {
            e.stopPropagation();
            languageDropdown.classList.toggle('active');
        });
    }

    // Header scroll effect
    let lastScroll = 0;
    const header = document.querySelector('.site-header');

    if (header) {
        window.addEventListener('scroll', () => {
            const currentScroll = window.pageYOffset;

            if (currentScroll > 100) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }

            lastScroll = currentScroll;
        });
    }

    // Highlight active navigation item based on current page
    highlightActiveNavItem();
}

/**
 * Highlight active navigation item based on current URL
 */
function highlightActiveNavItem() {
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('.nav-link');

    navLinks.forEach(link => {
        const href = link.getAttribute('href');

        // Check if current path matches the link
        if (href && currentPath.includes(href) && href !== '/') {
            link.classList.add('active');

            // Also highlight parent menu item if in dropdown
            const parentItem = link.closest('.nav-item');
            if (parentItem) {
                const parentLink = parentItem.querySelector(':scope > .nav-link');
                if (parentLink) {
                    parentLink.classList.add('active');
                }
            }
        }
    });
}

/**
 * Initialize footer functionality
 */
function initializeFooter() {
    // Footer is mostly static, but we can add any dynamic functionality here

    // Smooth scroll to top button (if added later)
    const scrollToTopBtn = document.getElementById('scroll-to-top');
    if (scrollToTopBtn) {
        scrollToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });

        // Show/hide button based on scroll position
        window.addEventListener('scroll', () => {
            if (window.pageYOffset > 300) {
                scrollToTopBtn.classList.add('visible');
            } else {
                scrollToTopBtn.classList.remove('visible');
            }
        });
    }
}

/**
 * Initialize all components
 */
async function initializeComponents() {
    // Load header and footer components
    const headerLoaded = await loadComponent('/components/header.html', '#header-placeholder');
    const footerLoaded = await loadComponent('/components/footer.html', '#footer-placeholder');

    // Initialize functionality after components are loaded
    if (headerLoaded) {
        initializeHeader();
    }

    if (footerLoaded) {
        initializeFooter();
    }
}

/**
 * Utility function to close all dropdowns
 */
function closeAllDropdowns() {
    const dropdowns = document.querySelectorAll('.nav-dropdown.active, .search-dropdown.active, .language-dropdown.active');
    dropdowns.forEach(dropdown => {
        dropdown.classList.remove('active');
    });
}

/**
 * Handle escape key to close dropdowns and modals
 */
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeAllDropdowns();

        // Close mobile menu
        const mainNav = document.getElementById('main-nav');
        const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
        if (mainNav && mainNav.classList.contains('active')) {
            mainNav.classList.remove('active');
            if (mobileMenuToggle) {
                mobileMenuToggle.classList.remove('active');
            }
            document.body.style.overflow = '';
        }

        // Close search overlay
        const searchOverlay = document.getElementById('search-overlay');
        if (searchOverlay && searchOverlay.classList.contains('active')) {
            searchOverlay.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
});

/**
 * Handle window resize - close mobile menu if resizing to desktop
 */
let resizeTimer;
window.addEventListener('resize', () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
        if (window.innerWidth > 767) {
            const mainNav = document.getElementById('main-nav');
            const mobileMenuToggle = document.getElementById('mobile-menu-toggle');

            if (mainNav && mainNav.classList.contains('active')) {
                mainNav.classList.remove('active');
                if (mobileMenuToggle) {
                    mobileMenuToggle.classList.remove('active');
                }
                document.body.style.overflow = '';
            }
        }
    }, 250);
});

/**
 * Initialize when DOM is ready
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeComponents);
} else {
    // DOM is already ready
    initializeComponents();
}

/**
 * Export functions for external use (if needed)
 */
window.KUASComponents = {
    loadComponent,
    initializeHeader,
    initializeFooter,
    closeAllDropdowns
};
