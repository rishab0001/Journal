// server.js - Node.js Express Backend for JournalSocial

const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

// Serve static files from src directory
app.use('/src', express.static('src'));

// In-memory database (replace with real database in production)
let users = [
    {
        id: '1',
        name: 'Dream Walker',
        email: 'dreamer@journalsocial.com',
        bio: 'Exploring the depths of consciousness through journaling and lucid dreaming.',
        avatar: 'default_avatar.png',
        followers: 1200,
        following: 89,
        journalCount: 142
    }
];

let journals = [
    {
        id: '1',
        userId: '1',
        username: 'Dream Walker',
        content: 'Had the most incredible lucid dream last night. I was flying over a crystal city with rainbow bridges connecting floating islands. The level of detail was astounding - I could feel the wind, smell the ocean below, and hear music that seemed to come from the crystals themselves.',
        preview: 'Had the most incredible lucid dream last night...',
        likes: 234,
        comments: 45,
        tags: ['luciddreaming', 'dreams', 'flying'],
        created_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(), // 2 hours ago
        isPrivate: false
    },
    {
        id: '2',
        userId: '1',
        username: 'Night Thinker',
        content: 'Meditation before sleep has been a game-changer for my dream recall. Tonight I practiced the MILD technique - telling myself I would recognize when I was dreaming. The key is maintaining awareness while letting the mind drift.',
        preview: 'Meditation before sleep has been a game-changer...',
        likes: 156,
        comments: 23,
        tags: ['meditation', 'dreamrecall', 'MILD'],
        created_at: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(), // 5 hours ago
        isPrivate: false
    },
    {
        id: '3',
        userId: '1',
        username: 'Moon Writer',
        content: 'Started a dream journal three weeks ago and the difference is remarkable. My dreams are becoming more vivid and I\'m starting to notice recurring symbols. Last night, there was a white owl that seemed to be trying to tell me something important.',
        preview: 'Started a dream journal three weeks ago...',
        likes: 89,
        comments: 17,
        tags: ['dreamjournal', 'symbols', 'owls'],
        created_at: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(), // 8 hours ago
        isPrivate: false
    }
];

let notifications = [
    {
        id: '1',
        from_user: 'Dream Walker',
        message: 'liked your journal "My First Lucid Dream"',
        created_at: new Date(Date.now() - 5 * 60 * 1000).toISOString(),
        read: false,
        type: 'like'
    },
    {
        id: '2',
        from_user: 'Night Thinker',
        message: 'commented on your journal',
        created_at: new Date(Date.now() - 12 * 60 * 1000).toISOString(),
        read: false,
        type: 'comment'
    },
    {
        id: '3',
        from_user: 'Moon Writer',
        message: 'started following you',
        created_at: new Date(Date.now() - 60 * 60 * 1000).toISOString(),
        read: true,
        type: 'follow'
    }
];

let conversations = [
    {
        id: '1',
        other_user: 'Dream Walker',
        last_message: 'That\'s an amazing lucid dream experience!',
        updated_at: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
        unread_count: 2
    },
    {
        id: '2',
        other_user: 'Night Thinker',
        last_message: 'Would love to collaborate on a dream journal...',
        updated_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
        unread_count: 0
    }
];

let communityIdeas = [
    {
        id: '1',
        author: 'Dream Walker',
        content: 'Describe the most vivid color you\'ve ever seen in a dream',
        likes: 234,
        comments: 45,
        uses: 89,
        created_at: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString()
    },
    {
        id: '2',
        author: 'Night Thinker',
        content: 'Write a letter to your past self about a lesson you learned',
        likes: 156,
        comments: 23,
        uses: 67,
        created_at: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString()
    }
];

// AI Ideas database
const aiIdeas = {
    general: [
        'Write about a world where dreams are shared experiences and people can visit each other\'s subconscious minds.',
        'Describe a day when you could control time - would you slow it down, speed it up, or stop it completely?',
        'Imagine you could have a conversation with your future self. What questions would you ask?',
        'Write about a place that only exists in your imagination but feels completely real.',
        'Describe the perfect moment of peace you\'ve ever experienced or hope to experience.'
    ],
    dreams: [
        'Write about the most vivid dream you\'ve ever had and what you think it meant.',
        'Describe a recurring dream and explore why it might keep coming back.',
        'Imagine teaching someone how to lucid dream - what steps would you give them?',
        'Write about a nightmare that taught you something important about yourself.',
        'Describe what your ideal dream world would look like and what you\'d do there.'
    ],
    relationships: [
        'Write a letter of gratitude to someone who changed your life.',
        'Describe the qualities of your ideal friendship and how you can be that friend to others.',
        'Write about a difficult conversation you need to have or wish you had handled differently.',
        'Describe how you\'ve grown in your ability to love and be loved.',
        'Write about someone who believes in you more than you believe in yourself.'
    ],
    travel: [
        'Describe a place you\'ve never been but dream of visiting, and why it calls to you.',
        'Write about the most transformative journey you\'ve ever taken, whether physical or emotional.',
        'Imagine you could visit any time period in history - where would you go and what would you do?',
        'Describe your perfect day in a foreign city you\'ve always wanted to explore.',
        'Write about what \"home\" means to you and how that definition has changed over time.'
    ],
    creativity: [
        'Write about a creative project you\'ve always wanted to start but haven\'t yet.',
        'Describe the creative process that brings you the most joy and why.',
        'Write about an artist, writer, or creator who inspires you and what you\'ve learned from their work.',
        'Describe a moment when you felt most creatively alive and connected to your artistic self.',
        'Write about overcoming a creative block and what helped you break through.'
    ],
    mindfulness: [
        'Write about a moment today when you felt completely present and aware.',
        'Describe your relationship with silence and solitude.',
        'Write about what gratitude means to you and how practicing it has changed your perspective.',
        'Describe a mindfulness practice that has helped you find peace in difficult times.',
        'Write about the difference between hearing and truly listening, and when you\'ve experienced each.'
    ]
};

