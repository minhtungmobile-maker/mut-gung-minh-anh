/ === FACEBOOK PIXEL ===
!function(f,b,e,v,n,t,s) {
    if(f.fbq)return;n=f.fbq=function(){n.callMethod? n.callMethod.apply(n,arguments):n.queue.push(arguments)};
    if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
    n.queue=[];t=b.createElement(e);t.async=!0;
    t.src=v;s=b.getElementsByTagName(e)[0];
    s.parentNode.insertBefore(t,s)
}(window, document,'script','https://connect.facebook.net/en_US/fbevents.js');

// Replace with your actual Pixel ID
fbq('init', 'YOUR_PIXEL_ID');
fbq('track', 'PageView');

// === GOOGLE ANALYTICS 4 ===
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-XXXXXXXXXX');

// === ENHANCED E-COMMERCE ===
gtag('event', 'view_item', {
    'currency': 'VND',
    'value': 129000,
    'items': [{
        'item_id': 'MA-GINGER-001',
        'item_name': 'Mứt Gừng Minh Anh',
        'category': 'Thực phẩm',
        'brand': 'Minh Anh',
        'price': 129000
    }]
});

// === TRACK PURCHASE ===
function trackPurchase(orderId, value) {
    gtag('event', 'purchase', {
        'transaction_id': orderId,
        'value': value,
        'currency': 'VND'
    });
    fbq('track', 'Purchase', {
        'content_ids': ['MA-GINGER-001'],
        'content_type': 'product',
        'value': value,
        'currency': 'VND'
    });
}

// === TRACK LEAD ===
function trackLead(source) {
    fbq('track', 'Lead', { source: source });
    gtag('event', 'generate_lead', { event_category: 'Conversion' });
}
