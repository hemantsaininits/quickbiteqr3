// DOM Elements
const nav = document.getElementById('nav');
const waitlistForm = document.getElementById('waitlist-form');
const toast = document.getElementById('toast');
const simulateOrderBtn = document.getElementById('simulate-order');
const ordersList = document.getElementById('orders-list');
const phoneMockup = document.getElementById('phone-mockup');

// Sticky Nav on Scroll
function handleScroll() {
    if (window.scrollY > 20) {
        nav.classList.add('scrolled');
    } else {
        nav.classList.remove('scrolled');
    }
}

// Form Validation and Submission
function validateForm(formData) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const phoneRegex = /^\d{10}$/;
    
    if (!formData.get('restaurant-name') || !formData.get('owner-name') || 
        !formData.get('email') || !formData.get('phone') || !formData.get('city')) {
        return 'All required fields must be filled out';
    }
    
    if (!emailRegex.test(formData.get('email'))) {
        return 'Please enter a valid email address';
    }
    
    // Remove any non-digit characters from phone
    const cleanPhone = formData.get('phone').replace(/\D/g, '');
    if (!phoneRegex.test(cleanPhone)) {
        return 'Please enter a valid 10-digit phone number';
    }
    
    // Honeypot check
    if (formData.get('website')) {
        return 'Invalid submission';
    }
    
    return null;
}

function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = new FormData(waitlistForm);
    const error = validateForm(formData);
    
    if (error) {
        alert(error);
        return;
    }
    
    // Simulate network request
    const submitBtn = waitlistForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    submitBtn.textContent = 'Submitting...';
    submitBtn.disabled = true;
    
    setTimeout(() => {
        // Show success toast
        toast.classList.add('visible');
        
        // Reset form
        waitlistForm.reset();
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Hide toast after 5 seconds
        setTimeout(() => {
            toast.classList.remove('visible');
        }, 5000);
    }, 2000);
}

// Simulate Order Functionality
function simulateOrder() {
    const newOrder = document.createElement('div');
    newOrder.className = 'order-item';
    newOrder.innerHTML = `
        <div>
            <h5 style="margin: 0;">Table ${Math.floor(Math.random() * 10) + 1} • ${Math.floor(Math.random() * 6) + 1} guests</h5>
            <p style="margin: 0; font-size: var(--fs-sm);">${getRandomOrder()}</p>
        </div>
        <span style="background: var(--accent-500); color: white; padding: var(--space-1) var(--space-2); border-radius: var(--r-sm); font-size: var(--fs-sm);">New</span>
    `;
    
    // Add with animation
    newOrder.style.opacity = '0';
    newOrder.style.transform = 'translateY(20px)';
    ordersList.prepend(newOrder);
    
    // Trigger animation
    setTimeout(() => {
        newOrder.style.transition = 'all 0.3s ease';
        newOrder.style.opacity = '1';
        newOrder.style.transform = 'translateY(0)';
    }, 10);
    
    // Update order count in stats
    const orderCount = document.querySelector('.stat:first-child span:last-child');
    orderCount.textContent = parseInt(orderCount.textContent) + 1;
}

function getRandomOrder() {
    const appetizers = ['Mozzarella Sticks', 'Onion Rings', 'Garlic Bread', 'Salad'];
    const mains = ['Gourmet Burger', 'Bacon Cheeseburger', 'Veggie Burger', 'Chicken Sandwich', 'Margherita Pizza', 'Pepperoni Pizza'];
    const sides = ['Fries', 'Sweet Potato Fries', 'Side Salad', 'Coleslaw'];
    const drinks = ['Soda', 'Iced Tea', 'Lemonade', 'Water'];
    
    const numItems = Math.floor(Math.random() * 3) + 1;
    const orderItems = [];
    
    // Add a main
    orderItems.push(mains[Math.floor(Math.random() * mains.length)]);
    
    // Possibly add an appetizer
    if (Math.random() > 0.5) {
        orderItems.push(appetizers[Math.floor(Math.random() * appetizers.length)]);
    }
    
    // Possibly add a side
    if (Math.random() > 0.5) {
        orderItems.push(sides[Math.floor(Math.random() * sides.length)]);
    }
    
    // Add drinks
    const numDrinks = Math.floor(Math.random() * 3) + 1;
    orderItems.push(`${numDrinks} ${drinks[Math.floor(Math.random() * drinks.length)]}${numDrinks > 1 ? 's' : ''}`);
    
    return orderItems.slice(0, 3).join(', ');
}

// Phone Mockup Parallax Effect
function handleMouseMove(e) {
    if (window.innerWidth < 1024) return; // Only on desktop
    
    const { left, top, width, height } = phoneMockup.getBoundingClientRect();
    const centerX = left + width / 2;
    const centerY = top + height / 2;
    const mouseX = e.clientX;
    const mouseY = e.clientY;
    
    const rotateX = (mouseY - centerY) / 25;
    const rotateY = (centerX - mouseX) / 25;
    
    phoneMockup.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
}

function handleMouseLeave() {
    phoneMockup.style.transform = 'perspective(1000px) rotateX(0) rotateY(0)';
}

// Scroll Animation with Intersection Observer
function initScrollAnimations() {
    const animatedElements = document.querySelectorAll('.feature-card, .timeline-step, .menu-feature, .benefit-item');
    
    if (!('IntersectionObserver' in window)) {
        // Fallback for browsers without IntersectionObserver
        animatedElements.forEach(el => {
            el.classList.add('fade-in-up');
        });
        return;
    }
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    animatedElements.forEach(el => {
        observer.observe(el);
    });
}

// Initialize everything
function init() {
    initScrollAnimations();
    
    // Event Listeners
    window.addEventListener('scroll', handleScroll);
    
    waitlistForm.addEventListener('submit', handleFormSubmit);
    
    simulateOrderBtn.addEventListener('click', simulateOrder);
    
    // Only add parallax effect on desktop
    if (window.innerWidth >= 1024) {
        window.addEventListener('mousemove', handleMouseMove);
        phoneMockup.addEventListener('mouseleave', handleMouseLeave);
    }
    
    // Initialize scroll position for nav
    handleScroll();
}

// Run initialization when DOM is loaded
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}