document.addEventListener('DOMContentLoaded', () => {
    // Scroll reveal observer
    const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                obs.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // Header scroll effect
    const header = document.querySelector('header');
    window.addEventListener('scroll', () => {
        header.classList.toggle('scrolled', window.scrollY > 20);
    });

    // Mobile nav toggle
    const mobileToggle = document.querySelector('.mobile-nav-toggle');
    const navUl = document.querySelector('nav ul');
    if (mobileToggle && navUl) {
        mobileToggle.addEventListener('click', () => {
            const isOpen = navUl.style.display === 'flex';
            navUl.style.display = isOpen ? 'none' : 'flex';
            navUl.style.flexDirection = 'column';
            navUl.style.position = 'absolute';
            navUl.style.top = '100%';
            navUl.style.left = '0';
            navUl.style.right = '0';
            navUl.style.background = 'white';
            navUl.style.padding = '1.5rem';
            navUl.style.boxShadow = '0 10px 20px rgba(0,0,0,0.1)';
            navUl.style.gap = '1rem';
            if (isOpen) navUl.removeAttribute('style');
        });
    }

    // FAQ Accordion
    document.querySelectorAll('.faq-item').forEach(item => {
        item.addEventListener('click', () => {
            const isActive = item.classList.contains('active');
            document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('active'));
            if (!isActive) item.classList.add('active');
        });
    });

    // Animated Counters
    const counterObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute('data-target'));
                if (!target) return;
                const duration = 2000;
                const step = target / (duration / 16);
                let current = 0;
                const update = () => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target.toLocaleString();
                    } else {
                        el.textContent = Math.floor(current).toLocaleString();
                        requestAnimationFrame(update);
                    }
                };
                update();
                counterObserver.unobserve(el);
            }
        });
    }, { threshold: 0.5 });

    document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

    // Cost Estimator
    const estimateForm = document.getElementById('estimateForm');
    if (estimateForm) {
        estimateForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const miles = parseInt(document.getElementById('miles').value);
            const vehicle = parseInt(document.getElementById('vehicle').value);
            const resultBox = document.getElementById('estimateResult');

            if (miles && vehicle) {
                const hours = Math.max(2, miles / 30);
                const total = Math.round(hours * vehicle + 50);

                resultBox.style.display = 'block';
                resultBox.innerHTML = `Estimated Cost: <span style="color: var(--accent);">$${total.toLocaleString()}</span><br><span style="font-size: 0.9rem; color: var(--text-muted); font-weight: 400;">*Based on average traffic and conditions. Final price may vary.</span>`;
            }
        });
    }

    // Truck Tracking Simulator
    const trackingForm = document.getElementById('trackingForm');
    if (trackingForm) {
        trackingForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const trackId = document.getElementById('trackingId').value;
            const statusBox = document.getElementById('trackingStatus');
            const btn = trackingForm.querySelector('button');

            if (trackId) {
                btn.textContent = 'Locating...';
                btn.style.opacity = '0.7';

                setTimeout(() => {
                    statusBox.style.display = 'block';
                    statusBox.style.animation = 'fadeIn 0.5s ease';
                    btn.textContent = 'Track Truck';
                    btn.style.opacity = '1';
                    // Update the tracking ID display
                    const idSpan = statusBox.querySelector('span');
                    if (idSpan) idSpan.textContent = trackId.toUpperCase();
                }, 1200);
            }
        });
    }
});
