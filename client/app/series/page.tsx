'use client'

import { useEffect, useState } from 'react'
import axios from 'axios'
import Navbar from '../components/Navbar'
import VideoCard from '../components/VideoCard'
import { FiTv } from 'react-icons/fi'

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

export default function SeriesPage() {
  const [series, setSeries] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchSeries = async () => {
      try {
        const response = await axios.get('/api/videos?category=series')
        setSeries(response.data)
      } catch (error) {
        console.error('Error fetching series:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchSeries()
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
          <FiTv className="w-8 h-8 text-primary-500" />
          <h1 className="text-3xl font-bold text-white">TV Series</h1>
        </div>

        {series.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
            {series.map((show) => (
              <VideoCard key={show.id} video={show} />
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <FiTv className="w-16 h-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No series available</h3>
            <p className="text-gray-400">Check back later for new content</p>
          </div>
        )}
      </div>
    </div>
  )
}