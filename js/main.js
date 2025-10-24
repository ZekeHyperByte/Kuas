/**
 * ============================================================================
 * KUAS Website - Main JavaScript
 * ============================================================================
 * Comprehensive interactive features for the KUAS website
 * ES6+ compliant with clean, well-commented code
 *
 * Features:
 * 1. Smooth scrolling for anchor links
 * 2. Mobile menu toggle
 * 3. Dropdown menu functionality
 * 4. Table filters/search for scholarship pages
 * 5. Image lazy loading
 * 6. Accordion functionality for FAQ sections
 * 7. Form validation
 * 8. Hero slider
 * ============================================================================
 */

'use strict';

// ============================================================================
// 1. HERO SLIDER CLASS
// ============================================================================

/**
 * Hero Slider with auto-play, keyboard, and touch support
 */
class HeroSlider {
    constructor() {
        this.sliderContainer = document.querySelector('.hero-slider');
        if (!this.sliderContainer) return;

        this.slides = this.sliderContainer.querySelectorAll('.slide');
        this.prevBtn = this.sliderContainer.querySelector('.prev-btn');
        this.nextBtn = this.sliderContainer.querySelector('.next-btn');
        this.indicators = this.sliderContainer.querySelectorAll('.indicator');
        this.currentSlide = 0;
        this.autoPlayInterval = null;
        this.isTransitioning = false;

        this.init();
    }

    /**
     * Initialize slider event listeners and autoplay
     */
    init() {
        if (this.slides.length === 0) return;

        // Previous/Next button listeners
        if (this.prevBtn) {
            this.prevBtn.addEventListener('click', () => this.prevSlide());
        }

        if (this.nextBtn) {
            this.nextBtn.addEventListener('click', () => this.nextSlide());
        }

        // Indicator click events
        this.indicators.forEach((indicator, index) => {
            indicator.addEventListener('click', () => this.goToSlide(index));
        });

        // Keyboard navigation (arrow keys)
        document.addEventListener('keydown', (e) => {
            if (!this.sliderContainer) return;
            if (e.key === 'ArrowLeft') this.prevSlide();
            if (e.key === 'ArrowRight') this.nextSlide();
        });

        // Touch/swipe support for mobile
        this.addTouchSupport();

        // Start autoplay
        this.startAutoPlay();

        // Pause autoplay on hover
        this.sliderContainer.addEventListener('mouseenter', () => this.stopAutoPlay());
        this.sliderContainer.addEventListener('mouseleave', () => this.startAutoPlay());
    }

    /**
     * Navigate to specific slide
     * @param {number} index - Slide index to navigate to
     */
    goToSlide(index) {
        if (this.isTransitioning || index === this.currentSlide) return;

        this.isTransitioning = true;

        // Remove active class from current slide
        this.slides[this.currentSlide].classList.remove('active');
        this.indicators[this.currentSlide].classList.remove('active');

        // Update current slide index
        this.currentSlide = index;

        // Add active class to new slide
        this.slides[this.currentSlide].classList.add('active');
        this.indicators[this.currentSlide].classList.add('active');

        // Reset transitioning flag after animation completes
        setTimeout(() => {
            this.isTransitioning = false;
        }, 600);
    }

    /**
     * Go to next slide
     */
    nextSlide() {
        const nextIndex = (this.currentSlide + 1) % this.slides.length;
        this.goToSlide(nextIndex);
    }

    /**
     * Go to previous slide
     */
    prevSlide() {
        const prevIndex = (this.currentSlide - 1 + this.slides.length) % this.slides.length;
        this.goToSlide(prevIndex);
    }

    /**
     * Start autoplay (advance every 5 seconds)
     */
    startAutoPlay() {
        this.stopAutoPlay(); // Clear any existing interval
        this.autoPlayInterval = setInterval(() => {
            this.nextSlide();
        }, 5000);
    }

    /**
     * Stop autoplay
     */
    stopAutoPlay() {
        if (this.autoPlayInterval) {
            clearInterval(this.autoPlayInterval);
            this.autoPlayInterval = null;
        }
    }

