# 🚀 Quick Start Checklist

## ✅ Upload to GitHub

- [ ] Go to https://github.com
- [ ] Create new repository named "news-website"
- [ ] Click "Add file" → "Upload files"
- [ ] Select ALL files from your project folder
- [ ] Add message: "Initial commit: News website with Node.js backend"
- [ ] Click "Commit changes"
- [ ] Copy your GitHub repo URL

---

## ✅ Installation Steps for Users

### For Windows Users:
```
1. Download ZIP from GitHub
2. Extract the folder
3. Double-click setup.bat
4. Wait for installation
5. Open command prompt in server folder
6. Type: npm start
7. Open index.html in browser
```

### For Mac/Linux Users:
```
1. Download ZIP from GitHub
2. Extract the folder
3. Open Terminal in project folder
4. Run: bash setup.sh
5. Run: cd server && npm start
6. Open index.html in browser
```

### For Git Users:
```
git clone https://github.com/your-username/news-website.git
cd news-website
cd server
npm install
npm start
```

---

## 📋 Full Installation Instructions

### Step 1️⃣: Get the Project
```bash
# Download from GitHub and extract
# OR
git clone https://github.com/your-username/news-website.git
cd news-website
```

### Step 2️⃣: Install Dependencies
```bash
cd server
npm install
```

### Step 3️⃣: Setup API Key
```
Edit server/.env file:
NEWS_API_KEY=your_free_api_key
PORT=5000
```
Get free key at: https://newsapi.org

### Step 4️⃣: Start Backend
```bash
npm start
```
You'll see: 🚀 News API Server running on http://localhost:5000

### Step 5️⃣: Open Frontend
- Open index.html in your browser
- Or run: python -m http.server 8000
- Then visit: http://localhost:8000

### Step 6️⃣: Test
- Search for news
- Click categories (India, World, Sport)
- Click articles to open

---

## 🔗 Important URLs

**Your GitHub Repo:**
```
https://github.com/your-username/news-website
```

**Backend API Health:**
```
http://localhost:5000/api/health
```

**API Documentation:**
```
http://localhost:5000/api/stats
```

**Frontend:**
```
http://localhost:8000 (if using Python server)
```

---

## 📦 Files to Upload to GitHub

✅ Must Upload:
- index.html
- script.js
- style.css
- README.md
- BACKEND_SETUP.md
- setup.bat
- setup.sh
- server/ folder

❌ Do NOT Upload:
- node_modules/ (too large)
- .env (contains API key)

---

## 🆘 Common Issues & Solutions

### Issue: "npm: command not found"
**Solution:** Install Node.js from https://nodejs.org/

### Issue: Backend won't start
**Solution:** 
- Check port 5000 is free
- Change PORT in .env
- Run: npm install

### Issue: No news showing
**Solution:**
- Check API key in .env
- Verify backend running: http://localhost:5000/api/health
- Open browser console (F12) for errors

### Issue: Can't connect frontend to backend
**Solution:**
- Make sure backend is running
- Check API_URL in script.js = "http://localhost:5000/api"
- Disable browser cache (Ctrl+Shift+Delete)

---

## 🎓 Learning Resources

- Node.js: https://nodejs.org/docs
- Express: https://expressjs.com
- GitHub: https://github.com/git-tips/tips
- NewsAPI: https://newsapi.org/docs

---

## 📞 Support

1. Check browser console (F12) for errors
2. Check server.js for API documentation
3. Visit http://localhost:5000/api/stats
4. Create GitHub issue

---

Happy coding! 🎉
