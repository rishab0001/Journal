// ai.js - AI Integration Functions

class AIManager {
    constructor() {
        this.apiKey = null; // This would be set from environment or user settings
        this.baseURL = '/api/ai';
    }

    // Generate journal writing ideas
    async generateJournalIdea(theme = null) {
        try {
            const endpoint = theme ? `/idea/${theme}` : '/idea';
            const response = await fetch(`${this.baseURL}${endpoint}`);
            const result = await response.json();

            if (result.success) {
                return {
                    success: true,
                    idea: result.idea,
                    category: result.category || 'general'
                };
            } else {
                return {
                    success: false,
                    error: result.error || 'Failed to generate idea'
                };
            }
        } catch (error) {
            console.error('Error generating AI idea:', error);
            return {
                success: false,
                error: 'Network error while generating idea'
            };
        }
    }

    // Get writing assistance
    async getWritingAssistance(currentText, assistanceType = 'continue') {
        try {
            const response = await fetch(`${this.baseURL}/writing-assistance`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    text: currentText,
                    type: assistanceType
                })
            });

            const result = await response.json();

            if (result.success) {
                return {
                    success: true,
                    suggestion: result.suggestion,
                    type: assistanceType
                };
            } else {
                return {
                    success: false,
                    error: result.error || 'Failed to get writing assistance'
                };
            }
        } catch (error) {
            console.error('Error getting writing assistance:', error);
            return {
                success: false,
                error: 'Network error while getting assistance'
            };
        }
    }

    // Analyze journal sentiment
    async analyzeJournalSentiment(text) {
        try {
            const response = await fetch(`${this.baseURL}/sentiment`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });

            const result = await response.json();

            if (result.success) {
                return {
                    success: true,
                    sentiment: result.sentiment, // positive, negative, neutral
                    confidence: result.confidence,
                    emotions: result.emotions || []
                };
            } else {
                return {
                    success: false,
                    error: result.error || 'Failed to analyze sentiment'
                };
            }
        } catch (error) {
            console.error('Error analyzing sentiment:', error);
            return {
                success: false,
                error: 'Network error while analyzing sentiment'
            };
        }
    }

    // Generate tags for journal entry
    async generateTags(text) {
        try {
            const response = await fetch(`${this.baseURL}/tags`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ text })
            });

            const result = await response.json();

            if (result.success) {
                return {
                    success: true,
                    tags: result.tags || []
                };
            } else {
                return {
                    success: false,
                    error: result.error || 'Failed to generate tags'
                };
            }
        } catch (error) {
            console.error('Error generating tags:', error);
            return {
                success: false,
                error: 'Network error while generating tags'
            };
        }
    }

    // Dream interpretation
    async interpretDream(dreamDescription) {
        try {
            const response = await fetch(`${this.baseURL}/dream-interpretation`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ dream: dreamDescription })
            });

            const result = await response.json();

            if (result.success) {
                return {
                    success: true,
                    interpretation: result.interpretation,
                    symbols: result.symbols || [],
                    themes: result.themes || []
                };
            } else {
                return {
                    success: false,
                    error: result.error || 'Failed to interpret dream'
                };
            }
        } catch (error) {
            console.error('Error interpreting dream:', error);
            return {
                success: false,
                error: 'Network error while interpreting dream'
            };
        }
    }

    // Get personalized prompts based on user history
    async getPersonalizedPrompts(userId, count = 5) {
        try {
            const response = await fetch(`${this.baseURL}/personalized-prompts`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ userId, count })
            });

            const result = await response.json();

            if (result.success) {
                return {
                    success: true,
                    prompts: result.prompts || []
                };
            } else {
                return {
                    success: false,
                    error: result.error || 'Failed to get personalized prompts'
                };
            }
        } catch (error) {
            console.error('Error getting personalized prompts:', error);
            return {
                success: false,
                error: 'Network error while getting prompts'
            };
        }
    }

    // Improve journal entry
    async improveJournalEntry(text, improvementType = 'grammar') {
        try {
            const response = await fetch(`${this.baseURL}/improve`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    text,
                    type: improvementType // 'grammar', 'style', 'clarity', 'emotion'
                })
            });

            const result = await response.json();

            if (result.success) {
                return {
                    success: true,
                    improvedText: result.improvedText,
                    changes: result.changes || [],
                    suggestions: result.suggestions || []
                };
            } else {
                return {
                    success: false,
                    error: result.error || 'Failed to improve text'
                };
            }
        } catch (error) {
            console.error('Error improving text:', error);
            return {
                success: false,
                error: 'Network error while improving text'
            };
        }
    }

    // Generate mood insights
    async generateMoodInsights(journalEntries) {
        try {
            const response = await fetch(`${this.baseURL}/mood-insights`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ entries: journalEntries })
            });

            const result = await response.json();

            if (result.success) {
                return {
                    success: true,
                    insights: result.insights,
                    trends: result.trends || [],
                    recommendations: result.recommendations || []
                };
            } else {
                return {
                    success: false,
                    error: result.error || 'Failed to generate insights'
                };
            }
        } catch (error) {
            console.error('Error generating mood insights:', error);
            return {
                success: false,
                error: 'Network error while generating insights'
            };
        }
    }
}

// Initialize AI manager
const aiManager = new AIManager();

// Export for global access
window.AIManager = AIManager;
window.aiManager = aiManager;