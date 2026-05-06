# AWS EC2 Deployment Guide for Veritas-Eagles Website

This guide will walk you through deploying your Veritas-Eagles Communications website to AWS EC2.

## Prerequisites

- AWS Account with billing enabled
- Your website files (current Version 10)
- Domain name (optional but recommended)
- Basic command line knowledge

---

## Part 1: Launch EC2 Instance

### Step 1: Create EC2 Instance

1. **Log in to AWS Console**
   - Go to https://console.aws.amazon.com
   - Navigate to EC2 Dashboard

2. **Launch Instance**
   - Click "Launch Instance"
   - **Name**: `veritas-eagles-web-server`

3. **Choose AMI (Amazon Machine Image)**
   - Select: **Ubuntu Server 22.04 LTS** (Free tier eligible)
   - Architecture: **64-bit (x86)**

4. **Choose Instance Type**
   - Select: **t2.micro** (Free tier eligible - 1 vCPU, 1GB RAM)
   - Or **t3.small** for better performance (2 vCPU, 2GB RAM)

5. **Create Key Pair** (for SSH access)
   - Click "Create new key pair"
   - Name: `veritas-eagles-key`
   - Type: **RSA**
   - Format: **`.pem`** (for Mac/Linux) or **`.ppk`** (for Windows/PuTTY)
   - Click "Create key pair" and **save the file securely**
   - ⚠️ **Important**: You cannot download this file again!

6. **Network Settings**
   - Create security group named: `veritas-eagles-sg`
   - **Allow SSH traffic from**: Your IP (or 0.0.0.0/0 for anywhere - less secure)
   - **Allow HTTPS traffic from the internet**: ✓
   - **Allow HTTP traffic from the internet**: ✓

7. **Configure Storage**
   - Size: **20 GB** (gp3)
   - This is sufficient for the website

8. **Launch Instance**
   - Review settings and click "Launch Instance"
   - Wait 2-3 minutes for instance to start

9. **Note Your Instance Details**
   - Go to EC2 Dashboard → Instances
   - Find your instance and note:
     - **Public IPv4 address** (e.g., 54.123.45.67)
     - **Public IPv4 DNS** (e.g., ec2-54-123-45-67.compute-1.amazonaws.com)

---

## Part 2: Connect to Your EC2 Instance

### For Mac/Linux:

```bash
# Set permissions on your key file
chmod 400 veritas-eagles-key.pem

# Connect to your instance (replace with your actual IP)
ssh -i veritas-eagles-key.pem ubuntu@54.123.45.67
```

### For Windows:

**Option A: Using Windows PowerShell/Command Prompt**
```powershell
# Connect to your instance (replace with your actual IP)
ssh -i veritas-eagles-key.pem ubuntu@54.123.45.67
```

**Option B: Using PuTTY**
1. Download PuTTY from https://www.putty.org/
2. Convert .pem to .ppk using PuTTYgen
3. Open PuTTY
4. Host Name: `ubuntu@your-ec2-ip`
5. Connection → SSH → Auth → Browse to your .ppk file
6. Click "Open"

---

## Part 3: Set Up Server Environment

Once connected to your EC2 instance, run these commands:

### 1. Update System Packages

```bash
sudo apt update
sudo apt upgrade -y
```

### 2. Install Node.js and npm

```bash
# Install Node.js 20.x (LTS)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Verify installation
node --version  # Should show v20.x.x
npm --version   # Should show 10.x.x
```

### 3. Install Nginx (Web Server)

```bash
sudo apt install nginx -y

# Start Nginx
sudo systemctl start nginx
sudo systemctl enable nginx

# Check status
sudo systemctl status nginx
```

### 4. Install Git

```bash
sudo apt install git -y
```

---

## Part 4: Upload Your Website Files

### Option A: Using Git (Recommended if you have a GitHub repo)

```bash
# Navigate to web directory
cd /home/ubuntu

# Clone your repository (if you have one)
git clone https://github.com/your-username/veritas-eagles.git
cd veritas-eagles
```

### Option B: Upload Files Directly via SCP

**From your local computer** (in a new terminal, not SSH):

```bash
# Navigate to your project folder on local machine
cd /path/to/your/veritas-eagles-project

# Upload files to EC2 (replace with your IP)
scp -i veritas-eagles-key.pem -r ./* ubuntu@54.123.45.67:/home/ubuntu/veritas-eagles/
```

### Option C: Manual Upload with SFTP