    /**
     * Add touch/swipe support for mobile devices
     */
    addTouchSupport() {
        let touchStartX = 0;
        let touchEndX = 0;

        this.sliderContainer.addEventListener('touchstart', (e) => {
            touchStartX = e.changedTouches[0].screenX;
        }, { passive: true });

        this.sliderContainer.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].screenX;
            this.handleSwipe(touchStartX, touchEndX);
        }, { passive: true });
    }

    /**
     * Handle swipe gestures
     * @param {number} startX - Touch start X coordinate
     * @param {number} endX - Touch end X coordinate
     */
    handleSwipe(startX, endX) {
        const swipeThreshold = 50;
        const diff = startX - endX;

        if (Math.abs(diff) > swipeThreshold) {
            if (diff > 0) {
                // Swipe left - next slide
                this.nextSlide();
            } else {
                // Swipe right - previous slide
                this.prevSlide();
            }
        }
    }
}

// ============================================================================
// 2. SMOOTH SCROLLING FOR ANCHOR LINKS
// ============================================================================

/**
 * Initialize smooth scrolling for all anchor links
 * Accounts for fixed header height
 */
const initSmoothScrolling = () => {
    // Select all anchor links starting with #
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const href = this.getAttribute('href');

            // Ignore empty hash or just "#"
            if (!href || href === '#') return;

            e.preventDefault();

            // Find target element
            const target = document.querySelector(href);

            if (target) {
                // Calculate offset for fixed header
                const headerHeight = document.querySelector('.site-header')?.offsetHeight || 80;
                const targetPosition = target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

                // Smooth scroll to target
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });

                // Update URL hash without jumping
                if (history.pushState) {
                    history.pushState(null, null, href);
                }
            }
        });
    });
};

// ============================================================================
// 3. MOBILE MENU TOGGLE
// ============================================================================

/**
 * Mobile menu toggle functionality
 * Handles hamburger menu, overlay, and body scroll lock
 */
const initMobileMenu = () => {
    const mobileMenuToggle = document.getElementById('mobile-menu-toggle');
    const mainNav = document.getElementById('main-nav');

    if (!mobileMenuToggle || !mainNav) return;

    /**
     * Toggle mobile menu open/closed
     */
    const toggleMenu = () => {
        const isOpen = mainNav.classList.toggle('active');
        mobileMenuToggle.classList.toggle('active');

        // Update ARIA attribute for accessibility
        mobileMenuToggle.setAttribute('aria-expanded', isOpen);

        // Lock body scroll when menu is open
        document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    // Toggle menu on button click
    mobileMenuToggle.addEventListener('click', toggleMenu);

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
        if (mainNav.classList.contains('active') &&
            !mainNav.contains(e.target) &&
            !mobileMenuToggle.contains(e.target)) {
            toggleMenu();
        }
    });

    // Close menu on ESC key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mainNav.classList.contains('active')) {
            toggleMenu();
        }
    });

    // Close menu when window is resized to desktop
    let resizeTimer;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
            if (window.innerWidth > 767 && mainNav.classList.contains('active')) {
                toggleMenu();
            }
        }, 250);
    });
};

// ============================================================================
// 4. DROPDOWN MENU FUNCTIONALITY
// ============================================================================

/**
 * Dropdown menu functionality for navigation
 * Handles both hover (desktop) and click (mobile) interactions
 */
const initDropdownMenus = () => {
    const navItems = document.querySelectorAll('.nav-item');

    navItems.forEach(item => {
        const link = item.querySelector('.nav-link');
        const dropdown = item.querySelector('.nav-dropdown');

        if (!dropdown) return;

        // Mobile: toggle dropdown on click
        if (window.innerWidth <= 767) {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                item.classList.toggle('active');
            });
        }

        // Desktop: show/hide on hover (handled by CSS)
        // But we'll add click support for touch devices
        let clickTimer;
        link.addEventListener('click', (e) => {
            // If dropdown is already visible and link is clicked again, navigate
            if (item.classList.contains('dropdown-visible')) {
                return; // Allow navigation
            }

            // Otherwise, show dropdown on first click
            if (dropdown) {
                e.preventDefault();
                item.classList.add('dropdown-visible');

                // Auto-hide after 5 seconds
                clearTimeout(clickTimer);
                clickTimer = setTimeout(() => {
                    item.classList.remove('dropdown-visible');
                }, 5000);
            }
        });
    });

    // Close all dropdowns when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.nav-item')) {
            navItems.forEach(item => {
                item.classList.remove('active', 'dropdown-visible');
            });
        }
    });
};

// ============================================================================
// 5. TABLE FILTERS/SEARCH
// ============================================================================

/**
 * Table search and filter functionality
 * Particularly useful for scholarship tables
 */
