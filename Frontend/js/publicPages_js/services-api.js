// =============================================
// services-api.js — Public Services Page
// Fetches services from the API and replaces
// the static HTML grid dynamically.
// =============================================

const API_BASE = ENV.API_BASE_URL;

document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.querySelector('.services-section .row');
    if (!grid) return;

    try {
        const res  = await fetch(`${API_BASE}/services`);
        const data = await res.json();

        if (!res.ok || !data.success) {
            console.error('Services API error:', data.message);
            return;
        }

        // Only show active services
        const active = data.data.filter(s => s.status === 'active');

        if (active.length === 0) {
            grid.innerHTML = `<div class="col-12 text-center py-5"><p>No services available at the moment.</p></div>`;
            return;
        }

        grid.innerHTML = active.map(s => `
            <div class="col-lg-4 col-md-6">
                <div class="service-card">
                    <div class="icon-box">
                        <i class="${s.icon || 'fa-solid fa-check'}"></i>
                    </div>
                    <h3>${s.title}</h3>
                    <p>${s.description}</p>
                    <a href="#" class="service-link">
                        <i class="fa-solid fa-arrow-right"></i>
                        Learn More
                    </a>
                </div>
            </div>
        `).join('');

    } catch (err) {
        console.error('Could not load services:', err);
    }
});
