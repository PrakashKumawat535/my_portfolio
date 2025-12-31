# Personal Portfolio Website

A modern, full-stack personal portfolio website built with React, Node.js, Express, and MongoDB. Features a sleek Google Antigravity-inspired UI with dark mode support and a comprehensive admin dashboard.

## Features

### Frontend
- ⚡ **React** with Vite for ultra-fast development
- 🎨 **Tailwind CSS** with custom Google Antigravity design system
- ✨ **Framer Motion** for smooth animations
- 🌙 **Dark/Light Mode** toggle
- 📱 **Fully Responsive** design
- 🎯 **React Router** for navigation
- 🔐 **Protected Routes** for admin access

### Backend
- 🚀 **Node.js** + **Express** REST API
- 🗄️ **MongoDB** with Mongoose ODM
- 🔒 **JWT Authentication** for admin
- 🔑 **bcrypt** password hashing
- 📧 **Email Notifications** for contact form
- ✅ **CORS** enabled

### Admin Dashboard
- Create, Read, Update, Delete **Projects**
- Manage **Skills** with proficiency levels
- View and manage **Contact Messages**
- Secure login with JWT tokens

## Tech Stack

**Frontend:**
- React 18
- Vite
- Tailwind CSS 3.4
- Framer Motion
- React Router DOM
- Axios
- Lucide React (icons)

**Backend:**
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT (jsonwebtoken)
- bcrypt
- nodemailer
- CORS

## Getting Started

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd portfolio-website
   ```

2. **Install Backend Dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install Frontend Dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

4. **Configure Environment Variables**

   **Backend (.env)**
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/portfolio
   JWT_SECRET=your_jwt_secret_key_change_this_in_production
   JWT_EXPIRE=7d
   
   # Email Configuration (optional)
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your_email@gmail.com
   EMAIL_PASS=your_app_password
   
   FRONTEND_URL=http://localhost:5173
   ```

   **Frontend (.env)**
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

### Running the Application

1. **Start MongoDB** (if using local installation)
   ```bash
   mongod
   ```

2. **Start Backend Server**
   ```bash
   cd backend
   npm run dev
   ```
   Server will run on http://localhost:5000

3. **Start Frontend Development Server**
   ```bash
   cd frontend
   npm run dev
   ```
   Frontend will run on http://localhost:5173

## Creating Admin User

To create your first admin user, you can use MongoDB directly or create a script. Here's a MongoDB shell command:

```javascript
use portfolio

db.users.insertOne({
  name: "Admin",
  email: "admin@example.com",
  password: "$2b$10$YourHashedPasswordHere", // Use bcrypt to hash
  role: "admin",
  createdAt: new Date()
})
```

Or use an API client (Postman/Thunder Client) to make a POST request to `/api/auth/register` with an admin token (after modifying the route temporarily).

## Project Structure

```
portfolio-website/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   ├── auth.controller.js
│   │   │   ├── contact.controller.js
│   │   │   ├── project.controller.js
│   │   │   ├── service.controller.js
│   │   │   └── skill.controller.js
│   │   ├── middleware/
│   │   │   ├── auth.middleware.js
│   │   │   └── error.middleware.js
│   │   ├── models/
│   │   │   ├── Contact.js
│   │   │   ├── Project.js
│   │   │   ├── Service.js
│   │   │   ├── Skill.js
│   │   │   └── User.js
│   │   ├── routes/
│   │   │   ├── auth.routes.js
│   │   │   ├── contact.routes.js
│   │   │   ├── project.routes.js
│   │   │   ├── service.routes.js
│   │   │   └── skill.routes.js
│   │   └── server.js
│   ├── .env
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── common/
    │   │   │   ├── Button.jsx
    │   │   │   ├── Card.jsx
    │   │   │   ├── Input.jsx
    │   │   │   └── Modal.jsx
    │   │   ├── layout/
    │   │   │   ├── Footer.jsx
    │   │   │   └── Header.jsx
    │   │   └── ProtectedRoute.jsx
    │   ├── contexts/
    │   │   ├── AuthContext.jsx
    │   │   └── ThemeContext.jsx
    │   ├── pages/
    │   │   ├── About.jsx
    │   │   ├── AdminDashboard.jsx
    │   │   ├── AdminLogin.jsx
    │   │   ├── Contact.jsx
    │   │   ├── Home.jsx
    │   │   ├── Projects.jsx
    │   │   └── Services.jsx
    │   ├── utils/
    │   │   └── api.js
    │   ├── App.jsx
    │   ├── main.jsx
    │   └── index.css
    ├── .env
    ├── tailwind.config.js
    ├── postcss.config.js
    └── package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - Admin login
- `POST /api/auth/register` - Register admin (protected)
- `GET /api/auth/me` - Get current user (protected)

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (protected)
- `PUT /api/projects/:id` - Update project (protected)
- `DELETE /api/projects/:id` - Delete project (protected)

### Skills
- `GET /api/skills` - Get all skills
- `POST /api/skills` - Create skill (protected)
- `PUT /api/skills/:id` - Update skill (protected)
- `DELETE /api/skills/:id` - Delete skill (protected)

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact` - Get all messages (protected)
- `PATCH /api/contact/:id` - Update message status (protected)
- `DELETE /api/contact/:id` - Delete message (protected)

### Services
- `GET /api/services` - Get all services
- `POST /api/services` - Create service (protected)
- `PUT /api/services/:id` - Update service (protected)
- `DELETE /api/services/:id` - Delete service (protected)

## Customization

### Colors
Edit `frontend/tailwind.config.js` to customize the color scheme.

### Content
Update content in:
- About page: `frontend/src/pages/About.jsx`
- Home page: `frontend/src/pages/Home.jsx`
- Footer: `frontend/src/components/layout/Footer.jsx`

### Email Configuration
Set up email credentials in `backend/.env` to enable contact form notifications.

## Deployment

### Frontend (Vercel/Netlify)
1. Build the frontend:
   ```bash
   cd frontend
   npm run build
   ```
2. Deploy the `dist` folder to Vercel or Netlify
3. Set environment variable: `VITE_API_URL=https://your-backend-url.com/api`

### Backend (Render/Railway/Heroku)
1. Push to GitHub
2. Connect to Render/Railway/Heroku
3. Set environment variables from `.env.example`
4. Deploy

### Database (MongoDB Atlas)
1. Create a free cluster at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Get connection string
3. Update `MONGODB_URI` in backend environment variables

## License

MIT

## Author

Your Name

---

Built with ❤️ using React, Node.js, and MongoDB
