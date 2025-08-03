# 📔 JournalSocial - AI-Powered Journaling Social App

A creative social journaling platform where users can share their dreams, stories, and daily thoughts with a supportive community. Built with modern web technologies and powered by AI for inspiration and assistance.

## ✨ Features

### 🔐 **Multi-Platform Authentication**
- Google OAuth integration
- Apple Sign-In support
- Email/password registration
- Phone number verification
- Secure session management

### 📖 **Journaling & Sharing**
- Write and share personal journals
- Rich text editing with AI assistance
- Privacy controls (public, friends-only, private)
- Tag system for easy categorization
- Like, comment, and share functionality

### 🤖 **AI-Powered Features**
- Daily writing prompts and inspiration
- AI writing assistance and suggestions
- Sentiment analysis for journal entries
- Dream interpretation insights
- Personalized content recommendations

### 🌙 **Dream-Focused Community**
- Dedicated spaces for dream journals
- Lucid dreaming techniques and tips
- Dream symbol interpretation
- Community challenges and prompts

### 🎨 **Modern User Interface**
- Responsive design for all devices
- Light and dark mode themes
- Smooth animations and transitions
- Instagram/Pinterest-inspired layouts
- Accessible and intuitive navigation

### 💬 **Social Features**
- Follow other journalers
- Private messaging system
- Real-time notifications
- Community idea sharing
- Trending topics and hashtags

### 📊 **Analytics & Insights**
- Personal journaling statistics
- Mood tracking over time
- Writing pattern analysis
- Goal setting and progress tracking

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn package manager

### Installation

1. **Download and extract the project**
   ```bash
   # Extract the ZIP file to your desired location
   cd journal-social-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   ```
   http://localhost:3000
   ```

### Development Mode
For development with auto-restart:
```bash
npm run dev
```

## 📁 Project Structure

```
journal-social-app/
├── public/                 # Frontend HTML pages
│   ├── index.html         # Main/Home page
│   ├── profile.html       # User profile page
│   ├── search.html        # Search and explore
│   ├── inbox.html         # Messages and DMs
│   ├── notifications.html # Notifications center
│   └── ideas.html         # AI ideas and inspiration
├── src/
│   ├── css/               # Stylesheets
│   │   ├── styles.css     # Main theme styles
│   │   └── darkmode.css   # Dark mode theme
│   └── js/                # JavaScript modules
│       ├── main.js        # Core functionality
│       ├── auth.js        # Authentication logic
│       ├── ai.js          # AI integration
│       └── backend.js     # API interface
├── server.js              # Express.js backend server
├── package.json           # Dependencies and scripts
└── README.md             # This file
```

## 🎯 Core Features Guide

### Writing Your First Journal
1. Navigate to the home page
2. Use the "Share Your Story" section in the sidebar
3. Write your thoughts, dreams, or daily experiences
4. Add relevant tags for discoverability
5. Choose privacy settings and post

### Getting AI Inspiration
1. Visit the Ideas page (`/ideas.html`)
2. Click "Get New Idea" for AI-generated prompts
3. Select themed categories (Dreams, Relationships, Travel, etc.)
4. Use ideas directly in your journal or save for later

### Exploring the Community
1. Use the search bar to find interesting content
2. Filter by journals, people, or topics
3. Follow users whose content resonates with you
4. Engage through likes, comments, and shares

### Managing Your Profile
1. Click your profile avatar in the navigation
2. Edit your bio, upload a new photo
3. View your journal analytics and statistics
4. Adjust privacy and notification settings

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
PORT=3000
NODE_ENV=development

# OAuth Credentials (replace with your own)
GOOGLE_CLIENT_ID=your-google-client-id
GOOGLE_CLIENT_SECRET=your-google-client-secret

APPLE_CLIENT_ID=your-apple-client-id
APPLE_PRIVATE_KEY=your-apple-private-key

# AI Service (OpenAI, etc.)
OPENAI_API_KEY=your-openai-api-key

# Database (MongoDB, PostgreSQL, etc.)
DATABASE_URL=your-database-connection-string

# Session Security
SESSION_SECRET=your-random-session-secret
```

