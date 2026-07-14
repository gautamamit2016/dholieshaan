// =============================================
// Mobile Navigation Toggle
// =============================================
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');
const navLinks = document.querySelectorAll('.nav-link');

// Toggle mobile menu
hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    });
});

// Close mobile menu when clicking outside
document.addEventListener('click', (e) => {
    if (!hamburger.contains(e.target) && !navMenu.contains(e.target)) {
        hamburger.classList.remove('active');
        navMenu.classList.remove('active');
    }
});

// =============================================
// Sticky Navigation
// =============================================
const navbar = document.querySelector('.navbar');
let lastScroll = 0;

window.addEventListener('scroll', () => {
    const currentScroll = window.pageYOffset;
    
    // Add shadow when scrolled
    if (currentScroll > 50) {
        navbar.style.boxShadow = '0 4px 20px rgba(0, 0, 0, 0.2)';
    } else {
        navbar.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }
    
    lastScroll = currentScroll;
});

// =============================================
// Smooth Scrolling for Anchor Links
// =============================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        
        if (target) {
            const offsetTop = target.offsetTop - 80; // Account for fixed navbar
            window.scrollTo({
                top: offsetTop,
                behavior: 'smooth'
            });
        }
    });
});

// =============================================
// Active Navigation Link on Scroll
// =============================================
const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navItems.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// =============================================
// Scroll Reveal Animation
// =============================================
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe elements for scroll animation
const animateOnScroll = document.querySelectorAll('.service-card, .testimonial-card, .feature-item, .gallery-item, .contact-item');
animateOnScroll.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// =============================================
// Contact Form Handling
// =============================================
const contactForm = document.getElementById('contactForm');

contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Get form data
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        eventType: document.getElementById('event-type').value,
        date: document.getElementById('date').value,
        message: document.getElementById('message').value
    };
    
    // Create mailto link with form data
    const subject = encodeURIComponent(`Booking Request - ${formData.eventType}`);
    const body = encodeURIComponent(
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Phone: ${formData.phone}\n` +
        `Event Type: ${formData.eventType}\n` +
        `Event Date: ${formData.date}\n\n` +
        `Message:\n${formData.message}`
    );
    
    // Open email client
    window.location.href = `mailto:gautameshaan2@gmail.com?subject=${subject}&body=${body}`;
    
    // Show confirmation message
    showMessage('Thank you for your inquiry! Your email client will open shortly.');
    
    // Reset form
    contactForm.reset();
});

// =============================================
// Show Message Function
// =============================================
function showMessage(message) {
    // Create message element
    const messageDiv = document.createElement('div');
    messageDiv.textContent = message;
    messageDiv.style.cssText = `
        position: fixed;
        top: 100px;
        left: 50%;
        transform: translateX(-50%);
        background: linear-gradient(135deg, #ff6b35, #f7931e);
        color: white;
        padding: 1.5rem 2.5rem;
        border-radius: 50px;
        box-shadow: 0 10px 30px rgba(255, 107, 53, 0.3);
        z-index: 9999;
        font-weight: 600;
        animation: slideDown 0.5s ease;
    `;
    
    document.body.appendChild(messageDiv);
    
    // Remove message after 4 seconds
    setTimeout(() => {
        messageDiv.style.animation = 'slideUp 0.5s ease';
        setTimeout(() => {
            document.body.removeChild(messageDiv);
        }, 500);
    }, 4000);
}

// Add animations for message
const style = document.createElement('style');
style.textContent = `
    @keyframes slideDown {
        from {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
        to {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
    }
    
    @keyframes slideUp {
        from {
            opacity: 1;
            transform: translateX(-50%) translateY(0);
        }
        to {
            opacity: 0;
            transform: translateX(-50%) translateY(-20px);
        }
    }
`;
document.head.appendChild(style);

// =============================================
// Image Placeholder Click Handler
// =============================================
const imagePlaceholders = document.querySelectorAll('.image-placeholder');
imagePlaceholders.forEach(placeholder => {
    placeholder.addEventListener('click', () => {
        showMessage('To add your images, replace these placeholders with your actual photos from Instagram or your events!');
    });
});

// =============================================
// Scroll to Top Button (Optional Enhancement)
// =============================================
// Create scroll to top button
const scrollTopBtn = document.createElement('button');
scrollTopBtn.innerHTML = '<i class="fas fa-arrow-up"></i>';
scrollTopBtn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 50px;
    height: 50px;
    background: linear-gradient(135deg, #ff6b35, #f7931e);
    color: white;
    border: none;
    border-radius: 50%;
    font-size: 1.2rem;
    cursor: pointer;
    opacity: 0;
    visibility: hidden;
    transition: all 0.3s ease;
    z-index: 999;
    box-shadow: 0 5px 15px rgba(255, 107, 53, 0.3);
`;
document.body.appendChild(scrollTopBtn);

// Show/hide scroll to top button
window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
        scrollTopBtn.style.opacity = '1';
        scrollTopBtn.style.visibility = 'visible';
    } else {
        scrollTopBtn.style.opacity = '0';
        scrollTopBtn.style.visibility = 'hidden';
    }
});

// Scroll to top on click
scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Hover effect for scroll to top button
scrollTopBtn.addEventListener('mouseenter', () => {
    scrollTopBtn.style.transform = 'translateY(-5px)';
    scrollTopBtn.style.boxShadow = '0 10px 25px rgba(255, 107, 53, 0.4)';
});

scrollTopBtn.addEventListener('mouseleave', () => {
    scrollTopBtn.style.transform = 'translateY(0)';
    scrollTopBtn.style.boxShadow = '0 5px 15px rgba(255, 107, 53, 0.3)';
});

// =============================================
// Testimonials Read More (Optional Enhancement)
// =============================================
const testimonialTexts = document.querySelectorAll('.testimonial-text');
testimonialTexts.forEach(text => {
    const fullText = text.textContent;
    
    // Only truncate if text is longer than 200 characters
    if (fullText.length > 200) {
        const shortText = fullText.substring(0, 200) + '...';
        text.textContent = shortText;
        
        // Create read more button
        const readMoreBtn = document.createElement('button');
        readMoreBtn.textContent = 'Read More';
        readMoreBtn.style.cssText = `
            background: none;
            border: none;
            color: #ff6b35;
            cursor: pointer;
            font-weight: 600;
            margin-left: 5px;
            padding: 0;
        `;
        
        text.appendChild(readMoreBtn);
        
        let isExpanded = false;
        
        readMoreBtn.addEventListener('click', () => {
            if (isExpanded) {
                text.innerHTML = shortText;
                const newReadMoreBtn = readMoreBtn.cloneNode(true);
                text.appendChild(newReadMoreBtn);
                newReadMoreBtn.addEventListener('click', arguments.callee);
                newReadMoreBtn.textContent = 'Read More';
                isExpanded = false;
            } else {
                text.innerHTML = fullText;
                const readLessBtn = document.createElement('button');
                readLessBtn.textContent = ' Read Less';
                readLessBtn.style.cssText = readMoreBtn.style.cssText;
                text.appendChild(readLessBtn);
                readLessBtn.addEventListener('click', arguments.callee);
                isExpanded = true;
            }
        });
    }
});

// =============================================
// Form Validation Enhancement
// =============================================
const formInputs = document.querySelectorAll('.contact-form input, .contact-form select, .contact-form textarea');

formInputs.forEach(input => {
    input.addEventListener('blur', () => {
        if (input.value.trim() === '' && input.hasAttribute('required')) {
            input.style.borderColor = '#c41e3a';
        } else {
            input.style.borderColor = '#ddd';
        }
    });
    
    input.addEventListener('focus', () => {
        input.style.borderColor = '#ff6b35';
    });
});

// =============================================
// Gallery Lightbox (Simple Version)
// =============================================
const galleryItems = document.querySelectorAll('.gallery-item');

galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        // This is a placeholder for when real images are added
        showMessage('Gallery feature ready! Add your photos to enable full-size preview.');
    });
});

// =============================================
// Initialize Everything on Page Load
// =============================================
window.addEventListener('load', () => {
    // Add loaded class to body for any CSS transitions
    document.body.classList.add('loaded');
    
    // Set current year in footer
    const currentYear = new Date().getFullYear();
    const footerYear = document.querySelector('.footer-bottom p');
    if (footerYear) {
        footerYear.textContent = `© ${currentYear} Dholi Eshaan. All rights reserved.`;
    }
    
    // Log success message
    console.log('🥁 Dholi Eshaan website loaded successfully!');
});

// =============================================
// Performance: Lazy Loading for Images (when added)
// =============================================
if ('loading' in HTMLImageElement.prototype) {
    const images = document.querySelectorAll('img[loading="lazy"]');
    images.forEach(img => {
        img.src = img.dataset.src;
    });
} else {
    // Fallback for browsers that don't support lazy loading
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/lazysizes/5.3.2/lazysizes.min.js';
    document.body.appendChild(script);
}
