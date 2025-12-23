window.addEventListener('scroll', function(){
    const header = document.querySelector('.site-header');
    if(window.scrollY > 20){
        header.classList.add('scrolled');
    } else{
        header.classList.remove('scrolled');
    }
});

// Mobile Menu Functionality
document.addEventListener('DOMContentLoaded', function() {
    const mobileMenuToggle = document.querySelector('.mobile-menu-toggle');
    const mobileNavOverlay = document.querySelector('.mobile-nav-overlay');
    const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');
    const body = document.body;

    // Toggle mobile menu
    mobileMenuToggle.addEventListener('click', function() {
        const isOpen = mobileNavOverlay.classList.contains('active');

        if (isOpen) {
            closeMobileMenu();
        } else {
            openMobileMenu();
        }
    });

    // Close menu when clicking on a link
    mobileNavLinks.forEach(link => {
        link.addEventListener('click', function() {
            closeMobileMenu();
        });
    });

    // Close menu when clicking outside
    mobileNavOverlay.addEventListener('click', function(e) {
        if (e.target === mobileNavOverlay) {
            closeMobileMenu();
        }
    });

    // Close menu on escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && mobileNavOverlay.classList.contains('active')) {
            closeMobileMenu();
        }
    });

    function openMobileMenu() {
        mobileNavOverlay.classList.add('active');
        mobileMenuToggle.classList.add('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'true');
        // Only prevent scrolling on mobile devices
        if (window.innerWidth <= 768) {
            body.style.overflow = 'hidden';
        }
    }

    function closeMobileMenu() {
        mobileNavOverlay.classList.remove('active');
        mobileMenuToggle.classList.remove('active');
        mobileMenuToggle.setAttribute('aria-expanded', 'false');
        // Always restore scrolling
        body.style.overflow = '';
    }

    // Handle window resize to restore scrolling if menu is closed on larger screens
    window.addEventListener('resize', function() {
        if (window.innerWidth > 768) {
            body.style.overflow = '';
            if (mobileNavOverlay.classList.contains('active')) {
                closeMobileMenu();
            }
        }
    });
});

// Video visibility control - pause videos when not in view
document.addEventListener('DOMContentLoaded', function() {
    const videos = document.querySelectorAll('video');
    
    // Create intersection observer for video visibility
    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target;
            
            if (entry.isIntersecting) {
                // Video is visible - play it
                video.play().catch(error => {
                    console.log('Video autoplay failed:', error);
                });
            } else {
                // Video is not visible - pause it
                video.pause();
            }
        });
    }, {
        threshold: 0.5, // Trigger when 50% of video is visible
        rootMargin: '0px 0px -10% 0px' // Add some margin to prevent flickering
    });
    
    // Observe all videos
    videos.forEach(video => {
        // Ensure videos are muted for autoplay to work
        video.muted = true;
        video.loop = true;
        video.playsInline = true;
        
        // Start observing the video
        videoObserver.observe(video);
    });
    
    // Pause all videos when page is not visible (tab switch, etc.)
    document.addEventListener('visibilitychange', function() {
        if (document.hidden) {
            videos.forEach(video => video.pause());
        } else {
            // Resume only the currently visible video
            videos.forEach(video => {
                if (video.getBoundingClientRect().top < window.innerHeight && 
                    video.getBoundingClientRect().bottom > 0) {
                    video.play().catch(error => {
                        console.log('Video autoplay failed:', error);
                    });
                }
            });
        }
    });
});

// FAQ Functionality for Branding Page
document.addEventListener('DOMContentLoaded', function() {
    const faqItems = document.querySelectorAll('.faq-item');
    
    faqItems.forEach(item => {
        const question = item.querySelector('.faq-question');
        
        question.addEventListener('click', function() {
            const isActive = item.classList.contains('active');
            
            // Close all other FAQ items
            faqItems.forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.classList.remove('active');
                }
            });
            
            // Toggle current item
            if (isActive) {
                item.classList.remove('active');
            } else {
                item.classList.add('active');
            }
        });
    });
});

// Gallery Modal Functionality
function openModal(element) {
    const modal = document.getElementById('imageModal');
    const modalImg = document.getElementById('modalImage');
    const img = element.querySelector('.gallery-img');
    
    modal.classList.add('active');
    modalImg.src = img.src.replace('w=800&h=600', 'w=1200&h=900');
    modalImg.alt = img.alt;
    document.body.style.overflow = 'hidden';
}

function closeModal() {
    const modal = document.getElementById('imageModal');
    modal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// Close modal when clicking outside the image
document.addEventListener('DOMContentLoaded', function() {
    const modal = document.getElementById('imageModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                closeModal();
            }
        });
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
        closeModal();
    }
});

