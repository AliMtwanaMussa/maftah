 // Translations object
        const translations = {
            en: {
                // Navbar
                'home': 'Home',
                'about': 'About',
                'service': 'Services',
                'company': 'Company',
                'contact': 'Contact',
                'feature': 'Features',
                'team': 'Our Team',
                
                // Page Header
                'about-us': 'About Us',
                'home-page': 'Home',
                'pages': 'Pages',
                
                // About Section
                'reliable-partner': 'Reliable Partner In Market',
                'about-description': 'Maftah Zanzibar Limited provides top-quality security services, professional cleaning solutions, trusted land sales, and dependable insurance support.',
                'on-working': 'On Working',
                'experience': 'Experience',
                'security-services': 'Security services',
                'land-sales': 'Land sales Services',
                'insurance-support': 'Insurance support Services',
                'cleaning-services': 'Cleaning Services',
                'debts-recovery': 'Debts Recovery Services',
                'email-us': 'Email us',
                'call-us': 'Call us',
                
                // Facts
                'years-experience': 'Years Experience',
                'team-members': 'Team Members',
                'happy-clients': 'Happy Clients',
                'projects-done': 'Projects Done',
                
                // Team
                'our-team': 'Our Team',
                'dedicated-team': 'Dedicated Team Members',
                'ceo-founder': 'CEO & Founder',
                'project-manager': 'Project Manager',
                'engineer': 'Engineer',
                
                // Video Modal
                'youtube-video': 'Youtube Video',
                
                // Footer
                'our-office': 'Our Office',
                'quick-links': 'Quick Links',
                'business-hours': 'Business Hours',
                'newsletter': 'Newsletter',
                'terms-condition': 'Terms & Condition',
                'support': 'Support',
                'closed': 'Closed',
                'dream-together': 'We complete your dream together.',
                'signup': 'SignUp',
                'your-email': 'Your email',
                'monday-friday': 'Monday - Friday',
                'saturday': 'Saturday',
                'sunday': 'Sunday',
                
                // Copyright
                'copyright': 'Copyright',
                'company-name-footer': 'Maftah Zanzibar Limited',
                'all-rights': 'All Right Reserved.'
            },
            sw: {
                // Navbar
                'home': 'Mwanzo',
                'about': 'Kuhusu',
                'service': 'Huduma',
                'company': 'Kampuni',
                'contact': 'Mawasiliano',
                'feature': 'Vipengele',
                'team': 'Timu Yetu',
                
                // Page Header
                'about-us': 'Kuhusu Sisi',
                'home-page': 'Mwanzo',
                'pages': 'Kurasa',
                
                // About Section
                'reliable-partner': 'Mshirika Aminifu Soko',
                'about-description': 'Maftah Zanzibar Limited inatoa huduma za usalama bora, ufumbuzi wa usafi wa kitaalamu, mauzo ya ardhi ya kuaminika, na msaada wa bima unaotegemewa.',
                'on-working': 'Kazini',
                'experience': 'Uzoefu',
                'security-services': 'Huduma za usalama',
                'land-sales': 'Huduma za mauzo ya ardhi',
                'insurance-support': 'Huduma za msaada wa bima',
                'cleaning-services': 'Huduma za usafi',
                'debts-recovery': 'Huduma za Urejesho wa Deni',
                'email-us': 'Tutumie barua pepe',
                'call-us': 'Tupigie simu',
                
                // Facts
                'years-experience': 'Miaka ya Uzoefu',
                'team-members': 'Wanachama wa Timu',
                'happy-clients': 'Wateja Wenye Furaha',
                'projects-done': 'Miradi Iliyokamilika',
                
                // Team
                'our-team': 'Timu Yetu',
                'dedicated-team': 'Wanachama wa Timu Wanaojitolea',
                'ceo-founder': 'Mkurugenzi Mtendaji & Mwanzilishi',
                'project-manager': 'Meneja wa Miradi',
                'engineer': 'Mhandisi',
                
                // Video Modal
                'youtube-video': 'Video ya Youtube',
                
                // Footer
                'our-office': 'Ofisi Yetu',
                'quick-links': 'Viungo vya Haraka',
                'business-hours': 'Masaa ya Biashara',
                'newsletter': 'Barua pepe',
                'terms-condition': 'Sheria na Masharti',
                'support': 'Usaidizi',
                'closed': 'Imefungwa',
                'dream-together': 'Tunakamilisha ndoto yako pamoja.',
                'signup': 'Jisajili',
                'your-email': 'Barua pepe yako',
                'monday-friday': 'Jumatatu - Ijumaa',
                'saturday': 'Jumamosi',
                'sunday': 'Jumapili',
                
                // Copyright
                'copyright': 'Hakimiliki',
                'company-name-footer': 'Maftah Zanzibar Limited',
                'all-rights': 'Haki zote zimehifadhiwa.'
            }
        };

        // Function to translate the page
        function translatePage(language) {
            // Update all translatable elements
            document.querySelectorAll('[data-translate]').forEach(element => {
                const key = element.getAttribute('data-translate');
                if (translations[language] && translations[language][key]) {
                    if (element.placeholder) {
                        element.placeholder = translations[language][key];
                    } else {
                        element.textContent = translations[language][key];
                    }
                }
            });
            
            // Update active state in dropdown
            document.querySelectorAll('.language-option').forEach(option => {
                option.classList.remove('active');
                if (option.getAttribute('data-lang') === language) {
                    option.classList.add('active');
                }
            });
            
            // Update current language display
            const currentFlag = document.getElementById('currentFlag');
            const currentLanguage = document.getElementById('currentLanguage');
            
            if (language === 'en') {
                currentFlag.src = 'https://flagcdn.com/w40/gb.png';
                currentFlag.alt = 'English';
                currentLanguage.textContent = 'English';
            } else if (language === 'sw') {
                currentFlag.src = 'https://flagcdn.com/w40/tz.png';
                currentFlag.alt = 'Swahili';
                currentLanguage.textContent = 'Kiswahili';
            }
            
            // Save language preference
            localStorage.setItem('preferred-language', language);
            
            // Update HTML lang attribute
            document.documentElement.lang = language;
        }

        // Language dropdown functionality
        document.addEventListener('DOMContentLoaded', function() {
            const languageToggle = document.getElementById('languageToggle');
            const languageDropdown = document.getElementById('languageDropdown');
            
            // Toggle dropdown
            languageToggle.addEventListener('click', function(e) {
                e.stopPropagation();
                languageDropdown.classList.toggle('show');
            });
            
            // Close dropdown when clicking outside
            document.addEventListener('click', function() {
                languageDropdown.classList.remove('show');
            });
            
            // Language selection
            document.querySelectorAll('.language-option').forEach(option => {
                option.addEventListener('click', function() {
                    const lang = this.getAttribute('data-lang');
                    translatePage(lang);
                    languageDropdown.classList.remove('show');
                });
            });
            
            // Load saved language preference
            const savedLang = localStorage.getItem('preferred-language') || 'en';
            translatePage(savedLang);
        });