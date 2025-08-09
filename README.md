# StreamViu - Video Streaming Platform

A full-stack video streaming application built with Next.js and Express.js, featuring user authentication, video streaming, and admin content management.

## Features

### User Features
- 🎬 Browse movies, series, and special content
- 🔍 Search and filter videos by genre, category
- 📱 Responsive design for all devices
- 🎥 High-quality video streaming with ReactPlayer
- ⭐ Video ratings and detailed information
- 🔐 Secure user authentication

### Admin Features
- 📤 Upload videos with thumbnails
- 📝 Manage video metadata (title, description, genre, etc.)
- 🗑️ Delete videos and associated files
- 📊 Admin dashboard with video management
- 🎯 Feature content on homepage

### Technical Features
- 🚀 Next.js 14 with App Router
- 🎨 Tailwind CSS for styling
- 🔒 JWT-based authentication
- 📁 File upload with Multer
- 🎞️ Video streaming with ReactPlayer
- 🍞 Toast notifications
- 📱 Mobile-responsive design

## Tech Stack

### Frontend
- **Next.js 14** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Utility-first CSS framework
- **React Player** - Video streaming component
- **Axios** - HTTP client
- **React Hot Toast** - Notifications
- **React Icons** - Icon library

### Backend
- **Express.js** - Node.js web framework
- **JWT** - Authentication tokens
- **Multer** - File upload handling
- **bcryptjs** - Password hashing
- **CORS** - Cross-origin resource sharing
- **Helmet** - Security middleware

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Install server dependencies**
   ```bash
   cd server && npm install
   ```

3. **Install client dependencies**
   ```bash
   cd client && npm install
   ```

4. **Configure environment variables**
   
   Update `server/.env`:
   ```env
   PORT=5000
   CLIENT_URL=http://localhost:3000
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   NODE_ENV=development
   ```

5. **Start the development servers**
   ```bash
   # From root directory
   npm run dev
   ```

   This will start both the Express server (port 5000) and Next.js client (port 3000).

## Demo Accounts

### Admin Account
- **Email:** admin@viu.com
- **Password:** password
- **Access:** Full admin panel, video upload, content management

### User Account
- **Email:** user@viu.com
- **Password:** password
- **Access:** Video streaming, browsing, search

## Project Structure

```
├── client/                 # Next.js frontend
│   ├── app/
│   │   ├── components/     # Reusable React components
│   │   ├── contexts/       # React contexts (Auth)
│   │   ├── admin/          # Admin panel pages
│   │   ├── watch/          # Video player pages
│   │   └── ...            # Other pages
│   ├── public/            # Static assets
│   └── ...
├── server/                # Express.js backend
│   ├── routes/            # API routes
│   ├── middleware/        # Custom middleware
│   ├── uploads/           # Uploaded files storage
│   └── server.js          # Main server file
└── package.json           # Root package.json
```

## API Endpoints

### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

### Videos
- `GET /api/videos` - Get all videos (with filters)
- `GET /api/videos/featured` - Get featured videos
- `GET /api/videos/:id` - Get video by ID (requires auth)
- `GET /api/videos/meta/genres` - Get available genres
- `GET /api/videos/meta/categories` - Get available categories

### Admin (requires admin role)
- `POST /api/admin/upload` - Upload new video
- `GET /api/admin/videos` - Get all videos for admin
- `PUT /api/admin/videos/:id` - Update video
- `DELETE /api/admin/videos/:id` - Delete video

## Features in Detail

### Video Streaming
- Supports multiple video formats
- Responsive video player with controls
- Poster images and thumbnails
- Duration and quality information

### User Authentication
- JWT-based authentication
- Role-based access control (user/admin)
- Secure password hashing
- Persistent login sessions

### Admin Panel
- Drag-and-drop file uploads
- Video metadata management
- Content moderation tools
- Analytics dashboard

### Search & Discovery
- Real-time search functionality
- Filter by genre, category, year
- Featured content sections
- Related video recommendations

## Security Features

- Helmet.js for security headers
- Rate limiting on API endpoints
- CORS configuration
- File upload validation
- JWT token expiration
- Password hashing with bcrypt

## Performance Optimizations

- Image optimization with Next.js
- Lazy loading for video thumbnails
- Efficient API caching
- Compressed responses
- Optimized bundle sizes

## Deployment

### Frontend (Vercel/Netlify)
1. Build the client: `cd client && npm run build`
2. Deploy the `client` folder to your hosting platform

### Backend (Railway/Heroku)
1. Set environment variables in production
2. Deploy the `server` folder
3. Update CORS settings for production domain

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, email support@streamviu.com or create an issue in the repository.