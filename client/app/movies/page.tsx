'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from '../components/Navbar'
import VideoCard from '../components/VideoCard'
import { FiFilm } from 'react-icons/fi'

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

export default function MoviesPage() {
  const [movies, setMovies] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchMovies = async () => {
      try {
        const response = await axios.get('/api/videos?category=movie')
        setMovies(response.data)
      } catch (error) {
        console.error('Error fetching movies:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchMovies()
  }, [])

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
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center space-x-3 mb-8">
          <FiFilm className="w-8 h-8 text-primary-500" />
          <h1 className="text-3xl font-bold text-white">Movies</h1>
        </div>

        {movies.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {movies.map((movie) => (
              <VideoCard key={movie.id} video={movie} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <FiFilm className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No movies available</h3>
            <p className="text-gray-400">Check back later for new content</p>
          </div>
        )}
      </div>
    </div>
  )
}