// indextranslate.js - Translation script for Maftah Zanzibar Limited - CONTACT PAGE

// Translations for English and Swahili
const translations = {
    en: {
        // Language dropdown
        'english': 'English',
        'kiswahili': 'Swahili',
        
        // Contact page translations
        'contact-title': 'Contact',
        'kijangwani-posta': 'Kijangwani Posta',
        'kijangwani-posta-full': 'Kijangwani Posta-Zanzibar',
        'home': 'Home',
        'pages': 'Pages',
        'contact': 'Contact',
        'phone-number': 'Phone Number',
        'call-now': 'Call Now',
        'email-address': 'Email Address',
        'email-now': 'Email Now',
        'office-address': 'Office Address',
        'direction': 'Direction',
        'contact-us': 'Contact Us',
        'contact-queries': 'If You Have Any Queries, Please Feel Free To Contact Us',
        'contact-form-status': 'The contact form is currently active and ready to receive your messages.',
        'call-us': 'Call Us',
        'mail-us': 'Mail Us',
        'your-name': 'Your Name',
        'your-email': 'Your email',
        'subject': 'Subject',
        'message': 'Message',
        'send-message': 'Send Message',
        
        // Common translations (for navbar, footer, etc.)
        'about': 'About',
        'service': 'Services',
        'company': 'Company',
        'feature': 'Features',
        'team': 'Our Team',
        
        // Footer translations
        'our-office': 'Our Office',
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
        'signup': 'SignUp',
        'copyright': 'Copyright',
        'company-name-footer': 'Maftah Zanzibar Limited',
        'all-rights': 'All Right Reserved.'
    },
    
    sw: {
        // Language dropdown
        'english': 'English',
        'kiswahili': 'Kiswahili',
        
        // Contact page translations
        'contact-title': 'Wasiliana',
        'kijangwani-posta': 'Kijangwani Posta',
        'kijangwani-posta-full': 'Kijangwani Posta-Zanzibar',
        'home': 'Nyumbani',
        'pages': 'Kurasa',
        'contact': 'Wasiliana',
        'phone-number': 'Namba ya Simu',
        'call-now': 'Piga Sasa',
        'email-address': 'Anwani ya Barua Pepe',
        'email-now': 'Tuma Barua Pepe Sasa',
        'office-address': 'Anwani ya Ofisi',
        'direction': 'Elekeza',
        'contact-us': 'Wasiliana Nasi',
        'contact-queries': 'Kama Una Maswali Yoyote, Tafadhali Jisikie Huruku Kuwasiliana Nasi',
        'contact-form-status': 'Fomu ya mawasiliano iko tayari na inapokea ujumbe wako.',
        'call-us': 'Tupe Simu',
        'mail-us': 'Tutumie Barua Pepe',
        'your-name': 'Jina Lako',
        'your-email': 'Barua pepe yako',
        'subject': 'Mada',
        'message': 'Ujumbe',
        'send-message': 'Tuma Ujumbe',
        
        // Common translations (for navbar, footer, etc.)
        'about': 'Kuhusu',
        'service': 'Huduma',
        'company': 'Kampuni',
        'feature': 'Vipengele',
        'team': 'Timu Yetu',
        
        // Footer translations
        'our-office': 'Ofisi Yetu',
        'quick-links': 'Viungo Vya Haraka',
        'terms-condition': 'Masharti na Masharti',
        'support': 'Msaada',
        'business-hours': 'Saa za Kazi',
        'monday-friday': 'Jumatatu - Ijumaa',
        'saturday': 'Jumamosi',
        'sunday': 'Jumapili',
        'closed': 'Imefungwa',
        'newsletter': 'Barua pepe ya Habari',
        'dream-together': 'Tunakamilisha ndoto yako pamoja.',
        'signup': 'Jisajili',
        'copyright': 'Hakimiliki',
        'company-name-footer': 'Maftah Zanzibar Limited',
        'all-rights': 'Haki Zote Zimehifadhiwa.'
    }
};

// Current language
let currentLang = 'en';

// Function to set language
function setLanguage(lang) {
    if (translations[lang]) {
        currentLang = lang;
        
        // Update all elements with data-translate attribute
        document.querySelectorAll('[data-translate]').forEach(element => {
            const key = element.getAttribute('data-translate');
            if (translations[lang][key]) {
                if (element.tagName === 'INPUT' || element.tagName === 'TEXTAREA') {
                    element.placeholder = translations[lang][key];
                } else {
                    element.textContent = translations[lang][key];
                }
            }
        });
        
        // Update language dropdown display
        const currentFlag = document.getElementById('currentFlag');
        const currentLanguage = document.getElementById('currentLanguage');
        
        if (currentFlag && currentLanguage) {
            if (lang === 'en') {
                currentFlag.src = 'https://flagcdn.com/w40/gb.png';
                currentLanguage.textContent = 'Eng';
            } else if (lang === 'sw') {
                currentFlag.src = 'https://flagcdn.com/w40/tz.png';
                currentLanguage.textContent = 'Sw';
            }
        }
        
        // Update active state in dropdown
        document.querySelectorAll('.language-option').forEach(option => {
            option.classList.remove('active');
            if (option.getAttribute('data-lang') === lang) {
                option.classList.add('active');
            }
        });
        
        // Save preference to localStorage
        localStorage.setItem('preferredLanguage', lang);
    }
}

// Function to toggle language dropdown
function toggleLanguageDropdown() {
    const dropdown = document.getElementById('languageDropdown');
    if (dropdown) {
        dropdown.classList.toggle('show');
    }
}

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    // Get saved language preference
    const savedLang = localStorage.getItem('preferredLanguage') || 'en';
    setLanguage(savedLang);
    
    // Setup language toggle button
    const languageToggle = document.getElementById('languageToggle');
    if (languageToggle) {
        languageToggle.addEventListener('click', toggleLanguageDropdown);
    }
    
    // Setup language options
    document.querySelectorAll('.language-option').forEach(option => {
        option.addEventListener('click', function() {
            const lang = this.getAttribute('data-lang');
            setLanguage(lang);
            toggleLanguageDropdown(); // Close dropdown after selection
        });
    });
    
    // Close dropdown when clicking outside
    document.addEventListener('click', function(event) {
        const dropdown = document.getElementById('languageDropdown');
        const toggle = document.getElementById('languageToggle');
        
        if (dropdown && toggle && !toggle.contains(event.target) && !dropdown.contains(event.target)) {
            dropdown.classList.remove('show');
        }
    });
});

// Export for use in other scripts if needed
window.translateApp = {
    setLanguage,
    currentLang: () => currentLang
};