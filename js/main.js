// === COUNTDOWN TO TET ===
const tetDate = new Date('2025-01-29T00:00:00').getTime();
function updateCountdown() {
    const now = new Date().getTime();
    const distance = tetDate - now;
    if (distance > 0) {
        document.getElementById('days').innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
        document.getElementById('hours').innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        document.getElementById('minutes').innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    }
}
setInterval(updateCountdown, 1000);
updateCountdown();

// === DYNAMIC INVENTORY COUNTER ===
let stock = 23;
const stockMin = 5;
function updateStock() {
    if (stock > stockMin && Math.random() > 0.7) {
        stock--;
        document.getElementById('stock-count').innerText = stock;
        document.getElementById('stock-fill').style.width = (stock / 50 * 100) + '%';
    }
}
setInterval(updateStock, 45000);

// === SHIPPING CALCULATOR ===
document.getElementById('province')?.addEventListener('change', function() {
    const fees = {
        'hanoi': { text: 'Miễn phí vận chuyển', class: 'shipping-free' },
        'hcm': { text: 'Miễn phí vận chuyển', class: 'shipping-free' },
        'danang': { text: 'Miễn phí vận chuyển', class: 'shipping-free' },
        'other': { text: 'Phí ship: 30.000đ', class: 'shipping-paid' }
    };
    const result = document.getElementById('shipping-fee');
    if (this.value && fees[this.value]) {
        result.innerText = fees[this.value].text;
        result.className = 'shipping-result ' + fees[this.value].class;
        result.style.display = 'block';
    } else {
        result.style.display = 'none';
    }
});

// === PRICE CALCULATOR ===
document.getElementById('quantity')?.addEventListener('change', function() {
    const prices = { '1': '129.000đ', '3': '348.000đ', '5': '548.000đ' };
    document.getElementById('total-price').value = prices[this.value];
});
// === FAQ ACCORDION ===
document.querySelectorAll('.faq-item').forEach(item => {
    item.addEventListener('click', function() {
        this.classList.toggle('active');
    });
});

// === EXIT-INTENT POPUP ===
let exited = false;
function closeExitPopup() {
    document.getElementById('exit-popup').style.display = 'none';
}
document.addEventListener('mouseleave', function(e) {
    if (e.clientY < 0 && !exited) {
        document.getElementById('exit-popup').style.display = 'flex';
        exited = true;
        localStorage.setItem('exitPopupShown', 'true');
    }
});
if (localStorage.getItem('exitPopupShown') === 'true') { exited = true; }

// === COOKIE CONSENT ===
const cookieManager = {
    init: function() {
        const consent = localStorage.getItem('cookie_consent');
        if (!consent) {
            document.getElementById('cookie-consent').style.display = 'block';
        }
    },
    accept: function() {
        localStorage.setItem('cookie_consent', 'accepted');
        document.getElementById('cookie-consent').style.display = 'none';
    },
    decline: function() {
        localStorage.setItem('cookie_consent', 'declined');
        document.getElementById('cookie-consent').style.display = 'none';
    }
};
function acceptCookies() { cookieManager.accept(); }
function declineCookies() { cookieManager.decline(); }
cookieManager.init();

// === PWA INSTALL ===
let deferredPrompt;
function installPWA() {
    if (deferredPrompt) {
        deferredPrompt.prompt();
        deferredPrompt = null;
        document.getElementById('pwa-prompt').style.display = 'none';
    }}
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    setTimeout(() => {
        if (!localStorage.getItem('pwa_installed')) {
            document.getElementById('pwa-prompt').style.display = 'block';
        }
    }, 30000);
});

// === LANGUAGE SWITCHER ===
const translations = {
    vi: { hero_title: 'MỨT GỪNG MINH ANH<br><span class="subtitle">ẤM BỤNG – GIẢM HO – QUÀ BIẾU SANG TRỌNG</span>', cta_order: '👉 ĐẶT MUA NGAY – GIAO TẬN NHÀ' },
    en: { hero_title: 'MINH ANH GINGER JAM<br><span class="subtitle">WARM STOMACH – REDUCE COUGH – ELEGANT GIFT</span>', cta_order: '👉 ORDER NOW – HOME DELIVERY' }
};
function changeLanguage(lang) {
    localStorage.setItem('preferred_language', lang);
    document.querySelectorAll('[data-i18n]').forEach(el => {
        const key = el.getAttribute('data-i18n');
        if (translations[lang][key]) { el.innerHTML = translations[lang][key]; }
    });
    document.documentElement.lang = lang;
}
const savedLang = localStorage.getItem('preferred_language') || 'vi';
changeLanguage(savedLang);
if(document.getElementById('language-switcher')) { document.getElementById('language-switcher').value = savedLang; }