// Routes

// Health check
app.get('/api/health', (req, res) => {
    res.json({ status: 'healthy', timestamp: new Date().toISOString() });
});

// Journal routes
app.post('/api/journal', (req, res) => {
    const { content, tags = [], isPrivate = false } = req.body;

    if (!content || content.trim().length === 0) {
        return res.status(400).json({ success: false, error: 'Content is required' });
    }

    const newJournal = {
        id: String(journals.length + 1),
        userId: '1', // Default user for demo
        username: 'Current User',
        content: content.trim(),
        preview: content.trim().substring(0, 100) + (content.length > 100 ? '...' : ''),
        likes: 0,
        comments: 0,
        tags: tags,
        created_at: new Date().toISOString(),
        isPrivate: isPrivate
    };

    journals.unshift(newJournal); // Add to beginning of array
    res.json({ success: true, journal: newJournal });
});

app.get('/api/journals/suggestions', (req, res) => {
    // Return random selection of public journals
    const publicJournals = journals.filter(j => !j.isPrivate);
    const suggestions = publicJournals.slice(0, 5).map(journal => ({
        id: journal.id,
        username: journal.username,
        preview: journal.preview,
        likes: journal.likes,
        comments: journal.comments
    }));

    res.json(suggestions);
});

app.get('/api/journals/feed', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const offset = (page - 1) * limit;

    const publicJournals = journals.filter(j => !j.isPrivate);
    const paginatedJournals = publicJournals.slice(offset, offset + limit);

    res.json(paginatedJournals);
});

app.get('/api/journal/:id', (req, res) => {
    const journal = journals.find(j => j.id === req.params.id);
    if (!journal) {
        return res.status(404).json({ success: false, error: 'Journal not found' });
    }
    res.json({ success: true, journal });
});

app.post('/api/journal/:id/like', (req, res) => {
    const journal = journals.find(j => j.id === req.params.id);
    if (!journal) {
        return res.status(404).json({ success: false, error: 'Journal not found' });
    }

    journal.likes = (journal.likes || 0) + 1;
    res.json({ success: true, likes: journal.likes });
});

// AI routes
app.get('/api/ai/idea', (req, res) => {
    const generalIdeas = aiIdeas.general;
    const randomIdea = generalIdeas[Math.floor(Math.random() * generalIdeas.length)];
    res.json({ success: true, idea: randomIdea, category: 'general' });
});

app.get('/api/ai/idea/:theme', (req, res) => {
    const theme = req.params.theme;
    const themeIdeas = aiIdeas[theme] || aiIdeas.general;
    const randomIdea = themeIdeas[Math.floor(Math.random() * themeIdeas.length)];
    res.json({ success: true, idea: randomIdea, category: theme });
});

app.post('/api/ai/help', (req, res) => {
    const { text } = req.body;

    // Simple AI assistance simulation
    const suggestions = [
        'Consider exploring how this experience made you feel emotionally.',
        'Try describing the sensory details - what did you see, hear, smell, or touch?',
        'What lesson or insight did you gain from this experience?',
        'How does this connect to other experiences in your life?',
        'What would you tell someone else going through something similar?'
    ];

    const randomSuggestion = suggestions[Math.floor(Math.random() * suggestions.length)];
    res.json({ success: true, suggestion: randomSuggestion });
});

app.post('/api/ai/sentiment', (req, res) => {
    const { text } = req.body;

    // Simple sentiment analysis simulation
    const positiveWords = ['happy', 'joy', 'amazing', 'wonderful', 'great', 'love', 'beautiful', 'peaceful'];
    const negativeWords = ['sad', 'angry', 'frustrated', 'worried', 'difficult', 'problem', 'pain', 'hurt'];

    const words = text.toLowerCase().split(/\s+/);
    let positiveCount = 0;
    let negativeCount = 0;

    words.forEach(word => {
        if (positiveWords.includes(word)) positiveCount++;
        if (negativeWords.includes(word)) negativeCount++;
    });

    let sentiment = 'neutral';
    let confidence = 0.6;

    if (positiveCount > negativeCount) {
        sentiment = 'positive';
        confidence = Math.min(0.9, 0.6 + (positiveCount - negativeCount) * 0.1);
    } else if (negativeCount > positiveCount) {
        sentiment = 'negative';
        confidence = Math.min(0.9, 0.6 + (negativeCount - positiveCount) * 0.1);
    }

    res.json({
        success: true,
        sentiment,
        confidence,
        emotions: sentiment === 'positive' ? ['joy', 'contentment'] : sentiment === 'negative' ? ['concern', 'reflection'] : ['calm', 'neutral']
    });
});

