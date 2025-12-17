console.log('Script loaded.');

// Scroll Animation for Fade In
const observerOptions = {
    threshold: 0.1
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.user-section').forEach(section => {
    observer.observe(section);
});

/* --- Journal Entry Logic --- */
document.addEventListener('DOMContentLoaded', () => {
    // Check if we are on the journal page
    const journalForm = document.getElementById('journal-form');
    const entriesContainer = document.getElementById('journal-entries');

    if (journalForm && entriesContainer) {
        // Load entries from LocalStorage
        loadEntries();

        // Handle Form Submission
        journalForm.addEventListener('submit', (e) => {
            e.preventDefault();

            // Get values
            const title = document.getElementById('entry-title').value;
            const content = document.getElementById('entry-content').value;

            if (title && content) {
                const newEntry = {
                    id: Date.now(),
                    title: title,
                    content: content,
                    date: new Date().toLocaleDateString('tr-TR', { day: 'numeric', month: 'long', year: 'numeric' })
                };

                saveEntry(newEntry);
                journalForm.reset();
                loadEntries(); // Refresh list
            }
        });
    }
});

function saveEntry(entry) {
    let entries = JSON.parse(localStorage.getItem('journalEntries')) || [];
    entries.unshift(entry); // Add to beginning
    localStorage.setItem('journalEntries', JSON.stringify(entries));
}

function loadEntries() {
    const entriesContainer = document.getElementById('journal-entries');
    // Clear existing dynamic entries (keep static example if desired, but better to clear all for clean view or append)
    // For this implementation, let's clear and re-render everything to be dynamic.
    // If you want to keep static demo, move it out of container or manage indices.
    // Let's keep it simple: Render stored entries.

    let entries = JSON.parse(localStorage.getItem('journalEntries')) || [];

    // Start with empty or static content? Let's just prepend new ones or fully replace.
    // To avoid duplicating the static example HTML, let's clear the container first.
    entriesContainer.innerHTML = '';

    if (entries.length === 0) {
        entriesContainer.innerHTML = '<p style="text-align:center; opacity:0.6;">Henüz yazı yok. İlk yazınızı yukarıdan ekleyin!</p>';
        return;
    }

    entries.forEach(entry => {
        const dateParts = entry.date.split(' '); // simple split for TR format "17 Aralık 2024"

        const article = document.createElement('article');
        article.classList.add('journal-entry');

        article.innerHTML = `
            <div class="entry-date">
                <span class="day">${dateParts[0] || ''}</span>
                <span class="month">${dateParts[1] || ''}</span>
                <span class="year">${dateParts[2] || ''}</span>
            </div>
            <div class="entry-content">
                <h2>${entry.title}</h2>
                <p>${entry.content}</p>
                <button onclick="deleteEntry(${entry.id})" style="position:absolute; top:15px; right:15px; border:none; background:transparent; color:#ef4444; cursor:pointer;" title="Sil">🗑️</button>
            </div>
        `;

        entriesContainer.appendChild(article);
    });
}

function deleteEntry(id) {
    if (confirm('Bu yazıyı silmek istediğinize emin misiniz?')) {
        let entries = JSON.parse(localStorage.getItem('journalEntries')) || [];
        entries = entries.filter(entry => entry.id !== id);
        localStorage.setItem('journalEntries', JSON.stringify(entries));
        loadEntries();
    }
}
