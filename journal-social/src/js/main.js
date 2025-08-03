// main.js - Frontend JavaScript for JournalSocial

// Initialize the application
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
    loadInitialData();
    setupEventListeners();
});

// Application Initialization
function initializeApp() {
    console.log('JournalSocial initialized');

    // Check for saved theme preference
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
        setTheme(savedTheme);
    }

    // Load user profile if logged in
    loadUserProfile();
}

// Theme Management
function toggleTheme() {
    const body = document.body;
    const currentTheme = body.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';

    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
}

function setTheme(theme) {
    const body = document.body;
    const themeToggle = document.getElementById('toggle-theme');

    body.setAttribute('data-theme', theme);

    if (themeToggle) {
        themeToggle.textContent = theme === 'dark' ? '☀️' : '🌙';
    }
}

// Profile Menu Toggle
function toggleProfileMenu() {
    const dropdown = document.getElementById('profile-dropdown');
    if (dropdown) {
        dropdown.style.display = dropdown.style.display === 'block' ? 'none' : 'block';
    }
}

// Close profile menu when clicking outside
document.addEventListener('click', function(event) {
    const profileMenu = document.querySelector('.profile-menu');
    const dropdown = document.getElementById('profile-dropdown');

    if (dropdown && profileMenu && !profileMenu.contains(event.target)) {
        dropdown.style.display = 'none';
    }
});

// Search Functionality
function setupEventListeners() {
    // Theme toggle
    const themeToggle = document.getElementById('toggle-theme');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }

    // Search functionality
    const searchBar = document.getElementById('main-search');
    if (searchBar) {
        searchBar.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                performSearch(this.value);
            }
        });
    }

    const searchBtn = document.querySelector('.search-btn');
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchBar = document.getElementById('main-search');
            if (searchBar) {
                performSearch(searchBar.value);
            }
        });
    }

    // Message input
    const messageInput = document.getElementById('message-input');
    if (messageInput) {
        messageInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                sendMessage();
            }
        });
    }
}

function performSearch(query) {
    if (!query.trim()) return;

    console.log('Searching for:', query);
    // Redirect to search page with query
    window.location.href = `search.html?q=${encodeURIComponent(query)}`;
}

// Load Initial Data
async function loadInitialData() {
    try {
        // Load suggestions
        await loadSuggestions();

        // Load journal feed
        await loadJournalFeed();

        // Load daily AI idea
        await loadDailyIdea();

        // Load page-specific data
        const currentPage = getCurrentPage();
        switch(currentPage) {
            case 'profile':
                await loadProfileData();
                break;
            case 'search':
                await loadSearchResults();
                break;
            case 'notifications':
                await loadNotifications();
                break;
            case 'inbox':
                await loadConversations();
                break;
            case 'ideas':
                await loadIdeasPage();
                break;
        }
    } catch (error) {
        console.error('Error loading initial data:', error);
    }
}

function getCurrentPage() {
    const path = window.location.pathname;
    if (path.includes('profile')) return 'profile';
    if (path.includes('search')) return 'search';
    if (path.includes('notifications')) return 'notifications';
    if (path.includes('inbox')) return 'inbox';
    if (path.includes('ideas')) return 'ideas';
    return 'home';
}

// API Calls
async function apiCall(endpoint, options = {}) {
    try {
        const response = await fetch(`/api${endpoint}`, {
            headers: {
                'Content-Type': 'application/json',
                ...options.headers
            },
            ...options
        });

        if (!response.ok) {
            throw new Error(`API call failed: ${response.status}`);
        }

        return await response.json();
    } catch (error) {
        console.error('API call error:', error);
        return null;
    }
}

// Journal Functions
async function postJournal() {
    const input = document.getElementById('journal-input');
    if (!input) return;

    const content = input.value.trim();
    if (!content) {
        alert('Please write something before posting!');
        return;
    }

    try {
        const result = await apiCall('/journal', {
            method: 'POST',
            body: JSON.stringify({ content })
        });

        if (result && result.success) {
            input.value = '';
            showNotification('Journal posted successfully!', 'success');
            await loadJournalFeed(); // Refresh the feed
        } else {
            showNotification('Failed to post journal. Please try again.', 'error');
        }
    } catch (error) {
        console.error('Error posting journal:', error);
        showNotification('Error posting journal. Please try again.', 'error');
    }
}

