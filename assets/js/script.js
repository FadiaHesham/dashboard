// Dashboard JavaScript Functionality

document.addEventListener('DOMContentLoaded', function() {
    // Get DOM elements
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebarClose = document.getElementById('sidebarClose');
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebarOverlay');
    const navLinks = document.querySelectorAll('.sidebar .nav-link');

    // Sidebar toggle functionality
    function showSidebar() {
        sidebar.classList.add('show');
        sidebarOverlay.classList.add('show');
        document.body.style.overflow = 'hidden';
    }

    function hideSidebar() {
        sidebar.classList.remove('show');
        sidebarOverlay.classList.remove('show');
        document.body.style.overflow = '';
    }

    // Event listeners for sidebar
    sidebarToggle.addEventListener('click', showSidebar);
    sidebarClose.addEventListener('click', hideSidebar);
    sidebarOverlay.addEventListener('click', hideSidebar);

    // Close sidebar on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && sidebar.classList.contains('show')) {
            hideSidebar();
        }
    });

    // Handle navigation clicks
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            // Remove active class from all links
            navLinks.forEach(l => l.classList.remove('active'));
            
            // Add active class to clicked link (if it's not a collapse trigger)
            if (!this.hasAttribute('data-bs-toggle')) {
                this.classList.add('active');
            }

            // Close sidebar on mobile after navigation
            if (window.innerWidth <= 768) {
                setTimeout(hideSidebar, 300);
            }
        });
    });

    // Handle submenu collapse
    const collapseElements = document.querySelectorAll('[data-bs-toggle="collapse"]');
    collapseElements.forEach(element => {
        element.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('data-bs-target');
            const targetElement = document.querySelector(targetId);
            
            if (targetElement) {
                const bsCollapse = new bootstrap.Collapse(targetElement, {
                    toggle: true
                });
            }
        });
    });

    // Chart animation on load
    function animateCharts() {
        const chartBars = document.querySelectorAll('.chart-bar .bar');
        chartBars.forEach((bar, index) => {
            setTimeout(() => {
                bar.style.transform = 'scaleY(0)';
                bar.style.transformOrigin = 'bottom';
                bar.style.transition = 'transform 0.8s ease';
                
                setTimeout(() => {
                    bar.style.transform = 'scaleY(1)';
                }, 100);
            }, index * 100);
        });
    }

    // Stats counter animation
    function animateCounters() {
        const counters = document.querySelectorAll('.stats-card h3');
        counters.forEach(counter => {
            const target = counter.textContent;
            const numericValue = parseInt(target.replace(/[^\d]/g, ''));
            
            if (numericValue) {
                let current = 0;
                const increment = numericValue / 50;
                const timer = setInterval(() => {
                    current += increment;
                    if (current >= numericValue) {
                        current = numericValue;
                        clearInterval(timer);
                    }
                    
                    // Format the number back with original formatting
                    if (target.includes('ر.س')) {
                        counter.textContent = Math.floor(current).toLocaleString('ar-SA') + ' ر.س';
                    } else if (target.includes('%')) {
                        counter.textContent = Math.floor(current) + '%';
                    } else {
                        counter.textContent = Math.floor(current).toLocaleString('ar-SA');
                    }
                }, 20);
            }
        });
    }

    // Add loading animation to cards
    function addLoadingAnimation() {
        const cards = document.querySelectorAll('.card');
        cards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }

    // Chart bar hover effects
    function setupChartInteractions() {
        const chartBars = document.querySelectorAll('.chart-bar');
        chartBars.forEach(bar => {
            const barElement = bar.querySelector('.bar');
            const value = bar.getAttribute('data-value');
            
            bar.addEventListener('mouseenter', function() {
                // Show tooltip
                const tooltip = document.createElement('div');
                tooltip.className = 'chart-tooltip';
                tooltip.textContent = value + '%';
                tooltip.style.cssText = `
                    position: absolute;
                    top: -30px;
                    left: 50%;
                    transform: translateX(-50%);
                    background: #333;
                    color: white;
                    padding: 4px 8px;
                    border-radius: 4px;
                    font-size: 0.7rem;
                    z-index: 1000;
                `;
                bar.style.position = 'relative';
                bar.appendChild(tooltip);
            });
            
            bar.addEventListener('mouseleave', function() {
                const tooltip = bar.querySelector('.chart-tooltip');
                if (tooltip) {
                    tooltip.remove();
                }
            });
        });
    }

    // Real-time clock
    function updateClock() {
        const now = new Date();
        const timeString = now.toLocaleTimeString('ar-SA');
        const dateString = now.toLocaleDateString('ar-SA', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        // Update if clock element exists
        const clockElement = document.querySelector('.current-time');
        if (clockElement) {
            clockElement.textContent = `${timeString} - ${dateString}`;
        }
    }

    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
        notification.style.cssText = `
            top: 100px;
            left: 20px;
            z-index: 1050;
            min-width: 300px;
        `;
        notification.innerHTML = `
            ${message}
            <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
        `;
        
        document.body.appendChild(notification);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            if (notification.parentNode) {
                notification.remove();
            }
        }, 5000);
    }

    // Search functionality
    const searchInput = document.querySelector('input[placeholder="البحث..."]');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const menuItems = document.querySelectorAll('.sidebar .nav-link span');
            
            menuItems.forEach(item => {
                const text = item.textContent.toLowerCase();
                const listItem = item.closest('.nav-item');
                
                if (text.includes(searchTerm) || searchTerm === '') {
                    listItem.style.display = 'block';
                } else {
                    listItem.style.display = 'none';
                }
            });
        });
    }

    // Initialize animations
    setTimeout(() => {
        addLoadingAnimation();
        animateCharts();
        animateCounters();
        setupChartInteractions();
    }, 500);

    // Update clock every second
    updateClock();
    setInterval(updateClock, 1000);

    // Handle window resize
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768 && sidebar.classList.contains('show')) {
            // Don't auto-hide on desktop
        }
    });

    // Add smooth scrolling to internal links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const href = e.currentTarget.getAttribute('href');

        if (href && href !== "#") {
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        } else {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    });
});


    // Performance monitoring
    window.addEventListener('load', function() {
        const loadTime = performance.now();
        console.log(`Dashboard loaded in ${Math.round(loadTime)}ms`);
        
        // Show welcome notification
        setTimeout(() => {
            showNotification('مرحباً بك في لوحة التحكم! النظام جاهز للاستخدام.', 'success');
        }, 1000);
    });

    // Add keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // Ctrl/Cmd + K to focus search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Ctrl/Cmd + B to toggle sidebar
        if ((e.ctrlKey || e.metaKey) && e.key === 'b') {
            e.preventDefault();
            if (sidebar.classList.contains('show')) {
                hideSidebar();
            } else {
                showSidebar();
            }
        }
    });

    console.log('Dashboard initialized successfully!');
});