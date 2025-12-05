// translation.js

document.addEventListener('DOMContentLoaded', function() {
    // Language Switcher functionality
    const languageToggle = document.getElementById('languageToggle');
    const languageDropdown = document.getElementById('languageDropdown');
    const currentFlag = document.getElementById('currentFlag');
    const currentLanguage = document.getElementById('currentLanguage');
    const languageOptions = document.querySelectorAll('.language-option');
    
    // Check for saved language preference
    const savedLang = localStorage.getItem('preferredLanguage') || 'en';
    
    // Translation dictionary
    const translations = {
        'en': {
            // Page title
            'title': 'Maftah Zanzibar Limited - Security Services',
            
            // Navbar
            'home': 'Home',
            'about': 'About',
            'service': 'Services',
            'company': 'Company',
            'feature': 'Features',
            'team': 'Our Team',
            'contact': 'Contact',
            
            // Page Header
            'security-services': 'Security Services',
            'services': 'Security Services',
            'pages': 'Pages',
            
            // Security Services Section
            'professional-security-solutions': 'Professional Security Solutions',
            'security-description': 'Comprehensive security services to protect your business, property, and assets in Zanzibar',
            'advanced-security-protection': 'Advanced Security Protection',
            'security-intro-1': 'At Maftah Zanzibar Limited, we provide state-of-the-art security solutions tailored to meet the unique needs of businesses and individuals in Zanzibar.',
            'security-intro-2': 'Our team of highly trained security professionals, equipped with the latest technology, offers 24/7 monitoring and rapid response services. We combine physical security personnel with advanced technological systems for complete protection.',
            'feature-1': '24/7 security personnel deployment',
            'feature-2': 'Emergency response and rapid deployment',
            'feature-3': 'Security risk assessment and analysis',
            'feature-4': 'Mobile patrol and monitoring services',
            'benefit-1-title': 'Trained Professionals',
            'benefit-1-desc': 'Highly trained security personnel with regular assessments',
            'benefit-2-title': '24/7 Monitoring',
            'benefit-2-desc': 'Round-the-clock surveillance and rapid response teams',
            'benefit-3-title': 'Advanced Technology',
            'benefit-3-desc': 'Latest security technology and monitoring equipment',
            'benefit-4-title': 'Customized Solutions',
            'benefit-4-desc': 'Tailored security plans for specific needs and budgets',
            
            // Image Slider
            'slide-1-title': 'Professional Security Guards',
            'slide-1-desc': 'Trained security personnel providing 24/7 protection',
            'slide-2-title': 'CCTV Surveillance Systems',
            'slide-2-desc': 'Advanced monitoring systems with remote access',
            'slide-3-title': 'Access Control Systems',
            'slide-3-desc': 'Biometric and electronic access management',
            'slide-4-title': 'Mobile Patrol Services',
            'slide-4-desc': 'Regular patrols for comprehensive area coverage',
            'slide-5-title': 'Central Monitoring Station',
            'slide-5-desc': '24/7 monitoring and rapid response coordination',
            
            // Footer
            'our-office': 'Our Office',
            'kijangwani-posta': 'Kijangwani Posta',
            'quick-links': 'Quick Links',
            'terms-condition': 'Terms & Condition',
            'support': 'Support',
            'business-hours': 'Business Hours',
            'monday-friday': 'Monday - Friday',
            'saturday': 'Saturday',
            'sunday': 'Sunday',
            'closed': 'Closed',
            'newsletter': 'Newsletter',
            'dream-together': 'We complete your dream together.',
            'your-email': 'Your email',
            'signup': 'SignUp',
            'copyright': 'Copyright',
            'company-name-footer': 'Maftah Zanzibar Limited',
            'all-rights': 'All Right Reserved.',
            'company-name': 'Maftah'
        },
        'sw': {
            // Page title
            'title': 'Maftah Zanzibar Limited - Huduma za Ulinzi',
            
            // Navbar
            'home': 'Nyumbani',
            'about': 'Kuhusu',
            'service': 'Huduma',
            'company': 'Kampuni',
            'feature': 'Vipengele',
            'team': 'Timu Yetu',
            'contact': 'Mawasiliano',
            
            // Page Header
            'security-services': 'Huduma za Ulinzi',
            'services': 'Huduma za Ulinzi',
            'pages': 'Kampuni',
            
            // Security Services Section
            'professional-security-solutions': 'Suluhisho za Kitaalamu za Ulinzi',
            'security-description': 'Huduma kamili za usalama kwa kulinda biashara yako, mali, na rasilimali zako Zanzibar',
            'advanced-security-protection': 'Ulinzi wa Hali ya Juu wa Ulinzi',
            'security-intro-1': 'Katika Maftah Zanzibar Limited, tunatoa suluhisho za kisasa za ulinzi zilizobinafsishwa kukidhi mahitaji ya kipekee ya biashara na watu binafsi Zanzibar.',
            'security-intro-2': 'Timu yetu ya wataalamu wa usalama waliofunzwa vizuri, waliowekewa teknolojia ya kisasa, inatoa huduma za ufuatiliaji masaa 24 na majibu ya haraka. Tunachanganya wafanyakazi wa usalama wa kimwili na mifumo ya teknolojia ya hali ya juu kwa ulinzi kamili.',
            'feature-1': 'Kupelekewa kwa wafanyakazi wa ulinzi masaa 24',
            'feature-2': 'Majibu ya dharura na upelekaji wa haraka',
            'feature-3': 'Tathmini na uchambuzi wa hatari za usalama',
            'feature-4': 'Huduma za usalama wa porini na ufuatiliaji',
            'benefit-1-title': 'Wataalamu Waliofunzwa',
            'benefit-1-desc': 'Wafanyakazi wa ulinzi waliofunzwa vizuri na tathmini za mara kwa mara',
            'benefit-2-title': 'Ufuatiliaji Masaa 24',
            'benefit-2-desc': 'Ulinzi wa saa zote na timu za majibu ya haraka',
            'benefit-3-title': 'Teknolojia ya Hali ya Juu',
            'benefit-3-desc': 'Teknolojia ya kisasa ya usalama na vifaa vya ufuatiliaji',
            'benefit-4-title': 'Suluhisho Zilizobinafsishwa',
            'benefit-4-desc': 'Mipango ya ulinzi iliyobinafsishwa kwa mahitaji maalum na bajeti',
            
            // Image Slider
            'slide-1-title': 'Walinzi wa Kitaalamu wa ulinzi',
            'slide-1-desc': 'Wafanyakazi wa ulinzi waliofunzwa wanaotoa ulinzi masaa 24',
            'slide-2-title': 'Mifumo ya Ulinzi wa CCTV',
            'slide-2-desc': 'Mifumo ya hali ya juu ya ufuatiliaji na ufikiaji wa mbali',
            'slide-3-title': 'Mifumo ya Udhibiti wa Ufikiaji',
            'slide-3-desc': 'Usimamizi wa ufikiaji wa kibayometri na kielektroniki',
            'slide-4-title': 'Huduma za Ulinzi wa Porini',
            'slide-4-desc': 'Ulinzi wa kawaida wa porini kwa ulinzi kamili wa eneo',
            'slide-5-title': 'Kituo cha Ufuatiliaji Kikuu',
            'slide-5-desc': 'Ufuatiliaji masaa 24 na uratibu wa majibu ya haraka',
            
            // Footer
            'our-office': 'Ofisi Yetu',
            'kijangwani-posta': 'Kijangwani Posta',
            'quick-links': 'Viungo vya Haraka',
            'terms-condition': 'Masharti & Masharti',
            'support': 'Usaidizi',
            'business-hours': 'Masaa ya Biashara',
            'monday-friday': 'Jumatatu - Ijumaa',
            'saturday': 'Jumamosi',
            'sunday': 'Jumapili',
            'closed': 'Imefungwa',
            'newsletter': 'Jarida la Habari',
            'dream-together': 'Tunakamilisha ndoto yako pamoja.',
            'your-email': 'Barua pepe yako',
            'signup': 'Jisajili',
            'copyright': 'Hakimiliki',
            'company-name-footer': 'Maftah Zanzibar Limited',
            'all-rights': 'Haki zote zimehifadhiwa.',
            'company-name': 'Maftah'
        }
    };
    
    // Initialize language
    let currentLang = savedLang;
    applyLanguage(currentLang);
    
    // Language switcher functionality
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
                
                // Change language
                changeLanguage(lang);
            });
        });
    }
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function() {
        if (languageDropdown) {
            languageDropdown.classList.remove('show');
        }
    });
    
    // Function to change language
    function changeLanguage(lang) {
        currentLang = lang;
        applyLanguage(lang);
        
        // Save preference to localStorage
        localStorage.setItem('preferredLanguage', lang);
        
        // Update active language option
        languageOptions.forEach(opt => {
            if (opt.getAttribute('data-lang') === lang) {
                opt.classList.add('active');
                // Update current flag and language text
                const flagSrc = opt.querySelector('.flag-icon').src;
                const languageText = opt.querySelector('span').textContent;
                currentFlag.src = flagSrc;
                currentLanguage.textContent = languageText.substring(0, 3);
            } else {
                opt.classList.remove('active');
            }
        });
    }
    
    // Function to apply language
    function applyLanguage(lang) {
        const elements = document.querySelectorAll('[data-translate]');
        
        elements.forEach(element => {
            const key = element.getAttribute('data-translate');
            
            if (translations[lang] && translations[lang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translations[lang][key];
                } else if (element.tagName === 'TITLE') {
                    document.title = translations[lang][key];
                } else {
                    element.textContent = translations[lang][key];
                }
            }
        });
        
        // Update HTML lang attribute
        document.documentElement.setAttribute('lang', lang);
        
        // Update meta description if needed
        const metaDescription = document.querySelector('meta[name="description"]');
        if (metaDescription && lang === 'sw') {
            metaDescription.content = 'Maftah Zanzibar Limited - Huduma bora za usalama, ujenzi, na usimamizi wa mali Zanzibar';
        } else if (metaDescription && lang === 'en') {
            metaDescription.content = 'Maftah Zanzibar Limited - Premium security, construction, and property management services in Zanzibar';
        }
    }
    
    // Apply active class to current language option
    languageOptions.forEach(opt => {
        if (opt.getAttribute('data-lang') === currentLang) {
            opt.classList.add('active');
        }
    });
});