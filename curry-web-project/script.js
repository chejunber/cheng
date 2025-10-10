// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        
        // Animate hamburger
        hamburger.classList.toggle('active');
    });
}

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 70,
                behavior: 'smooth'
            });
            
            // Close mobile menu if open
            navLinks.classList.remove('active');
        }
    });
});

// Add active class to navigation links based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-links a');
    
    let current = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        
        if (pageYOffset >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Gallery image click effect
const galleryItems = document.querySelectorAll('.gallery-item');
galleryItems.forEach(item => {
    item.addEventListener('click', () => {
        item.style.transform = 'scale(0.95)';
        setTimeout(() => {
            item.style.transform = '';
        }, 300);
    });
});

// Counter animation for stats section
const statItems = document.querySelectorAll('.stat-number');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const stat = entry.target;
            const targetValue = parseFloat(stat.textContent);
            let count = 0;
            const duration = 2000; // ms
            const increment = targetValue / (duration / 16); // 16ms per frame ~ 60fps
            
            const updateCount = () => {
                count += increment;
                if (count < targetValue) {
                    if (stat.textContent.includes('%')) {
                        stat.textContent = `${Math.min(count, targetValue).toFixed(1)}%`;
                    } else {
                        stat.textContent = Math.floor(Math.min(count, targetValue));
                    }
                    requestAnimationFrame(updateCount);
                } else {
                    if (stat.textContent.includes('%')) {
                        stat.textContent = `${targetValue.toFixed(1)}%`;
                    } else {
                        stat.textContent = Math.floor(targetValue);
                    }
                }
            };
            
            updateCount();
            observer.unobserve(stat);
        }
    });
}, { threshold: 0.5 });

statItems.forEach(item => {
    observer.observe(item);
});

// Add hover effect to skill cards
const skillCards = document.querySelectorAll('.skill-card');
skillCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.boxShadow = '0 10px 25px rgba(0, 0, 0, 0.15)';
    });
    
    card.addEventListener('mouseleave', () => {
        card.style.boxShadow = '0 5px 15px rgba(0, 0, 0, 0.1)';
    });
});

// Add a simple animation when the page loads
window.addEventListener('load', () => {
    const elements = document.querySelectorAll('.skill-card, .comparison-card, .stat-item, .gallery-item');
    
    elements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, 150 * index);
    });
});

// Initialize elements with initial styles for animation
document.querySelectorAll('.skill-card, .comparison-card, .stat-item, .gallery-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(20px)';
    el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});