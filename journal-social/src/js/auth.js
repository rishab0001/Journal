// auth.js - Authentication Functions

class AuthManager {
    constructor() {
        this.currentUser = null;
        this.initialize();
    }

    initialize() {
        // Check if user is already logged in
        const savedUser = localStorage.getItem('currentUser');
        if (savedUser) {
            this.currentUser = JSON.parse(savedUser);
            this.updateUIForLoggedInUser();
        }
    }

    // Google Sign-In
    async signInWithGoogle() {
        try {
            // This would integrate with Google OAuth
            console.log('Initiating Google Sign-In...');

            // Simulate successful login for demo
            const mockUser = {
                id: 'google_' + Date.now(),
                name: 'Google User',
                email: 'user@gmail.com',
                avatar: 'default_avatar.png',
                provider: 'google'
            };

            await this.loginUser(mockUser);
            return { success: true, user: mockUser };
        } catch (error) {
            console.error('Google Sign-In failed:', error);
            return { success: false, error: error.message };
        }
    }

    // Apple Sign-In
    async signInWithApple() {
        try {
            console.log('Initiating Apple Sign-In...');

            // Simulate successful login for demo
            const mockUser = {
                id: 'apple_' + Date.now(),
                name: 'Apple User',
                email: 'user@icloud.com',
                avatar: 'default_avatar.png',
                provider: 'apple'
            };

            await this.loginUser(mockUser);
            return { success: true, user: mockUser };
        } catch (error) {
            console.error('Apple Sign-In failed:', error);
            return { success: false, error: error.message };
        }
    }

    // Email/Password Sign-In
    async signInWithEmail(email, password) {
        try {
            console.log('Signing in with email:', email);

            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password })
            });

            const result = await response.json();

            if (result.success) {
                await this.loginUser(result.user);
                return { success: true, user: result.user };
            } else {
                return { success: false, error: result.error };
            }
        } catch (error) {
            console.error('Email sign-in failed:', error);
            return { success: false, error: error.message };
        }
    }

    // Phone Number Sign-In
    async signInWithPhone(phoneNumber, verificationCode) {
        try {
            console.log('Signing in with phone:', phoneNumber);

            const response = await fetch('/api/auth/phone-login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phoneNumber, verificationCode })
            });

            const result = await response.json();

            if (result.success) {
                await this.loginUser(result.user);
                return { success: true, user: result.user };
            } else {
                return { success: false, error: result.error };
            }
        } catch (error) {
            console.error('Phone sign-in failed:', error);
            return { success: false, error: error.message };
        }
    }

    // User Registration
    async registerUser(userData) {
        try {
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            });

            const result = await response.json();

            if (result.success) {
                await this.loginUser(result.user);
                return { success: true, user: result.user };
            } else {
                return { success: false, error: result.error };
            }
        } catch (error) {
            console.error('Registration failed:', error);
            return { success: false, error: error.message };
        }
    }

    // Login User (common function)
    async loginUser(user) {
        this.currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        this.updateUIForLoggedInUser();

        // Redirect to home page
        window.location.href = 'index.html';
    }

    // Logout User
    async logout() {
        this.currentUser = null;
        localStorage.removeItem('currentUser');
        sessionStorage.clear();

        // Clear any auth tokens
        await fetch('/api/auth/logout', { method: 'POST' });

        // Redirect to login page
        window.location.href = 'login.html';
    }

    // Update UI for logged in user
    updateUIForLoggedInUser() {
        if (!this.currentUser) return;

        // Update profile avatars
        const avatars = document.querySelectorAll('.profile-avatar, #profile-avatar');
        avatars.forEach(avatar => {
            if (this.currentUser.avatar) {
                avatar.src = this.currentUser.avatar;
            }
            avatar.alt = this.currentUser.name;
        });

        // Update profile name
        const nameElements = document.querySelectorAll('#profile-name, .user-name');
        nameElements.forEach(element => {
            element.textContent = this.currentUser.name;
        });
    }

    // Check if user is authenticated
    isAuthenticated() {
        return this.currentUser !== null;
    }

    // Get current user
    getCurrentUser() {
        return this.currentUser;
    }

    // Send phone verification code
    async sendPhoneVerification(phoneNumber) {
        try {
            const response = await fetch('/api/auth/send-phone-code', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ phoneNumber })
            });

            const result = await response.json();
            return result;
        } catch (error) {
            console.error('Failed to send phone verification:', error);
            return { success: false, error: error.message };
        }
    }

    // Send email verification
    async sendEmailVerification(email) {
        try {
            const response = await fetch('/api/auth/send-email-verification', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });

            const result = await response.json();
            return result;
        } catch (error) {
            console.error('Failed to send email verification:', error);
            return { success: false, error: error.message };
        }
    }

    // Verify email
    async verifyEmail(token) {
        try {
            const response = await fetch('/api/auth/verify-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ token })
            });

            const result = await response.json();
            return result;
        } catch (error) {
            console.error('Email verification failed:', error);
            return { success: false, error: error.message };
        }
    }

    // Reset password
    async resetPassword(email) {
        try {
            const response = await fetch('/api/auth/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email })
            });

            const result = await response.json();
            return result;
        } catch (error) {
            console.error('Password reset failed:', error);
            return { success: false, error: error.message };
        }
    }
}

// Initialize auth manager
const authManager = new AuthManager();

// Export for global access
window.AuthManager = AuthManager;
window.authManager = authManager;