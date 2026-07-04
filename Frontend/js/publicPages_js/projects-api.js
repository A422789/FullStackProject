// =============================================
// projects-api.js — Public Our Work Page
// Fetches projects from the API and replaces
// the static HTML grid dynamically.
// =============================================

const API_BASE = ENV.API_BASE_URL;

document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.querySelector('.portfolio-grid');
    if (!grid) return;

    try {
        const res  = await fetch(`${API_BASE}/projects`);
        const data = await res.json();

        if (!res.ok || !data.success) {
            console.error('Projects API error:', data.message);
            return;
        }

        const projects = data.data;

        if (projects.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 40px;"><p>No projects to display.</p></div>`;
            return;
        }

        grid.innerHTML = projects.map(p => `
            <a class="work-card" href="our-work2.html?id=${p._id}">
                <div class="card-image">
                    <img src="https://placehold.co/1000x700?text=${encodeURIComponent(p.title)}" alt="${p.title}">
                </div>
                <div class="card-footer-custom">
                    <h3>${p.title}</h3>
                    <p style="color: #fff; font-size: 0.9em; margin: 5px 0 0 0;">${p.category}</p>
                    <div class="arrow-btn">
                        <i class="fa-solid fa-arrow-right"></i>
                    </div>
                </div>
            </a>
        `).join('');

    } catch (err) {
        console.error('Could not load projects:', err);
    }
});
