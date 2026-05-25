// Initialize AOS Animation
document.addEventListener('DOMContentLoaded', function() {
    AOS.init({
        duration: 800,
        easing: 'ease-in-out',
        once: true,
        offset: 100
    });
});

// Sticky Navigation
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('sticky');
    } else {
        navbar.classList.remove('sticky');
    }
});

// Mobile Menu Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');
const navBarIcon = document.querySelector('.hamburger i');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    if (navLinks.classList.contains('active')) {
        navBarIcon.classList.remove('fa-bars');
        navBarIcon.classList.add('fa-xmark');
    } else {
        navBarIcon.classList.remove('fa-xmark');
        navBarIcon.classList.add('fa-bars');
    }
});

// Close mobile menu when link is clicked
const links = document.querySelectorAll('.nav-links li a');
links.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        navBarIcon.classList.remove('fa-xmark');
        navBarIcon.classList.add('fa-bars');
    });
});

// Dark Mode Toggle
const themeToggle = document.getElementById('theme-toggle');
const themeIcon = document.querySelector('#theme-toggle i');

const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
}

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const targetTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', targetTheme);
    localStorage.setItem('theme', targetTheme);
    updateThemeIcon(targetTheme);
});

function updateThemeIcon(theme) {
    if (theme === 'dark') {
        themeIcon.classList.remove('fa-moon');
        themeIcon.classList.add('fa-sun');
    } else {
        themeIcon.classList.remove('fa-sun');
        themeIcon.classList.add('fa-moon');
    }
}

// Destinations Slider functionality
const slider = document.querySelector('.destinations-slider');
const prevBtn = document.querySelector('.prev-btn');
const nextBtn = document.querySelector('.next-btn');

const getScrollAmount = () => {
    const cardContent = document.querySelector('.dest-card');
    if(cardContent) {
        return cardContent.offsetWidth + 20;
    }
    return 320;
};

if (prevBtn && nextBtn && slider) {
    nextBtn.addEventListener('click', () => {
        slider.scrollBy({ left: getScrollAmount(), behavior: 'smooth' });
    });
    prevBtn.addEventListener('click', () => {
        slider.scrollBy({ left: -getScrollAmount(), behavior: 'smooth' });
    });
}

// Load Data from Admin (localStorage)
const storedData = localStorage.getItem('tvmData');
if (storedData) {
    const data = JSON.parse(storedData);
    
    // Update Stats Targets
    const statTravelers = document.getElementById('stat-val-travelers');
    if (statTravelers) statTravelers.setAttribute('data-target', data.stats.travelers);
    const statPackages = document.getElementById('stat-val-packages');
    if (statPackages) statPackages.setAttribute('data-target', data.stats.packages);
    const statDestinations = document.getElementById('stat-val-destinations');
    if (statDestinations) statDestinations.setAttribute('data-target', data.stats.destinations);
    const statYears = document.getElementById('stat-val-years');
    if (statYears) statYears.setAttribute('data-target', data.stats.years);

    // Update Packages
    const packagesContainer = document.getElementById('packages-container');
    if (packagesContainer) {
        packagesContainer.innerHTML = '';
        data.packages.forEach((pkg, index) => {
            const delay = (index + 1) * 100;
            const popularHtml = pkg.popular ? '<div class="badge">Most Popular</div>' : '';
            const popularClass = pkg.popular ? ' popular' : '';
            const featuresHtml = pkg.features.map(f => `<li><i class="fa-solid fa-check"></i> ${f}</li>`).join('');
            
            packagesContainer.innerHTML += `
                <div class="package-card glass" data-aos="fade-up" data-aos-delay="${delay}">
                    <div class="pkg-header${popularClass}">
                        ${popularHtml}
                        <h3>${pkg.title}</h3>
                        <span class="price">${pkg.price}</span>
                    </div>
                    <div class="pkg-body">
                        <p class="duration"><i class="fa-regular fa-clock"></i> ${pkg.duration}</p>
                        <ul class="features">
                            ${featuresHtml}
                        </ul>
                        <button class="btn ${pkg.popular ? 'btn-primary' : 'btn-outline'} w-100">Book Now</button>
                    </div>
                </div>
            `;
        });
    }

    // Update Testimonials
    const testimonialsContainer = document.getElementById('testimonials-container');
    if (testimonialsContainer) {
        testimonialsContainer.innerHTML = '';
        data.testimonials.forEach((test, index) => {
            const delay = (index + 1) * 100;
            const fullStars = '<i class="fa-solid fa-star"></i>'.repeat(Math.floor(test.rating));
            const emptyStars = '<i class="fa-regular fa-star"></i>'.repeat(5 - Math.ceil(test.rating));
            const halfStar = (test.rating % 1 !== 0) ? '<i class="fa-solid fa-star-half-stroke"></i>' : '';
            const ratingHtml = fullStars + halfStar + emptyStars;

            testimonialsContainer.innerHTML += `
                <div class="testimonial-card glass" data-aos="fade-up" data-aos-delay="${delay}">
                    <div class="rating">
                        ${ratingHtml}
                    </div>
                    <p>"${test.text}"</p>
                    <div class="user">
                        <img src="${test.image}" alt="${test.name}">
                        <div class="user-info">
                            <h4>${test.name}</h4>
                            <span>${test.location}</span>
                        </div>
                    </div>
                </div>
            `;
        });
    }
}

