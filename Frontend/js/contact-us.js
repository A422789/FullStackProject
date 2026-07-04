'use strict';

(function () {
    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", async (e) => {
            e.preventDefault();

            const submitBtn = contactForm.querySelector('.send-btn');
            const originalBtnText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;

            const payload = {
                fullName: document.getElementById('contactFullName').value,
                email: document.getElementById('contactEmail').value,
                services: document.getElementById('contactServices').value,
                budgetRange: document.getElementById('contactBudget').value,
                phone: document.getElementById('contactPhone').value,
                company: document.getElementById('contactCompany').value,
                message: document.getElementById('contactMessage').value
            };

            try {
                const response = await fetch(`${ENV.API_BASE_URL}/contact`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(payload)
                });

                const data = await response.json();

                if (response.ok && data.success) {
                    alert('Your message has been sent successfully! We will get back to you soon.');
                    contactForm.reset();
                } else {
                    alert('Failed to send message: ' + (data.message || data.error || 'Unknown error'));
                }
            } catch (error) {
                console.error('Error submitting form:', error);
                alert('An error occurred while sending the message. Please try again later.');
            } finally {
                submitBtn.textContent = originalBtnText;
                submitBtn.disabled = false;
            }
        });
    }
})();