Use FileZilla or WinSCP:
1. **Host**: sftp://your-ec2-ip
2. **Username**: ubuntu
3. **Key file**: veritas-eagles-key.pem
4. Upload all project files to `/home/ubuntu/veritas-eagles/`

---

## Part 5: Build the Website

Once files are uploaded, SSH back into your server and run:

```bash
# Navigate to project directory
cd /home/ubuntu/veritas-eagles

# Install dependencies
npm install

# Build the production version
npm run build
```

This creates a `dist` folder with optimized production files.

---

## Part 6: Configure Nginx

### 1. Remove Default Nginx Configuration

```bash
sudo rm /etc/nginx/sites-enabled/default
```

### 2. Create New Configuration

```bash
sudo nano /etc/nginx/sites-available/veritas-eagles
```

### 3. Paste This Configuration

```nginx
server {
    listen 80;
    listen [::]:80;
    
    server_name your-domain.com www.your-domain.com;  # Replace with your domain or use _
    
    root /home/ubuntu/veritas-eagles/dist;
    index index.html;
    
    # Gzip compression
    gzip on;
    gzip_vary on;
    gzip_min_length 1024;
    gzip_types text/plain text/css text/xml text/javascript application/javascript application/xml+rss application/json;
    
    location / {
        try_files $uri $uri/ /index.html;
    }
    
    # Cache static assets
    location ~* \.(jpg|jpeg|png|gif|ico|css|js|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
    
    # Security headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-Content-Type-Options "nosniff" always;
    add_header X-XSS-Protection "1; mode=block" always;
}
```

**Note**: If you don't have a domain yet, replace the `server_name` line with:
```nginx
server_name _;
```

### 4. Enable the Configuration

```bash
# Create symbolic link
sudo ln -s /etc/nginx/sites-available/veritas-eagles /etc/nginx/sites-enabled/

# Test configuration
sudo nginx -t

# If test passes, reload Nginx
sudo systemctl reload nginx
```

---

## Part 7: Test Your Website

1. **Open your browser**
2. **Navigate to**: `http://your-ec2-public-ip`
3. You should see your Veritas-Eagles website!

Example: `http://54.123.45.67`

---

## Part 8: Configure Domain (Optional but Recommended)

### If You Have a Domain Name:

1. **Go to your domain registrar** (Namecheap, GoDaddy, etc.)

2. **Add DNS Records**:

   **A Record**:
   - Type: `A`
   - Name: `@`
   - Value: `your-ec2-public-ip`
   - TTL: `3600`

   **A Record for www**:
   - Type: `A`
   - Name: `www`
   - Value: `your-ec2-public-ip`
   - TTL: `3600`

3. **Wait for DNS propagation** (5 minutes to 48 hours, usually 15-30 minutes)

4. **Update Nginx configuration** with your domain:
   ```bash
   sudo nano /etc/nginx/sites-available/veritas-eagles
   ```
   
   Change the `server_name` line to:
   ```nginx
   server_name veritaseagles.com www.veritaseagles.com;
   ```
   
   Save and reload:
   ```bash
   sudo nginx -t
   sudo systemctl reload nginx
   ```

---

## Part 9: Install SSL Certificate (HTTPS)

### Using Let's Encrypt (Free SSL):

```bash
# Install Certbot
sudo apt install certbot python3-certbot-nginx -y

# Get SSL certificate (replace with your domain)
sudo certbot --nginx -d veritaseagles.com -d www.veritaseagles.com

# Follow the prompts:
# - Enter your email
# - Agree to terms
# - Choose whether to redirect HTTP to HTTPS (recommended: Yes)
```

**Auto-renewal** is set up automatically. Test it with:
```bash
sudo certbot renew --dry-run
```

Now your site will be accessible via `https://veritaseagles.com` 🎉

---

## Part 10: Maintenance & Updates

### To Update Your Website:

```bash
# SSH into your server
ssh -i veritas-eagles-key.pem ubuntu@your-ec2-ip

# Navigate to project
cd /home/ubuntu/veritas-eagles

# Pull latest changes (if using Git)
git pull

# Or upload new files via SCP

# Rebuild
npm install
npm run build

# Reload Nginx (usually not needed, but just in case)
sudo systemctl reload nginx
```

### To Monitor Your Server:

