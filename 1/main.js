// Data
const cars = [
    { id: 1, brand: "لكزس", model: "ES 350", year: 2024, price_iqd: 85000000, price_usd: 65000, condition: "جديد", image: "https://images.unsplash.com/photo-1563720223185-11003d516935?w=800&q=80", color: "أبيض لؤلؤي", km: 0 },
    { id: 2, brand: "بي إم دبليو", model: "730Li", year: 2024, price_iqd: 95000000, price_usd: 72000, condition: "جديد", image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=800&q=80", color: "أسود لامع", km: 0 },
    { id: 3, brand: "مرسيدس", model: "E200", year: 2023, price_iqd: 78000000, price_usd: 59000, condition: "مستعمل", image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=800&q=80", color: "رمادي", km: 15000 },
    { id: 4, brand: "لكزس", model: "LX 600", year: 2024, price_iqd: 145000000, price_usd: 110000, condition: "جديد", image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=800&q=80", color: "أسود", km: 0 },
    { id: 5, brand: "بورشه", model: "Cayenne", year: 2023, price_iqd: 125000000, price_usd: 95000, condition: "مستعمل", image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?w=800&q=80", color: "أحمر", km: 22000 },
    { id: 6, brand: "مرسيدس", model: "GLE 450", year: 2024, price_iqd: 110000000, price_usd: 84000, condition: "جديد", image: "https://images.unsplash.com/photo-1553440569-bcc63803a83d?w=800&q=80", color: "أبيض", km: 0 }
];

const translations = {
    carDict: {
        "لكزس": "Lexus",
        "بي إم دبليو": "BMW",
        "مرسيدس": "Mercedes",
        "بورشه": "Porsche",
        "جديد": "New",
        "مستعمل": "Used",
        "التفاصيل": "Details",
        "مرحباً، أريد الاستفسار عن": "Hello, I would like to inquire about",
        "كم": "km",
        "أبيض لؤلؤي": "Pearl White",
        "أسود لامع": "Gloss Black",
        "رمادي": "Grey",
        "أسود": "Black",
        "أحمر": "Red",
        "أبيض": "White"
    }
};

// State
let currentLang = 'ar';
let currentTheme = localStorage.getItem('theme') || 'dark';
let currentCurrency = 'IQD';
let currentFilter = 'all';
let currentSort = 'newest';

// DOM Elements
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const langToggle = document.getElementById('langToggle');
const menuToggle = document.getElementById('menuToggle');
const navMenu = document.getElementById('navMenu');
const navbar = document.getElementById('navbar');
const carsGrid = document.getElementById('carsGrid');
const filterChips = document.querySelectorAll('.filter-chip');
const sortSelect = document.getElementById('sortSelect');
const currencyBtns = document.querySelectorAll('.currency-btn');
const themeIcon = document.getElementById('themeIcon');

// Initialize
function init() {
    applyTheme(currentTheme);
    renderCars();
    setupEventListeners();
    setupIntersectionObserver();
}

// Event Listeners
function setupEventListeners() {
    // Mobile Menu
    menuToggle.addEventListener('click', () => {
        menuToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
        document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            menuToggle.classList.remove('active');
            navMenu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });

    // Theme Toggle
    themeToggle.addEventListener('click', () => {
        currentTheme = currentTheme === 'dark' ? 'light' : 'dark';
        applyTheme(currentTheme);
    });

    // Language Toggle
    langToggle.addEventListener('click', () => {
        currentLang = currentLang === 'ar' ? 'en' : 'ar';
        applyLanguage();
    });

    // Scroll Effect for Navbar
    window.addEventListener('scroll', () => {
        if (window.scrollY > 80) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Filter Chips
    filterChips.forEach(chip => {
        chip.addEventListener('click', (e) => {
            filterChips.forEach(c => c.classList.remove('active'));
            e.target.classList.add('active');
            currentFilter = e.target.dataset.filter;
            renderCars();
        });
    });

    // Sort Select
    sortSelect.addEventListener('change', (e) => {
        currentSort = e.target.value;
        renderCars();
    });

    // Currency Toggle
    currencyBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            currencyBtns.forEach(b => b.classList.remove('active'));
            e.target.classList.add('active');
            currentCurrency = e.target.dataset.currency;
            renderCars();
        });
    });
}

// Theme Handling
const moonIcon = '<path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>';
const sunIcon = '<circle cx="12" cy="12" r="5"></circle><line x1="12" y1="1" x2="12" y2="3"></line><line x1="12" y1="21" x2="12" y2="23"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line><line x1="1" y1="12" x2="3" y2="12"></line><line x1="21" y1="12" x2="23" y2="12"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>';

function applyTheme(theme) {
    if (theme === 'light') {
        htmlEl.classList.add('light-mode');
        themeIcon.innerHTML = moonIcon;
    } else {
        htmlEl.classList.remove('light-mode');
        themeIcon.innerHTML = sunIcon;
    }
    localStorage.setItem('theme', theme);
}

// Language Handling
function applyLanguage() {
    htmlEl.lang = currentLang;
    htmlEl.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    langToggle.textContent = currentLang === 'ar' ? 'EN' : 'AR';
    
    // Update translatable elements
    document.querySelectorAll('[data-ar]').forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
    });

    // Update options text if it's a select element
    document.querySelectorAll('option[data-ar]').forEach(el => {
        el.textContent = el.getAttribute(`data-${currentLang}`);
    });

    renderCars();
}