// === FORM SUBMISSION ===
document.getElementById('order-form')?.addEventListener('submit', function(e) {
    e.preventDefault();
    
    // Update progress
    document.getElementById('step1').classList.add('completed');
    document.getElementById('step2').classList.add('active');
    document.getElementById('step3').classList.add('active');
    
    // Get form data
    const formData = new FormData(this);
    const data = Object.fromEntries(formData);
    
    // Send to backend (replace with your API)
    console.log('Order Data:', data);
    
    // Show success
    alert('✅ ĐẶT HÀNG THÀNH CÔNG!\n\nCảm ơn bạn đã tin tưởng Mứt Gừng Minh Anh.\nChúng tôi sẽ gọi xác nhận trong vòng 15 phút.\n\nSố đơn: #MA' + Date.now());
    
    // Redirect to thank you page
    window.location.href = '/thank-you.html';
});
// === SCROLL ANIMATIONS ===
const observerOptions = { threshold: 0.1 };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('animate-in');
        }
    });
}, observerOptions);
document.querySelectorAll('section').forEach(section => { observer.observe(section); });

// === CTA CLICK TRACKING ===
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function() {
        if (typeof trackCTAClick === 'function') {
            trackCTAClick(this.innerText);
        }
    });
});

// === CUSTOMER SEGMENTATION ===
const customerSegment = {
    tags: [],
    addTag: function(tag) {
        if (!this.tags.includes(tag)) {
            this.tags.push(tag);
            localStorage.setItem('customer_tags', JSON.stringify(this.tags));
        }
    },
    init: function() {
        const visitCount = parseInt(localStorage.getItem('visit_count') || '0') + 1;
        localStorage.setItem('visit_count', visitCount);
        if (visitCount >= 5) { this.addTag('high_intent_browser'); }
    }
};
customerSegment.init();

// === CART RECOVERY ===
const cartRecovery = {
    save: function(cart) {
        localStorage.setItem('abandoned_cart', JSON.stringify(cart));
    },
    markCompleted: function() {
        localStorage.setItem('cart_completed', 'true');
        localStorage.removeItem('abandoned_cart');
    }
};
document.getElementById('order-form')?.addEventListener('input', function() {
    cartRecovery.save({ items: [{ name: 'Mứt Gừng Minh Anh', quantity: 1, price: 129000 }], total: 129000 });});
document.getElementById('order-form')?.addEventListener('submit', function() {
    cartRecovery.markCompleted();
});

// === PERSONALIZATION ===
const personalizationEngine = {
    init: function() {
        const hour = new Date().getHours();
        const greeting = document.querySelector('.personalized-greeting');
        if (greeting) {
            if (hour < 12) greeting.innerText = 'Chào buổi sáng!';
            else if (hour < 18) greeting.innerText = 'Chào buổi chiều!';
            else greeting.innerText = 'Chào buổi tối!';
        }
    }
};
personalizationEngine.init();

// === ANALYTICS TRACKING ===
function trackCTAClick(buttonText) {
    if (typeof gtag !== 'undefined') {
        gtag('event', 'click', { event_category: 'CTA', event_label: buttonText });
    }
    if (typeof fbq !== 'undefined') {
        fbq('track', 'Lead', { content_name: buttonText });
    }
}

// === SERVICE WORKER REGISTRATION ===
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js')
            .then(reg => console.log('SW registered:', reg.scope))
            .catch(err => console.log('SW registration failed:', err));
    });
}

// === PERFORMANCE MONITORING ===
const monitoring = {
    trackWebVitals: function() {
        if ('PerformanceObserver' in window) {
            new PerformanceObserver((list) => {
                const entries = list.getEntries();
                const lastEntry = entries[entries.length - 1];
                console.log('LCP:', lastEntry.startTime);
            }).observe({ entryTypes: ['largest-contentful-paint'] });
        }
    }
};monitoring.trackWebVitals();

// === INITIALIZE ON LOAD ===
document.addEventListener('DOMContentLoaded', function() {
    console.log('Mứt Gừng Minh Anh - Landing Page Loaded');
});