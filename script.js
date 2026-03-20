// ============ Smooth Scrolling ============
function scrollToSection(sectionId) {
    const element = document.getElementById(sectionId);
    if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
    }
}

// Add click event listeners to nav links
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const sectionId = link.getAttribute('href').substring(1);
        scrollToSection(sectionId);
    });
});

// ============ Form Handling ============
function submitForm() {
    const nameInput = document.getElementById('nameInput');
    const emailInput = document.getElementById('emailInput');
    const messageInput = document.getElementById('messageInput');
    const formMessage = document.getElementById('formMessage');

    // Validation
    if (!nameInput.value.trim()) {
        showMessage('Please enter your name', 'error', formMessage);
        return;
    }

    if (!emailInput.value.trim()) {
        showMessage('Please enter your email', 'error', formMessage);
        return;
    }

    if (!isValidEmail(emailInput.value)) {
        showMessage('Please enter a valid email', 'error', formMessage);
        return;
    }

    if (!messageInput.value.trim()) {
        showMessage('Please enter your message', 'error', formMessage);
        return;
    }

    // Simulate form submission
    console.log({
        name: nameInput.value,
        email: emailInput.value,
        message: messageInput.value
    });

    // Show success message
    showMessage('✓ Message sent successfully! I will get back to you soon.', 'success', formMessage);

    // Clear form
    nameInput.value = '';
    emailInput.value = '';
    messageInput.value = '';

    // Clear message after 3 seconds
    setTimeout(() => {
        formMessage.textContent = '';
        formMessage.className = '';
    }, 3000);
}

function showMessage(message, type, element) {
    element.textContent = message;
    element.className = 'form-message ' + type;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// ============ Allow Enter Key in Form ============
document.addEventListener('DOMContentLoaded', () => {
    const emailInput = document.getElementById('emailInput');
    const messageInput = document.getElementById('messageInput');

    if (messageInput) {
        messageInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter' && e.ctrlKey) {
                submitForm();
            }
        });
    }

    if (emailInput) {
        emailInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                messageInput.focus();
            }
        });
    }
});

// ============ Active Nav Link ============
window.addEventListener('scroll', () => {
    let current = '';
    
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= sectionTop - 200) {
            current = section.getAttribute('id');
        }
    });

    document.querySelectorAll('.nav-link').forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === '#' + current) {
            link.classList.add('active');
        }
    });
});

// ============ Add Animation on Scroll ============
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animation = 'slideInLeft 0.8s ease forwards';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe skill categories and achievement cards
document.querySelectorAll('.skill-category, .achievement-card').forEach(el => {
    el.style.opacity = '0';
    observer.observe(el);
});

// ============ Photo URL Update Handler ============
document.addEventListener('DOMContentLoaded', () => {
    const profileImg = document.getElementById('profileImg');
    if (profileImg) {
        profileImg.addEventListener('error', () => {
            profileImg.style.display = 'none';
        });
    }
});

// ============ Mobile Menu Toggle (for future enhancement) ============
function toggleMobileMenu() {
    const navMenu = document.querySelector('.nav-menu');
    if (navMenu) {
        navMenu.classList.toggle('active');
    }
}