```bash
# Check Nginx status
sudo systemctl status nginx

# View Nginx error logs
sudo tail -f /var/log/nginx/error.log

# View Nginx access logs
sudo tail -f /var/log/nginx/access.log

# Check disk space
df -h

# Check memory usage
free -h

# Check running processes
htop  # Install with: sudo apt install htop
```

---

## Part 11: Set Up Automatic Deployments (Optional)

### Create a deployment script:

```bash
nano /home/ubuntu/deploy.sh
```

Add this content:
```bash
#!/bin/bash
cd /home/ubuntu/veritas-eagles
git pull origin main
npm install
npm run build
echo "Deployment completed at $(date)"
```

Make it executable:
```bash
chmod +x /home/ubuntu/deploy.sh
```

Now you can deploy with:
```bash
./deploy.sh
```

---

## Security Best Practices

### 1. Change SSH Port (Optional but recommended)

```bash
sudo nano /etc/ssh/sshd_config
```

Change:
```
Port 22
```

To:
```
Port 2200  # Or any port between 1024-65535
```

Update EC2 Security Group to allow your new port, then restart SSH:
```bash
sudo systemctl restart sshd
```

### 2. Set Up Firewall

```bash
# Allow OpenSSH
sudo ufw allow OpenSSH

# Allow HTTP
sudo ufw allow 80/tcp

# Allow HTTPS
sudo ufw allow 443/tcp

# Enable firewall
sudo ufw enable

# Check status
sudo ufw status
```

### 3. Regular Updates

```bash
# Set up automatic security updates
sudo apt install unattended-upgrades -y
sudo dpkg-reconfigure --priority=low unattended-upgrades
```

---

## Troubleshooting

### Website Not Loading?

1. **Check Nginx is running**:
   ```bash
   sudo systemctl status nginx
   ```

2. **Check Security Group rules** in AWS EC2 console (ports 80, 443 open)

3. **Check Nginx error logs**:
   ```bash
   sudo tail -f /var/log/nginx/error.log
   ```

4. **Verify build folder exists**:
   ```bash
   ls -la /home/ubuntu/veritas-eagles/dist
   ```

### SSH Connection Issues?

1. **Check Security Group** allows SSH (port 22) from your IP
2. **Verify key permissions**: `chmod 400 veritas-eagles-key.pem`
3. **Check instance is running** in EC2 console

### SSL Issues?

1. **Ensure domain DNS is pointing to EC2 IP**
2. **Check Certbot logs**: `/var/log/letsencrypt/letsencrypt.log`
3. **Verify ports 80 and 443 are open** in Security Group

---

## Cost Estimates

### Free Tier (First 12 Months):
- **t2.micro instance**: 750 hours/month FREE
- **20GB storage**: FREE
- **Data transfer**: 15GB/month outbound FREE

### After Free Tier:
- **t2.micro**: ~$8-10/month
- **t3.small**: ~$15-20/month
- **Elastic IP** (if static IP needed): $3.60/month if not attached to running instance
- **Data transfer**: ~$0.09/GB after 1GB

**Estimated monthly cost**: $10-25 depending on usage

---

## Alternative: Use Vercel Instead (Easier)

If AWS EC2 seems complex, consider using **Vercel** (much simpler):

1. Push your code to GitHub
2. Go to https://vercel.com
3. Import your GitHub repository
4. Vercel automatically builds and deploys
5. Free SSL, CDN, and automatic deployments
6. Custom domain support

**Pros**: Easier, faster, free tier is generous
**Cons**: Less control than EC2

---

## Summary Checklist

- [ ] Launch EC2 instance (Ubuntu 22.04 LTS)
- [ ] Download and secure your .pem key file
- [ ] Configure Security Group (ports 22, 80, 443)
- [ ] Connect via SSH
- [ ] Install Node.js, npm, Nginx, Git
- [ ] Upload website files
- [ ] Run `npm install` and `npm run build`
- [ ] Configure Nginx
- [ ] Test website at `http://your-ec2-ip`
- [ ] Point domain DNS to EC2 IP (optional)
- [ ] Install SSL certificate with Certbot (optional)
- [ ] Set up firewall with UFW
- [ ] Create deployment script

---

## Need Help?

- **AWS Documentation**: https://docs.aws.amazon.com/ec2/
- **Nginx Documentation**: https://nginx.org/en/docs/
- **Let's Encrypt**: https://letsencrypt.org/getting-started/
- **Node.js**: https://nodejs.org/en/docs/

---

**Your Veritas-Eagles website is now live on AWS EC2! 🚀**
