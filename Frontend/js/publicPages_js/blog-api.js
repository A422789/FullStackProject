// =============================================
// blog-api.js — Public Blog Page
// Fetches blogs from the API and replaces
// the static HTML grid dynamically.
// =============================================

const API_BASE = ENV.API_BASE_URL;

document.addEventListener('DOMContentLoaded', async () => {
    const grid = document.querySelector('.blogs-grid');
    if (!grid) return;

    try {
        const res  = await fetch(`${API_BASE}/blogs`);
        const data = await res.json();

        if (!res.ok || !data.success) {
            console.error('Blogs API error:', data.message);
            return;
        }

        // Only show published blogs
        const published = data.data.filter(b => b.status === 'published');

        if (published.length === 0) {
            grid.innerHTML = `<div style="grid-column: 1 / -1; text-align: center; padding: 40px;"><p>No blog posts available at the moment.</p></div>`;
            return;
        }

        grid.innerHTML = published.map(b => `
            <a href="blog-details.html?id=${b._id}" class="blog-card">
                <img src="https://placehold.co/600x400/png?text=${encodeURIComponent(b.title)}" alt="${b.title}">
                <h3>${b.title}</h3>
                <p>${b.description}</p>
            </a>
        `).join('');

    } catch (err) {
        console.error('Could not load blogs:', err);
    }
});
