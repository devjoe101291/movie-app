const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const { authenticateToken, requireAdmin } = require('../middleware/auth');
const router = express.Router();

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, '../uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadPath = path.join(__dirname, '../uploads');
    cb(null, uploadPath);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, file.fieldname + '-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const upload = multer({
  storage: storage,
  limits: {
    fileSize: 500 * 1024 * 1024 // 500MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.fieldname === 'video') {
      if (file.mimetype.startsWith('video/')) {
        cb(null, true);
      } else {
        cb(new Error('Only video files are allowed for video field'));
      }
    } else if (file.fieldname === 'thumbnail') {
      if (file.mimetype.startsWith('image/')) {
        cb(null, true);
      } else {
        cb(new Error('Only image files are allowed for thumbnail field'));
      }
    } else {
      cb(new Error('Unexpected field'));
    }
  }
});

// Mock video database (same as in videos.js - in real app, use shared database)
let videos = [
  {
    id: 1,
    title: 'Sample Movie 1',
    description: 'An exciting action movie with thrilling scenes.',
    thumbnail: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    duration: '2h 15m',
    genre: 'Action',
    rating: 4.5,
    year: 2023,
    featured: true,
    category: 'movie'
  },
  {
    id: 2,
    title: 'Drama Series Episode 1',
    description: 'First episode of an emotional drama series.',
    thumbnail: 'https://images.pexels.com/photos/7991225/pexels-photo-7991225.jpeg?auto=compress&cs=tinysrgb&w=800',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_2mb.mp4',
    duration: '45m',
    genre: 'Drama',
    rating: 4.2,
    year: 2023,
    featured: false,
    category: 'series'
  }
];

// Upload video
router.post('/upload', authenticateToken, requireAdmin, upload.fields([
  { name: 'video', maxCount: 1 },
  { name: 'thumbnail', maxCount: 1 }
]), (req, res) => {
  try {
    const { title, description, genre, category, duration, year, featured } = req.body;
    
    if (!req.files.video) {
      return res.status(400).json({ message: 'Video file is required' });
    }

    const videoFile = req.files.video[0];
    const thumbnailFile = req.files.thumbnail ? req.files.thumbnail[0] : null;

    const newVideo = {
      id: videos.length + 1,
      title,
      description,
      genre,
      category,
      duration,
      year: parseInt(year),
      featured: featured === 'true',
      videoUrl: `/uploads/${videoFile.filename}`,
      thumbnail: thumbnailFile ? `/uploads/${thumbnailFile.filename}` : 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800',
      rating: 0,
      uploadedAt: new Date().toISOString()
    };

    videos.push(newVideo);

    res.status(201).json({
      message: 'Video uploaded successfully',
      video: newVideo
    });
  } catch (error) {
    res.status(500).json({ message: 'Upload failed', error: error.message });
  }
});

// Get all videos for admin
router.get('/videos', authenticateToken, requireAdmin, (req, res) => {
  res.json(videos);
});

// Update video
router.put('/videos/:id', authenticateToken, requireAdmin, (req, res) => {
  const videoId = parseInt(req.params.id);
  const videoIndex = videos.findIndex(v => v.id === videoId);

  if (videoIndex === -1) {
    return res.status(404).json({ message: 'Video not found' });
  }

  const updatedVideo = {
    ...videos[videoIndex],
    ...req.body,
    id: videoId // Ensure ID doesn't change
  };

  videos[videoIndex] = updatedVideo;

  res.json({
    message: 'Video updated successfully',
    video: updatedVideo
  });
});

// Delete video
router.delete('/videos/:id', authenticateToken, requireAdmin, (req, res) => {
  const videoId = parseInt(req.params.id);
  const videoIndex = videos.findIndex(v => v.id === videoId);

  if (videoIndex === -1) {
    return res.status(404).json({ message: 'Video not found' });
  }

  const deletedVideo = videos.splice(videoIndex, 1)[0];

  // Clean up files if they exist locally
  if (deletedVideo.videoUrl.startsWith('/uploads/')) {
    const videoPath = path.join(__dirname, '../uploads', path.basename(deletedVideo.videoUrl));
    if (fs.existsSync(videoPath)) {
      fs.unlinkSync(videoPath);
    }
  }

  if (deletedVideo.thumbnail && deletedVideo.thumbnail.startsWith('/uploads/')) {
    const thumbnailPath = path.join(__dirname, '../uploads', path.basename(deletedVideo.thumbnail));
    if (fs.existsSync(thumbnailPath)) {
      fs.unlinkSync(thumbnailPath);
    }
  }

  res.json({
    message: 'Video deleted successfully',
    video: deletedVideo
  });
});

module.exports = router;