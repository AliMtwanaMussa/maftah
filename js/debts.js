// Debts Recovery Page JavaScript
document.addEventListener('DOMContentLoaded', function() {
    // Slider elements
    const sliderImages = document.querySelectorAll('.slider-image');
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const sliderDots = document.getElementById('sliderDots');
    
    let currentSlide = 0;
    let slideInterval;
    const slideDuration = 5000; // 5 seconds per slide
    
    // Only initialize slider if elements exist
    if (sliderImages.length > 0) {
        // Create dots
        sliderImages.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
            dot.setAttribute('aria-label', `Go to slide ${index + 1}`);
            dot.addEventListener('click', () => goToSlide(index));
            sliderDots.appendChild(dot);
        });
        
        const dots = document.querySelectorAll('.slider-dot');
        
        // Function to update slide
        function updateSlide() {
            // Remove active class from all images
            sliderImages.forEach(img => img.classList.remove('active'));
            
            // Remove active class from all dots
            dots.forEach(dot => dot.classList.remove('active'));
            
            // Add active class to current slide
            sliderImages[currentSlide].classList.add('active');
            dots[currentSlide].classList.add('active');
        }
        
        // Function to go to specific slide
        function goToSlide(index) {
            currentSlide = index;
            updateSlide();
            resetInterval();
        }
        
        // Function to go to next slide
        function nextSlide() {
            currentSlide = (currentSlide + 1) % sliderImages.length;
            updateSlide();
        }
        
        // Function to go to previous slide
        function prevSlide() {
            currentSlide = (currentSlide - 1 + sliderImages.length) % sliderImages.length;
            updateSlide();
        }
        
        // Function to reset autoplay interval
        function resetInterval() {
            clearInterval(slideInterval);
            slideInterval = setInterval(nextSlide, slideDuration);
        }
        
        // Event listeners for navigation buttons
        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetInterval();
            });
        }
        
        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetInterval();
            });
        }
        
        // Start autoplay
        slideInterval = setInterval(nextSlide, slideDuration);
        
        // Pause autoplay on hover
        const imageSlider = document.getElementById('imageSlider');
        if (imageSlider) {
            imageSlider.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });
            
            imageSlider.addEventListener('mouseleave', () => {
                resetInterval();
            });
            
            // Accessibility: Keyboard navigation
            imageSlider.addEventListener('keydown', (e) => {
                if (e.key === 'ArrowLeft') {
                    prevSlide();
                    resetInterval();
                } else if (e.key === 'ArrowRight') {
                    nextSlide();
                    resetInterval();
                }
            });
            
            // Set focus for accessibility
            imageSlider.setAttribute('tabindex', '0');
        }
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Add hover effects to benefit items
    const benefitItems = document.querySelectorAll('.benefit-item');
    benefitItems.forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
            this.style.boxShadow = '0 10px 20px rgba(0, 0, 0, 0.1)';
        });
        
        item.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
            this.style.boxShadow = 'none';
        });
    });
    
    // Add animation to service features on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const featuresObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe benefit items and features
    document.querySelectorAll('.benefit-item, .service-features li').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        featuresObserver.observe(item);
    });
    
    // Newsletter form handling
    const newsletterForm = document.querySelector('.position-relative');
    if (newsletterForm) {
        const input = newsletterForm.querySelector('input[type="text"]');
        const button = newsletterForm.querySelector('button');
        
        if (input && button) {
            button.addEventListener('click', function() {
                const email = input.value.trim();
                if (email && validateEmail(email)) {
                    alert('Thank you for subscribing to our newsletter!');
                    input.value = '';
                } else {
                    alert('Please enter a valid email address.');
                }
            });
            
            // Allow Enter key to submit
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    button.click();
                }
            });
        }
    }
    
    // Email validation helper function
    function validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
});