async function loadSuggestions() {
    const container = document.getElementById('suggested-journals');
    if (!container) return;

    try {
        const suggestions = await apiCall('/journals/suggestions');

        if (suggestions && suggestions.length > 0) {
            container.innerHTML = suggestions.map(journal => `
                <div class="suggestion-item" onclick="viewJournal('${journal.id}')">
                    <div class="suggestion-author">
                        <img src="default_avatar.png" alt="${journal.username}">
                        <strong>${journal.username}</strong>
                    </div>
                    <p>${journal.preview}</p>
                    <div class="suggestion-stats">
                        <span>❤️ ${journal.likes || 0}</span>
                        <span>💬 ${journal.comments || 0}</span>
                    </div>
                </div>
            `).join('');
        } else {
            container.innerHTML = '<div class="suggestion-item">No suggestions available at the moment.</div>';
        }
    } catch (error) {
        console.error('Error loading suggestions:', error);
        container.innerHTML = '<div class="suggestion-item">Error loading suggestions.</div>';
    }
}

async function loadJournalFeed() {
    const container = document.getElementById('journal-feed') || document.getElementById('main-feed');
    if (!container) return;

    try {
        const feed = await apiCall('/journals/feed');

        if (feed && feed.length > 0) {
            container.innerHTML = feed.map(journal => `
                <div class="feed-item" onclick="viewJournal('${journal.id}')">
                    <div class="feed-header">
                        <img src="default_avatar.png" alt="${journal.username}">
                        <div class="feed-info">
                            <strong>${journal.username}</strong>
                            <span class="feed-time">${formatTime(journal.created_at)}</span>
                        </div>
                    </div>
                    <div class="feed-content">
                        <p>${journal.content}</p>
                    </div>
                    <div class="feed-actions">
                        <button onclick="event.stopPropagation(); likeJournal('${journal.id}')">
                            ❤️ ${journal.likes || 0}
                        </button>
                        <button onclick="event.stopPropagation(); commentOnJournal('${journal.id}')">
                            💬 ${journal.comments || 0}
                        </button>
                        <button onclick="event.stopPropagation(); shareJournal('${journal.id}')">
                            📤 Share
                        </button>
                    </div>
                </div>
            `).join('');
        } else {
            container.innerHTML = '<div class="feed-item">No journals to show. Start following people or write your first journal!</div>';
        }
    } catch (error) {
        console.error('Error loading feed:', error);
        container.innerHTML = '<div class="feed-item">Error loading feed.</div>';
    }
}

// AI Functions
async function generateAIIdea() {
    try {
        const idea = await apiCall('/ai/idea');
        const ideaElement = document.getElementById('daily-idea') || document.getElementById('ai-generated-idea');

        if (ideaElement && idea) {
            ideaElement.textContent = idea.idea;
            showNotification('New AI idea generated!', 'success');
        }
    } catch (error) {
        console.error('Error generating AI idea:', error);
        showNotification('Failed to generate new idea. Please try again.', 'error');
    }
}

async function loadDailyIdea() {
    const ideaElement = document.getElementById('daily-idea');
    if (!ideaElement) return;

    try {
        const idea = await apiCall('/ai/idea');
        if (idea) {
            ideaElement.textContent = idea.idea;
        }
    } catch (error) {
        console.error('Error loading daily idea:', error);
        ideaElement.textContent = 'Unable to load daily inspiration. Please try again later.';
    }
}

async function generateThemeIdea(theme) {
    try {
        const idea = await apiCall(`/ai/idea/${theme}`);
        const ideaElement = document.getElementById('ai-generated-idea');

        if (ideaElement && idea) {
            ideaElement.textContent = idea.idea;
            showNotification(`New ${theme} idea generated!`, 'success');
        }
    } catch (error) {
        console.error('Error generating theme idea:', error);
        showNotification('Failed to generate themed idea. Please try again.', 'error');
    }
}

