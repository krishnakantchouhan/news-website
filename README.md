# 📰 News Website

A modern news website with Node.js/Express backend API and responsive frontend.

## ✨ Features

- 🔍 Search news by topic
- 📈 Trending news feed
- 🏆 Filter by category (Sports, Politics, Technology)
- 🔄 Advanced search with date filters
- 🚀 Fast backend API
- 📱 Responsive design

---

## 📥 Installation & Setup

### **Prerequisites**
- Node.js installed ([Download here](https://nodejs.org/))
- Git installed

### **Step 1: Download Project**

**Option A: Download ZIP**
- Click green **"Code"** button
- Click **"Download ZIP"**
- Extract the folder

**Option B: Clone with Git**
```bash
git clone https://github.com/your-username/news-website.git
cd news-website
```

---

### **Step 2: Install Backend Dependencies**

```bash
cd server
npm install
```

**Wait for installation to complete** (takes 1-2 minutes)

You should see: `added X packages` ✅

---

### **Step 3: Configure API Key**

1. Open `server/.env` file
2. Add your NewsAPI key:
   ```
   NEWS_API_KEY=your_api_key_here
   PORT=5000
   NODE_ENV=development
   ```

Get free API key: [newsapi.org](https://newsapi.org)

---

### **Step 4: Start Backend Server**

From `server` folder, run:
```bash
npm start
```

**You should see:**
```
🚀 News API Server running on http://localhost:5000
📚 API Documentation available at http://localhost:5000/api/stats
✅ Server started at [timestamp]
```

**Keep this terminal open!** ✅

---

### **Step 5: Open Frontend**

1. Open new terminal/command prompt
2. Navigate to project root:
   ```bash
   cd "path/to/news-website"
   ```
3. Open `index.html` in browser (double-click or right-click → Open with Browser)

**Or use Python server:**
```bash
python -m http.server 8000
```
Then visit: `http://localhost:8000`

---

## 🎯 Test the Website

1. **Search News** - Type a topic in search bar
2. **Click Categories** - India, World, Sport
3. **View Trending** - Latest news articles
4. **Open Articles** - Click card to read full article

---

## 📡 API Endpoints

**Health Check:**
```
GET http://localhost:5000/api/health
```

**Get News:**
```
GET http://localhost:5000/api/news?query=technology&pageSize=20
```

**Get Trending:**
```
GET http://localhost:5000/api/news/trending?limit=10
```

**Get by Category:**
```
GET http://localhost:5000/api/news/category/sports
```

**Advanced Search:**
```
POST http://localhost:5000/api/news/search
{
  "query": "technology",
  "keyword": "AI",
  "pageSize": 20
}
```

Full API docs: `http://localhost:5000/api/stats`

---

## 🛠️ Development

**Start in development mode (auto-reload):**
```bash
cd server
npm run dev
```

**Change news source:**
- Edit `server/.env` to change API key or port

---

## 📁 Project Structure

```
news-website/
├── index.html              (Frontend HTML)
├── script.js               (Frontend JavaScript)
├── style.css               (Frontend Styling)
├── BACKEND_SETUP.md        (Backend setup guide)
├── README.md               (This file)
├── setup.bat               (Windows setup script)
├── setup.sh                (Mac/Linux setup script)
└── server/
    ├── server.js           (Express backend)
    ├── package.json        (Dependencies)
    ├── .env                (Configuration)
    ├── .gitignore          (Git ignore rules)
    └── README.md           (API documentation)
```

---

## 🐛 Troubleshooting

**Backend won't start:**
```bash
# Check if port 5000 is in use
# Try different port in .env
# Or kill process: netstat -ano | findstr :5000
```

**No news showing:**
```bash
# Check API key in server/.env
# Verify backend is running: http://localhost:5000/api/health
# Check browser console (F12)
```

**"Cannot find node_modules":**
```bash
cd server
npm install
```

**Frontend can't connect:**
- Make sure backend is running on http://localhost:5000
- Check browser console for errors (F12)

---

## 🚀 Deployment

**Deploy to Heroku:**
```bash
heroku create your-app-name
git push heroku main
```

**Deploy to Vercel (Frontend):**
```bash
npm i -g vercel
vercel
```

---

## 📝 Backend Functions

The backend includes:
- `fetchNewsByQuery()` - Fetch news by topic
- `filterArticlesByDate()` - Filter by date range
- `filterArticlesBySource()` - Filter by source
- `getTrendingArticles()` - Get trending news
- `searchArticles()` - Search by keyword
- `removeDuplicates()` - Remove duplicate articles
- `validateArticles()` - Validate article structure

---

## 📜 License

ISC

---

## 👨‍💻 Author

Your Name / Your GitHub

---

## 🤝 Support

For issues, create an issue on GitHub or check API docs at: `http://localhost:5000/api/stats`

Enjoy! 🎉