// Stats Counter Animation
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

function animateStats() {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const counter = setInterval(() => {
            current += step;
            if (current >= target) {
                stat.textContent = target.toLocaleString() + '+';
                clearInterval(counter);
            } else {
                stat.textContent = Math.floor(current).toLocaleString() + '+';
            }
        }, 16);
    });
}

// Intersection Observer for Stats
const statsSection = document.querySelector('.stats-section');
if (statsSection) {
    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !statsAnimated) {
                statsAnimated = true;
                animateStats();
            }
        });
    }, { threshold: 0.3 });
    statsObserver.observe(statsSection);
}

// Scroll to Top Button
const scrollTopBtn = document.getElementById('scroll-top');
if (scrollTopBtn) {
    window.addEventListener('scroll', () => {
        if (window.scrollY > 400) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    });
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
}

// Newsletter Form
const newsletterForm = document.getElementById('newsletter-form');
if (newsletterForm) {
    newsletterForm.addEventListener('submit', function(e) {
        e.preventDefault();
        const emailInput = this.querySelector('input[type="email"]');
        const btn = this.querySelector('button');
        const originalText = btn.textContent;
        btn.textContent = 'Subscribing...';
        btn.disabled = true;
        setTimeout(() => {
            btn.textContent = '✓ Subscribed!';
            emailInput.value = '';
            setTimeout(() => {
                btn.textContent = originalText;
                btn.disabled = false;
            }, 2000);
        }, 1000);
    });
}

// Booking Form Validation
const bookingForm = document.getElementById('booking-form');
const formMessage = document.getElementById('form-message');

if (bookingForm) {
    bookingForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const destination = document.getElementById('destination').value;
        const date = document.getElementById('date').value;
        
        if (!name || !email || !phone || !destination || !date) {
            showMessage('Please fill in all fields.', 'error');
            return;
        }

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            showMessage('Please enter a valid email address.', 'error');
            return;
        }

        const phoneRegex = /^\d{10}$/;
        if (!phoneRegex.test(phone.replace(/[- ]/g, ''))) {
            showMessage('Please enter a valid 10-digit phone number.', 'error');
            return;
        }
        
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            showMessage('Please select a future date for your trip.', 'error');
            return;
        }

        const submitBtn = this.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = 'Processing...';
        submitBtn.disabled = true;

        setTimeout(() => {
            showMessage(`Thank you, ${name}! Your request for ${destination} has been submitted successfully.`, 'success');
            bookingForm.reset();
            submitBtn.textContent = originalText;
            submitBtn.disabled = false;
        }, 1500);
    });
}

function showMessage(msg, type) {
    if (formMessage) {
        formMessage.textContent = msg;
        formMessage.className = `form-message ${type}`;
        if (type === 'success') {
            setTimeout(() => {
                formMessage.textContent = '';
                formMessage.className = 'form-message';
            }, 5000);
        }
    }
}

// Active nav link highlight on scroll
const sections = document.querySelectorAll('section[id]');
window.addEventListener('scroll', () => {
    const scrollY = window.scrollY + 200;
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.offsetHeight;
        const sectionId = section.getAttribute('id');
        const navLink = document.querySelector(`.nav-links a[href="#${sectionId}"]`);
        if (navLink) {
            if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                navLink.style.color = 'var(--primary-color)';
            } else {
                navLink.style.color = '';
            }
        }
    });
});