async function getAIHelp() {
    const input = document.getElementById('journal-input');
    if (!input) return;

    const currentText = input.value.trim();

    try {
        const help = await apiCall('/ai/help', {
            method: 'POST',
            body: JSON.stringify({ text: currentText })
        });

        if (help && help.suggestion) {
            input.value = currentText + (currentText ? '\n\n' : '') + help.suggestion;
            showNotification('AI writing assistance added!', 'success');
        }
    } catch (error) {
        console.error('Error getting AI help:', error);
        showNotification('Failed to get AI assistance. Please try again.', 'error');
    }
}

// Profile Functions
async function loadUserProfile() {
    try {
        const profile = await apiCall('/user/profile');
        if (profile) {
            updateProfileDisplay(profile);
        }
    } catch (error) {
        console.error('Error loading user profile:', error);
    }
}

function updateProfileDisplay(profile) {
    // Update profile name
    const nameElement = document.getElementById('profile-name');
    if (nameElement) {
        nameElement.textContent = profile.name || 'User';
    }

    // Update profile bio
    const bioElement = document.getElementById('profile-bio');
    if (bioElement) {
        bioElement.textContent = profile.bio || 'No bio available';
    }

    // Update profile avatar
    const avatarElements = document.querySelectorAll('.profile-avatar, #profile-avatar');
    avatarElements.forEach(element => {
        if (profile.avatar) {
            element.src = profile.avatar;
        }
    });
}

async function loadProfileData() {
    const journalsContainer = document.getElementById('user-journals');
    if (!journalsContainer) return;

    try {
        const userJournals = await apiCall('/user/journals');

        if (userJournals && userJournals.length > 0) {
            journalsContainer.innerHTML = userJournals.map(journal => `
                <div class="journal-card" onclick="viewJournal('${journal.id}')">
                    <div class="journal-preview">
                        <p>${journal.content.substring(0, 150)}${journal.content.length > 150 ? '...' : ''}</p>
                    </div>
                    <div class="journal-meta">
                        <span>${formatTime(journal.created_at)}</span>
                        <div class="journal-stats">
                            <span>❤️ ${journal.likes || 0}</span>
                            <span>💬 ${journal.comments || 0}</span>
                        </div>
                    </div>
                </div>
            `).join('');
        } else {
            journalsContainer.innerHTML = '<p>No journals yet. Start writing your first journal!</p>';
        }
    } catch (error) {
        console.error('Error loading profile data:', error);
        journalsContainer.innerHTML = '<p>Error loading journals.</p>';
    }
}

// Tab Functions
function switchTab(tabName) {
    // Hide all tab contents
    document.querySelectorAll('.tab-content').forEach(tab => {
        tab.classList.remove('active');
    });

    // Remove active class from all tab buttons
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Show selected tab content
    const selectedTab = document.getElementById(`${tabName}-tab`);
    if (selectedTab) {
        selectedTab.classList.add('active');
    }

    // Add active class to clicked button
    event.target.classList.add('active');
}

// Search Functions
async function loadSearchResults() {
    const urlParams = new URLSearchParams(window.location.search);
    const query = urlParams.get('q');

    if (query) {
        const searchBar = document.getElementById('main-search');
        if (searchBar) {
            searchBar.value = query;
        }

        await performActualSearch(query);
    }
}

async function performActualSearch(query) {
    const resultsContainer = document.getElementById('search-grid');
    if (!resultsContainer) return;

    try {
        const results = await apiCall(`/search?q=${encodeURIComponent(query)}`);

        if (results && results.length > 0) {
            resultsContainer.innerHTML = results.map(result => `
                <div class="search-result-item" onclick="viewSearchResult('${result.type}', '${result.id}')">
                    <div class="result-header">
                        <img src="default_avatar.png" alt="${result.title}">
                        <div class="result-info">
                            <h4>${result.title}</h4>
                            <span class="result-type">${result.type}</span>
                        </div>
                    </div>
                    <p class="result-preview">${result.preview}</p>
                    <div class="result-stats">
                        <span>❤️ ${result.likes || 0}</span>
                        <span>💬 ${result.comments || 0}</span>
                    </div>
                </div>
            `).join('');
        } else {
            resultsContainer.innerHTML = '<div class="search-result-item">No results found for your search.</div>';
        }
    } catch (error) {
        console.error('Error performing search:', error);
        resultsContainer.innerHTML = '<div class="search-result-item">Error performing search.</div>';
    }
}

