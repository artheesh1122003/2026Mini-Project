// Authentication Check
if (sessionStorage.getItem('isAdmin') !== 'true') {
    window.location.replace('login.html');
}

// Default Data
const defaultData = {
    stats: {
        travelers: 15000,
        packages: 250,
        destinations: 85,
        years: 12
    },
    packages: [
        {
            title: "Temple Run",
            price: "₹12,999",
            duration: "5 Days / 4 Nights",
            popular: false,
            features: ["Madurai Meenakshi Temple", "Rameswaram Darshan", "Kanyakumari Sunset", "3-Star Hotels & Breakfast"]
        },
        {
            title: "Hills Retreat",
            price: "₹15,499",
            duration: "6 Days / 5 Nights",
            popular: true,
            features: ["Ooty Lake & Botanical Garden", "Coonoor Toy Train", "Kodaikanal Pine Forest", "4-Star Hotels & All Meals"]
        },
        {
            title: "Coastal Paradise",
            price: "₹9,999",
            duration: "3 Days / 2 Nights",
            popular: false,
            features: ["Chennai Marina Beach", "Mahabalipuram Monuments", "Pondicherry French Colony", "Resort Stay & Transport"]
        }
    ],
    testimonials: [
        {
            text: "The Hills Retreat package was amazing! Everything from the hotels to the transport was perfectly arranged. Highly recommend Namma TVM Holidays!",
            name: "Priya Sharma",
            location: "Bangalore, India",
            image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
            rating: 5
        },
        {
            text: "Great experience exploring the temples of Madurai and Rameswaram. The guide was knowledgeable and the trip was very smooth.",
            name: "Rajesh Kumar",
            location: "Delhi, India",
            image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
            rating: 4
        },
        {
            text: "Our family vacation to Ooty was perfectly planned. The kids loved the toy train ride and the stay was luxurious. Will definitely book again!",
            name: "Anita Menon",
            location: "Mumbai, India",
            image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=150&q=80",
            rating: 5
        }
    ]
};

// Initialize or Load Data
let appData = JSON.parse(localStorage.getItem('tvmData'));
if (!appData) {
    appData = JSON.parse(JSON.stringify(defaultData));
    localStorage.setItem('tvmData', JSON.stringify(appData));
}

// Navigation
const navLinks = document.querySelectorAll('#nav-menu a[href^="#"]');
const sections = document.querySelectorAll('main section');
const pageTitle = document.getElementById('page-title');

navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        navLinks.forEach(l => l.classList.remove('active'));
        link.classList.add('active');
        
        const targetId = link.getAttribute('href').substring(1);
        sections.forEach(sec => sec.classList.remove('active'));
        document.getElementById(targetId).classList.add('active');
        
        pageTitle.textContent = link.textContent + ' Settings';
    });
});

// Render Stats
function renderStats() {
    document.getElementById('stat-travelers').value = appData.stats.travelers;
    document.getElementById('stat-packages').value = appData.stats.packages;
    document.getElementById('stat-destinations').value = appData.stats.destinations;
    document.getElementById('stat-years').value = appData.stats.years;
}

// Render Packages
const packagesList = document.getElementById('packages-list');
function renderPackages() {
    packagesList.innerHTML = '';
    appData.packages.forEach((pkg, index) => {
        const div = document.createElement('div');
        div.className = 'list-item';
        div.innerHTML = `
            <div class="list-item-actions">
                <button class="btn btn-danger" onclick="deletePackage(${index})"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Title</label>
                    <input type="text" class="form-control" value="${pkg.title}" onchange="updatePackage(${index}, 'title', this.value)">
                </div>
                <div class="form-group">
                    <label>Price</label>
                    <input type="text" class="form-control" value="${pkg.price}" onchange="updatePackage(${index}, 'price', this.value)">
                </div>
                <div class="form-group">
                    <label>Duration</label>
                    <input type="text" class="form-control" value="${pkg.duration}" onchange="updatePackage(${index}, 'duration', this.value)">
                </div>
                <div class="form-group" style="display:flex; align-items:center; gap: 10px; margin-top:25px;">
                    <input type="checkbox" ${pkg.popular ? 'checked' : ''} onchange="updatePackage(${index}, 'popular', this.checked)">
                    <label style="margin:0;">Mark as Popular</label>
                </div>
            </div>
            <div class="form-group">
                <label>Features (comma separated)</label>
                <input type="text" class="form-control" value="${pkg.features.join(', ')}" onchange="updatePackage(${index}, 'features', this.value)">
            </div>
        `;
        packagesList.appendChild(div);
    });
}

