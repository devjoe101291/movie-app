'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from './components/Navbar'
import VideoCard from './components/VideoCard'
import { FiTrendingUp, FiStar, FiPlay } from 'react-icons/fi'
import Link from 'next/link'
import Image from 'next/image'

interface Video {
  id: number
  title: string
  description: string
  thumbnail: string
  videoUrl: string
  duration: string
  genre: string
  rating: number
  year: number
  featured: boolean
  category: string
}

export default function Home() {
  const [featuredVideos, setFeaturedVideos] = useState<Video[]>([])
  const [trendingVideos, setTrendingVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVideos = async () => {
      try {
        const [featuredRes, allVideosRes] = await Promise.all([
          axios.get('/api/videos/featured'),
          axios.get('/api/videos')
        ])
        
        setFeaturedVideos(featuredRes.data)
        setTrendingVideos(allVideosRes.data.slice(0, 8))
      } catch (error) {
        console.error('Error fetching videos:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchVideos()
  }, [])

  const heroVideo = featuredVideos[0]

  if (loading) {
    return (
      <div className="min-h-screen bg-dark-900">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      
      {/* Hero Section */}
      {heroVideo && (
        <section className="relative h-[70vh] overflow-hidden">
          <Image
            src={heroVideo.thumbnail}
            alt={heroVideo.title}
            fill
            className="object-cover"
            priority
          />
          
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
          
          <div className="absolute inset-0 flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl">
                <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 text-shadow">
                  {heroVideo.title}
                </h1>
                
                <p className="text-xl text-gray-200 mb-6 text-shadow">
                  {heroVideo.description}
                </p>
                
                <div className="flex items-center space-x-4 mb-8">
                  <div className="flex items-center space-x-2 text-gray-300">
                    <FiStar className="w-5 h-5 text-yellow-400 fill-current" />
                    <span>{heroVideo.rating}</span>
                  </div>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-300">{heroVideo.year}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-300">{heroVideo.genre}</span>
                  <span className="text-gray-300">•</span>
                  <span className="text-gray-300">{heroVideo.duration}</span>
                </div>
                
                <div className="flex items-center space-x-4">
                  <Link
                    href={`/watch/${heroVideo.id}`}
                    className="flex items-center space-x-2 bg-primary-600 hover:bg-primary-700 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200"
                  >
                    <FiPlay className="w-5 h-5" />
                    <span>Watch Now</span>
                  </Link>
                  
                  <button className="flex items-center space-x-2 bg-dark-700/80 hover:bg-dark-600/80 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
                    <span>More Info</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Featured Content */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 mb-8">
            <FiStar className="w-6 h-6 text-primary-500" />
            <h2 className="text-2xl font-bold text-white">Featured Content</h2>
          </div>
          
          <div className="flex space-x-6 overflow-x-auto pb-4">
            {featuredVideos.map((video) => (
              <VideoCard key={video.id} video={video} size="large" />
            ))}
          </div>
        </div>
      </section>

      {/* Trending Now */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center space-x-2 mb-8">
            <FiTrendingUp className="w-6 h-6 text-primary-500" />
            <h2 className="text-2xl font-bold text-white">Trending Now</h2>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {trendingVideos.map((video) => (
              <VideoCard key={video.id} video={video} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-white mb-8">Browse by Category</h2>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {['Movies', 'Series', 'Documentaries', 'Comedy'].map((category) => (
              <Link
                key={category}
                href={`/browse?category=${category.toLowerCase()}`}
                className="bg-dark-800 hover:bg-dark-700 rounded-lg p-6 text-center transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-white">{category}</h3>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}