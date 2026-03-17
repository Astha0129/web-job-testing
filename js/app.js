// Main Application Logic

const app = {
    // DOM Elements
    viewContainer: document.getElementById('view-container'),
    navBtns: document.querySelectorAll('.nav-btn'),
    
    // Application State
    currentView: 'dashboard',

    init() {
        // Initialize Theme
        this.initTheme();

        // Setup Navigation Listeners
        this.navBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                const target = e.currentTarget.dataset.target;
                this.setActiveNav(e.currentTarget);
                this.renderView(target);
            });
        });

        // Initial Render
        this.renderView(this.currentView);
        
        // Initialize Lucide Icons
        lucide.createIcons();
    },

    initTheme() {
        const themeBtn = document.getElementById('theme-toggle');
        if(!themeBtn) return;
        
        // Check local storage or system preference
        const savedTheme = localStorage.getItem('theme');
        const prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
        
        if (savedTheme === 'light' || (!savedTheme && prefersLight)) {
            document.body.classList.remove('dark-theme');
            document.body.classList.add('light-theme');
            themeBtn.innerHTML = '<i data-lucide="moon"></i>';
        } else {
            document.body.classList.add('dark-theme');
            document.body.classList.remove('light-theme');
            themeBtn.innerHTML = '<i data-lucide="sun"></i>';
        }

        themeBtn.addEventListener('click', () => {
            const isLight = document.body.classList.contains('light-theme');
            if (isLight) {
                document.body.classList.remove('light-theme');
                document.body.classList.add('dark-theme');
                localStorage.setItem('theme', 'dark');
                themeBtn.innerHTML = '<i data-lucide="sun"></i>';
            } else {
                document.body.classList.add('light-theme');
                document.body.classList.remove('dark-theme');
                localStorage.setItem('theme', 'light');
                themeBtn.innerHTML = '<i data-lucide="moon"></i>';
            }
            lucide.createIcons();
        });
    },

    setActiveNav(activeBtn) {
        this.navBtns.forEach(btn => btn.classList.remove('active'));
        if (activeBtn) activeBtn.classList.add('active');
    },

    renderView(viewName) {
        this.currentView = viewName;
        // Apply entrance animation
        this.viewContainer.innerHTML = '';
        this.viewContainer.classList.remove('view-enter');
        void this.viewContainer.offsetWidth; // trigger reflow
        this.viewContainer.classList.add('view-enter');

        let html = '';
        switch(viewName) {
            case 'dashboard':
                html = this.views.dashboard();
                break;
            case 'job-portal':
                html = this.views.jobPortal();
                break;
            case 'companies':
                html = this.views.companies();
                break;
            case 'prep-dsa':
                html = this.views.prepDSA();
                break;
            case 'prep-aptitude':
                html = this.views.prepAptitude();
                break;
            case 'prep-tech':
                html = this.views.prepTech();
                break;
            case 'prep-hr':
                html = this.views.prepHr();
                break;
            default:
                html = `<div class="empty-state"><h2>Coming Soon...</h2></div>`;
        }

        this.viewContainer.innerHTML = html;
        lucide.createIcons();
    },

    // Modal Handlers
    showCompanyDetails(id) {
        const company = mockCompanies.find(c => c.id === id);
        if(!company) return;
        
        const modalHtml = Components.CompanyDetailModal(company);
        const modalContainer = document.createElement('div');
        modalContainer.id = "active-modal";
        modalContainer.innerHTML = modalHtml;
        document.body.appendChild(modalContainer);
        lucide.createIcons();
        
        // Disable body scroll
        document.body.style.overflow = 'hidden';
    },

    closeModal(e, force = false) {
        if (force || e.target.classList.contains('modal-overlay')) {
            const modal = document.getElementById('active-modal');
            if (modal) {
                modal.remove();
                document.body.style.overflow = '';
            }
        }
    },

    // View Generators
    views: {
        dashboard() {
            return `
                <div class="hero-banner">
                    <div class="hero-content">
                        <h1 class="hero-title">Elevate Your Career Journey with <span>Zonal Stellar</span></h1>
                        <p class="hero-desc">Your ultimate hub for job discovery, rigorous preparation, and mastering hiring processes of top tech giants.</p>
                        <div style="display: flex; gap: 16px;">
                            <button class="btn btn-primary" onclick="document.querySelector('[data-target=\\'job-portal\\']').click()">Find Jobs</button>
                            <button class="btn btn-outline" onclick="document.querySelector('[data-target=\\'prep-dsa\\']').click()">Start Prep</button>
                        </div>
                    </div>
                </div>

                <div class="metrics-grid">
                    <div class="metric-card purple">
                        <div class="metric-header">
                            <span class="metric-title">Active Opportunities</span>
                            <div class="metric-icon"><i data-lucide="briefcase"></i></div>
                        </div>
                        <div class="metric-value">2,451</div>
                    </div>
                    <div class="metric-card green">
                        <div class="metric-header">
                            <span class="metric-title">DSA Problems Solved</span>
                            <div class="metric-icon"><i data-lucide="check-circle-2"></i></div>
                        </div>
                        <div class="metric-value">165<span style="font-size:1rem; color:var(--text-muted)">/850</span></div>
                    </div>
                    <div class="metric-card rose">
                        <div class="metric-header">
                            <span class="metric-title">Upcoming Drives</span>
                            <div class="metric-icon"><i data-lucide="calendar"></i></div>
                        </div>
                        <div class="metric-value">12</div>
                    </div>
                </div>

                <div class="recent-section">
                    ${Components.SectionTitle("Recent Job Postings", "Latest opportunities tailored for you.")}
                    <div class="job-grid">
                        ${mockJobs.slice(0, 3).map(job => Components.JobCard(job)).join('')}
                    </div>
                </div>
            `;
        },

        jobPortal() {
            return `
                <div class="page-header">
                    ${Components.SectionTitle("Job Portal", "Find your dream job at top product and service-based companies.")}
                    <div class="filter-bar">
                        <div class="filter-group">
                            <select class="custom-select"><option>All Roles</option><option>SDE</option><option>Data Science</option></select>
                            <select class="custom-select"><option>Experience</option><option>Fresher</option><option>1-3 Yrs</option></select>
                            <select class="custom-select"><option>Job Type</option><option>Full-time</option><option>Internship</option></select>
                        </div>
                    </div>
                </div>
                <div class="job-grid">
                    ${mockJobs.map(job => Components.JobCard(job)).join('')}
                </div>
            `;
        },

        companies() {
            return `
                ${Components.SectionTitle("Company Hiring Processes", "Understand exam patterns, syllabus, and eligibility criteria.")}
                <div class="company-grid">
                    ${mockCompanies.map(comp => Components.CompanyCard(comp)).join('')}
                </div>
            `;
        },

        prepDSA() {
            return `
                ${Components.SectionTitle("Dedicated DSA Preparation", "Track your progress with structured topic-wise sheets.")}
                <div class="dsa-sheets-grid">
                    ${dsaSheetsData.map(sheet => `
                        <div class="sheet-card">
                            <div class="sheet-header">
                                <h3>${sheet.name}</h3>
                                <span class="badge bg-secondary-light text-secondary">By ${sheet.author}</span>
                            </div>
                            <div class="progress-container">
                                <div class="progress-info">
                                    <span>Progress</span>
                                    <span>${sheet.completed} / ${sheet.total}</span>
                                </div>
                                <div class="progress-bar-bg">
                                    <div class="progress-bar-fill" style="width: ${(sheet.completed/sheet.total)*100}%"></div>
                                </div>
                            </div>
                            <div class="topics-list">
                                ${sheet.categories.map(cat => `
                                    <div class="topic-item">
                                        <div class="topic-name">
                                            <i data-lucide="folder"></i> ${cat.name}
                                        </div>
                                        <div class="topic-stats">${cat.comp}/${cat.count}</div>
                                    </div>
                                `).join('')}
                            </div>
                            <button class="btn btn-outline" style="width:100%; margin-top: 16px;">Continue Solving</button>
                        </div>
                    `).join('')}
                </div>
            `;
        },

        prepAptitude() {
            return `
                ${Components.SectionTitle("Aptitude Preparation", "Master quantitative, logical, and verbal skills.")}
                <div class="prep-module-grid">
                    ${prepData.aptitude.map(apt => `
                        <div class="module-card">
                            <div class="module-icon"><i data-lucide="brain-circuit"></i></div>
                            <h3>${apt.topic}</h3>
                            <p>${apt.desc}</p>
                            <div class="module-footer">
                                <span>${apt.count} Questions</span>
                                <button class="btn btn-sm btn-outline">Practice</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        },

        prepTech() {
            return `
                ${Components.SectionTitle("Core CS Fundamentals", "Quick notes and important interview topics.")}
                <div class="prep-module-grid">
                    ${prepData.technical.map(tech => `
                        <div class="module-card">
                            <div class="module-icon"><i data-lucide="server"></i></div>
                            <h3>${tech.topic}</h3>
                            <p>${tech.desc}</p>
                            <div class="module-footer">
                                <span>${tech.count}</span>
                                <button class="btn btn-sm btn-outline">Read Notes</button>
                            </div>
                        </div>
                    `).join('')}
                </div>
            `;
        },

        prepHr() {
            return `
                ${Components.SectionTitle("HR Interview Preparation", "Common questions and framework answers.")}
                <div class="hr-qa-list">
                    ${prepData.hr.map(item => `
                        <div class="qa-item">
                            <span class="qa-category">${item.category}</span>
                            <h4>${item.q}</h4>
                            <button class="btn-text">View Sample Answer <i data-lucide="arrow-right"></i></button>
                        </div>
                    `).join('')}
                </div>
            `;
        }
    }
};

// Initialize App
document.addEventListener('DOMContentLoaded', () => {
    app.init();
});
