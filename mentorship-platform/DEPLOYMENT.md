# 🚀 Deployment Guide - MentorHub

Complete guide for deploying MentorHub to production on Vercel, Netlify, or Render.

## Pre-Deployment Checklist

- [ ] All features tested locally (`npm start`)
- [ ] Build completes without errors (`npm run build`)
- [ ] Environment variables configured (`.env` file)
- [ ] Backend API URL set correctly
- [ ] All dependencies installed
- [ ] Code committed to GitHub

## Deployment Option 1: Vercel (Recommended)

Vercel is the fastest and easiest way to deploy React apps.

### Step-by-Step

1. **Create Vercel Account**
   - Visit [vercel.com](https://vercel.com)
   - Sign up with GitHub account

2. **Install Vercel CLI** (Optional)
   ```bash
   npm install -g vercel
   ```

3. **Deploy from GitHub** (Recommended)
   - Push your code to GitHub
   - In Vercel dashboard, click "New Project"
   - Select your GitHub repository
   - Vercel auto-detects React and configures build settings
   - Click "Deploy"

4. **Manual Deployment with CLI**
   ```bash
   vercel
   ```
   - Follow prompts
   - Confirm project settings
   - Wait for deployment

5. **Configure Environment Variables**
   - Go to Project Settings → Environment Variables
   - Add `REACT_APP_API_URL`
   - Redeploy: `vercel --prod`

### Result
- Live URL: `https://your-project-name.vercel.app`
- Automatic deployments on GitHub push
- Free SSL certificate
- Custom domain support

---

## Deployment Option 2: Netlify

### Step-by-Step

1. **Create Netlify Account**
   - Visit [netlify.com](https://netlify.com)
   - Sign up with GitHub

2. **Deploy from GitHub**
   - Click "New site from Git"
   - Connect GitHub repository
   - Build settings:
     - Base directory: `/` (or leave empty)
     - Build command: `npm run build`
     - Publish directory: `build`
   - Click "Deploy site"

3. **Manual Deployment**
   ```bash
   npm run build
   npm install -g netlify-cli
   netlify deploy --prod --dir=build
   ```

4. **Configure Environment Variables**
   - Site settings → Build & Deploy → Environment
   - Add environment variables
   - Redeploy site

### Result
- Live URL: `https://your-site-name.netlify.app`
- Drag-and-drop deployment available
- Form handling support
- Free SSL and CDN

---

## Deployment Option 3: Render

### Step-by-Step

1. **Create Render Account**
   - Visit [render.com](https://render.com)
   - Sign up with GitHub

2. **Create Static Site**
   - Dashboard → New → Static Site
   - Connect GitHub repository
   - Settings:
     - Build command: `npm run build`
     - Publish directory: `build`
   - Click "Create Static Site"

3. **Configure Environment**
   - Environment → Add Environment Variable
   - Set `REACT_APP_API_URL`
   - Redeploy from dashboard

### Result
- Live URL: `https://your-project.onrender.com`
- Automatic previews for pull requests
- PostgreSQL and Redis support (if needed)
- Email notifications for deployments

---

## Deployment Option 4: Docker + Custom Server

For complete control:

### Create Dockerfile

```dockerfile
# Build stage
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# Production stage
FROM node:18-alpine
WORKDIR /app
RUN npm install -g serve
COPY --from=build /app/build ./build
EXPOSE 3000
CMD ["serve", "-s", "build", "-l", "3000"]
```

### Build and Run

```bash
docker build -t mentorhub:latest .
docker run -p 3000:3000 mentorhub:latest
```

---

## Environment Variables Setup

### Create `.env` file in project root

```env
# API Configuration
REACT_APP_API_URL=https://your-backend-api.com/api

# Environment
REACT_APP_ENV=production

# Optional: Analytics
REACT_APP_ANALYTICS_ID=your_analytics_id
```

### For Each Deployment Platform

**Vercel:**
- Project Settings → Environment Variables

**Netlify:**
- Site settings → Build & Deploy → Environment

**Render:**
- Dashboard → Environment

---

## Post-Deployment Testing

### 1. Test All Pages
- [ ] Home page loads
- [ ] Login page works
- [ ] Register page functional
- [ ] Mentor list displays
- [ ] Dashboard accessible with correct role
- [ ] Forms submit properly

### 2. Test Authentication
- [ ] Login redirects correctly
- [ ] Protected routes work
- [ ] Logout clears session
- [ ] Role-based access enforced

### 3. Test API Integration
- [ ] API calls with correct base URL
- [ ] Error handling displays properly
- [ ] Loading states visible
- [ ] Network requests under 5 seconds

### 4. Performance Check
- [ ] Page load < 3 seconds
- [ ] SEO Meta tags present
- [ ] Mobile responsive
- [ ] No console errors

---

## Custom Domain Setup

### For All Platforms

1. **Purchase Domain**
   - GoDaddy, Namecheap, or Domain.com

2. **Update DNS**
   - Get nameservers from your hosting platform
   - Update domain DNS settings
   - Wait 24-48 hours for propagation

3. **SSL Certificate**
   - All platforms provide free SSL
   - Usually automatic after domain setup

---

## Monitoring & Maintenance

### Set Up Monitoring
- Use platform's built-in analytics
- Set up error tracking (Sentry.io recommended)
- Monitor uptime (UptimeRobot)

### Auto-Deployments
Enable automatic deployments on:
- GitHub push to main branch
- Scheduled deployments
- Manual trigger from dashboard

### Backups
- Ensure database backups if using real backend
- Version control on GitHub
- Regular code reviews

---

## Troubleshooting

### Build Fails
```bash
# Clear cache
npm cache clean --force

# Reinstall dependencies
rm -r node_modules package-lock.json
npm install

# Try building locally first
npm run build
```

### Environment Variables Not Loading
- Ensure `REACT_APP_` prefix
- Restart build after adding variables
- Check variable typos

### CORS Issues
- Update backend CORS settings
- Verify API URL is correct
- Check browser console for errors

### Performance Issues
- Enable CDN (automatic with Vercel/Netlify)
- Compress images
- Use lazy loading for routes
- Check bundle size: `npm run build -- --analyze`

---

## Rollback Strategy

### If Deployment Has Issues

**Vercel:**
- Click deployment in history
- Promote previous stable version

**Netlify:**
- Deploys section → Click previous deploy

**Render:**
- Logs → Find stable version
- Manual redeploy from GitHub

---

## Success Indicators

✅ Application loads without errors
✅ All pages accessible via correct URLs
✅ Authentication flow works
✅ API calls successful (if backend connected)
✅ Mobile responsive design works
✅ Page load time < 3 seconds
✅ No console errors or warnings

---

## Additional Resources

- [Vercel Documentation](https://vercel.com/docs)
- [Netlify Documentation](https://docs.netlify.com)
- [Render Documentation](https://render.com/docs)
- [React Deployment Guide](https://create-react-app.dev/deployment/)

---

**Ready to Deploy? Start with Vercel - it's the easiest option!**
