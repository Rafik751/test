# 🚀 Deployment Guide

This guide will walk you through deploying your Next.js static site to Cloudflare Pages using GitHub.

## 📋 Prerequisites

Before you begin, make sure you have:
- [GitHub account](https://github.com)
- [Cloudflare account](https://cloudflare.com)
- Node.js 18+ installed locally

## 🔧 Step 1: Prepare Your Repository

### 1.1 Upload to GitHub

1. Create a new repository on GitHub:
   - Go to [GitHub.com](https://github.com)
   - Click the "+" icon in the top right
   - Select "New repository"
   - Name it `my-static-site` (or your preferred name)
   - Make it public or private as needed
   - Don't initialize with README (we already have one)

2. Push your code to GitHub:
```bash
# Initialize git repository
git init

# Add all files
git add .

# Create initial commit
git commit -m "Initial commit: Next.js static site"

# Add your GitHub repository as remote
git remote add origin https://github.com/yourusername/my-static-site.git

# Push to GitHub
git branch -M main
git push -u origin main
```

## ☁️ Step 2: Set Up Cloudflare Pages

### 2.1 Create Cloudflare Pages Project

1. Log into your Cloudflare account
2. Navigate to **Pages** in the dashboard
3. Click **Create a project**
4. Choose **Connect to Git**
5. Authorize Cloudflare to access your GitHub account
6. Select your `my-static-site` repository
7. Configure the project:
   - **Project name**: `my-static-site` (or your preferred name)
   - **Production branch**: `main`
   - **Framework preset**: Next.js
   - **Build command**: `npm run build`
   - **Build output directory**: `out`
   - **Root directory**: `/` (leave as default)
   - **Node.js version**: `18`

### 2.2 Configure Environment Variables (Optional)

If your site uses environment variables:

1. In your Cloudflare Pages project settings
2. Go to **Environment variables**
3. Add variables as needed:
   - `NODE_VERSION`: `18`
   - Any custom environment variables your site needs

## 🔐 Step 3: Set Up GitHub Secrets

To enable automatic deployment, you need to add Cloudflare secrets to your GitHub repository.

### 3.1 Get Cloudflare API Token

1. Go to [Cloudflare Dashboard](https://dash.cloudflare.com)
2. Click on your profile in the top right
3. Select **My Profile**
4. Go to **API Tokens**
5. Click **Create Token**
6. Choose **Custom Token**
7. Set permissions:
   - **Account**: Cloudflare Pages (Edit)
   - **Zone**: All zones (Edit)
   - **Account Settings**: Read
8. Copy the generated token

### 3.2 Get Account ID

1. In your Cloudflare dashboard
2. Click on your account in the right sidebar
3. Copy your Account ID from the right panel

### 3.3 Add Secrets to GitHub

1. Go to your GitHub repository
2. Click **Settings**
3. Select **Secrets and variables** > **Actions**
4. Click **New repository secret**
5. Add these secrets:

| Name | Value |
|------|-------|
| `CLOUDFLARE_API_TOKEN` | Your Cloudflare API token |
| `CLOUDFLARE_ACCOUNT_ID` | Your Cloudflare account ID |
| `CLOUDFLARE_PROJECT_NAME` | Your Cloudflare Pages project name |

## 🚀 Step 4: Deploy

### 4.1 Automatic Deployment (Recommended)

With GitHub Actions configured, deployment happens automatically:

1. **Push to main branch**: Every push to `main` triggers deployment
2. **Pull requests**: Preview deployments for PRs
3. **Manual trigger**: Use GitHub Actions to manually trigger deployment

### 4.2 Manual Deployment

If you prefer manual deployment:

1. Build your site locally:
```bash
npm run build
```

2. Upload the `out` directory to your Cloudflare Pages project via:
   - **Direct Upload** tab in Cloudflare Pages
   - **Upload assets** button

## 🌐 Step 5: Custom Domain (Optional)

### 5.1 Add Custom Domain

1. In your Cloudflare Pages project
2. Go to **Custom domains**
3. Click **Set up a custom domain**
4. Enter your domain (e.g., `mydomain.com`)
5. Follow the DNS configuration instructions

### 5.2 Update Site Configuration

1. Update `next.config.js` with your custom domain:
```javascript
const nextConfig = {
  // ... other config
  assetPrefix: 'https://yourdomain.com',
  // ... other config
}
```

2. Update metadata in `src/app/layout.tsx`:
```typescript
export const metadata: Metadata = {
  // ... other metadata
  metadataBase: new URL('https://yourdomain.com'),
  // ... other metadata
}
```

## ✅ Step 6: Verify Deployment

After deployment:

1. **Check build logs**: Ensure the build completed successfully
2. **Test your site**: Visit your Cloudflare Pages URL
3. **Test functionality**: Check all pages and features work
4. **Performance check**: Use Lighthouse to verify performance
5. **SEO check**: Verify meta tags and structured data

## 🔧 Troubleshooting

### Common Issues

**Build Fails**
- Check Node.js version (should be 18+)
- Verify all dependencies are in `package.json`
- Check build logs for specific errors

**404 Errors**
- Ensure `trailingSlash: true` in `next.config.js`
- Check that all routes are properly configured

**Images Not Loading**
- Ensure `images.unoptimized = true` in `next.config.js`
- Check image paths are correct

**Domain Not Working**
- Verify DNS settings in Cloudflare
- Check SSL certificate is active
- Ensure domain is connected in Pages settings

### Support

If you encounter issues:

1. Check the [Next.js documentation](https://nextjs.org/docs)
2. Check [Cloudflare Pages documentation](https://developers.cloudflare.com/pages/)
3. Review build logs in GitHub Actions or Cloudflare Pages

## 🎉 Success!

Congratulations! Your static site is now live on Cloudflare Pages with automatic deployment from GitHub. Every time you push to the `main` branch, your site will be automatically rebuilt and deployed.

## 🔄 Next Steps

- **Analytics**: Set up Cloudflare Analytics or Google Analytics
- **Performance**: Monitor Core Web Vitals
- **SEO**: Submit sitemap to Google Search Console
- **Monitoring**: Set up uptime monitoring
- **SSL**: Ensure HTTPS is enforced