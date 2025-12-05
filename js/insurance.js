// Insurance Page JavaScript

// Accordion functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize accordions
    const accordionHeaders = document.querySelectorAll('.accordion-header');
    
    if (accordionHeaders.length > 0) {
        accordionHeaders.forEach(header => {
            header.addEventListener('click', () => {
                const targetId = header.getAttribute('data-target');
                const content = document.getElementById(targetId);
                const toggleBtn = header.querySelector('.accordion-toggle');
                
                // Close all other accordion items
                document.querySelectorAll('.accordion-content').forEach(item => {
                    if (item.id !== targetId && item.classList.contains('active')) {
                        item.classList.remove('active');
                        const otherToggle = item.previousElementSibling.querySelector('.accordion-toggle');
                        if (otherToggle) {
                            otherToggle.textContent = '+';
                        }
                    }
                });
                
                // Toggle current item
                content.classList.toggle('active');
                toggleBtn.textContent = content.classList.contains('active') ? '−' : '+';
            });
        });
        
        // Auto open first accordion item
        setTimeout(() => {
            const firstAccordion = accordionHeaders[0];
            if (firstAccordion) {
                firstAccordion.click();
            }
        }, 1000);
    }
    
    // Image Slider functionality
    class ImageSlider {
        constructor() {
            this.slides = document.querySelectorAll('.slide');
            this.prevBtn = document.getElementById('prevBtn');
            this.nextBtn = document.getElementById('nextBtn');
            this.sliderDots = document.getElementById('sliderDots');
            this.currentSlide = 0;
            this.totalSlides = this.slides.length;
            this.autoSlideInterval = null;
            this.autoSlideDelay = 5000; // 5 seconds
            
            this.init();
        }
        
        init() {
            // Create dots
            this.createDots();
            
            // Update counter
            this.updateCounter();
            
            // Add event listeners
            if (this.prevBtn) this.prevBtn.addEventListener('click', () => this.prevSlide());
            if (this.nextBtn) this.nextBtn.addEventListener('click', () => this.nextSlide());
            
            // Start auto slideshow
            this.startAutoSlide();
            
            // Pause auto slide on hover
            const sliderContainer = document.querySelector('.slider-container');
            if (sliderContainer) {
                sliderContainer.addEventListener('mouseenter', () => {
                    this.stopAutoSlide();
                });
                
                // Resume auto slide when mouse leaves
                sliderContainer.addEventListener('mouseleave', () => {
                    this.startAutoSlide();
                });
            }
        }
        
        createDots() {
            if (!this.sliderDots) return;
            
            this.sliderDots.innerHTML = '';
            for (let i = 0; i < this.totalSlides; i++) {
                const dot = document.createElement('div');
                dot.classList.add('dot');
                if (i === 0) dot.classList.add('active');
                dot.addEventListener('click', () => this.goToSlide(i));
                this.sliderDots.appendChild(dot);
            }
        }
        
        updateCounter() {
            const currentSlideElement = document.getElementById('currentSlide');
            const totalSlidesElement = document.getElementById('totalSlides');
            
            if (currentSlideElement) {
                currentSlideElement.textContent = this.currentSlide + 1;
            }
            if (totalSlidesElement) {
                totalSlidesElement.textContent = this.totalSlides;
            }
        }
        
        updateDots() {
            const dots = document.querySelectorAll('.dot');
            dots.forEach((dot, index) => {
                if (index === this.currentSlide) {
                    dot.classList.add('active');
                } else {
                    dot.classList.remove('active');
                }
            });
        }
        
        goToSlide(n) {
            // Remove active class from current slide
            this.slides[this.currentSlide].classList.remove('active');
            this.slides[this.currentSlide].classList.add('prev');
            
            // Update current slide
            this.currentSlide = (n + this.totalSlides) % this.totalSlides;
            
            // Add active class to new slide
            setTimeout(() => {
                this.slides[this.currentSlide].classList.remove('prev');
                this.slides[this.currentSlide].classList.add('active');
            }, 50);
            
            // Update dots and counter
            this.updateDots();
            this.updateCounter();
        }
        
        nextSlide() {
            this.goToSlide(this.currentSlide + 1);
        }
        
        prevSlide() {
            this.goToSlide(this.currentSlide - 1);
        }
        
        startAutoSlide() {
            this.stopAutoSlide(); // Clear any existing interval
            this.autoSlideInterval = setInterval(() => {
                this.nextSlide();
            }, this.autoSlideDelay);
        }
        
        stopAutoSlide() {
            if (this.autoSlideInterval) {
                clearInterval(this.autoSlideInterval);
                this.autoSlideInterval = null;
            }
        }
    }
    
    // Initialize image slider if slider exists
    if (document.querySelector('.slider')) {
        new ImageSlider();
    }
    
    // Add smooth scroll for insurance buttons
    const insuranceButtons = document.querySelectorAll('.insurance-btn');
    insuranceButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            if (this.getAttribute('href') === 'contact.html') {
                // You can add smooth scroll or form focus logic here
                console.log('Insurance quote requested');
            }
        });
    });
    
    // Add animation to feature items on scroll
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const featureObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe feature items
    document.querySelectorAll('.feature-item').forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(20px)';
        item.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
        featureObserver.observe(item);
    });
});