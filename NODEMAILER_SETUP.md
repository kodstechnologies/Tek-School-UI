# Nodemailer Setup Guide for Tek School

## 📋 Complete Setup Instructions

### Step 1: Create Server Environment File

Create a file named `.env` in the `kodr-site` folder:

```env
# Server Configuration
PORT=5000

# Email Configuration
EMAIL_USER=your_email@gmail.com
EMAIL_PASSWORD=your_app_password
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587

# For Gmail, you need an "App Password"
# Get it from: https://myaccount.google.com/apppasswords
```

### Step 2: Create Client Environment File

In your `.env` file (for Vite frontend), add:

```env
# API Configuration
VITE_API_URL=http://localhost:5000/api/register
```

### Step 3: Configure Your Email

#### For Gmail:

1. **Enable 2-Factor Authentication** on your Google account
2. **Generate App Password:**
   - Go to: https://myaccount.google.com/apppasswords
   - Click "App passwords"
   - Select "Mail" and "Other"
   - Enter "Tek School" as the name
   - Copy the 16-character password
3. **Add to .env file:**
   ```env
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASSWORD=abcd efgh ijkl mnop  (your 16-char app password)
   ```

#### For Other Email Providers:

**Outlook/Hotmail:**
```env
SMTP_HOST=smtp-mail.outlook.com
SMTP_PORT=587
EMAIL_USER=your_email@outlook.com
EMAIL_PASSWORD=your_password
```

**Yahoo:**
```env
SMTP_HOST=smtp.mail.yahoo.com
SMTP_PORT=587
EMAIL_USER=your_email@yahoo.com
EMAIL_PASSWORD=your_app_password
```

**Custom SMTP:**
```env
SMTP_HOST=smtp.yourdomain.com
SMTP_PORT=587
EMAIL_USER=noreply@yourdomain.com
EMAIL_PASSWORD=your_password
```

### Step 4: Update package.json

Add this script to your `package.json`:

```json
{
  "scripts": {
    "dev": "vite",
    "build": "tsc && vite build",
    "server": "node server.js",
    "dev:full": "concurrently \"npm run server\" \"npm run dev\""
  }
}
```

### Step 5: Install Server Dependencies

Run this command:

```bash
npm install express cors nodemailer dotenv
```

### Step 6: Start the Server

In one terminal, start the backend server:

```bash
npm run server
```

You should see:
```
🚀 Server running on http://localhost:5000
📧 Send requests to http://localhost:5000/api/register
```

### Step 7: Start the Frontend

In another terminal, start the frontend:

```bash
npm run dev
```

### Step 8: Test the Registration

1. Navigate to your registration form
2. Fill out the form and submit
3. Check the terminal for success message
4. Check the user's email inbox

## ✅ Testing the Server

Test if the server is running:

```bash
curl http://localhost:5000/api/health
```

Expected response:
```json
{
  "status": "Server is running",
  "timestamp": "2024-01-01T12:00:00.000Z"
}
```

## 🔧 Troubleshooting

### Error: "Authentication failed"
- **Issue:** Wrong email or password
- **Solution:** Verify your EMAIL_USER and EMAIL_PASSWORD in .env
- For Gmail: Make sure you're using an App Password, not your regular password

### Error: "Connection refused"
- **Issue:** Server not running
- **Solution:** Make sure you started the server with `npm run server`

### Error: "CORS error"
- **Issue:** Frontend can't connect to backend
- **Solution:** Make sure both servers are running on correct ports

### Emails going to Spam
- **Issue:** Email providers treat emails as spam
- **Solutions:**
  1. Use a professional email address (not personal Gmail)
  2. Add SPF and DKIM records to your domain
  3. Include physical address in emails (if required by law)
  4. Avoid spam trigger words

### App Password Not Working
- **Issue:** App password incorrect or not generated
- **Solution:** 
  1. Go to https://myaccount.google.com/security
  2. Enable 2-Step Verification
  3. Generate a new App Password
  4. Use it without spaces in .env file

## 🚀 Deployment Options

### Option 1: Deploy Both Separately

**Backend** (server.js) - Deploy to:
- Heroku
- Railway
- Render
- AWS Elastic Beanstalk

**Frontend** - Deploy to:
- Vercel
- Netlify
- GitHub Pages

### Option 2: Deploy as Full-Stack App

**Vercel:**
- Add server.js to your Vercel project
- Configure serverless function

**Netlify:**
- Add server.js as Netlify function
- Update netlify.toml

## 📝 Environment Variables for Production

When deploying, set these environment variables:

```env
PORT=5000
EMAIL_USER=your_production_email@yourdomain.com
EMAIL_PASSWORD=your_app_password
SMTP_HOST=smtp.yourdomain.com
SMTP_PORT=587
```

## 🎉 You're Done!

Your registration form now sends beautiful HTML emails to users using Nodemailer!