window.updatePackage = (index, field, value) => {
    if (field === 'features') {
        appData.packages[index][field] = value.split(',').map(s => s.trim());
    } else {
        appData.packages[index][field] = value;
    }
};

window.deletePackage = (index) => {
    appData.packages.splice(index, 1);
    renderPackages();
};

document.getElementById('add-package-btn').addEventListener('click', () => {
    appData.packages.push({ title: "New Package", price: "₹0", duration: "0 Days", popular: false, features: ["Feature 1"] });
    renderPackages();
});

// Render Testimonials
const testimonialsList = document.getElementById('testimonials-list');
function renderTestimonials() {
    testimonialsList.innerHTML = '';
    appData.testimonials.forEach((test, index) => {
        const div = document.createElement('div');
        div.className = 'list-item';
        div.innerHTML = `
            <div class="list-item-actions">
                <button class="btn btn-danger" onclick="deleteTestimonial(${index})"><i class="fa-solid fa-trash"></i></button>
            </div>
            <div class="form-row">
                <div class="form-group">
                    <label>Reviewer Name</label>
                    <input type="text" class="form-control" value="${test.name}" onchange="updateTestimonial(${index}, 'name', this.value)">
                </div>
                <div class="form-group">
                    <label>Location</label>
                    <input type="text" class="form-control" value="${test.location}" onchange="updateTestimonial(${index}, 'location', this.value)">
                </div>
                <div class="form-group">
                    <label>Image URL</label>
                    <input type="text" class="form-control" value="${test.image}" onchange="updateTestimonial(${index}, 'image', this.value)">
                </div>
                <div class="form-group">
                    <label>Rating (1-5)</label>
                    <input type="number" min="1" max="5" class="form-control" value="${test.rating}" onchange="updateTestimonial(${index}, 'rating', parseInt(this.value))">
                </div>
            </div>
            <div class="form-group">
                <label>Review Text</label>
                <textarea class="form-control" rows="3" onchange="updateTestimonial(${index}, 'text', this.value)">${test.text}</textarea>
            </div>
        `;
        testimonialsList.appendChild(div);
    });
}

window.updateTestimonial = (index, field, value) => {
    appData.testimonials[index][field] = value;
};

window.deleteTestimonial = (index) => {
    appData.testimonials.splice(index, 1);
    renderTestimonials();
};

document.getElementById('add-testimonial-btn').addEventListener('click', () => {
    appData.testimonials.push({ name: "New Reviewer", location: "City, Country", image: "https://via.placeholder.com/150", rating: 5, text: "Great experience!" });
    renderTestimonials();
});

// Save All
document.getElementById('save-all-btn').addEventListener('click', () => {
    // Update Stats
    appData.stats.travelers = parseInt(document.getElementById('stat-travelers').value);
    appData.stats.packages = parseInt(document.getElementById('stat-packages').value);
    appData.stats.destinations = parseInt(document.getElementById('stat-destinations').value);
    appData.stats.years = parseInt(document.getElementById('stat-years').value);

    // Save to LocalStorage
    localStorage.setItem('tvmData', JSON.stringify(appData));
    
    // Show Toast
    const toast = document.getElementById('toast');
    toast.classList.add('show');
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
});

// Logout
const logoutBtn = document.getElementById('logout-btn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', (e) => {
        e.preventDefault();
        sessionStorage.removeItem('isAdmin');
        window.location.replace('login.html');
    });
}

// Init
renderStats();
renderPackages();
renderTestimonials();
