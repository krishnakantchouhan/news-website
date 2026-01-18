# News Website Backend API

A Node.js/Express backend server for the News Website application with comprehensive API endpoints and news processing functions.

## Features

- ✅ Fetch news by query/topic
- ✅ Get trending articles
- ✅ Advanced search with filters (date range, source, keywords)
- ✅ News categorization
- ✅ Duplicate article removal
- ✅ Article validation
- ✅ CORS enabled for frontend integration
- ✅ Error handling and health checks

## Prerequisites

- Node.js (v14 or higher)
- npm

## Installation

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Make sure `.env` file is configured with your News API key:
```
NEWS_API_KEY=your_api_key_here
PORT=5000
```

## Running the Server

### Development Mode (with auto-reload):
```bash
npm run dev
```

### Production Mode:
```bash
npm start
```

Server will run on `http://localhost:5000`

## API Endpoints

### 1. Health Check
```
GET /api/health
```
Check if server is running.

### 2. Get API Statistics
```
GET /api/stats
```
Get available endpoints and server information.

### 3. Fetch News by Query
```
GET /api/news?query=topic&pageSize=20
```
**Parameters:**
- `query` (required): Search query
- `pageSize` (optional): Number of articles (default: 20)

**Example:**
```
GET /api/news?query=technology&pageSize=10
```

### 4. Get Trending Articles
```
GET /api/news/trending?limit=10
```
**Parameters:**
- `limit` (optional): Number of trending articles (default: 10)

### 5. Get News by Category
```
GET /api/news/category/:category
```
**Parameters:**
- `category` (path): Category name (e.g., sports, politics, technology)
- `pageSize` (query, optional): Number of articles

**Example:**
```
GET /api/news/category/sports?pageSize=15
```

### 6. Advanced Search
```
POST /api/news/search
```
**Request Body:**
```json
{
  "query": "technology",
  "keyword": "AI",
  "source": "BBC",
  "fromDate": "2024-01-01",
  "toDate": "2024-01-31",
  "pageSize": 20
}
```

## Available Functions

### News Fetching Functions

**fetchNewsByQuery(query, pageSize)**
- Fetches news articles from NewsAPI
- Parameters: query (string), pageSize (number)
- Returns: Promise with articles array

**getTrendingArticles(articles, limit)**
- Returns top trending articles
- Parameters: articles (array), limit (number)
- Returns: Array of trending articles

### Filter Functions

**filterArticlesByDate(articles, fromDate, toDate)**
- Filters articles by date range
- Returns: Filtered articles array

**filterArticlesBySource(articles, source)**
- Filters articles by news source
- Returns: Filtered articles array

**searchArticles(articles, keyword)**
- Searches articles by keyword in title/description
- Returns: Filtered articles array

### Utility Functions

**removeDuplicates(articles)**
- Removes duplicate articles by title
- Returns: Array without duplicates

**validateArticles(articles)**
- Validates article structure
- Returns: Valid articles only

## Response Format

All successful responses follow this format:
```json
{
  "success": true,
  "articles": [...],
  "totalResults": 50
}
```

Error responses:
```json
{
  "success": false,
  "message": "Error description"
}
```

## Integration with Frontend

Update your frontend `script.js` to use the backend API:

```javascript
const API_URL = 'http://localhost:5000/api';

async function fetchNews(query) {
    const response = await fetch(`${API_URL}/news?query=${query}&pageSize=20`);
    const data = await response.json();
    if (data.success) {
        bindData(data.articles);
    }
}

async function getTrendingNews() {
    const response = await fetch(`${API_URL}/news/trending?limit=10`);
    const data = await response.json();
    if (data.success) {
        bindData(data.articles);
    }
}

async function searchWithFilters(query, keyword) {
    const response = await fetch(`${API_URL}/news/search`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            query: query,
            keyword: keyword,
            pageSize: 20
        })
    });
    const data = await response.json();
    if (data.success) {
        bindData(data.articles);
    }
}
```

## Error Handling

The API includes comprehensive error handling:
- Input validation
- API failure handling
- Invalid article filtering
- 404 endpoint handling
- CORS error handling

## Environment Variables

- `NEWS_API_KEY`: Your NewsAPI.org API key
- `PORT`: Server port (default: 5000)
- `NODE_ENV`: Environment mode (development/production)

## License

ISC

## Support

For issues or questions, check the API stats endpoint for available endpoints and documentation.