function filterSearch(filter) {
    // Remove active class from all filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Add active class to clicked button
    event.target.classList.add('active');

    // Perform filtered search
    const searchBar = document.getElementById('main-search');
    const query = searchBar ? searchBar.value : '';

    performFilteredSearch(query, filter);
}

async function performFilteredSearch(query, filter) {
    const resultsContainer = document.getElementById('search-grid');
    if (!resultsContainer) return;

    try {
        const results = await apiCall(`/search?q=${encodeURIComponent(query)}&filter=${filter}`);

        if (results && results.length > 0) {
            resultsContainer.innerHTML = results.map(result => `
                <div class="search-result-item" onclick="viewSearchResult('${result.type}', '${result.id}')">
                    <div class="result-header">
                        <img src="default_avatar.png" alt="${result.title}">
                        <div class="result-info">
                            <h4>${result.title}</h4>
                            <span class="result-type">${result.type}</span>
                        </div>
                    </div>
                    <p class="result-preview">${result.preview}</p>
                </div>
            `).join('');
        } else {
            resultsContainer.innerHTML = '<div class="search-result-item">No results found for this filter.</div>';
        }
    } catch (error) {
        console.error('Error performing filtered search:', error);
    }
}

// Notification Functions
async function loadNotifications() {
    const container = document.getElementById('notifications-list');
    if (!container) return;

    try {
        const notifications = await apiCall('/notifications');

        if (notifications && notifications.length > 0) {
            container.innerHTML = notifications.map(notification => `
                <div class="notification-item ${notification.read ? '' : 'unread'}">
                    <img src="default_avatar.png" alt="${notification.from_user}">
                    <div class="notification-content">
                        <p><strong>${notification.from_user}</strong> ${notification.message}</p>
                        <span class="notification-time">${formatTime(notification.created_at)}</span>
                    </div>
                    <div class="notification-action">
                        <button class="view-btn" onclick="viewNotification('${notification.id}')">View</button>
                    </div>
                </div>
            `).join('');
        } else {
            container.innerHTML = '<div class="notification-item">No notifications yet.</div>';
        }
    } catch (error) {
        console.error('Error loading notifications:', error);
        container.innerHTML = '<div class="notification-item">Error loading notifications.</div>';
    }
}

function filterNotifications(filter) {
    // Remove active class from all filter buttons
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });

    // Add active class to clicked button
    event.target.classList.add('active');

    // Filter notifications (implement actual filtering logic)
    console.log('Filtering notifications by:', filter);
}

// Message Functions
async function loadConversations() {
    const container = document.getElementById('conversations-list');
    if (!container) return;

    try {
        const conversations = await apiCall('/messages/conversations');

        if (conversations && conversations.length > 0) {
            container.innerHTML = conversations.map(conv => `
                <div class="conversation-item ${conv.unread_count > 0 ? 'unread' : ''}" onclick="openConversation('${conv.id}')">
                    <img src="default_avatar.png" alt="${conv.other_user}">
                    <div class="conversation-info">
                        <h4>${conv.other_user}</h4>
                        <p>${conv.last_message}</p>
                        <span class="timestamp">${formatTime(conv.updated_at)}</span>
                    </div>
                    ${conv.unread_count > 0 ? `<div class="unread-badge">${conv.unread_count}</div>` : ''}
                </div>
            `).join('');
        } else {
            container.innerHTML = '<div class="conversation-item">No conversations yet.</div>';
        }
    } catch (error) {
        console.error('Error loading conversations:', error);
        container.innerHTML = '<div class="conversation-item">Error loading conversations.</div>';
    }
}

