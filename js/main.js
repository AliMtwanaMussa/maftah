(function ($) {
    "use strict";

    // Spinner
    var spinner = function () {
        setTimeout(function () {
            if ($('#spinner').length > 0) {
                $('#spinner').removeClass('show');
            }
        }, 1);
    };
    spinner();
    
    
    // Initiate the wowjs
    new WOW().init();


    // Sticky Navbar
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.sticky-top').addClass('shadow-sm').css('top', '0px');
        } else {
            $('.sticky-top').removeClass('shadow-sm').css('top', '-100px');
        }
    });
    
    
    // Back to top button
    $(window).scroll(function () {
        if ($(this).scrollTop() > 300) {
            $('.back-to-top').fadeIn('slow');
        } else {
            $('.back-to-top').fadeOut('slow');
        }
    });
    $('.back-to-top').click(function () {
        $('html, body').animate({scrollTop: 0}, 1500, 'easeInOutExpo');
        return false;
    });


    // Modal Video
    var $videoSrc;
    $('.btn-play').click(function () {
        $videoSrc = $(this).data("src");
    });
    console.log($videoSrc);
    $('#videoModal').on('shown.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc + "?autoplay=1&amp;modestbranding=1&amp;showinfo=0");
    })
    $('#videoModal').on('hide.bs.modal', function (e) {
        $("#video").attr('src', $videoSrc);
    })


    // Facts counter
    $('[data-toggle="counter-up"]').counterUp({
        delay: 10,
        time: 2000
    });


    // Project carousel
    $(".project-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        loop: true,
        center: true,
        dots: false,
        nav: true,
        navText : [
            '<i class="bi bi-chevron-left"></i>',
            '<i class="bi bi-chevron-right"></i>'
        ],
        responsive: {
            0:{
                items:2
            },
            576:{
                items:2
            },
            768:{
                items:3
            },
            992:{
                items:4
            },
            1200:{
                items:5
            }
        }
    });


    // Testimonials carousel
    $(".testimonial-carousel").owlCarousel({
        autoplay: true,
        smartSpeed: 1000,
        center: true,
        dots: false,
        loop: true,
        nav : true,
        navText : [
            '<i class="bi bi-arrow-left"></i>',
            '<i class="bi bi-arrow-right"></i>'
        ],
        responsive: {
            0:{
                items:1
            },
            768:{
                items:2
            }
        }
    });

    
})(jQuery);

        document.addEventListener('DOMContentLoaded', function() {
            const scrollContainer = document.getElementById('scrollContainer');
            const scrollLeftBtn = document.getElementById('scrollLeft');
            const scrollRightBtn = document.getElementById('scrollRight');
            const indicatorDots = document.querySelectorAll('.indicator-dot');
            
            let autoScrollInterval;
            let isAutoScrollEnabled = true;
            
            // Card width including gap
            const cardWidth = 380 + 35;
            
            // Start auto scroll by default
            startAutoScroll();
            
            // Add scroll functionality for left and right buttons
            scrollLeftBtn.addEventListener('click', () => {
                scrollContainer.scrollBy({ left: -cardWidth, behavior: 'smooth' });
                resetAutoScroll();
            });
            
            scrollRightBtn.addEventListener('click', () => {
                scrollContainer.scrollBy({ left: cardWidth, behavior: 'smooth' });
                resetAutoScroll();
            });
            
            // Make indicator dots functional
            indicatorDots.forEach(dot => {
                dot.addEventListener('click', function() {
                    const index = parseInt(this.getAttribute('data-index'));
                    scrollContainer.scrollTo({ left: index * cardWidth, behavior: 'smooth' });
                    
                    // Update dot indicator
                    updateIndicator(index);
                    
                    resetAutoScroll();
                });
            });
            
            // Check scroll position to update indicator
            scrollContainer.addEventListener('scroll', function() {
                const scrollPosition = scrollContainer.scrollLeft;
                const activeIndex = Math.round(scrollPosition / cardWidth);
                
                // Ensure index is within bounds
                const boundedIndex = Math.min(Math.max(activeIndex, 0), indicatorDots.length - 1);
                updateIndicator(boundedIndex);
            });
            
            // Start auto scroll function
            function startAutoScroll() {
                if (!isAutoScrollEnabled) return;
                
                clearInterval(autoScrollInterval);
                
                autoScrollInterval = setInterval(() => {
                    // Check if we're at the end
                    const maxScroll = scrollContainer.scrollWidth - scrollContainer.clientWidth;
                    
                    if (scrollContainer.scrollLeft >= maxScroll - 10) {
                        // Return to beginning
                        scrollContainer.scrollTo({ left: 0, behavior: 'smooth' });
                    } else {
                        // Scroll right
                        scrollContainer.scrollBy({ left: cardWidth, behavior: 'smooth' });
                    }
                }, 5000); // 5 seconds
            }
            
            // Update dot indicator
            function updateIndicator(activeIndex) {
                indicatorDots.forEach((dot, index) => {
                    if (index === activeIndex) {
                        dot.classList.add('active');
                    } else {
                        dot.classList.remove('active');
                    }
                });
            }
            
            // Reset auto scroll after user interaction
            function resetAutoScroll() {
                if (isAutoScrollEnabled) {
                    clearInterval(autoScrollInterval);
                    startAutoScroll();
                }
            }
            
            // Add drag scrolling with mouse
            let isDragging = false;
            let startX;
            let scrollLeft;
            
            scrollContainer.addEventListener('mousedown', (e) => {
                isDragging = true;
                startX = e.pageX - scrollContainer.offsetLeft;
                scrollLeft = scrollContainer.scrollLeft;
                scrollContainer.style.cursor = 'grabbing';
                resetAutoScroll();
            });
            
            scrollContainer.addEventListener('mouseleave', () => {
                isDragging = false;
                scrollContainer.style.cursor = 'grab';
            });
            
            scrollContainer.addEventListener('mouseup', () => {
                isDragging = false;
                scrollContainer.style.cursor = 'grab';
            });
            
            scrollContainer.addEventListener('mousemove', (e) => {
                if (!isDragging) return;
                e.preventDefault();
                const x = e.pageX - scrollContainer.offsetLeft;
                const walk = (x - startX) * 2; // Scroll speed
                scrollContainer.scrollLeft = scrollLeft - walk;
            });
            
            // Set grab cursor
            scrollContainer.style.cursor = 'grab';
            
            // Pause auto-scroll when user hovers over cards
            const cards = document.querySelectorAll('.card');
            cards.forEach(card => {
                card.addEventListener('mouseenter', () => {
                    if (isAutoScrollEnabled) {
                        clearInterval(autoScrollInterval);
                    }
                });
                
                card.addEventListener('mouseleave', () => {
                    if (isAutoScrollEnabled) {
                        resetAutoScroll();
                    }
                });
            });
            
            // Pause auto-scroll when user hovers over the scroll container
            scrollContainer.addEventListener('mouseenter', () => {
                if (isAutoScrollEnabled) {
                    clearInterval(autoScrollInterval);
                }
            });
            
            scrollContainer.addEventListener('mouseleave', () => {
                if (isAutoScrollEnabled) {
                    resetAutoScroll();
                }
            });
        });



        document.querySelector(".mft-content").style.opacity = "0";

setTimeout(() => {
  document.querySelector(".mft-content").style.transition = "1.5s";
  document.querySelector(".mft-content").style.opacity = "1";
}, 300);



