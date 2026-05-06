# Google Search Console Setup Guide
## Veritas-Eagles Communication & Services Ltd

---

## ✅ STEP-BY-STEP INSTRUCTIONS

### Step 1: Access Google Search Console

1. Go to: **https://search.google.com/search-console**
2. Sign in with your Google account (Gmail)
   - If you don't have a Google account, create one first at gmail.com

---

### Step 2: Add Your Website Property

1. Click the **"Add Property"** button (top-left corner)
2. You'll see two options:
   - **Domain** (Recommended)
   - **URL Prefix**

3. Choose **"Domain"** option
4. Enter your domain: `veritaseagles.org` (without https:// or www)
5. Click **"Continue"**

---

### Step 3: Verify Your Website Ownership

Google will ask you to verify that you own the website. You'll see several verification methods:

#### **Option A: DNS Verification (Recommended for Domain Property)**
1. Google will provide a TXT record that looks like: `google-site-verification=abc123def456...`
2. Log into your domain provider (where you registered veritaseagles.org)
3. Find the DNS settings or DNS management section
4. Add a new **TXT record** with the value Google provided
5. Wait 5-10 minutes for DNS to update
6. Return to Google Search Console and click **"Verify"**

#### **Option B: HTML File Upload (Alternative)**
1. Download the HTML verification file Google provides
2. Upload this file to your website's root folder
3. The file should be accessible at: `https://www.veritaseagles.org/google123abc.html`
4. Return to Google Search Console and click **"Verify"**

#### **Option C: HTML Tag (Alternative)**
1. Google provides a meta tag like: `<meta name="google-site-verification" content="..." />`
2. Add this tag to your `/index.html` file inside the `<head>` section
3. Deploy your updated website
4. Return to Google Search Console and click **"Verify"**

**Note:** If you're not sure which verification method to use, contact your web hosting provider or domain registrar for assistance with DNS verification.

---

### Step 4: Submit Your Sitemap

Once verified, you're ready to submit your sitemap:

1. In Google Search Console, click **"Sitemaps"** in the left sidebar menu
2. In the "Add a new sitemap" field, enter: `sitemap.xml`
3. Click **"Submit"**

**Your full sitemap URL is:** `https://www.veritaseagles.org/sitemap.xml`

✅ **Success!** You should see a status message confirming your sitemap was submitted.

---

### Step 5: What Happens Next?

After submitting your sitemap:

- **Within 24-48 hours:** Google will start crawling your website
- **Within 1-2 weeks:** Your website will appear in Google search results for your company name
- **Within 2-4 weeks:** You'll start seeing data in Google Search Console (clicks, impressions, keywords)

---

## 📊 MONITORING YOUR WEBSITE IN GOOGLE SEARCH CONSOLE

After setup, check Google Search Console once a week to:

### 1. Check Indexing Status
- Go to **"Pages"** in the left menu
- See how many pages Google has indexed
- You should see 6 pages indexed (Home, About, Services, Work, Blog, Contact)

### 2. View Search Performance
- Go to **"Performance"** in the left menu
- See:
  - **Total Clicks:** How many people clicked to your site from Google
  - **Total Impressions:** How many times your site appeared in search results
  - **Average CTR:** Click-through rate
  - **Average Position:** Where you rank in search results

### 3. Check for Errors
- Go to **"Coverage"** or **"Pages"** in the left menu
- Fix any errors Google reports (usually shown in red)

### 4. Submit New Content
- Whenever you add a blog post, go to **"URL Inspection"**
- Enter the new page URL
- Click **"Request Indexing"** to get it indexed faster

---

## 🔧 TROUBLESHOOTING

### "Sitemap could not be read"
- **Cause:** Sitemap file not accessible or has errors
- **Solution:** Check that `https://www.veritaseagles.org/sitemap.xml` opens in your browser
- **Solution:** Ensure the sitemap file is in the `/public` folder of your website

### "Property not verified"
- **Cause:** Verification method failed
- **Solution:** Try a different verification method (DNS, HTML file, or meta tag)
- **Solution:** Wait 10 minutes after making DNS changes

### "Sitemap has no pages"
- **Cause:** Google hasn't crawled your sitemap yet
- **Solution:** Wait 24-48 hours and check again

### "Access Denied"
- **Cause:** You're not signed in with the Google account that verified the property
- **Solution:** Sign in with the correct Google account

---

## 📋 QUICK REFERENCE

**Your Website Domain:** `veritaseagles.org`

**Your Sitemap URL:** `https://www.veritaseagles.org/sitemap.xml`

**Pages in Your Sitemap:**
1. Home: `https://www.veritaseagles.org/`
2. About: `https://www.veritaseagles.org/#about`
3. Services: `https://www.veritaseagles.org/#services`
4. Work: `https://www.veritaseagles.org/#work`
5. Blog: `https://www.veritaseagles.org/#blog`
6. Contact: `https://www.veritaseagles.org/#contact`

**Last Modified:** January 9, 2026

---

## 🎯 NEXT STEPS AFTER GOOGLE SEARCH CONSOLE

1. ✅ Complete Google Search Console setup (above)
2. 📍 Create **Google Business Profile** (see SIMPLE_SEO_SETUP.md)
3. 📝 Start publishing blog content (2-4 posts per month)
4. 📱 Share content on social media with website links
5. 🔗 Get listed on Nigerian business directories

---

## 📞 NEED HELP?

- **Google Search Console Help Center:** https://support.google.com/webmasters
- **Video Tutorial:** Search YouTube for "How to add website to Google Search Console 2024"
- **Domain Provider Support:** Contact your hosting/domain provider for DNS verification help

---

**Remember:** SEO is a marathon, not a sprint. After this initial setup, Google will automatically crawl and index your website. Focus on creating great content! 🚀
