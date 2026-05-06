# Admin Authentication Guide
## Veritas-Eagles Communication & Services Ltd

This guide provides comprehensive instructions for setting up and using the admin authentication system on your website.

---

## 📋 Table of Contents

1. [Overview](#overview)
2. [Creating Your First Admin Account](#creating-your-first-admin-account)
3. [Logging In](#logging-in)
4. [Admin Dashboard](#admin-dashboard)
5. [Security Features](#security-features)
6. [Troubleshooting](#troubleshooting)

---

## 🎯 Overview

The admin authentication system uses Supabase Auth to provide secure email and password login for administrators. This allows you to manage blog posts, update content, and access admin-only features.

**Key Features:**
- ✅ Email and password authentication
- ✅ Secure session management
- ✅ Protected admin routes
- ✅ Automatic session persistence
- ✅ Admin dashboard with content management
- ✅ Logout functionality

---

## 🚀 Creating Your First Admin Account

### Step 1: Access the Admin Signup Page

Navigate to the admin signup page by either:
- Visiting: `https://veritaseagles.org#admin-signup`
- OR clicking "Admin Login" in the footer, then clicking "Create Admin Account"

### Step 2: Fill Out the Signup Form

Enter the following information:
- **Full Name**: Your name (e.g., Richard Olatunde)
- **Email Address**: Your admin email (e.g., admin@veritaseagles.org or leadstrategist@veritaseagles.org)
- **Password**: At least 6 characters
- **Confirm Password**: Re-enter your password

### Step 3: Create Account

Click the "Create Admin Account" button. If successful, you'll see a success message and be automatically redirected to the login page.

**Important Notes:**
- The signup page is for creating the FIRST admin account only
- After creating the first account, you should remove public access to the signup page
- Emails are automatically confirmed (no verification email required)
- All created accounts have admin privileges

---

## 🔐 Logging In

### Accessing the Login Page

Navigate to the login page by either:
- Visiting: `https://veritaseagles.org#admin-login`
- OR clicking "Admin Login" in the footer

### Login Process

1. Enter your email address
2. Enter your password
3. Click the "Sign In" button
4. Upon successful login, you'll be redirected to the Admin Dashboard

### Session Management

- Your login session persists across browser sessions
- If you're already logged in, accessing the login page will automatically redirect you to the dashboard
- Sessions remain active until you explicitly log out or the session expires

---

## 📊 Admin Dashboard

After logging in, you'll have access to the Admin Dashboard with the following features:

### Dashboard Overview

The dashboard displays:
- **Welcome message** with your name
- **Quick action cards** for managing content
- **Statistics** showing blog post counts
- **Navigation** to return to the public website

### Available Actions

1. **Blog Posts Management** (Coming Soon)
   - Create new blog posts
   - Edit existing posts
   - Delete posts
   - Manage categories

2. **View Website**
   - Quick access to return to the public-facing website
   - Admin indicator remains visible in the header when logged in

3. **Settings** (Coming Soon)
   - Manage site settings
   - Configure preferences
   - Update admin profile

### Logout

To log out:
1. Click the "Sign Out" button in the top-right corner of the dashboard
2. You'll be logged out and redirected to the home page
3. Your session will be cleared

---

## 🔒 Security Features

### Authentication Backend

- **Supabase Auth**: Industry-standard authentication service
- **Service Role Key**: Stored securely in environment variables (never exposed to frontend)
- **Access Tokens**: Short-lived tokens used for API authentication
- **Password Requirements**: Minimum 6 characters

### Protected Routes

The following routes require authentication:
- `/admin-dashboard` - Main admin dashboard
- Future blog management pages
- Future settings pages

### Session Verification

- Sessions are verified on every page load
- Backend verification ensures tokens haven't been tampered with
- Invalid sessions automatically redirect to login

---

## 🛠 Troubleshooting

### Can't Login

**Problem**: "Invalid login credentials" error

**Solutions**:
- Double-check your email and password
- Ensure caps lock is off
- Make sure you created an account first
- Try resetting your password (contact system admin)

---

### Session Expired

**Problem**: Redirected to login page unexpectedly

**Solutions**:
- Simply log in again
- Sessions may expire after extended periods of inactivity
- Check your internet connection

---

### Can't Access Signup Page

**Problem**: Signup page not loading

**Solutions**:
- Navigate to: `https://veritaseagles.org#admin-signup`
- Clear browser cache and try again
- Ensure JavaScript is enabled in your browser

---

### Admin Button Not Showing

**Problem**: Can't see admin dashboard button in header

**Solutions**:
- Make sure you're logged in
- Check that you're on a public page (not an admin page)
- Try refreshing the page
- Clear browser cache

---

## 📝 Important Security Notes

1. **Never share your admin credentials** with anyone
2. **Use a strong password** - Consider using a password manager
3. **Log out on shared computers** - Always sign out when using public or shared devices
4. **Keep signup page private** - After creating your first admin account, consider restricting access to the signup page
5. **Monitor admin accounts** - Regularly review who has admin access

---

## 🔄 Adding Additional Admins

To add more admin users:

1. Access the admin signup page: `#admin-signup`
2. Have the new admin fill out the form with their details
3. They can then log in using their credentials

**Recommendation**: For production use, you may want to create a separate admin-only signup page that requires existing admin authentication to access.

---

## 📞 Support

For technical support or questions about the admin authentication system:
- Email: leadstrategist@veritaseagles.org
- Phone: 08146035283, 08060193402

---

## 🎉 Next Steps

Now that you have admin authentication set up:
1. Create your first admin account
2. Log in to explore the dashboard
3. Stay tuned for blog management features
4. Explore additional admin capabilities as they're added

---

**Last Updated**: January 10, 2025  
**Version**: 1.0.0  
**Maintained by**: Veritas-Eagles Communication & Services Ltd
