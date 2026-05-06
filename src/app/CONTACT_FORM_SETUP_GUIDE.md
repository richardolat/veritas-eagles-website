# Contact Form Setup Guide - Receive Messages to Your Email

Your contact form is now functional! Here's how to set it up so you receive all messages sent via the website to **leadstrategist@veritaseagles.org**.

---

## Option 1: Web3Forms (Recommended - FREE & Easy)

**Why Web3Forms?**
- ✅ Completely FREE
- ✅ No backend coding required
- ✅ Spam protection included
- ✅ Receive emails directly to leadstrategist@veritaseagles.org
- ✅ Works with Figma Make deployment
- ✅ No server needed

### Setup Steps:

#### Step 1: Get Your Access Key

1. **Go to**: https://web3forms.com
2. **Enter your email**: `leadstrategist@veritaseagles.org`
3. **Click "Create Access Key"**
4. **Check your email** and verify it
5. **Copy your Access Key** (looks like: `a1b2c3d4-e5f6-7890-abcd-ef1234567890`)

#### Step 2: Add Access Key to Your Website

Open `/components/ContactPage.tsx` and find this line (around line 36):

```tsx
access_key: "YOUR_WEB3FORMS_ACCESS_KEY",
```

Replace `YOUR_WEB3FORMS_ACCESS_KEY` with your actual key:

```tsx
access_key: "a1b2c3d4-e5f6-7890-abcd-ef1234567890",
```

#### Step 3: Test It!

1. Go to your website's Contact page
2. Fill out the form
3. Click "Send Message"
4. Check your email at **leadstrategist@veritaseagles.org**
5. You should receive the message within seconds!

### Email Format You'll Receive:

```
From: noreply@web3forms.com
To: leadstrategist@veritaseagles.org
Subject: New Contact Form Submission from [Name]

Name: John Doe
Organization: ABC Company
Email: john@example.com
Phone: 08012345678

Message:
[Their message content]
```

---

## Option 2: Supabase (More Advanced - FREE)

**Why Supabase?**
- ✅ Store all form submissions in a database
- ✅ View submissions in a dashboard
- ✅ Send email notifications
- ✅ More control over data
- ✅ Can build admin panel to view all messages

### Would you like to use Supabase instead?

If yes, I can help you set it up. Just say:
**"Set up Supabase for the contact form"**

---

## Option 3: EmailJS (Alternative - FREE Tier)

**Steps:**

1. Go to https://www.emailjs.com
2. Sign up with **leadstrategist@veritaseagles.org**
3. Create an email service
4. Get your Service ID, Template ID, and Public Key
5. I'll update the form to use EmailJS

---

## Current Form Features

✅ **Form Validation** - All required fields must be filled  
✅ **Email Validation** - Ensures valid email format  
✅ **Phone Number Field** - Accepts Nigerian phone numbers  
✅ **Organization Field** - Optional field for company name  
✅ **Loading State** - Shows "Sending..." while submitting  
✅ **Success Message** - Shows confirmation when sent  
✅ **Error Handling** - Shows helpful error messages  
✅ **Toast Notifications** - Beautiful pop-up notifications  
✅ **Auto-Reset** - Form clears after 5 seconds  

---

## What Happens When Someone Submits the Form?

### Frontend (User sees):
1. User fills out form
2. Clicks "Send Message"
3. Button shows "Sending..."
4. Success message appears: "Message Sent!"
5. Toast notification pops up
6. Form automatically resets after 5 seconds

### Backend (You receive):
1. Email arrives at **leadstrategist@veritaseagles.org**
2. Contains all form data (name, email, phone, organization, message)
3. Formatted nicely for easy reading
4. Includes sender's email for quick reply

---

## Testing Your Contact Form

### Test Checklist:

1. **Fill out form completely**:
   - Name: Test User
   - Organization: Test Company
   - Email: yourtest@email.com
   - Phone: 08012345678
   - Message: This is a test message

2. **Submit the form**

3. **Check for**:
   - ✅ "Sending..." appears on button
   - ✅ Success message shows
   - ✅ Toast notification pops up
   - ✅ Form clears after 5 seconds
   - ✅ Email arrives at leadstrategist@veritaseagles.org

### Troubleshooting:

**If form doesn't send:**
1. Make sure you added the Web3Forms access key
2. Check browser console for errors (F12)
3. Verify internet connection
4. Try clearing browser cache

**If email doesn't arrive:**
1. Check spam/junk folder
2. Verify email is leadstrategist@veritaseagles.org
3. Check Web3Forms dashboard for delivery status
4. Whitelist noreply@web3forms.com

---

## Spam Protection

Web3Forms includes:
- ✅ reCAPTCHA integration (optional)
- ✅ Honeypot fields to catch bots
- ✅ Rate limiting
- ✅ Email verification

**To add reCAPTCHA** (optional but recommended):

1. Get reCAPTCHA keys from https://www.google.com/recaptcha
2. Add to Web3Forms settings
3. I'll update the form to include it

---

## Custom Email Templates (Optional)

You can customize the email format in ContactPage.tsx:

```tsx
message: `
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📧 NEW CONTACT FORM SUBMISSION
━━━━━━━━━━━━━━━━━━━━━━━━━━━━

👤 Name: ${formData.name}
🏢 Organization: ${formData.organization}
📧 Email: ${formData.email}
📱 Phone: ${formData.phone}

💬 Message:
${formData.message}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Sent from: Veritas-Eagles Website
Timestamp: ${new Date().toLocaleString()}
━━━━━━━━━━━━━━━━━━━━━━━━━━━━
`,
```

---

## Auto-Reply to Customers (Optional)

You can set up automatic replies in Web3Forms:

1. Go to Web3Forms dashboard
2. Enable "Auto Reply"
3. Customize the message:

```
Dear [Name],

Thank you for contacting Veritas-Eagles Communications & Services Ltd.

We have received your message and will get back to you within 24 hours.

In the meantime, feel free to call us at:
📱 08146035283
📱 08060193402

Best regards,
Richard Olatunde
Lead Strategist
Veritas-Eagles Communications & Services Ltd

---
Driving Visibility, Building Trust
```

---

## Form Submission Analytics

With Web3Forms Pro (optional upgrade):
- Track submission rates
- See submission sources
- Export data to CSV
- Webhook integrations
- Advanced spam filtering

---

## Quick Start - Just 2 Steps!

### Step 1:
Go to https://web3forms.com and enter: **leadstrategist@veritaseagles.org**

### Step 2:
Copy your access key and paste it in `/components/ContactPage.tsx` line 36

**That's it! Your contact form is now live and functional! 🎉**

---

## Need Help?

- **Web3Forms Documentation**: https://docs.web3forms.com
- **Support**: support@web3forms.com
- **Alternative**: I can set up Supabase or EmailJS if you prefer

---

## Summary

✅ Contact form is built and ready  
✅ Sends to leadstrategist@veritaseagles.org  
✅ Just need to add Web3Forms access key  
✅ Takes 2 minutes to set up  
✅ Completely FREE  
✅ No coding required  
✅ Works on all devices  

**Your website visitors can now easily contact you! 📧**
