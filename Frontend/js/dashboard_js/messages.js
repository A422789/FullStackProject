// =============================================
// messages.js - Handles dynamic messages in Dashboard
// =============================================

// Immediate check to prevent page flash and handle back button from cache
if (!localStorage.getItem('token')) {
    window.location.replace('dashboard-login.html');
}
window.addEventListener('pageshow', (event) => {
    if (event.persisted && !localStorage.getItem('token')) {
        window.location.replace('dashboard-login.html');
    }
});

const API_BASE = ENV.API_BASE_URL;
let allMessages = [];

document.addEventListener('DOMContentLoaded', () => {
    const token = localStorage.getItem('token');
    
    if (!token) {
        window.location.replace('dashboard-login.html');
        return;
    }

    fetchMessages();
    setupReplyModal();
    setupFilters();
});

function setupFilters() {
    const searchInput = document.getElementById('searchMsgInput');
    const statusFilter = document.getElementById('statusFilter');

    if (searchInput) {
        searchInput.addEventListener('input', renderMessages);
    }
    if (statusFilter) {
        statusFilter.addEventListener('change', renderMessages);
    }
}

async function fetchMessages() {
    try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_BASE}/contact`, {
            headers: { 'Authorization': `Bearer ${token}` }
        });
        const data = await res.json();
        
        if (res.ok && data.success) {
            allMessages = data.data;
            renderMessages();
            updateStats();
        } else {
            console.error('Failed to fetch messages:', data.message);
            if (res.status === 401) {
                localStorage.removeItem('token');
                window.location.replace('dashboard-login.html');
            }
        }
    } catch (err) {
        console.error('Error fetching messages:', err);
    }
}

function renderMessages() {
    const msgList = document.getElementById('msgList');
    if (!msgList) return;

    // Apply Filters
    const searchTerm = document.getElementById('searchMsgInput')?.value.toLowerCase() || '';
    const statusVal = document.getElementById('statusFilter')?.value || 'all';

    const filteredMessages = allMessages.filter(m => {
        const matchSearch = (m.fullName && m.fullName.toLowerCase().includes(searchTerm)) ||
                            (m.email && m.email.toLowerCase().includes(searchTerm)) ||
                            (m.message && m.message.toLowerCase().includes(searchTerm));
        const matchStatus = statusVal === 'all' || m.status === statusVal;
        return matchSearch && matchStatus;
    });

    if (filteredMessages.length === 0) {
        msgList.innerHTML = `<div style="padding: 20px; text-align: center;">No messages found matching your criteria.</div>`;
        return;
    }

    const tagColors = {
        'Web Development': 'badge-navy',
        'UI/UX Design': 'badge-blue',
        'Motion Graphics': 'badge-yellow',
        'Branding': 'badge-green',
        'Graphic Design': 'badge-gray'
    };

    msgList.innerHTML = filteredMessages.map((m) => {
        let badgeColor = m.status === 'unread' ? 'badge-red' : (m.status === 'replied' ? 'badge-green' : 'badge-gray');
        let serviceColor = tagColors[m.services] || 'badge-gray';
        
        return `
        <div class="msg-item ${m.status}" onclick="markRead('${m._id}', '${m.status}')">
            <div class="msg-avatar">
                <svg width="22" height="22" fill="none" viewBox="0 0 24 24" stroke="#B2B2B2" stroke-width="1.5">
                    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/>
                    <circle cx="12" cy="7" r="4"/>
                </svg>
            </div>
            <div class="msg-body">
                <div class="msg-top">
                    <span class="msg-name">${m.fullName} ${m.company ? `(${m.company})` : ''}</span>
                    <span class="badge ${badgeColor}">${m.status}</span>
                    <span class="badge ${serviceColor}">${m.services || 'General'}</span>
                </div>
                <div class="msg-subject">Budget: ${m.budgetRange || 'N/A'}</div>
                <div class="msg-preview">${m.message}</div>
                <div class="msg-meta">
                    <span><svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>${m.email}</span>
                    <span><svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 01-2.18 2A19.79 19.79 0 013.07 9.81a19.79 19.79 0 01-3.07-8.67A2 2 0 012 .84h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.09 8.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"/></svg>${m.phone || 'N/A'}</span>
                    <span><svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>${new Date(m.createdAt).toLocaleString()}</span>
                </div>
            </div>
            <div class="msg-actions">
                <button class="icon-btn" title="Reply" onclick="openReplyModal(event, '${m._id}')">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <polyline points="9 17 4 12 9 7"/><path d="M20 18v-2a4 4 0 00-4-4H4"/>
                    </svg>
                </button>
                <button class="icon-btn danger" title="Delete" onclick="deleteMessage(event, '${m._id}')">
                    <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                        <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14a2 2 0 01-2 2H8a2 2 0 01-2-2L5 6"/>
                    </svg>
                </button>
            </div>
        </div>`;
    }).join('');
}

function updateStats() {
    const unreadCount = allMessages.filter(m => m.status === 'unread').length;
    const repliedCount = allMessages.filter(m => m.status === 'replied').length;
    const totalCount = allMessages.length;
    
    // Update stat cards dynamically if they exist (assuming specific order matching HTML structure)
    const statCards = document.querySelectorAll('.stat-card h2');
    if (statCards.length >= 3) {
        statCards[0].textContent = totalCount;
        statCards[1].textContent = unreadCount;
        statCards[2].textContent = repliedCount;
    }
}

async function markRead(id, currentStatus) {
    if (currentStatus !== 'unread') return; // Only mark unread as read

    try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_BASE}/contact/${id}/status`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({ status: 'read' })
        });
        
        if (res.ok) {
            // Update local state to avoid refetching
            const msgIndex = allMessages.findIndex(m => m._id === id);
            if (msgIndex !== -1) {
                allMessages[msgIndex].status = 'read';
                renderMessages();
                updateStats();
            }
        }
    } catch (err) {
        console.error('Error marking as read:', err);
    }
}

