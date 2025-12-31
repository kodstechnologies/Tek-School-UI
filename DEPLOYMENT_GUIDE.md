# Backend Deployment Guide for Tek School

## 🚀 Quick Deployment Options (Free Tier Available)

### Option 1: **Railway** (Recommended - Easiest) ⭐
**Best for:** Quick deployment, auto-detects Node.js, free $5 credit/month

#### Steps:
1. **Go to:** https://railway.app
2. **Sign up** with GitHub
3. **Click "New Project"** → **"Deploy from GitHub repo"**
4. **Select your repository** (`kodr-site`)
5. **Railway auto-detects server.js and starts!**

#### Add Environment Variables:
1. Go to your project in Railway
2. Click **"Variables"** tab
3. Add these environment variables:
   ```
   PORT=5000
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=your_app_password
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   ```

4. **Copy your Railway URL** (e.g., `https://your-app-name.railway.app`)
5. **Update frontend** `.env` file:
   ```env
   VITE_API_URL=https://your-app-name.railway.app/api/register
   ```

#### Pros:
- ✅ Free $5 credit/month
- ✅ Auto-detects and deploys Node.js
- ✅ Automatic HTTPS
- ✅ Easy environment variable management
- ✅ Automatic deploys on Git push

---

### Option 2: **Render** (Free Tier - Hobby)
**Best for:** Simple deployment, free tier with sleep mode

#### Steps:
1. **Go to:** https://render.com
2. **Sign up** with GitHub
3. **Click "New +"** → **"Web Service"**
4. **Connect your GitHub repository**
5. **Configure:**
   - **Name:** tek-school-backend
   - **Environment:** Node
   - **Build Command:** (leave empty)
   - **Start Command:** `node server.js`
   - **Instance Type:** Free (sleeps after 15 min inactivity)

6. **Add Environment Variables:**
   - Click "Environment" tab
   - Add all variables from your `.env` file

7. **Deploy!**

8. **Get your URL:** `https://your-app-name.onrender.com`

#### Update Frontend:
```env
VITE_API_URL=https://your-app-name.onrender.com/api/register
```

#### Pros:
- ✅ Completely free tier
- ✅ Automatic deploys
- ⚠️ Free tier "sleeps" after 15 min (slow first request)

---

### Option 3: **Vercel** (Serverless Functions)
**Best for:** Frontend + Backend together, serverless

#### Steps:
1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Create `vercel.json`** in your project root:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "server.js",
         "use": "@vercel/node"
       }
     ],
     "routes": [
       {
         "src": "/api/(.*)",
         "dest": "server.js"
       }
     ]
   }
   ```

3. **Deploy:**
   ```bash
   vercel
   ```

4. **Add environment variables in Vercel dashboard**

5. **Update frontend:**
   ```env
   VITE_API_URL=https://your-app.vercel.app/api/register
   ```

#### Pros:
- ✅ Free tier
- ✅ Deploy frontend and backend together
- ✅ Global CDN
- ⚠️ Function timeout (10s free, 60s pro)

---

### Option 4: **Heroku** (Classic Option)
**Best for:** Established platform, but requires credit card now

#### Steps:
1. **Install Heroku CLI:** https://devcenter.heroku.com/articles/heroku-cli

2. **Create `Procfile`** in your project:
   ```
   web: node server.js
   ```

3. **Deploy:**
   ```bash
   heroku login
   heroku create tek-school-backend
   heroku config:set EMAIL_USER=your_email@gmail.com
   heroku config:set EMAIL_PASSWORD=your_app_password
   heroku config:set SMTP_HOST=smtp.gmail.com
   heroku config:set SMTP_PORT=587
   git push heroku main
   ```

#### Pros:
- ✅ Mature platform
- ✅ Easy CLI commands
- ⚠️ Requires credit card for free tier

---

### Option 5: **AWS / Google Cloud / Azure**
**Best for:** Production, high traffic, dedicated resources

These require more setup but offer better performance and reliability.

---

## 🎯 Recommended Setup for You

### **Use Railway + Vercel**

1. **Backend (server.js) → Railway**
   - Auto-deploys from GitHub
   - Free $5 credit
   - URL: `https://your-backend.railway.app`

2. **Frontend → Vercel**
   - Auto-deploys from GitHub
   - Free forever
   - Global CDN
   - URL: `https://your-frontend.vercel.app`

---

## 📝 Environment Variables Checklist

Before deploying, make sure you have:

```env
# Backend (.env on Railway/Render)
PORT=5000
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587

# Frontend (.env on Vercel)
VITE_API_URL=https://your-backend.railway.app/api/register
```

---

## 🔧 Testing Your Deployment

### 1. Check Backend Health
```bash
curl https://your-backend.railway.app/api/health
```
Should return: `{"status":"Server is running"}`

### 2. Test Registration
Submit the registration form and check:
- ✅ Backend logs show email sent
- ✅ User receives confirmation email
- ✅ No CORS errors in browser console

---

## 🐛 Common Deployment Issues

### Issue: "Cannot find module"
**Solution:** Make sure `package.json` has all dependencies listed

### Issue: "CORS error"
**Solution:** Backend already has CORS enabled in server.js ✅

### Issue: "Email not sending"
**Solution:** 
1. Check Railway/Render logs
2. Verify environment variables are set
3. Test email credentials locally first

### Issue: "Connection timeout"
**Solution:** 
- Render free tier sleeps after 15 min
- First request after sleep takes 30-60s
- Consider Railway for no sleep

---

## 🎉 Quick Start (Railway)

```bash
# 1. Push your code to GitHub
git add .
git commit -m "Add backend server"
git push

# 2. Go to Railway.app
# 3. Click "New Project" → "Deploy from GitHub"
# 4. Select your repo
# 5. Add environment variables
# 6. Done! Your backend is live!
```

Your backend URL: `https://your-app-name.railway.app`

---

## 📊 Cost Comparison

| Platform | Free Tier | Sleep Mode | Best For |
|----------|-----------|------------|----------|
| **Railway** | $5/month credit | No | Production apps |
| **Render** | Yes | Yes (15min) | Hobby projects |
| **Vercel** | Yes | No | Serverless |
| **Heroku** | Requires CC | Yes | Established apps |

---

## 🚀 Bonus: Deploy Frontend Too

### Deploy to Vercel (Recommended)
1. Go to https://vercel.com
2. Import your GitHub repo
3. Vercel auto-detects Vite
4. Add environment variable:
   ```
   VITE_API_URL=https://your-backend.railway.app/api/register
   ```
5. Deploy!

Your site will be live at: `https://your-app.vercel.app`

---

## 💡 Pro Tips

1. **Use different .env files:**
   - `.env.local` - Local development
   - `.env.production` - Production values
   - Git ignore `.env` files

2. **Monitor Logs:**
   - Railway: Real-time logs in dashboard
   - Render: Logs tab in dashboard

3. **Set up auto-deploy:**
   - Connect GitHub repo
   - Every push = auto-deploy

4. **Test Email:**
   - Use a test email first
   - Check spam folder
   - Verify HTML renders correctly

5. **Backup Email:**
   - Set up email fallback
   - Log failed sends to database
   - Alert admin on errors

---

You're ready to go live! 🎉

