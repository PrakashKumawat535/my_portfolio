# Deployment Guide

This guide covers deploying your portfolio website to production.

## Prerequisites
- Git repository (GitHub/GitLab)
- MongoDB Atlas account (free tier)
- Vercel/Netlify account (for frontend)
- Render/Railway account (for backend)

## Step 1: Database Setup (MongoDB Atlas)

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and sign up
2. Create a new cluster (free tier M0)
3. Create a database user:
   - Database Access → Add New Database User
   - Username: `portfolio_user`
   - Password: Generate secure password
   - Privileges: Read and write to any database

4. Whitelist IP addresses:
   - Network Access → Add IP Address
   - Allow Access from Anywhere: `0.0.0.0/0`

5. Get connection string:
   - Clusters → Connect → Connect your application
   - Copy connection string
   - Replace `<password>` with your database password
   - Example: `mongodb+srv://portfolio_user:yourpassword@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority`

## Step 2: Backend Deployment (Render)

### Using Render

1. Push your code to GitHub

2. Go to [Render](https://render.com) and sign up

3. Create New Web Service:
   - Connect your GitHub repository
   - Select the `backend` directory
   - Configure:
     - **Name**: `portfolio-backend`
     - **Environment**: Node
     - **Build Command**: `npm install`
     - **Start Command**: `npm start`
     - **Branch**: main

4. Add Environment Variables:
   ```
   PORT=5000
   MONGODB_URI=your_mongodb_atlas_connection_string
   JWT_SECRET=generate_random_secret_key_here
   JWT_EXPIRE=7d
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   FRONTEND_URL=https://your-frontend-url.vercel.app
   NODE_ENV=production
   ```

5. Deploy and copy the backend URL (e.g., `https://portfolio-backend.onrender.com`)

### Alternative: Railway

1. Go to [Railway](https://railway.app)
2. New Project → Deploy from GitHub
3. Select your repository
4. Add the same environment variables
5. Railway will auto-deploy

## Step 3: Initialize Admin User

After backend is deployed:

1. SSH into your server or use Render shell
2. Run the admin creation script:
   ```bash
   node scripts/createAdmin.js
   ```
3. Note the credentials (email: admin@example.com, password: admin123)

## Step 4: Frontend Deployment (Vercel)

### Using Vercel

1. Go to [Vercel](https://vercel.com) and sign up

2. Import Project:
   - New Project → Import Git Repository
   - Select your repository

3. Configure:
   - **Framework Preset**: Vite
   - **Root Directory**: `frontend`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`

4. Add Environment Variable:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com/api
   ```

5. Deploy

### Alternative: Netlify

1. Go to [Netlify](https://netlify.com)
2. New site from Git
3. Select repository
4. Configure:
   - **Base directory**: `frontend`
   - **Build command**: `npm run build`
   - **Publish directory**: `frontend/dist`
5. Add environment variables
6. Deploy

## Step 5: Post-Deployment

1. **Test the website:**
   - Visit your frontend URL
   - Navigate through all pages
   - Test contact form
   - Login to admin dashboard

2. **Update content:**
   - Login to `/admin/login`
   - Add your projects
   - Add your skills
   - Update services

3. **Custom domain (optional):**
   - **Vercel**: Settings → Domains → Add
   - **Render**: Settings → Custom Domain

4. **Security checklist:**
   - [ ] Change default admin password
   - [ ] Use strong JWT secret
   - [ ] Enable HTTPS (automatic on Vercel/Render)
   - [ ] Configure CORS properly
   - [ ] Set up email notifications

## Environment Variables Summary

### Backend
```env
PORT=5000
MONGODB_URI=mongodb+srv://...
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=7d
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
FRONTEND_URL=https://yoursite.com
NODE_ENV=production
```

### Frontend
```env
VITE_API_URL=https://your-backend.onrender.com/api
```

## Troubleshooting

### Backend not connecting to database
- Check MongoDB Atlas IP whitelist
- Verify connection string
- Check database user permissions

### CORS errors
- Verify `FRONTEND_URL` in backend `.env`
- Check CORS configuration in `server.js`

### 404 on refresh (Frontend)
- Add `_redirects` file in `frontend/public`:
  ```
  /*    /index.html   200
  ```

### Admin can't login
- Run `createAdmin.js` script
- Check JWT_SECRET is set
- Verify MongoDB connection

## Performance Optimization

1. **Enable caching:**
   - Vercel/Netlify automatically cache static assets

2. **Image optimization:**
   - Use WebP format
   - Compress images before upload

3. **API optimization:**
   - Add MongoDB indexes
   - Implement rate limiting

## Monitoring

1. **Backend:**
   - Render provides logs in dashboard
   - Set up error tracking (Sentry)

2. **Frontend:**
   - Vercel Analytics
   - Google Analytics

3. **Database:**
   - MongoDB Atlas monitoring

## Backup

1. **Database:**
   - MongoDB Atlas automatic backups (paid plans)
   - Export data regularly

2. **Code:**
   - Push to GitHub regularly
   - Tag releases

## Scaling

### When you need more resources:

1. **Database:**
   - Upgrade MongoDB Atlas tier
   - Add indexes for faster queries

2. **Backend:**
   - Upgrade Render instance
   - Add Redis for caching
   - Implement rate limiting

3. **Frontend:**
   - Vercel Pro for better performance
   - CDN already included

---

Your portfolio is now live! 🚀

Next steps:
- Share your portfolio URL
- Add your projects
- Customize content
- SEO optimization
