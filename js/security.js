const formSecurity = {
    sanitizeInput: function(input) {
        const div = document.createElement('div');
        div.innerText = input;
        return div.innerHTML;
    },
    
    validatePhone: function(phone) {
        const regex = /^(0|\+84)[3|5|7|8|9][0-9]{8}$/;
        return regex.test(phone.replace(/\s/g, ''));
    },
    
    validateEmail: function(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    },
    
    rateLimit: {
        attempts: 0,
        lastAttempt: 0,
        maxAttempts: 5,
        timeWindow: 300000,
        check: function() {
            const now = Date.now();
            if (now - this.lastAttempt > this.timeWindow) { this.attempts = 0; }
            this.lastAttempt = now;
            this.attempts++;
            if (this.attempts > this.maxAttempts) {
                alert('Quá nhiều lần thử. Vui lòng đợi 5 phút.');
                return false;
            }
            return true;
        }
    },
    
    generateCSRFToken: function() {
        const token = localStorage.getItem('csrf_token');
        if (!token) {
            const newToken = Array(32).fill(0).map(() => Math.random().toString(36)[2]).join('');
            localStorage.setItem('csrf_token', newToken);
            return newToken;
        }
        return token;
    },
    
    validateForm: function(form) {
        const phone = form.querySelector('input[type="tel"]')?.value;
        const email = form.querySelector('input[type="email"]')?.value;
        const name = form.querySelector('input[type="text"]')?.value;
        
        if (!this.rateLimit.check()) { return false; }
        if (name && name.length < 2) { alert('Vui lòng nhập họ tên hợp lệ'); return false; }
        if (phone && !this.validatePhone(phone)) { alert('Vui lòng nhập số điện thoại hợp lệ (10 số)'); return false; }
        if (email && !this.validateEmail(email)) { alert('Vui lòng nhập email hợp lệ'); return false; }
        
        form.querySelectorAll('input, textarea').forEach(input => {
            input.value = this.sanitizeInput(input.value);
        });
        
        const csrfInput = document.createElement('input');
        csrfInput.type = 'hidden';
        csrfInput.name = 'csrf_token';
        csrfInput.value = this.generateCSRFToken();
        form.appendChild(csrfInput);
        
        return true;
    }
};

document.querySelectorAll('form').forEach(form => {
    form.addEventListener('submit', function(e) {
        if (!formSecurity.validateForm(this)) { e.preventDefault(); }
    });
});