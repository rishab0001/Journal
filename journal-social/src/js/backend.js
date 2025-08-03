// backend.js - Backend API Interface

class BackendAPI {
    constructor() {
        this.baseURL = '/api';
        this.headers = {
            'Content-Type': 'application/json'
        };
    }

    // Generic API call method
    async call(endpoint, options = {}) {
        try {
            const url = `${this.baseURL}${endpoint}`;
            const config = {
                headers: this.headers,
                ...options
            };

            const response = await fetch(url, config);

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            return await response.json();
        } catch (error) {
            console.error(`API call failed for ${endpoint}:`, error);
            throw error;
        }
    }

    // Journal APIs
    async createJournal(content, tags = [], isPrivate = false) {
        return await this.call('/journal', {
            method: 'POST',
            body: JSON.stringify({
                content,
                tags,
                isPrivate,
                createdAt: new Date().toISOString()
            })
        });
    }

    async getJournals(page = 1, limit = 10) {
        return await this.call(`/journals?page=${page}&limit=${limit}`);
    }

    async getJournalById(id) {
        return await this.call(`/journal/${id}`);
    }

    async updateJournal(id, updates) {
        return await this.call(`/journal/${id}`, {
            method: 'PUT',
            body: JSON.stringify(updates)
        });
    }

    async deleteJournal(id) {
        return await this.call(`/journal/${id}`, {
            method: 'DELETE'
        });
    }

    async likeJournal(id) {
        return await this.call(`/journal/${id}/like`, {
            method: 'POST'
        });
    }

    async unlikeJournal(id) {
        return await this.call(`/journal/${id}/unlike`, {
            method: 'POST'
        });
    }

    async commentOnJournal(id, comment) {
        return await this.call(`/journal/${id}/comment`, {
            method: 'POST',
            body: JSON.stringify({ comment })
        });
    }

    // User APIs
    async getUserProfile(userId = null) {
        const endpoint = userId ? `/user/${userId}` : '/user/profile';
        return await this.call(endpoint);
    }

    async updateUserProfile(updates) {
        return await this.call('/user/profile', {
            method: 'PUT',
            body: JSON.stringify(updates)
        });
    }

    async followUser(userId) {
        return await this.call(`/user/${userId}/follow`, {
            method: 'POST'
        });
    }

    async unfollowUser(userId) {
        return await this.call(`/user/${userId}/unfollow`, {
            method: 'POST'
        });
    }

    async getFollowers(userId = null) {
        const endpoint = userId ? `/user/${userId}/followers` : '/user/followers';
        return await this.call(endpoint);
    }

    async getFollowing(userId = null) {
        const endpoint = userId ? `/user/${userId}/following` : '/user/following';
        return await this.call(endpoint);
    }

    // Search APIs
    async search(query, filters = {}) {
        const params = new URLSearchParams({
            q: query,
            ...filters
        });
        return await this.call(`/search?${params}`);
    }

    async searchUsers(query) {
        return await this.call(`/search/users?q=${encodeURIComponent(query)}`);
    }

    async searchJournals(query) {
        return await this.call(`/search/journals?q=${encodeURIComponent(query)}`);
    }

    // Feed APIs
    async getFeed(page = 1, limit = 10) {
        return await this.call(`/feed?page=${page}&limit=${limit}`);
    }

    async getSuggestions() {
        return await this.call('/suggestions');
    }

    async getTrending() {
        return await this.call('/trending');
    }

    // Notification APIs
    async getNotifications(page = 1, limit = 20) {
        return await this.call(`/notifications?page=${page}&limit=${limit}`);
    }

    async markNotificationAsRead(id) {
        return await this.call(`/notifications/${id}/read`, {
            method: 'POST'
        });
    }

    async markAllNotificationsAsRead() {
        return await this.call('/notifications/mark-all-read', {
            method: 'POST'
        });
    }

    // Message APIs
    async getConversations() {
        return await this.call('/messages/conversations');
    }

    async getMessages(conversationId, page = 1, limit = 50) {
        return await this.call(`/messages/${conversationId}?page=${page}&limit=${limit}`);
    }

    async sendMessage(conversationId, message) {
        return await this.call('/messages/send', {
            method: 'POST',
            body: JSON.stringify({
                conversationId,
                message
            })
        });
    }

    async createConversation(userId) {
        return await this.call('/messages/conversation', {
            method: 'POST',
            body: JSON.stringify({ userId })
        });
    }

    // Ideas APIs
    async getCommunityIdeas(page = 1, limit = 20) {
        return await this.call(`/ideas/community?page=${page}&limit=${limit}`);
    }

    async submitIdea(content) {
        return await this.call('/ideas/submit', {
            method: 'POST',
            body: JSON.stringify({ content })
        });
    }

    async likeIdea(id) {
        return await this.call(`/ideas/${id}/like`, {
            method: 'POST'
        });
    }

    async useIdea(id) {
        return await this.call(`/ideas/${id}/use`, {
            method: 'POST'
        });
    }

    // Analytics APIs
    async getUserAnalytics() {
        return await this.call('/analytics/user');
    }

    async getJournalAnalytics(journalId) {
        return await this.call(`/analytics/journal/${journalId}`);
    }

    // Settings APIs
    async getSettings() {
        return await this.call('/settings');
    }

    async updateSettings(settings) {
        return await this.call('/settings', {
            method: 'PUT',
            body: JSON.stringify(settings)
        });
    }

    // Privacy APIs
    async updatePrivacySettings(settings) {
        return await this.call('/privacy', {
            method: 'PUT',
            body: JSON.stringify(settings)
        });
    }

    async blockUser(userId) {
        return await this.call(`/privacy/block/${userId}`, {
            method: 'POST'
        });
    }

    async unblockUser(userId) {
        return await this.call(`/privacy/unblock/${userId}`, {
            method: 'POST'
        });
    }

    // Report APIs
    async reportContent(contentType, contentId, reason) {
        return await this.call('/report', {
            method: 'POST',
            body: JSON.stringify({
                contentType,
                contentId,
                reason
            })
        });
    }

    // Export/Import APIs
    async exportUserData() {
        return await this.call('/export/user-data');
    }

    async importJournals(file) {
        const formData = new FormData();
        formData.append('file', file);

        return await fetch(`${this.baseURL}/import/journals`, {
            method: 'POST',
            body: formData
        }).then(response => response.json());
    }
}

// Initialize backend API
const backendAPI = new BackendAPI();

// Export for global access
window.BackendAPI = BackendAPI;
window.backendAPI = backendAPI;