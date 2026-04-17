document.addEventListener('DOMContentLoaded', () => {
    const form = document.getElementById('guestbook-form');
    const messageList = document.getElementById('message-list');

    // Load messages from localStorage
    function loadMessages() {
        const messages = JSON.parse(localStorage.getItem('gb_messages') || '[]');
        messageList.innerHTML = '';
        
        messages.reverse().forEach(msg => {
            renderMessage(msg);
        });
    }

    // Render a single message to the list
    function renderMessage(msg) {
        const card = document.createElement('div');
        card.className = 'message-card';
        card.innerHTML = `
            <div class="message-header">
                <span class="message-name">${escapeHTML(msg.name)}</span>
                <div class="message-dates">
                    <span class="visit-date-tag">방문일: ${msg.visitDate}</span>
                    <span class="message-date">${msg.date}</span>
                </div>
            </div>
            <div class="message-text">${escapeHTML(msg.text)}</div>
        `;
        messageList.appendChild(card);
    }

    // Helper to prevent XSS
    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    // Handle form submission
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const nameInput = document.getElementById('name');
        const visitDateInput = document.getElementById('visit-date');
        const messageInput = document.getElementById('message');
        
        const newMessage = {
            name: nameInput.value,
            visitDate: visitDateInput.value,
            text: messageInput.value,
            date: new Date().toLocaleString('ko-KR')
        };

        // Save to localStorage
        const messages = JSON.parse(localStorage.getItem('gb_messages') || '[]');
        messages.push(newMessage);
        localStorage.setItem('gb_messages', JSON.stringify(messages));

        // Refresh list and clear form
        loadMessages();
        form.reset();
    });

    // Initial load
    loadMessages();
});