// User routes
app.get('/api/user/profile', (req, res) => {
    // Return current user profile
    const user = users[0]; // Default user for demo
    res.json(user);
});

app.get('/api/user/journals', (req, res) => {
    // Return user's journals
    const userJournals = journals.filter(j => j.userId === '1');
    res.json(userJournals);
});

// Search routes
app.get('/api/search', (req, res) => {
    const query = req.query.q || '';
    const filter = req.query.filter || 'all';

    if (!query.trim()) {
        return res.json([]);
    }

    let results = [];

    // Search journals
    if (filter === 'all' || filter === 'journals') {
        const matchingJournals = journals.filter(j => 
            !j.isPrivate && 
            (j.content.toLowerCase().includes(query.toLowerCase()) || 
             j.tags.some(tag => tag.toLowerCase().includes(query.toLowerCase())))
        ).map(j => ({
            id: j.id,
            type: 'journal',
            title: j.username,
            preview: j.preview,
            likes: j.likes,
            comments: j.comments
        }));
        results.push(...matchingJournals);
    }

    // Search users
    if (filter === 'all' || filter === 'people') {
        const matchingUsers = users.filter(u => 
            u.name.toLowerCase().includes(query.toLowerCase()) ||
            u.bio.toLowerCase().includes(query.toLowerCase())
        ).map(u => ({
            id: u.id,
            type: 'user',
            title: u.name,
            preview: u.bio,
            likes: u.followers,
            comments: u.following
        }));
        results.push(...matchingUsers);
    }

    res.json(results);
});

// Notification routes
app.get('/api/notifications', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;

    const paginatedNotifications = notifications.slice(offset, offset + limit);
    res.json(paginatedNotifications);
});

app.post('/api/notifications/:id/read', (req, res) => {
    const notification = notifications.find(n => n.id === req.params.id);
    if (notification) {
        notification.read = true;
    }
    res.json({ success: true });
});

// Message routes
app.get('/api/messages/conversations', (req, res) => {
    res.json(conversations);
});

app.post('/api/messages/send', (req, res) => {
    const { conversation_id, message } = req.body;

    // In a real app, you'd save the message to database
    // For demo, just return success
    res.json({ success: true, message_id: Date.now().toString() });
});

// Ideas routes
app.get('/api/ideas/community', (req, res) => {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;

    const paginatedIdeas = communityIdeas.slice(offset, offset + limit);
    res.json(paginatedIdeas);
});

app.post('/api/ideas/submit', (req, res) => {
    const { content } = req.body;

    if (!content || content.trim().length === 0) {
        return res.status(400).json({ success: false, error: 'Content is required' });
    }

    const newIdea = {
        id: String(communityIdeas.length + 1),
        author: 'Current User',
        content: content.trim(),
        likes: 0,
        comments: 0,
        uses: 0,
        created_at: new Date().toISOString()
    };

    communityIdeas.unshift(newIdea);
    res.json({ success: true, idea: newIdea });
});

// Authentication routes (simplified for demo)
app.post('/api/auth/login', (req, res) => {
    const { email, password } = req.body;

    // In a real app, you'd verify credentials against database
    // For demo, always return success
    const user = {
        id: '1',
        name: 'Demo User',
        email: email,
        avatar: 'default_avatar.png'
    };

    res.json({ success: true, user, token: 'demo-token' });
});

app.post('/api/auth/register', (req, res) => {
    const { name, email, password } = req.body;

    // In a real app, you'd create user in database
    // For demo, always return success
    const user = {
        id: String(users.length + 1),
        name: name,
        email: email,
        avatar: 'default_avatar.png',
        bio: 'New to JournalSocial!'
    };

    users.push(user);
    res.json({ success: true, user, token: 'demo-token' });
});

app.post('/api/auth/logout', (req, res) => {
    res.json({ success: true });
});

// Serve default avatar
app.get('/default_avatar.png', (req, res) => {
    // In a real app, you'd serve an actual image file
    // For now, redirect to a placeholder service
    res.redirect('https://via.placeholder.com/150/667eea/ffffff?text=JournalSocial');
});

// Serve the main page
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ success: false, error: 'Something went wrong!' });
});

// Start server
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`🚀 JournalSocial server running on http://localhost:${PORT}`);
    console.log('📔 Ready to share your dreams and stories!');
});

module.exports = app;