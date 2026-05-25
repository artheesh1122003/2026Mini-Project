const themes = [
    {
        id: 0,
        name: "Artheesh Profile",
        projectType: "my-project",
        summary: "Hi, I’m Artheesh E, Computer Science and Engineering (CSE) student currently in my 3rd year at SKP Engineering College. I’m a junior web developer with a strong interest in Artificial Intelligence, Full-Stack Development, and future-oriented technologies.",
        solutionUrl: "https://artheesh1122003.netlify.app",
        category: "2025",
        image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 1,
        name: "Artheesh Appointment Request",
        projectType: "my-project",
        summary: "Most of the time, my mobile phone is switched off (around 90%) due to work and focus time. That’s why I created this website—to help you reach me easily by appointment. If you have any urgent matter, please feel free to call or message me on WhatsApp.",
        solutionUrl: "https://artheeshappointmentrequest.netlify.app",
        category: "2025",
        image: "https://images.unsplash.com/photo-1506784983877-45594efa4cbe?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 2,
        name: "Tiruvannamalai Guide",
        projectType: "my-project",
        summary: "Because many spiritual people preach, meditate, and live here, this website was created to guide and support visitors during their stay. Our aim is to provide essential and trustworthy information in one place.",
        solutionUrl: "https://tiruvannamalai25.netlify.app",
        category: "2025",
        framework: "HTML/CSS",
        date: "2026-01-23",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 3,
        name: "Artheesh FCI SKP",
        projectType: "my-project",
        summary: "This website is created to provide a complete list of FCI-free courses and to support SKP Engineering College students in analyzing learning resources effectively. It helps students compare free and paid courses to choose the right learning path.",
        solutionUrl: "https://artheeshfci.netlify.app",
        category: "2025",
        framework: "Web App",
        date: "2026-01-23",
        image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 4,
        name: "SKP V-Tracker",
        projectType: "my-project",
        summary: "To solve the issue of identifying where the college bus is, this website provides a live bus tracking system that shows the real-time location. Students can easily check the location and estimated arrival time to plan their travel better.",
        solutionUrl: "https://skpv-track.netlify.app",
        category: "2025",
        framework: "Real-time JS",
        date: "2026-01-23",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 5,
        name: "Calendar upto 2050",
        projectType: "my-project",
        summary: "Designed to help you remember special days with ease. Set reminders for birthdays, anniversaries, and meetings. Includes an exact age calculator showing years, months, and days with a simple, user-friendly design.",
        solutionUrl: "https://calendarupto2050.netlify.app",
        category: "2025",
        framework: "Vanilla JS",
        date: "2026-01-23",
        image: "https://images.unsplash.com/photo-1506784365847-bbad939e9335?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 6,
        name: "Healthcare Management System",
        projectType: "my-project",
        summary: "A digital platform designed to efficiently manage healthcare operations. It helps providers handle patient records, appointments, billing, prescriptions, and staff management in a centralized system.",
        solutionUrl: "https://a-healthcare-system.netlify.app",
        category: "2025",
        framework: "Dashboard",
        date: "2026-01-23",
        image: "https://images.unsplash.com/photo-1505751172876-fa1923c5c528?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 7,
        name: "Task Management Plus",
        projectType: "my-project",
        summary: "Created to help you complete your daily tasks easily and efficiently. Any task you submit will be reviewed and completed shortly. Designed to be simple and user-friendly for tracking and managing work smoothly.",
        solutionUrl: "https://task-management-pluse.netlify.app",
        category: "2025",
        framework: "React/JS",
        date: "2026-01-23",
        image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 8,
        name: "V-Typing Speed Master",
        projectType: "my-project",
        summary: "Helps users improve typing speed and accuracy by providing an interactive practice environment. Practice regularly, develop proper habits, and track your progress through consistent typing exercises.",
        solutionUrl: "https://v-typing.netlify.app",
        category: "2025",
        framework: "Interactve JS",
        date: "2026-01-23",
        image: "https://images.unsplash.com/photo-1512486130939-2c4f7960100d?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 9,
        name: "SkyCast Weather Report",
        projectType: "my-project",
        summary: "Provides real-time weather updates based on the user’s location. Automatically detects location via browser GPS and displays accurate temperature, humidity, and wind speed live from a weather API.",
        solutionUrl: "https://weather-update-sky-cast.netlify.app",
        category: "2025",
        framework: "Web API",
        date: "2026-01-23",
        image: "https://images.unsplash.com/photo-1504608524841-42fe6f032b4b?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 10,
        name: "3M Studio Chengam",
        projectType: "client-project",
        summary: "Professional photography and videography studio service website located in Chengam. Features gallery showcase and comprehensive service listings for events and portraits.",
        solutionUrl: "https://3m-studio-chengam.netlify.app",
        category: "2025",
        framework: "Business",
        date: "2026-01-23",
        image: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 11,
        name: "DJ Vikram",
        projectType: "client-project",
        summary: "Event entertainment and DJ services portfolio showcasing musical expertise and event management capabilities. Features booking information and event highlights.",
        solutionUrl: "https://djvikram.netlify.app",
        category: "2025",
        framework: "Portfolio",
        date: "2026-01-23",
        image: "https://images.unsplash.com/photo-1516280440614-37939bbacd81?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 12,
        name: "Sami Welding",
        projectType: "client-project",
        summary: "Industrial welding and metal fabrication service website. Providing details on professional services, contact information, and business expertise.",
        solutionUrl: "https://sami-welding.netlify.app",
        category: "2025",
        framework: "Services",
        date: "2026-01-23",
        image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&w=800&q=80"
    },
    {
        id: 13,
        name: "Ramesh Maths",
        projectType: "client-project",
        summary: "Educational platform for mathematics learning and resources. Designed to help students master mathematical concepts with clear guidance and support.",
        solutionUrl: "https://rameshmaths.netlify.app",
        category: "2025",
        framework: "Learning",
        date: "2026-01-23",
        image: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=800&q=80"
    }
];