class TableFilter {
    constructor(tableSelector, searchInputId) {
        this.table = document.querySelector(tableSelector);
        this.searchInput = document.getElementById(searchInputId);

        if (!this.table || !this.searchInput) return;

        this.rows = Array.from(this.table.querySelectorAll('tbody tr'));
        this.init();
    }

    /**
     * Initialize search functionality
     */
    init() {
        // Add search input listener with debounce
        let debounceTimer;
        this.searchInput.addEventListener('input', (e) => {
            clearTimeout(debounceTimer);
            debounceTimer = setTimeout(() => {
                this.filterTable(e.target.value);
            }, 300);
        });
    }

    /**
     * Filter table rows based on search term
     * @param {string} searchTerm - Search query
     */
    filterTable(searchTerm) {
        const query = searchTerm.toLowerCase().trim();
        let visibleCount = 0;

        this.rows.forEach(row => {
            const text = row.textContent.toLowerCase();
            const isMatch = text.includes(query);

            row.style.display = isMatch ? '' : 'none';
            if (isMatch) visibleCount++;
        });

        // Display results count
        this.updateResultsCount(visibleCount, this.rows.length, query);
    }

    /**
     * Update and display search results count
     * @param {number} visible - Number of visible rows
     * @param {number} total - Total number of rows
     * @param {string} query - Search query
     */
    updateResultsCount(visible, total, query) {
        let countElement = document.getElementById('table-results-count');

        // Create count element if it doesn't exist
        if (!countElement) {
            countElement = document.createElement('p');
            countElement.id = 'table-results-count';
            countElement.style.cssText = 'margin-top: 0.5rem; font-size: 0.875rem; color: var(--color-text-secondary);';
            this.searchInput.parentNode.appendChild(countElement);
        }

        // Update count text
        if (query) {
            countElement.textContent = `Showing ${visible} of ${total} results`;
        } else {
            countElement.textContent = '';
        }
    }
}

/**
 * Initialize table filtering for all searchable tables
 */
const initTableFilters = () => {
    // Scholarship table search (if exists)
    if (document.querySelector('.scholarship-table') && document.getElementById('scholarship-search')) {
        new TableFilter('.scholarship-table', 'scholarship-search');
    }

    // Generic table search
    if (document.querySelector('table') && document.getElementById('table-search')) {
        new TableFilter('table', 'table-search');
    }
};

// ============================================================================
// 6. IMAGE LAZY LOADING
// ============================================================================

/**
 * Lazy load images using Intersection Observer API
 * Improves page load performance
 */
const initLazyLoading = () => {
    // Check for native lazy loading support
    if ('loading' in HTMLImageElement.prototype) {
        // Browser supports native lazy loading
        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => {
            img.src = img.dataset.src;
            if (img.dataset.srcset) {
                img.srcset = img.dataset.srcset;
            }
            img.removeAttribute('data-src');
            img.removeAttribute('data-srcset');
        });
    } else {
        // Fallback to Intersection Observer
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;

                    // Load image
                    if (img.dataset.src) {
                        img.src = img.dataset.src;
                    }
                    if (img.dataset.srcset) {
                        img.srcset = img.dataset.srcset;
                    }

                    // Add loaded class for fade-in effect
                    img.classList.add('loaded');

                    // Clean up
                    img.removeAttribute('data-src');
                    img.removeAttribute('data-srcset');
                    observer.unobserve(img);
                }
            });
        }, {
            rootMargin: '50px 0px', // Start loading 50px before image enters viewport
            threshold: 0.01
        });

        // Observe all images with data-src attribute
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }

    // Also apply to background images
    const bgImageObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const element = entry.target;
                const bgImage = element.dataset.bgImage;

                if (bgImage) {
                    element.style.backgroundImage = `url(${bgImage})`;
                    element.removeAttribute('data-bg-image');
                    observer.unobserve(element);
                }
            }
        });
    });

    document.querySelectorAll('[data-bg-image]').forEach(element => {
        bgImageObserver.observe(element);
    });
};

// ============================================================================
// 7. ACCORDION FUNCTIONALITY
// ============================================================================

/**
 * Enhanced accordion functionality for FAQ sections
 * Works with native <details> elements but adds custom behavior
 */
