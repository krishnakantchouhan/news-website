const express = require('express');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

const API_KEY = process.env.NEWS_API_KEY || '92d1969116cc486084025687bcd60f78';
const NEWS_API_URL = 'https://newsapi.org/v2/everything';

// ==================== NEWS FUNCTIONS ====================

/**
 * Fetch news by query/topic
 * @param {string} query - Search query for news
 * @param {number} pageSize - Number of results (default: 20)
 */
async function fetchNewsByQuery(query, pageSize = 20) {
    try {
        const response = await axios.get(NEWS_API_URL, {
            params: {
                q: query,
                apiKey: API_KEY,
                pageSize: pageSize,
                sortBy: 'publishedAt'
            }
        });
        return response.data;
    } catch (error) {
        console.error('Error fetching news:', error.message);
        throw new Error('Failed to fetch news');
    }
}

/**
 * Filter articles by date range
 * @param {array} articles - Array of articles
 * @param {string} fromDate - Start date (YYYY-MM-DD)
 * @param {string} toDate - End date (YYYY-MM-DD)
 */
function filterArticlesByDate(articles, fromDate, toDate) {
    return articles.filter(article => {
        const articleDate = new Date(article.publishedAt);
        return articleDate >= new Date(fromDate) && articleDate <= new Date(toDate);
    });
}

/**
 * Filter articles by source
 * @param {array} articles - Array of articles
 * @param {string} source - Source name
 */
function filterArticlesBySource(articles, source) {
    return articles.filter(article => 
        article.source.name.toLowerCase().includes(source.toLowerCase())
    );
}

/**
 * Get trending articles (by most mentions)
 * @param {array} articles - Array of articles
 * @param {number} limit - Number of trending articles
 */
function getTrendingArticles(articles, limit = 5) {
    return articles.slice(0, limit);
}

/**
 * Search articles by keyword
 * @param {array} articles - Array of articles
 * @param {string} keyword - Search keyword
 */
function searchArticles(articles, keyword) {
    const lowerKeyword = keyword.toLowerCase();
    return articles.filter(article =>
        article.title.toLowerCase().includes(lowerKeyword) ||
        article.description?.toLowerCase().includes(lowerKeyword) ||
        article.content?.toLowerCase().includes(lowerKeyword)
    );
}

/**
 * Remove duplicate articles
 * @param {array} articles - Array of articles
 */
function removeDuplicates(articles) {
    const seen = new Set();
    return articles.filter(article => {
        if (seen.has(article.title)) {
            return false;
        }
        seen.add(article.title);
        return true;
    });
}

/**
 * Validate article structure
 * @param {array} articles - Array of articles
 */
function validateArticles(articles) {
    return articles.filter(article => 
        article.urlToImage && 
        article.title && 
        article.description &&
        article.source
    );
}

// ==================== API ROUTES ====================

/**
 * GET /api/news
 * Fetch news by query
 * Query params: query (required), pageSize (optional)
 */
app.get('/api/news', async (req, res) => {
    try {
        const { query, pageSize = 20 } = req.query;

        if (!query) {
            return res.status(400).json({
                success: false,
                message: 'Query parameter is required'
            });
        }

        const newsData = await fetchNewsByQuery(query, pageSize);
        const validatedArticles = validateArticles(newsData.articles);
        const uniqueArticles = removeDuplicates(validatedArticles);

        res.json({
            success: true,
            totalResults: newsData.totalResults,
            articles: uniqueArticles
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

/**
 * GET /api/news/trending
 * Get trending/latest news
 */
app.get('/api/news/trending', async (req, res) => {
    try {
        const { limit = 10 } = req.query;
        const newsData = await fetchNewsByQuery('news', parseInt(limit));
        const validatedArticles = validateArticles(newsData.articles);
        const trendingArticles = getTrendingArticles(validatedArticles, parseInt(limit));

        res.json({
            success: true,
            articles: trendingArticles
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

/**
 * POST /api/news/search
 * Advanced news search with filters
 */
app.post('/api/news/search', async (req, res) => {
    try {
        const { query, keyword, source, fromDate, toDate, pageSize = 20 } = req.body;

        if (!query) {
            return res.status(400).json({
                success: false,
                message: 'Query is required'
            });
        }

        let newsData = await fetchNewsByQuery(query, pageSize);
        let articles = validateArticles(newsData.articles);

        // Apply filters
        if (source) {
            articles = filterArticlesBySource(articles, source);
        }

        if (keyword) {
            articles = searchArticles(articles, keyword);
        }

        if (fromDate && toDate) {
            articles = filterArticlesByDate(articles, fromDate, toDate);
        }

        articles = removeDuplicates(articles);

        res.json({
            success: true,
            totalResults: articles.length,
            articles: articles
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

/**
 * GET /api/news/category/:category
 * Get news by category
 */
app.get('/api/news/category/:category', async (req, res) => {
    try {
        const { category } = req.params;
        const { pageSize = 20 } = req.query;

        const newsData = await fetchNewsByQuery(category, pageSize);
        const validatedArticles = validateArticles(newsData.articles);
        const uniqueArticles = removeDuplicates(validatedArticles);

        res.json({
            success: true,
            category: category,
            totalResults: uniqueArticles.length,
            articles: uniqueArticles
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            message: error.message
        });
    }
});

/**
 * GET /api/health
 * Health check endpoint
 */
app.get('/api/health', (req, res) => {
    res.json({
        success: true,
        message: 'News API Server is running',
        timestamp: new Date()
    });
});

/**
 * GET /api/stats
 * Get API statistics
 */
app.get('/api/stats', (req, res) => {
    res.json({
        success: true,
        serverStatus: 'Running',
        apiVersion: '1.0.0',
        availableEndpoints: [
            'GET /api/health',
            'GET /api/stats',
            'GET /api/news?query=topic&pageSize=20',
            'GET /api/news/trending?limit=10',
            'GET /api/news/category/:category',
            'POST /api/news/search'
        ],
        timestamp: new Date()
    });
});

// Error handling middleware
app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({
        success: false,
        message: 'Internal server error',
        error: process.env.NODE_ENV === 'development' ? err.message : undefined
    });
});

// 404 handler
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: 'Endpoint not found',
        path: req.path
    });
});

// Start server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`\n🚀 News API Server running on http://localhost:${PORT}`);
    console.log(`📚 API Documentation available at http://localhost:${PORT}/api/stats`);
    console.log(`\n✅ Server started at ${new Date().toLocaleString()}\n`);
});
