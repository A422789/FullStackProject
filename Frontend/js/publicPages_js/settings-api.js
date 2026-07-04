// =============================================
// settings-api.js — Global Settings Integration
// Fetches site settings from the API and updates
// contact info, social links, and footer data.
// =============================================

const SETTINGS_API_BASE = ENV.API_BASE_URL;

document.addEventListener('DOMContentLoaded', async () => {
    try {
        const res  = await fetch(`${SETTINGS_API_BASE}/settings`);
        const data = await res.json();

        if (!res.ok || !data.success) {
            console.error('Settings API error:', data.message);
            return;
        }

        const settings = data.data;
        if (!settings) return;

        // Update Contact Us Page Info Boxes
        const contactEmail = document.querySelector('.contact-card .info-box:nth-child(2) p');
        const contactPhone = document.querySelector('.contact-card .info-box:nth-child(3) p');
        const contactAddress = document.querySelector('.contact-card .info-box:nth-child(4) p');

        if (contactEmail && settings.contact?.email) contactEmail.textContent = settings.contact.email;
        if (contactPhone && settings.contact?.phone) contactPhone.textContent = settings.contact.phone;
        if (contactAddress && settings.contact?.address) contactAddress.textContent = settings.contact.address;

        // Update Social Links
        const socialLinks = document.querySelectorAll('.social-links a, .nt-socials a');
        socialLinks.forEach(link => {
            const icon = link.querySelector('i');
            if (!icon) return;
            
            if (icon.className.includes('facebook') && settings.social?.facebook) link.href = settings.social.facebook;
            if (icon.className.includes('twitter') && settings.social?.twitter) link.href = settings.social.twitter;
            if (icon.className.includes('youtube') && settings.social?.youtube) link.href = settings.social.youtube; // Default settings object doesn't have youtube, but handling it just in case
            if (icon.className.includes('linkedin') && settings.social?.linkedin) link.href = settings.social.linkedin;
            if (icon.className.includes('instagram') && settings.social?.instagram) link.href = settings.social.instagram;
        });

        // Update Footer Description
        const footerDesc = document.querySelector('.nt-footer-brand p');
        if (footerDesc && settings.general?.description) {
            footerDesc.textContent = settings.general.description;
        }

    } catch (err) {
        console.error('Could not load settings:', err);
    }
});
