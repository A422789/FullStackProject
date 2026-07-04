// =============================================
// home-api.js — Home Page Integration
// Fetches services, projects, and team members
// for the home page dynamic sections.
// =============================================

const API_BASE = ENV.API_BASE_URL;

document.addEventListener('DOMContentLoaded', async () => {
    // Fetch Services
    const servicesGrid = document.querySelector('.services-grid');
    if (servicesGrid) {
        try {
            const res = await fetch(`${API_BASE}/services`);
            const data = await res.json();
            if (res.ok && data.success) {
                const active = data.data.filter(s => s.status === 'active').slice(0, 6);
                servicesGrid.innerHTML = active.map(s => `
                    <article class="service-card">
                        <span class="card-icon"><i class="${s.icon || 'fa-solid fa-cube'}"></i></span>
                        <h3>${s.title}</h3>
                        <p>${s.description}</p>
                        <a href="services.html"><i class="fa-solid fa-arrow-right"></i> Learn More</a>
                    </article>
                `).join('');
            }
        } catch (err) { console.error('Services Error:', err); }
    }

    // Fetch Projects
    const portfolioTrack = document.querySelector('.portfolio-track');
    if (portfolioTrack) {
        try {
            const res = await fetch(`${API_BASE}/projects`);
            const data = await res.json();
            if (res.ok && data.success) {
                const projects = data.data.slice(0, 6);
                const colors = ['red', 'aqua', 'teal', 'light', 'navy'];
                portfolioTrack.innerHTML = projects.map((p, index) => {
                    const color = colors[index % colors.length];
                    // Mapping category to data-filter if possible, or just using category name
                    let filterCategory = 'all';
                    if(p.category.toLowerCase().includes('web')) filterCategory = 'web';
                    else if(p.category.toLowerCase().includes('ui') || p.category.toLowerCase().includes('ux')) filterCategory = 'uiux';
                    else if(p.category.toLowerCase().includes('motion')) filterCategory = 'motion';
                    else if(p.category.toLowerCase().includes('graphic')) filterCategory = 'graphic';
                    else if(p.category.toLowerCase().includes('brand')) filterCategory = 'brand';
                    else if(p.category.toLowerCase().includes('logo')) filterCategory = 'logo';

                    return `
                        <a class="work-card ${color}" href="our-work2.html?id=${p._id}" data-category="${filterCategory}">
                            <span style="z-index: 2;">${p.title}</span>
                        </a>
                    `;
                }).join('');
            }
        } catch (err) { console.error('Projects Error:', err); }
    }

    // Fetch Team
    const teamGrid = document.querySelector('#team .team-grid');
    if (teamGrid) {
        try {
            const res = await fetch(`${API_BASE}/team`);
            const data = await res.json();
            if (res.ok && data.success) {
                const members = data.data.slice(0, 9);
                teamGrid.innerHTML = members.map(m => `
                    <article>
                        <div class="avatar"><i class="fa-regular fa-image"></i></div>
                        <h3>${m.fullName}</h3>
                        <p>${m.role}</p>
                    </article>
                `).join('');
            }
        } catch (err) { console.error('Team Error:', err); }
    }
});