async function deleteMessage(event, id) {
    event.stopPropagation();
    
    if (!confirm('Are you sure you want to delete this message?')) return;

    try {
        const token = localStorage.getItem('token');
        const res = await fetch(`${API_BASE}/contact/${id}`, {
            method: 'DELETE',
            headers: {
                'Authorization': `Bearer ${token}`
            }
        });
        
        if (res.ok) {
            window.showToast?.('Message deleted.');
            allMessages = allMessages.filter(m => m._id !== id);
            renderMessages();
            updateStats();
        } else {
            const data = await res.json();
            alert('Error deleting: ' + data.message);
        }
    } catch (err) {
        console.error('Error deleting message:', err);
    }
}

let activeReplyId = null;

function setupReplyModal() {
    const modal = document.getElementById('replyModal');
    const closeBtn = document.getElementById('closeReplyModal');
    const cancelBtn = document.getElementById('cancelReplyModal');
    const form = document.getElementById('replyForm');

    if (!modal) return;

    const closeModal = () => {
        modal.classList.remove('open');
        activeReplyId = null;
    };

    closeBtn.addEventListener('click', closeModal);
    cancelBtn.addEventListener('click', closeModal);

    form.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const subject = document.getElementById('replySubject').value;
        const replyText = document.getElementById('replyText').value;
        const btn = document.getElementById('sendReplyBtn');
        
        btn.textContent = 'Sending...';
        btn.disabled = true;

        try {
            const token = localStorage.getItem('token');
            const res = await fetch(`${API_BASE}/contact/${activeReplyId}/reply`, {
                method: 'POST',
                headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ subject, replyText })
            });

            const data = await res.json();
            if (res.ok && data.success) {
                window.showToast?.('Reply sent successfully!');
                closeModal();
                
                // Update local state to replied
                const msgIndex = allMessages.findIndex(m => m._id === activeReplyId);
                if (msgIndex !== -1) {
                    allMessages[msgIndex].status = 'replied';
                    renderMessages();
                    updateStats();
                }
            } else {
                alert('Failed to send reply: ' + data.message);
            }
        } catch (err) {
            console.error('Error sending reply:', err);
            alert('An error occurred while sending the reply.');
        } finally {
            btn.textContent = 'Send Reply';
            btn.disabled = false;
        }
    });
}

window.openReplyModal = function(event, id) {
    event.stopPropagation();
    
    const msg = allMessages.find(m => m._id === id);
    if (!msg) return;

    activeReplyId = id;
    
    const modal = document.getElementById('replyModal');
    document.getElementById('replyTo').value = msg.email;
    document.getElementById('replySubject').value = `Regarding your inquiry about ${msg.services || 'services'}`;
    document.getElementById('replyText').value = '';
    
    modal.classList.add('open');
};