// Formatting
function formatPrice(iqd, usd) {
    if (currentCurrency === 'IQD') {
        return new Intl.NumberFormat(currentLang === 'ar' ? 'ar-IQ' : 'en-US', {
            style: 'currency',
            currency: 'IQD',
            maximumFractionDigits: 0
        }).format(iqd).replace('IQD', 'د.ع');
    } else {
        return new Intl.NumberFormat(currentLang === 'ar' ? 'ar-IQ' : 'en-US', {
            style: 'currency',
            currency: 'USD',
            maximumFractionDigits: 0
        }).format(usd);
    }
}

function translateTerm(term) {
    if (currentLang === 'ar') return term;
    return translations.carDict[term] || term;
}

// Intersection Observer for scroll animations
function setupIntersectionObserver() {
    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                
                // If it's the stats section, animate the numbers
                if (entry.target.id === 'stats') {
                    animateStats();
                }
                
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe fade-in elements
    document.querySelectorAll('.fade-in-up').forEach(el => {
        observer.observe(el);
    });
    
    // Observe stats section specifically
    observer.observe(document.getElementById('stats'));
}

// Animate numbers
function animateStats() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000; // ms
        const steps = 60;
        const stepTime = Math.abs(Math.floor(duration / steps));
        const increment = target / steps;
        
        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= target) {
                stat.textContent = target;
                clearInterval(timer);
            } else {
                stat.textContent = Math.ceil(current);
            }
        }, stepTime);
    });
}

// Cars Rendering
function renderCars() {
    let filteredCars = [...cars];

    // Filter
    if (currentFilter !== 'all') {
        const condition = currentFilter === 'new' ? 'جديد' : 'مستعمل';
        filteredCars = filteredCars.filter(car => car.condition === condition);
    }

    // Sort
    filteredCars.sort((a, b) => {
        if (currentSort === 'newest') return b.year - a.year;
        if (currentSort === 'price-low') return currentCurrency === 'IQD' ? a.price_iqd - b.price_iqd : a.price_usd - b.price_usd;
        if (currentSort === 'price-high') return currentCurrency === 'IQD' ? b.price_iqd - a.price_iqd : b.price_usd - a.price_usd;
        return 0;
    });

    // Render
    carsGrid.innerHTML = '';
    
    // Add fade out effect
    carsGrid.style.opacity = 0;
    
    setTimeout(() => {
        filteredCars.forEach((car, index) => {
            const brand = translateTerm(car.brand);
            const condition = translateTerm(car.condition);
            const detailsBtnText = translateTerm("التفاصيل");
            const whatsappText = translateTerm("مرحباً، أريد الاستفسار عن");
            const kmText = translateTerm("كم");

            const waMsg = encodeURIComponent(`${whatsappText} ${car.brand} ${car.model} ${car.year}`);
            
            const card = document.createElement('article');
            card.className = `car-card fade-in-up visible`;
            card.style.animationDelay = `${index * 0.1}s`;
            
            card.innerHTML = `
                <div class="car-image">
                    <span class="car-badge">${condition}</span>
                    <img src="${car.image}" alt="${brand} ${car.model}" loading="lazy">
                </div>
                <div class="car-content">
                    <h3 class="car-title">
                        <span>${brand} ${car.model}</span>
                        <span class="car-year">${car.year}</span>
                    </h3>
                    <div class="car-price">${formatPrice(car.price_iqd, car.price_usd)}</div>
                    <div class="car-details">
                        ${car.km > 0 ? `<span>🏎️ ${new Intl.NumberFormat(currentLang === 'ar' ? 'ar-IQ' : 'en-US').format(car.km)} ${kmText}</span>` : ''}
                        <span>🎨 ${translateTerm(car.color)}</span>
                    </div>
                    <div class="car-actions">
                        <button class="btn btn-outline" style="min-width: unset; padding: 0.8rem 1rem;">${detailsBtnText}</button>
                        <a href="https://wa.me/9647701234567?text=${waMsg}" target="_blank" rel="noopener noreferrer" class="btn btn-primary" aria-label="WhatsApp" style="min-width: unset; padding: 0.8rem 1.2rem;">
                            <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor">
                                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
                            </svg>
                        </a>
                    </div>
                </div>
            `;
            carsGrid.appendChild(card);
        });
        
        carsGrid.style.opacity = 1;
    }, 300);
}

// Bootstrap
document.addEventListener('DOMContentLoaded', init);