async function sendMessage() {
    const input = document.getElementById('message-input');
    if (!input) return;

    const message = input.value.trim();
    if (!message) return;

    // Get current conversation ID (you'll need to implement this)
    const conversationId = getCurrentConversationId();

    try {
        const result = await apiCall('/messages/send', {
            method: 'POST',
            body: JSON.stringify({
                conversation_id: conversationId,
                message: message
            })
        });

        if (result && result.success) {
            input.value = '';
            // Add message to UI immediately
            addMessageToUI(message, true);
        }
    } catch (error) {
        console.error('Error sending message:', error);
        showNotification('Failed to send message. Please try again.', 'error');
    }
}

function addMessageToUI(message, isSent) {
    const container = document.getElementById('messages-container');
    if (!container) return;

    const messageElement = document.createElement('div');
    messageElement.className = `message ${isSent ? 'sent' : 'received'}`;
    messageElement.innerHTML = `
        ${!isSent ? '<img src="default_avatar.png" alt="User">' : ''}
        <div class="message-content">
            <p>${message}</p>
            <span class="message-time">${new Date().toLocaleTimeString()}</span>
        </div>
    `;

    container.appendChild(messageElement);
    container.scrollTop = container.scrollHeight;
}

function getCurrentConversationId() {
    // This should return the current active conversation ID
    // For now, return a default value
    return 'default-conversation';
}

// Ideas Page Functions
async function loadIdeasPage() {
    await generateAIIdea(); // Load initial AI idea
    await loadCommunityIdeas();
}

async function loadCommunityIdeas() {
    const container = document.querySelector('.community-ideas-grid');
    if (!container) return;

    try {
        const ideas = await apiCall('/ideas/community');

        if (ideas && ideas.length > 0) {
            container.innerHTML = ideas.map(idea => `
                <div class="idea-card">
                    <div class="idea-author">
                        <img src="default_avatar.png" alt="${idea.author}">
                        <span>${idea.author}</span>
                    </div>
                    <p>"${idea.content}"</p>
                    <div class="idea-stats">
                        <span>❤️ ${idea.likes}</span>
                        <span>💬 ${idea.comments}</span>
                        <span>📝 ${idea.uses} used</span>
                    </div>
                </div>
            `).join('');
        }
    } catch (error) {
        console.error('Error loading community ideas:', error);
    }
}

function useIdea(type) {
    const ideaText = document.getElementById('ai-generated-idea').textContent;
    const journalInput = document.getElementById('journal-input');

    if (journalInput && ideaText) {
        journalInput.value = `Inspired by: "${ideaText}"\n\n`;
        journalInput.focus();
        showNotification('Idea added to your journal!', 'success');
    }
}

function saveIdea(type) {
    const ideaText = document.getElementById('ai-generated-idea').textContent;

    // Save to local storage for now
    const savedIdeas = JSON.parse(localStorage.getItem('savedIdeas') || '[]');
    savedIdeas.push({
        text: ideaText,
        type: type,
        saved_at: new Date().toISOString()
    });
    localStorage.setItem('savedIdeas', JSON.stringify(savedIdeas));

    showNotification('Idea saved!', 'success');
}

// Modal Functions
function showContributeModal() {
    const modal = document.getElementById('contribute-modal');
    if (modal) {
        modal.style.display = 'block';
    }
}

function closeContributeModal() {
    const modal = document.getElementById('contribute-modal');
    if (modal) {
        modal.style.display = 'none';
    }
}

async function submitIdea() {
    const input = document.getElementById('idea-input');
    if (!input) return;

    const idea = input.value.trim();
    if (!idea) {
        alert('Please write an idea before submitting!');
        return;
    }

    try {
        const result = await apiCall('/ideas/submit', {
            method: 'POST',
            body: JSON.stringify({ content: idea })
        });

        if (result && result.success) {
            input.value = '';
            closeContributeModal();
            showNotification('Thank you for contributing an idea!', 'success');
            await loadCommunityIdeas(); // Refresh the ideas
        }
    } catch (error) {
        console.error('Error submitting idea:', error);
        showNotification('Failed to submit idea. Please try again.', 'error');
    }
}

