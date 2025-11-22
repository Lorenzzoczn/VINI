// ===================================
// SMOOTH SCROLL
// ===================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ===================================
// FORM HANDLING
// ===================================
const contactForm = document.getElementById('contactForm');

if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = {
            nome: document.getElementById('nome').value,
            email: document.getElementById('email').value,
            telefone: document.getElementById('telefone').value,
            empresa: document.getElementById('empresa').value,
            desafio: document.getElementById('desafio').value
        };
        
        // Here you would typically send the data to your backend
        console.log('Form submitted:', formData);
        
        // Show success message
        showSuccessMessage();
        
        // Reset form
        contactForm.reset();
    });
}

function showSuccessMessage() {
    const formWrapper = document.querySelector('.contato-form-wrapper');
    const originalContent = formWrapper.innerHTML;
    
    formWrapper.innerHTML = `
        <div style="text-align: center; padding: 60px 20px;">
            <svg width="80" height="80" viewBox="0 0 80 80" fill="none" style="margin: 0 auto 30px;">
                <circle cx="40" cy="40" r="38" stroke="#C9A961" stroke-width="4"/>
                <path d="M25 40L35 50L55 30" stroke="#C9A961" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <h3 style="color: var(--primary-navy); font-size: 1.75rem; margin-bottom: 15px;">Mensagem Enviada com Sucesso!</h3>
            <p style="color: var(--medium-gray); font-size: 1.125rem; margin-bottom: 30px;">
                Obrigado pelo seu interesse. Entraremos em contato em breve para agendar sua avaliação estratégica.
            </p>
            <button onclick="location.reload()" class="cta-button cta-primary">
                <span>Voltar ao Início</span>
            </button>
        </div>
    `;
    
    // Scroll to success message
    formWrapper.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

// ===================================
// PHONE MASK
// ===================================
const phoneInput = document.getElementById('telefone');

if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
        let value = e.target.value.replace(/\D/g, '');
        
        if (value.length <= 11) {
            if (value.length <= 10) {
                value = value.replace(/(\d{2})(\d{4})(\d{0,4})/, '($1) $2-$3');
            } else {
                value = value.replace(/(\d{2})(\d{5})(\d{0,4})/, '($1) $2-$3');
            }
        }
        
        e.target.value = value;
    });
}

// ===================================
// SCROLL ANIMATIONS
// ===================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function(entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for animation
document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.expertise-card, .diferencial-point, .credibility-item');
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
});

// ===================================
// NAVBAR SCROLL EFFECT (if you add a fixed navbar later)
// ===================================
let lastScroll = 0;

window.addEventListener('scroll', function() {
    const currentScroll = window.pageYOffset;
    
    // Add shadow to navbar on scroll (if navbar exists)
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        if (currentScroll > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }
    
    lastScroll = currentScroll;
});

// ===================================
// FORM VALIDATION
// ===================================
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
}

function validatePhone(phone) {
    const cleaned = phone.replace(/\D/g, '');
    return cleaned.length >= 10;
}

if (contactForm) {
    const emailInput = document.getElementById('email');
    const phoneInputValidation = document.getElementById('telefone');
    
    emailInput.addEventListener('blur', function() {
        if (this.value && !validateEmail(this.value)) {
            this.style.borderColor = '#ef4444';
        } else {
            this.style.borderColor = '#e5e7eb';
        }
    });
    
    phoneInputValidation.addEventListener('blur', function() {
        if (this.value && !validatePhone(this.value)) {
            this.style.borderColor = '#ef4444';
        } else {
            this.style.borderColor = '#e5e7eb';
        }
    });
}

// ===================================
// ANALYTICS TRACKING (placeholder)
// ===================================
function trackEvent(category, action, label) {
    // Integrate with Google Analytics or other analytics platform
    console.log('Event tracked:', { category, action, label });
    
    // Example for Google Analytics:
    // if (typeof gtag !== 'undefined') {
    //     gtag('event', action, {
    //         'event_category': category,
    //         'event_label': label
    //     });
    // }
}

// Track CTA clicks
document.querySelectorAll('.cta-button').forEach(button => {
    button.addEventListener('click', function() {
        const buttonText = this.querySelector('span').textContent;
        trackEvent('CTA', 'click', buttonText);
    });
});

// Track form submission
if (contactForm) {
    contactForm.addEventListener('submit', function() {
        trackEvent('Form', 'submit', 'Contact Form');
    });
}

// ===================================
// WHATSAPP INTEGRATION (optional)
// ===================================
function sendWhatsApp(phone, message) {
    const encodedMessage = encodeURIComponent(message);
    const whatsappURL = `https://wa.me/${phone}?text=${encodedMessage}`;
    window.open(whatsappURL, '_blank');
}

// Example usage - you can add a WhatsApp button if needed
// const whatsappButton = document.getElementById('whatsapp-button');
// if (whatsappButton) {
//     whatsappButton.addEventListener('click', function() {
//         const message = 'Olá! Gostaria de agendar uma avaliação estratégica.';
//         sendWhatsApp('5511999999999', message);
//     });
// }
