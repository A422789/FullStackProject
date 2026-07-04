// =============================================
// team-api.js — Public Team Page
// Fetches team members from the API and replaces
// the static HTML grid dynamically.
// =============================================

const API_BASE = ENV.API_BASE_URL;

document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.querySelector('.team-grid');
    if (!grid) return;

    try {
        const res  = await fetch(`${API_BASE}/team`);
        const data = await res.json();

        if (!res.ok || !data.success) {
            console.error('Team API error:', data.message);
            return;
        }

        const members = data.data;

        if (members.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 40px;"><p>No team members found.</p></div>`;
            return;
        }

        grid.innerHTML = members.map(m => `
            <div class="team-card">
                <div class="team-card-inner">
                    <div class="team-front">
                        <img src="https://placehold.co/300x300/png?text=${encodeURIComponent(m.fullName)}" alt="${m.fullName}">
                        <h3>${m.fullName}</h3>
                        <span>${m.role}</span>
                    </div>
                    <div class="team-back">
                        <h3>${m.fullName}</h3>
                        <p>Department: ${m.department}</p>
                        <p>Skills: ${m.skills && m.skills.length > 0 ? m.skills.join(', ') : 'N/A'}</p>
                        <span>${m.role}</span>
                    </div>
                </div>
            </div>
        `).join('');

    } catch (err) {
        console.error('Could not load team members:', err);
    }
});
