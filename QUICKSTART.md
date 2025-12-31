# Quick Start Guide

## 🎉 Your Portfolio Website is Ready!

Both servers are currently running:
- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000

## Next Steps

### 1. Start MongoDB (Required for backend features)

Open a new terminal and run:
```bash
mongod
```

Or if using MongoDB as a service:
```bash
# Windows
net start MongoDB

# Mac/Linux
sudo systemctl start mongod
```

### 2. Create Admin User

Once MongoDB is running, create your admin account:
```bash
cd backend
npm run create-admin
```

This will create:
- **Email**: admin@example.com
- **Password**: admin123

⚠️ **Important**: Change this password after first login!

### 3. Explore the Website

Open your browser and visit: **http://localhost:5173**

#### Public Pages:
- **Home** (/) - Hero section with animations
- **About** (/about) - Skills and experience timeline
- **Projects** (/projects) - Portfolio projects (empty until you add some)
- **Services** (/services) - Your service offerings
- **Contact** (/contact) - Contact form

#### Admin Area:
1. Go to **/admin/login**
2. Login with the admin credentials
3. Access the dashboard **/admin/dashboard**

### 4. Add Your Content

From the admin dashboard, you can:

✅ **Add Projects**
- Click "Add Project"
- Fill in title, description, tech stack
- Add live demo and GitHub URLs
- Save

✅ **Add Skills**
- Click "Add Skill"
- Enter skill name
- Select category (frontend, backend, etc.)
- Set proficiency level (0-100%)
- Save

✅ **View Messages**
- See contact form submissions
- Mark as read
- Delete messages

### 5. Test the Contact Form

1. Go to /contact
2. Fill out the form
3. Submit
4. Check the admin dashboard to see the message

## Current Server Status

**Backend Server**: ✅ Running
```
🚀 Server running on port 5000
```

**Frontend Server**: ✅ Running
```
VITE v7.3.0  ready in 691 ms
➜  Local:   http://localhost:5173/
```

## Customization Guide

### Update Content

**Home Page** - [frontend/src/pages/Home.jsx](file:///d:/Antigravity%20Google/frontend/src/pages/Home.jsx)
- Change the hero title
- Update tagline
- Modify featured services

**About Page** - [frontend/src/pages/About.jsx](file:///d:/Antigravity%20Google/frontend/src/pages/About.jsx)
- Edit your bio
- Update experience timeline

**Footer** - [frontend/src/components/layout/Footer.jsx](file:///d:/Antigravity%20Google/frontend/src/components/layout/Footer.jsx)
- Update social media links
- Change contact information

### Customize Colors

Edit [frontend/tailwind.config.js](file:///d:/Antigravity%20Google/frontend/tailwind.config.js):
```javascript
colors: {
  primary: {
    // Customize these colors
    500: '#0ea5e9',  // Main brand color
    // ... other shades
  },
}
```

### Enable Email Notifications

Edit `backend/.env`:
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_google_app_password
```

## Deploy to Production

When ready to deploy, follow the complete guide:
📄 [DEPLOYMENT.md](file:///d:/Antigravity%20Google/DEPLOYMENT.md)

**Quick deployment options:**
- **Frontend**: Vercel (recommended) or Netlify
- **Backend**: Render (recommended) or Railway
- **Database**: MongoDB Atlas (free tier available)

## Troubleshooting

### MongoDB Connection Error
- Make sure MongoDB is running: `mongod`
- Check connection string in `backend/.env`

### Port Already in Use
**Backend (5000):**
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <process_id> /F

# Mac/Linux
lsof -ti:5000 | xargs kill
```

**Frontend (5173):**
```bash
# Windows
netstat -ano | findstr :5173
taskkill /PID <process_id> /F

# Mac/Linux
lsof -ti:5173 | xargs kill
```

### Module Not Found
```bash
# Backend
cd backend
npm install

# Frontend
cd frontend
npm install
```

## Features at a Glance

✅ **Google Antigravity Design**
- Floating cards with hover effects
- Glass morphism effects
- Smooth animations
- Soft glows and depth shadows

✅ **Dark/Light Mode**
- Toggle in the header
- Persists across sessions

✅ **Fully Responsive**
- Mobile, tablet, and desktop optimized

✅ **Admin Dashboard**
- Secure JWT authentication
- Manage projects, skills, messages
- Real-time updates

✅ **Contact Form**
- Form validation
- Email notifications (when configured)
- Admin message viewer

## Tech Stack

**Frontend:**
- React 18 + Vite
- Tailwind CSS
- Framer Motion
- React Router
- Axios

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcrypt
- Nodemailer

## Need Help?

Check out the documentation:
- [README.md](file:///d:/Antigravity%20Google/README.md) - Full documentation
- [DEPLOYMENT.md](file:///d:/Antigravity%20Google/DEPLOYMENT.md) - Deployment guide
- [walkthrough.md](file:///C:/Users/a2s/.gemini/antigravity/brain/db1bae76-5703-4ee6-a307-f1005c6cbcb0/walkthrough.md) - Complete walkthrough

---

**Your portfolio is ready to go!** 🚀

Visit http://localhost:5173 to see it in action!
