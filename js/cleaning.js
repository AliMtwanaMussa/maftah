        document.addEventListener('DOMContentLoaded', function() {
            // Slider elements
            const sliderImages = document.querySelectorAll('.slider-image');
            const prevBtn = document.querySelector('.prev-btn');
            const nextBtn = document.querySelector('.next-btn');
            const sliderDots = document.getElementById('sliderDots');
            const imageTitle = document.getElementById('imageTitle');
            const imageDesc = document.getElementById('imageDesc');
            
            let currentSlide = 0;
            let slideInterval;
            const slideDuration = 4000; // 4 seconds per slide
            
            // Create dots
            sliderImages.forEach((_, index) => {
                const dot = document.createElement('button');
                dot.className = `slider-dot ${index === 0 ? 'active' : ''}`;
                dot.addEventListener('click', () => goToSlide(index));
                sliderDots.appendChild(dot);
            });
            
            const dots = document.querySelectorAll('.slider-dot');
            
            // Function to update slide
            function updateSlide() {
                // Remove active class from all images and dots
                sliderImages.forEach(img => img.classList.remove('active'));
                dots.forEach(dot => dot.classList.remove('active'));
                
                // Add active class to current slide
                sliderImages[currentSlide].classList.add('active');
                dots[currentSlide].classList.add('active');
                
                // Update overlay content
                const currentImage = sliderImages[currentSlide];
                imageTitle.textContent = currentImage.getAttribute('data-title');
                imageDesc.textContent = currentImage.getAttribute('data-desc');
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
            prevBtn.addEventListener('click', () => {
                prevSlide();
                resetInterval();
            });
            
            nextBtn.addEventListener('click', () => {
                nextSlide();
                resetInterval();
            });
            
            // Start autoplay
            slideInterval = setInterval(nextSlide, slideDuration);
            
            // Pause autoplay on hover
            const imageSlider = document.getElementById('imageSlider');
            imageSlider.addEventListener('mouseenter', () => {
                clearInterval(slideInterval);
            });
            
            imageSlider.addEventListener('mouseleave', () => {
                resetInterval();
            });
            
            // Language Switcher functionality
            const languageToggle = document.getElementById('languageToggle');
            const languageDropdown = document.getElementById('languageDropdown');
            const currentFlag = document.getElementById('currentFlag');
            const currentLanguage = document.getElementById('currentLanguage');
            const languageOptions = document.querySelectorAll('.language-option');
            
            if (languageToggle) {
                languageToggle.addEventListener('click', function(e) {
                    e.stopPropagation();
                    languageDropdown.classList.toggle('show');
                });
            }
            
            if (languageOptions.length > 0) {
                languageOptions.forEach(option => {
                    option.addEventListener('click', function() {
                        const lang = this.getAttribute('data-lang');
                        const flagSrc = this.querySelector('.flag-icon').src;
                        const languageText = this.querySelector('span').textContent;
                        
                        // Update current language display
                        currentFlag.src = flagSrc;
                        currentLanguage.textContent = languageText.substring(0, 3);
                        
                        // Update active class
                        languageOptions.forEach(opt => opt.classList.remove('active'));
                        this.classList.add('active');
                        
                        // Close dropdown
                        languageDropdown.classList.remove('show');
                        
                        // Trigger language translation
                        console.log('Switching to language:', lang);
                        // Add your translation logic here
                    });
                });
            }
            
            // Close dropdown when clicking outside
            document.addEventListener('click', function() {
                if (languageDropdown) {
                    languageDropdown.classList.remove('show');
                }
            });
        });
