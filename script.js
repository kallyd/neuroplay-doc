// NeuroPlay Documentation - JavaScript

document.addEventListener('DOMContentLoaded', function() {
    // Navigation functionality
    const navItems = document.querySelectorAll('.nav-item');
    const contentSections = document.querySelectorAll('.content-section');
    
    // Show first section by default
    if (contentSections.length > 0) {
        contentSections[0].classList.remove('hidden');
    }
    
    // Handle navigation clicks
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetSection = this.getAttribute('data-section');
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
            
            // Show/hide sections
            contentSections.forEach(section => {
                if (section.id === targetSection) {
                    section.classList.remove('hidden');
                    section.scrollIntoView({ behavior: 'smooth', block: 'start' });
                } else {
                    section.classList.add('hidden');
                }
            });
            
            // Close mobile sidebar if open
            closeMobileSidebar();
            
            // Scroll to top smoothly
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
    
    // Mobile menu functionality
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const mobileSidebar = document.getElementById('mobile-sidebar');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const mobileClose = document.getElementById('mobile-close');
    
    function openMobileSidebar() {
        mobileSidebar.classList.add('open');
        mobileOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    
    function closeMobileSidebar() {
        mobileSidebar.classList.remove('open');
        mobileOverlay.classList.remove('open');
        document.body.style.overflow = '';
    }
    
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', openMobileSidebar);
    }
    
    if (mobileClose) {
        mobileClose.addEventListener('click', closeMobileSidebar);
    }
    
    if (mobileOverlay) {
        mobileOverlay.addEventListener('click', closeMobileSidebar);
    }
    
    // Handle mobile nav clicks
    const mobileNavItems = document.querySelectorAll('.mobile-nav');
    mobileNavItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetSection = this.getAttribute('data-section');
            
            // Update active nav item
            navItems.forEach(nav => nav.classList.remove('active'));
            const desktopNav = document.querySelector(`[data-section="${targetSection}"]`);
            if (desktopNav) {
                desktopNav.classList.add('active');
            }
            this.classList.add('active');
            
            // Show/hide sections
            contentSections.forEach(section => {
                if (section.id === targetSection) {
                    section.classList.remove('hidden');
                } else {
                    section.classList.add('hidden');
                }
            });
            
            // Close mobile sidebar
            closeMobileSidebar();
            
            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href !== '#' && href !== '') {
                const target = document.querySelector(href);
                if (target) {
                    e.preventDefault();
                    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }
            }
        });
    });
    
    // Highlight code blocks on hover
    const codeBlocks = document.querySelectorAll('code, pre');
    codeBlocks.forEach(block => {
        block.addEventListener('mouseenter', function() {
            this.style.transition = 'background-color 0.2s ease';
            this.style.backgroundColor = '#f8fafc';
        });
        
        block.addEventListener('mouseleave', function() {
            this.style.backgroundColor = '';
        });
    });
    
    // Add copy to clipboard functionality for code blocks
    codeBlocks.forEach(block => {
        block.style.cursor = 'pointer';
        block.title = 'Clique para copiar';
        
        block.addEventListener('click', function() {
            const text = this.textContent || this.innerText;
            
            if (navigator.clipboard && navigator.clipboard.writeText) {
                navigator.clipboard.writeText(text).then(() => {
                    showNotification('Código copiado para a área de transferência!', 'success');
                }).catch(() => {
                    showNotification('Erro ao copiar código', 'error');
                });
            } else {
                // Fallback for older browsers
                const textArea = document.createElement('textarea');
                textArea.value = text;
                textArea.style.position = 'fixed';
                textArea.style.left = '-999999px';
                document.body.appendChild(textArea);
                textArea.select();
                
                try {
                    document.execCommand('copy');
                    showNotification('Código copiado para a área de transferência!', 'success');
                } catch (err) {
                    showNotification('Erro ao copiar código', 'error');
                }
                
                document.body.removeChild(textArea);
            }
        });
    });
    
    // Notification system
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `fixed top-4 right-4 z-50 px-4 py-3 rounded-lg shadow-lg text-white font-medium animate-pulse ${
            type === 'success' ? 'bg-green-500' : 
            type === 'error' ? 'bg-red-500' : 
            'bg-blue-500'
        }`;
        notification.textContent = message;
        notification.style.animation = 'fadeInOut 3s ease-in-out';
        
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.style.animation = 'fadeOut 0.3s ease-in-out';
            setTimeout(() => {
                document.body.removeChild(notification);
            }, 300);
        }, 2700);
    }
    
    // Add fadeInOut animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fadeInOut {
            0% {
                opacity: 0;
                transform: translateY(-10px);
            }
            10%, 90% {
                opacity: 1;
                transform: translateY(0);
            }
            100% {
                opacity: 0;
                transform: translateY(-10px);
            }
        }
        
        @keyframes fadeOut {
            from {
                opacity: 1;
            }
            to {
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Keyboard shortcuts
    document.addEventListener('keydown', function(e) {
        // ESC to close mobile sidebar
        if (e.key === 'Escape' && mobileSidebar.classList.contains('open')) {
            closeMobileSidebar();
        }
        
        // Ctrl/Cmd + K to focus search (if implemented)
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            // Focus search input if exists
            const searchInput = document.querySelector('input[type="search"]');
            if (searchInput) {
                searchInput.focus();
            }
        }
    });
    
    // Handle window resize
    let resizeTimer;
    window.addEventListener('resize', function() {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function() {
            // Close mobile sidebar on large screens
            if (window.innerWidth >= 1024 && mobileSidebar.classList.contains('open')) {
                closeMobileSidebar();
            }
        }, 250);
    });
    
    // Add active section highlighting based on scroll
    const observerOptions = {
        root: null,
        rootMargin: '-20% 0px -60% 0px',
        threshold: 0
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const id = entry.target.id;
                navItems.forEach(nav => {
                    if (nav.getAttribute('data-section') === id) {
                        navItems.forEach(n => n.classList.remove('active'));
                        nav.classList.add('active');
                    }
                });
            }
        });
    }, observerOptions);
    
    // Observe all content sections
    contentSections.forEach(section => {
        observer.observe(section);
    });
    
    // Initialize - show first section
    if (contentSections.length > 0 && !document.querySelector('.content-section:not(.hidden)')) {
        contentSections[0].classList.remove('hidden');
    }
    
    // Print functionality
    window.addEventListener('beforeprint', function() {
        // Show all sections when printing
        contentSections.forEach(section => {
            section.classList.remove('hidden');
        });
    });
    
    // Log loaded message
    console.log('%cNeuroPlay Documentation', 'color: #f97316; font-size: 20px; font-weight: bold;');
    console.log('%cDocumentation loaded successfully!', 'color: #22c55e; font-size: 12px;');
});