// State
let filteredThemes = [...themes];
let currentPage = 1;
const itemsPerPage = 6;
const activeFilters = {
    projectType: []
};

// DOM Elements
const themesGrid = document.getElementById('themesGrid');
const pagination = document.getElementById('pagination');
const pageNumbers = document.getElementById('pageNumbers');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const searchInput = document.querySelector('.search-bar input');

// Initialize
function init() {
    renderThemes();
    setupEventListeners();
}

function renderThemes() {
    // Pagination
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedThemes = filteredThemes.slice(startIndex, endIndex);

    // Clear and Render
    themesGrid.innerHTML = '';

    if (paginatedThemes.length === 0) {
        themesGrid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 4rem; color: var(--text-secondary);">
                <i class="fas fa-search" style="font-size: 3rem; margin-bottom: 1rem;"></i>
                <p>No projects found matching your criteria.</p>
            </div>
        `;
    }

    paginatedThemes.forEach(theme => {
        const card = document.createElement('div');
        card.className = 'theme-card';
        card.innerHTML = `
            <div class="theme-image-wrapper">
                <img src="${theme.image}" alt="${theme.name}" class="theme-image">
                <span class="badge ${theme.projectType === 'my-project' ? 'badge-free' : 'badge-premium'}">
                    ${theme.projectType === 'my-project' ? 'My Project' : 'Client Project'}
                </span>
            </div>
            <div class="theme-info">
                <span class="theme-category">${theme.category}</span>
                <h3 class="theme-name">${theme.name}</h3>
                <p class="theme-summary" style="font-size: 0.85rem; color: var(--text-secondary); margin: 0.5rem 0; display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden;">
                    ${theme.summary}
                </p>
                <div class="theme-meta">
                    <div class="theme-actions">
                        <a href="${theme.solutionUrl}" target="_blank" class="btn btn-primary">View Solution</a>

                    </div>
                </div>
            </div>
        `;
        themesGrid.appendChild(card);
    });

    renderPagination();
}

function renderPagination() {
    const totalPages = Math.ceil(filteredThemes.length / itemsPerPage);
    pageNumbers.innerHTML = '';

    if (totalPages <= 1) {
        pagination.style.display = 'none';
        return;
    } else {
        pagination.style.display = 'flex';
    }

    for (let i = 1; i <= totalPages; i++) {
        const btn = document.createElement('div');
        btn.className = `page-number ${i === currentPage ? 'active' : ''}`;
        btn.innerText = i;
        btn.addEventListener('click', () => {
            currentPage = i;
            renderThemes();
            window.scrollTo({ top: 400, behavior: 'smooth' });
        });
        pageNumbers.appendChild(btn);
    }

    // Update Nav Buttons
    prevBtn.classList.toggle('disabled', currentPage === 1);
    nextBtn.classList.toggle('disabled', currentPage === totalPages || totalPages === 0);
}

function applyFilters() {
    const searchTerm = searchInput.value.toLowerCase();

    filteredThemes = themes.filter(theme => {
        const matchesType = activeFilters.projectType.length === 0 || activeFilters.projectType.includes(theme.projectType);
        const matchesSearch = theme.name.toLowerCase().includes(searchTerm) ||
            theme.summary.toLowerCase().includes(searchTerm) ||
            theme.category.toLowerCase().includes(searchTerm);

        return matchesType && matchesSearch;
    });

    currentPage = 1;
    renderThemes();
}

function setupEventListeners() {
    // Checkbox Filters
    document.addEventListener('change', (e) => {
        if (e.target.classList.contains('filter-checkbox')) {
            const group = e.target.dataset.group;
            const value = e.target.value;

            if (e.target.checked) {
                activeFilters[group].push(value);
            } else {
                activeFilters[group] = activeFilters[group].filter(item => item !== value);
            }
            applyFilters();
        }
    });

    // Search
    searchInput.addEventListener('input', applyFilters);

    // Pagination buttons
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {
            currentPage--;
            renderThemes();
            window.scrollTo({ top: 400, behavior: 'smooth' });
        }
    });

    nextBtn.addEventListener('click', () => {
        const totalPages = Math.ceil(filteredThemes.length / itemsPerPage);
        if (currentPage < totalPages) {
            currentPage++;
            renderThemes();
            window.scrollTo({ top: 400, behavior: 'smooth' });
        }
    });
}

document.addEventListener('DOMContentLoaded', init);