const initAccordions = () => {
    // Find all accordion containers
    const accordionContainers = document.querySelectorAll('.faq-list, .accordion');

    accordionContainers.forEach(container => {
        const accordionItems = container.querySelectorAll('details');

        accordionItems.forEach(item => {
            const summary = item.querySelector('summary');

            if (summary) {
                // Add smooth scrolling when accordion opens
                item.addEventListener('toggle', function() {
                    if (this.open) {
                        // Scroll accordion into view when opened
                        setTimeout(() => {
                            const headerHeight = document.querySelector('.site-header')?.offsetHeight || 80;
                            const elementTop = this.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;

                            window.scrollTo({
                                top: elementTop,
                                behavior: 'smooth'
                            });
                        }, 100);
                    }
                });

                // Add keyboard navigation (Space and Enter)
                summary.addEventListener('keydown', (e) => {
                    if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        item.open = !item.open;
                    }
                });
            }
        });
    });

    /**
     * Optional: "Close others when one opens" functionality
     * Uncomment to enable single-open accordion behavior
     */
    /*
    accordionContainers.forEach(container => {
        const accordionItems = container.querySelectorAll('details');

        accordionItems.forEach(item => {
            item.addEventListener('toggle', function() {
                if (this.open) {
                    // Close all other accordions in the same container
                    accordionItems.forEach(otherItem => {
                        if (otherItem !== this && otherItem.open) {
                            otherItem.open = false;
                        }
                    });
                }
            });
        });
    });
    */
};

// ============================================================================
// 8. FORM VALIDATION
// ============================================================================

/**
 * Comprehensive form validation
 * Validates common input types and provides user feedback
 */
class FormValidator {
    constructor(formSelector) {
        this.form = document.querySelector(formSelector);
        if (!this.form) return;

        this.init();
    }

    /**
     * Initialize form validation
     */
    init() {
        // Prevent default form submission for AJAX handling
        this.form.addEventListener('submit', (e) => {
            if (!this.validateForm()) {
                e.preventDefault();
                this.showFormError('Please correct the errors before submitting.');
            }
        });

        // Real-time validation on blur
        const inputs = this.form.querySelectorAll('input, textarea, select');
        inputs.forEach(input => {
            input.addEventListener('blur', () => {
                this.validateField(input);
            });

            // Remove error on input
            input.addEventListener('input', () => {
                this.removeFieldError(input);
            });
        });
    }

    /**
     * Validate entire form
     * @returns {boolean} - True if form is valid
     */
    validateForm() {
        let isValid = true;
        const inputs = this.form.querySelectorAll('input, textarea, select');

        inputs.forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        return isValid;
    }

    /**
     * Validate individual form field
     * @param {HTMLElement} field - Input field to validate
     * @returns {boolean} - True if field is valid
     */
    validateField(field) {
        // Skip validation for disabled or non-required hidden fields
        if (field.disabled || (field.type === 'hidden' && !field.required)) {
            return true;
        }

        // Remove previous error
        this.removeFieldError(field);

        // Required field validation
        if (field.required && !field.value.trim()) {
            this.showFieldError(field, 'This field is required');
            return false;
        }

        // Email validation
        if (field.type === 'email' && field.value) {
            const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailPattern.test(field.value)) {
                this.showFieldError(field, 'Please enter a valid email address');
                return false;
            }
        }

        // URL validation
        if (field.type === 'url' && field.value) {
            const urlPattern = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/;
            if (!urlPattern.test(field.value)) {
                this.showFieldError(field, 'Please enter a valid URL');
                return false;
            }
        }

        // Phone number validation
        if (field.type === 'tel' && field.value) {
            const phonePattern = /^[\d\s\-\+\(\)]+$/;
            if (!phonePattern.test(field.value)) {
                this.showFieldError(field, 'Please enter a valid phone number');
                return false;
            }
        }

        // Number validation
        if (field.type === 'number' && field.value) {
            const value = parseFloat(field.value);

            if (isNaN(value)) {
                this.showFieldError(field, 'Please enter a valid number');
                return false;
            }

            if (field.min && value < parseFloat(field.min)) {
                this.showFieldError(field, `Value must be at least ${field.min}`);
                return false;
            }

            if (field.max && value > parseFloat(field.max)) {
                this.showFieldError(field, `Value must not exceed ${field.max}`);
                return false;
            }
        }

        // Min/Max length validation
        if (field.minLength && field.value.length < field.minLength) {
            this.showFieldError(field, `Minimum ${field.minLength} characters required`);
            return false;
        }

        if (field.maxLength && field.value.length > field.maxLength) {
            this.showFieldError(field, `Maximum ${field.maxLength} characters allowed`);
            return false;
        }