// Utility Functions
function formatTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const diff = now - date;

    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;

    return date.toLocaleDateString();
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <span>${message}</span>
        <button onclick="this.parentElement.remove()">×</button>
    `;

    // Add to page
    document.body.appendChild(notification);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

function viewJournal(journalId) {
    // Navigate to journal detail page
    window.location.href = `journal.html?id=${journalId}`;
}

function viewSearchResult(type, id) {
    // Navigate to appropriate page based on result type
    switch(type) {
        case 'journal':
            window.location.href = `journal.html?id=${id}`;
            break;
        case 'user':
            window.location.href = `profile.html?user=${id}`;
            break;
        default:
            console.log('Viewing result:', type, id);
    }
}

function likeJournal(journalId) {
    // Implement like functionality
    apiCall(`/journal/${journalId}/like`, { method: 'POST' })
        .then(result => {
            if (result && result.success) {
                showNotification('Journal liked!', 'success');
                // Update UI to reflect the like
            }
        })
        .catch(error => {
            console.error('Error liking journal:', error);
            showNotification('Failed to like journal.', 'error');
        });
}

function commentOnJournal(journalId) {
    // Navigate to journal page for commenting
    window.location.href = `journal.html?id=${journalId}#comments`;
}

function shareJournal(journalId) {
    // Implement share functionality
    if (navigator.share) {
        navigator.share({
            title: 'Check out this journal on JournalSocial',
            url: `${window.location.origin}/journal.html?id=${journalId}`
        });
    } else {
        // Fallback: copy to clipboard
        const url = `${window.location.origin}/journal.html?id=${journalId}`;
        navigator.clipboard.writeText(url).then(() => {
            showNotification('Journal link copied to clipboard!', 'success');
        });
    }
}

function logout() {
    // Clear user data and redirect to login
    localStorage.clear();
    sessionStorage.clear();
    window.location.href = 'index.html';
}

// View functions for different content types
function viewStory(storyId) {
    console.log('Viewing story:', storyId);
    // Implement story viewing functionality
}

function viewNotification(notificationId) {
    // Mark notification as read and navigate to relevant content
    apiCall(`/notifications/${notificationId}/read`, { method: 'POST' });
    console.log('Viewing notification:', notificationId);
}

function openConversation(conversationId) {
    // Load messages for the selected conversation
    console.log('Opening conversation:', conversationId);
    // Implement conversation loading functionality
}

// Add notification styles to document head
const notificationStyles = `
    <style>
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            padding: 1rem 1.5rem;
            border-radius: 10px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.2);
            z-index: 2000;
            display: flex;
            align-items: center;
            gap: 1rem;
            max-width: 300px;
            animation: slideIn 0.3s ease;
        }

        .notification-success {
            border-left: 4px solid #48bb78;
        }

        .notification-error {
            border-left: 4px solid #e53e3e;
        }

        .notification-info {
            border-left: 4px solid #667eea;
        }

        .notification button {
            background: none;
            border: none;
            font-size: 1.2rem;
            cursor: pointer;
            padding: 0;
            margin: 0;
            color: #718096;
        }

        @keyframes slideIn {
            from { transform: translateX(100%); opacity: 0; }
            to { transform: translateX(0); opacity: 1; }
        }

        body[data-theme="dark"] .notification {
            background: #2d3748;
            color: #e2e8f0;
        }
    </style>
`;

document.head.insertAdjacentHTML('beforeend', notificationStyles);

// Export functions for use in other modules
window.JournalSocial = {
    toggleTheme,
    toggleProfileMenu,
    performSearch,
    postJournal,
    generateAIIdea,
    switchTab,
    filterSearch,
    filterNotifications,
    sendMessage,
    showContributeModal,
    closeContributeModal,
    submitIdea,
    useIdea,
    saveIdea,
    generateThemeIdea,
    getAIHelp,
    viewJournal,
    likeJournal,
    commentOnJournal,
    shareJournal,
    logout
};