# News Website Backend Setup Guide

## Quick Start

### Step 1: Install Dependencies
```bash
# Windows
setup.bat

# Mac/Linux
bash setup.sh
```

Or manually:
```bash
cd server
npm install
```

### Step 2: Start the Backend Server
```bash
cd server

# Development mode (recommended - auto-reloads on changes)
npm run dev

# Production mode
npm start
```

You should see:
```
🚀 News API Server running on http://localhost:5000
📚 API Documentation available at http://localhost:5000/api/stats
```

### Step 3: Test the Backend
- Open your browser and go to `http://localhost:5000/api/health`
- You should see: `{"success":true,"message":"News API Server is running",...}`

### Step 4: Test the Frontend
- Open `index.html` in your browser
- The news should load from the backend server
- Try searching and clicking on categories

## Backend Features

### ✅ Core Functions
1. **Fetch News** - Get news by topic/query
2. **Trending News** - Get latest trending articles
3. **Search with Filters** - Advanced search (date range, source, keywords)
4. **News by Category** - Filter by sports, politics, technology, etc.
5. **Duplicate Removal** - Automatically removes duplicate articles
6. **Validation** - Ensures articles have all required fields

### ✅ API Endpoints
- `GET /api/health` - Check server status
- `GET /api/stats` - View all endpoints
- `GET /api/news?query=topic` - Fetch news
- `GET /api/news/trending` - Get trending articles
- `GET /api/news/category/sports` - Get category news
- `POST /api/news/search` - Advanced search

## Project Structure

```
NEWS WEBSITE/
├── index.html          (Frontend HTML)
├── script.js           (Frontend JavaScript - now uses backend API)
├── style.css           (Frontend CSS)
├── setup.bat           (Windows setup script)
├── setup.sh            (Mac/Linux setup script)
└── server/
    ├── server.js       (Backend server with all functions)
    ├── package.json    (Node.js dependencies)
    ├── .env            (Configuration)
    ├── .gitignore      (Git ignore rules)
    └── README.md       (API documentation)
```

## Environment Variables

Edit `server/.env`:
```
NEWS_API_KEY=your_api_key_here
PORT=5000
NODE_ENV=development
```

## API Response Examples

### Successful Response
```json
{
  "success": true,
  "totalResults": 50,
  "articles": [
    {
      "title": "Breaking News",
      "description": "...",
      "urlToImage": "...",
      "url": "...",
      "source": { "name": "BBC News" },
      "publishedAt": "2024-01-18T10:30:00Z"
    }
  ]
}
```

### Error Response
```json
{
  "success": false,
  "message": "Query parameter is required"
}
```

## Troubleshooting

### Backend won't start
- Check if port 5000 is already in use
- Change PORT in `.env` file
- Make sure Node.js is installed: `node --version`

### Frontend can't connect to backend
- Verify backend is running: `http://localhost:5000/api/health`
- Check browser console for errors (F12)
- Make sure API_URL in script.js matches your backend URL

### No news articles showing
- Check your NewsAPI key in `.env`
- Try different search queries
- Check browser console for error messages

### Install issues
- Delete `node_modules` folder
- Run `npm install` again
- Clear npm cache: `npm cache clean --force`

## Next Steps

- Add database (MongoDB, PostgreSQL) for caching articles
- Add user authentication
- Create admin dashboard
- Add article ratings/comments
- Deploy to cloud (Heroku, AWS, etc.)

## Support

For API documentation, visit: `http://localhost:5000/api/stats`

Enjoy your news website! 🎉
