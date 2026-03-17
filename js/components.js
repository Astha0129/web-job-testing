// Reusable UI Components

const Components = {
    JobCard: (job) => `
        <div class="job-card">
            <div class="job-header">
                <div class="job-company-logo">
                    <img src="${job.logo}" alt="${job.company} logo" onerror="this.src='https://ui-avatars.com/api/?name=${job.company}&background=random'">
                </div>
                <div class="job-badges">
                    <span class="badge ${job.type === 'Full-time' ? 'bg-primary-light text-primary' : 'bg-secondary-light text-secondary'}">${job.type}</span>
                </div>
            </div>
            <div class="job-body">
                <h3 class="job-title">${job.title}</h3>
                <p class="job-company">${job.company}</p>
                <div class="job-meta">
                    <span><i data-lucide="map-pin"></i> ${job.location}</span>
                    <span><i data-lucide="briefcase"></i> ${job.experience}</span>
                    <span><i data-lucide="indian-rupee"></i> ${job.salary}</span>
                </div>
                <div class="job-tags">
                    ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
                </div>
            </div>
            <div class="job-footer">
                <span class="job-time"><i data-lucide="clock"></i> ${job.postedAt}</span>
                <button class="btn btn-primary btn-sm">Apply Now</button>
            </div>
        </div>
    `,

    CompanyCard: (company) => `
        <div class="company-card" onclick="app.showCompanyDetails('${company.id}')">
            <div class="company-logo">
                <img src="${company.logo}" alt="${company.name}">
            </div>
            <h3 class="company-name">${company.name}</h3>
            <p class="company-category">${company.category}</p>
            <div class="company-rounds-info">
                <span><i data-lucide="layers"></i> ${company.hiringProcess.length} Rounds</span>
            </div>
        </div>
    `,

    CompanyDetailModal: (company) => `
        <div class="modal-overlay" onclick="app.closeModal(event)">
            <div class="modal-content">
                <button class="modal-close" onclick="app.closeModal(event, true)"><i data-lucide="x"></i></button>
                <div class="modal-header">
                    <img src="${company.logo}" alt="${company.name}" class="modal-logo">
                    <div>
                        <h2>${company.name}</h2>
                        <p class="text-muted">${company.category}</p>
                    </div>
                </div>
                <div class="modal-body">
                    <div class="detail-section">
                        <h3><i data-lucide="info"></i> About Hiring Process</h3>
                        <p>${company.description}</p>
                    </div>
                    
                    <div class="detail-section">
                        <h3><i data-lucide="check-circle-2"></i> Eligibility</h3>
                        <p class="eligibility-box">${company.eligibility}</p>
                    </div>

                    <div class="detail-section">
                        <h3><i data-lucide="milestone"></i> Exam Pattern & Rounds</h3>
                        <div class="timeline">
                            ${company.hiringProcess.map(round => `
                                <div class="timeline-item">
                                    <div class="timeline-dot"></div>
                                    <div class="timeline-content">
                                        <h4>${round.round}: ${round.name}</h4>
                                        <p>Duration: ${round.duration}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,

    SectionTitle: (title, subtitle) => `
        <div class="section-title">
            <h2>${title}</h2>
            <p>${subtitle}</p>
        </div>
    `
};