### Production Deployment
1. Set `NODE_ENV=production`
2. Configure production database
3. Set up proper SSL certificates
4. Configure OAuth redirect URIs for your domain
5. Deploy to your preferred hosting platform

## 🛠️ Technology Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Modern styling with CSS Grid and Flexbox
- **JavaScript (ES6+)** - Interactive functionality
- **Web APIs** - Local storage, notifications, file handling

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web application framework
- **CORS** - Cross-origin resource sharing

### Planned Integrations
- **MongoDB/PostgreSQL** - Database storage
- **OpenAI GPT** - AI writing assistance
- **Google OAuth** - Authentication
- **Apple Sign-In** - iOS authentication
- **Twilio** - SMS verification
- **Socket.io** - Real-time messaging

## 🎨 Customization

### Themes
The app includes light and dark themes. To customize:

1. **Modify CSS variables** in `src/css/styles.css`
2. **Update dark theme** in `src/css/darkmode.css`
3. **Add new themes** by creating additional CSS files

### AI Prompts
Customize AI-generated ideas by editing the `aiIdeas` object in `server.js`:

```javascript
const aiIdeas = {
  general: [
    'Your custom prompt here...',
    // Add more prompts
  ],
  dreams: [
    'Dream-specific prompt...',
    // Add more dream prompts
  ]
  // Add new categories
};
```

## 🤝 Contributing

We welcome contributions! Here's how to get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow existing code style and structure
- Add comments for complex functionality
- Test thoroughly before submitting
- Update documentation for new features

## 📝 API Documentation

### Journal Endpoints
- `POST /api/journal` - Create new journal entry
- `GET /api/journals/feed` - Get personalized feed
- `GET /api/journals/suggestions` - Get suggested content
- `POST /api/journal/:id/like` - Like a journal entry

### AI Endpoints
- `GET /api/ai/idea` - Get random writing prompt
- `GET /api/ai/idea/:theme` - Get themed prompt
- `POST /api/ai/help` - Get writing assistance
- `POST /api/ai/sentiment` - Analyze journal sentiment

### User Endpoints
- `GET /api/user/profile` - Get user profile
- `GET /api/user/journals` - Get user's journals
- `PUT /api/user/profile` - Update profile

See `server.js` for complete API documentation.

## 🔒 Security & Privacy

- All user data is encrypted in transit
- Passwords are hashed using industry standards
- Privacy controls allow users to limit content visibility
- Optional data export for user transparency
- GDPR compliance features built-in

## 📱 Mobile Responsiveness

The app is fully responsive and works great on:
- Desktop computers (1200px+)
- Tablets (768px - 1199px)
- Mobile phones (320px - 767px)

## 🌟 Roadmap

### Phase 1 (Current)
- ✅ Core journaling functionality
- ✅ AI-powered writing prompts
- ✅ Basic social features
- ✅ Responsive design

### Phase 2 (Planned)
- 🔄 Real database integration
- 🔄 OAuth authentication
- 🔄 Push notifications
- 🔄 Advanced AI features

### Phase 3 (Future)
- 📅 Mobile app (React Native)
- 📅 Advanced analytics
- 📅 Premium features
- 📅 API for third-party integrations

## 📞 Support

For questions, suggestions, or issues:

- 📧 Email: support@journalsocial.com
- 🐛 GitHub Issues: [Create an issue](https://github.com/your-repo/journal-social/issues)
- 💬 Community: Join our Discord server

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by the growing mindfulness and journaling community
- UI/UX inspired by Instagram, Pinterest, and modern social platforms
- AI capabilities powered by OpenAI and similar services
- Icons and images from various open-source projects

---

**Happy Journaling! 📔✨**

Share your dreams, connect with others, and discover the power of reflective writing with JournalSocial.