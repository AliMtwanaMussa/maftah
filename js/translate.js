// teamtranslate.js - Translation script for Team Page

// Translations for English and Swahili (Team page specific)
const translations = {
    en: {
        // Language dropdown
        'english': 'English',
        'kiswahili': 'Swahili',
        
        // Common translations (same as other pages)
        'home': 'Home',
        'about': 'About',
        'service': 'Services',
        'company': 'Company',
        'feature': 'Features',
        'team': 'Our Team',
        'contact': 'Contact',
        'kijangwani-posta': 'Kijangwani Posta',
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
        'your-email': 'Your email',
        'signup': 'SignUp',
        'copyright': 'Copyright',
        'company-name-footer': 'Maftah Zanzibar Limited',
        'all-rights': 'All Right Reserved.',
        
        // Team page specific translations
        'our-team': 'Our Team',
        'dedicated-team': 'Dedicated Team Members',
        'ceo-founder': 'CEO & Founder',
        'project-manager': 'Project Manager',
        'engineer': 'Engineer'
    },
    
    sw: {
        // Language dropdown
        'english': 'English',
        'kiswahili': 'Kiswahili',
        
        // Common translations (same as other pages)
        'home': 'Nyumbani',
        'about': 'Kuhusu',
        'service': 'Huduma',
        'company': 'Kampuni',
        'feature': 'Vipengele',
        'team': 'Timu Yetu',
        'contact': 'Wasiliana',
        'kijangwani-posta': 'Kijangwani Posta',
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
        'your-email': 'Barua pepe yako',
        'signup': 'Jisajili',
        'copyright': 'Hakimiliki',
        'company-name-footer': 'Maftah Zanzibar Limited',
        'all-rights': 'Haki Zote Zimehifadhiwa.',
        
        // Team page specific translations
        'our-team': 'Timu Yetu',
        'dedicated-team': 'Wanachama Wa Timu Wanajitolea',
        'ceo-founder': 'Mkurugenzi Mtendaji na Mwanzilishi',
        'project-manager': 'Msimamizi wa Miradi',
        'engineer': 'Mhandisi'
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
    
    // Apply saved language
    setLanguage(savedLang);
    
    // Setup language toggle button
    const languageToggle = document.getElementById('languageToggle');
    if (languageToggle) {
        languageToggle.addEventListener('click', function(e) {
            e.stopPropagation();
            toggleLanguageDropdown();
        });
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
window.teamTranslate = {
    setLanguage,
    currentLang: () => currentLang
};