        // Pattern validation
        if (field.pattern && field.value) {
            const pattern = new RegExp(field.pattern);
            if (!pattern.test(field.value)) {
                this.showFieldError(field, field.title || 'Please match the requested format');
                return false;
            }
        }

        // Custom validation for password confirmation
        if (field.dataset.passwordConfirm) {
            const passwordField = document.getElementById(field.dataset.passwordConfirm);
            if (passwordField && field.value !== passwordField.value) {
                this.showFieldError(field, 'Passwords do not match');
                return false;
            }
        }

        return true;
    }

    /**
     * Show error message for field
     * @param {HTMLElement} field - Input field
     * @param {string} message - Error message
     */
    showFieldError(field, message) {
        field.classList.add('error');
        field.setAttribute('aria-invalid', 'true');

        // Create or update error message
        let errorElement = field.parentNode.querySelector('.form-error');

        if (!errorElement) {
            errorElement = document.createElement('span');
            errorElement.className = 'form-error';
            errorElement.setAttribute('role', 'alert');
            field.parentNode.appendChild(errorElement);
        }

        errorElement.textContent = message;
    }

    /**
     * Remove error message from field
     * @param {HTMLElement} field - Input field
     */
    removeFieldError(field) {
        field.classList.remove('error');
        field.removeAttribute('aria-invalid');

        const errorElement = field.parentNode.querySelector('.form-error');
        if (errorElement) {
            errorElement.remove();
        }
    }

    /**
     * Show general form error message
     * @param {string} message - Error message
     */
    showFormError(message) {
        let errorElement = this.form.querySelector('.form-general-error');

        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'form-general-error';
            errorElement.setAttribute('role', 'alert');
            errorElement.style.cssText = 'background-color: #f8d7da; color: #dc3545; padding: 1rem; border-radius: 4px; margin-bottom: 1rem; border-left: 4px solid #dc3545;';
            this.form.insertBefore(errorElement, this.form.firstChild);
        }

        errorElement.textContent = message;
        errorElement.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

/**
 * Initialize form validation for all forms
 */
const initFormValidation = () => {
    // Contact forms
    document.querySelectorAll('.contact-form, .inquiry-form, form[data-validate]').forEach(form => {
        new FormValidator(`#${form.id}, .${form.className.split(' ')[0]}`);
    });
};

// ============================================================================
// 9. FADE-IN ANIMATIONS ON SCROLL
// ============================================================================

/**
 * Add fade-in animations to elements as they enter viewport
 */
const initScrollAnimations = () => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe elements that should animate
    const animatedElements = document.querySelectorAll(
        '.card, .news-card, .feature-box, .quick-link-card, .process-step, .faq-item'
    );

    animatedElements.forEach(el => observer.observe(el));
};

// ============================================================================
// 10. UTILITY FUNCTIONS
// ============================================================================

/**
 * Debounce function to limit rate of function execution
 * @param {Function} func - Function to debounce
 * @param {number} wait - Wait time in milliseconds
 * @returns {Function} - Debounced function
 */
const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

/**
 * Throttle function to limit rate of function execution
 * @param {Function} func - Function to throttle
 * @param {number} limit - Time limit in milliseconds
 * @returns {Function} - Throttled function
 */
const throttle = (func, limit) => {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
};

// ============================================================================
// 11. MAIN INITIALIZATION
// ============================================================================

/**
 * Initialize all functionality when DOM is ready
 */
const initializeWebsite = () => {
    console.log('🎓 KUAS Website Loaded Successfully');

    // Initialize all features
    new HeroSlider();              // 1. Hero slider
    initSmoothScrolling();         // 2. Smooth scrolling
    initMobileMenu();              // 3. Mobile menu
    initDropdownMenus();           // 4. Dropdown menus
    initTableFilters();            // 5. Table filters
    initLazyLoading();             // 6. Lazy loading
    initAccordions();              // 7. Accordions
    initFormValidation();          // 8. Form validation
    initScrollAnimations();        // 9. Scroll animations

    // Log feature status
    console.log('✅ All interactive features initialized');
};

// ============================================================================
// 12. DOM READY
// ============================================================================

/**
 * Execute initialization when DOM is ready
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeWebsite);
} else {
    // DOM already loaded
    initializeWebsite();
}

// ============================================================================
// 13. EXPORT FOR MODULE USAGE (Optional)
// ============================================================================

/**
 * Export functions for external use if needed
 */
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        HeroSlider,
        FormValidator,
        TableFilter,
        debounce,
        throttle
    };
}
