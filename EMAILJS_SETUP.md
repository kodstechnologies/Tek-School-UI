# EmailJS Setup Guide

## Step 1: Create EmailJS Account
1. Go to https://www.emailjs.com/ and sign up for a free account
2. Once logged in, you'll get 200 emails/month for free

## Step 2: Add Email Service
1. Navigate to **Email Services** in the dashboard
2. Click **Add New Service**
3. Choose your email provider (Gmail, Outlook, etc.)
4. Follow the connection instructions
5. After connecting, note your **Service ID**

## Step 3: Create Email Template
1. Go to **Email Templates** in the dashboard
2. Click **Create New Template**
3. Use this template structure:

### Template Name: Registration Confirmation
**Subject:** Welcome to Tek School - Registration Confirmed

**Content:**
```
Hello {{user_name}},

Thank you for registering with Tek School!

Your Registration Details:
- Name: {{user_name}}
- Email: {{user_email}}
- Phone: {{user_phone}}
- Selected Program: {{user_program}}

We'll contact you shortly to discuss your tech journey with us.

Best regards,
Tek School Team
```

4. Note your **Template ID**

## Step 4: Get Your Public Key
1. Go to **Account** → **General**
2. Copy your **Public Key**

## Step 5: Update the Code
Replace these values in `register-form.tsx`:

```typescript
const serviceId = 'YOUR_SERVICE_ID';      // From Email Services
const templateId = 'YOUR_TEMPLATE_ID';    // From Email Templates
const publicKey = 'YOUR_PUBLIC_KEY';       // From Account → General
```

## Step 6: Test
1. Submit the registration form
2. Check the console for success message
3. Check your email inbox for the confirmation email

## Alternative: Environment Variables (Recommended for Production)

Create a `.env` file in the root directory:

```
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

Then update the code to use environment variables:

```typescript
const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;
```

This is more secure as your credentials won't be exposed in the code.

