const express = require('express');
const { authenticateToken } = require('../middleware/auth');
const router = express.Router();

// Mock video database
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
  },
  {
    id: 3,
    title: 'Comedy Special',
    description: 'Hilarious stand-up comedy special.',
    thumbnail: 'https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800',
    videoUrl: 'https://sample-videos.com/zip/10/mp4/SampleVideo_1280x720_1mb.mp4',
    duration: '1h 30m',
    genre: 'Comedy',
    rating: 4.8,
    year: 2023,
    featured: true,
    category: 'special'
  }
];

// Get all videos
router.get('/', (req, res) => {
  const { category, genre, search } = req.query;
  let filteredVideos = [...videos];

  if (category) {
    filteredVideos = filteredVideos.filter(video => video.category === category);
  }

  if (genre) {
    filteredVideos = filteredVideos.filter(video => video.genre === genre);
  }

  if (search) {
    filteredVideos = filteredVideos.filter(video =>
      video.title.toLowerCase().includes(search.toLowerCase()) ||
      video.description.toLowerCase().includes(search.toLowerCase())
    );
  }

  res.json(filteredVideos);
});

// Get featured videos
router.get('/featured', (req, res) => {
  const featuredVideos = videos.filter(video => video.featured);
  res.json(featuredVideos);
});

// Get video by ID
router.get('/:id', authenticateToken, (req, res) => {
  const video = videos.find(v => v.id === parseInt(req.params.id));
  if (!video) {
    return res.status(404).json({ message: 'Video not found' });
  }
  res.json(video);
});

// Get video categories
router.get('/meta/categories', (req, res) => {
  const categories = [...new Set(videos.map(video => video.category))];
  res.json(categories);
});

// Get video genres
router.get('/meta/genres', (req, res) => {
  const genres = [...new Set(videos.map(video => video.genre))];
  res.json(genres);
});

module.exports = router;