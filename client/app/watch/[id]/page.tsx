'use client'

import { useEffect, useState } from 'react'
import { useParams, useRouter } from 'next/navigation'
import axios from 'axios'
import Navbar from '../../components/Navbar'
import VideoPlayer from '../../components/VideoPlayer'
import VideoCard from '../../components/VideoCard'
import { FiStar, FiCalendar, FiClock, FiTag } from 'react-icons/fi'
import { useAuth } from '../../contexts/AuthContext'
import toast from 'react-hot-toast'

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
  category: string
}

export default function WatchPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [video, setVideo] = useState<Video | null>(null)
  const [relatedVideos, setRelatedVideos] = useState<Video[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!user) {
      toast.error('Please login to watch videos')
      router.push('/login')
      return
    }

    const fetchVideo = async () => {
      try {
        const [videoRes, allVideosRes] = await Promise.all([
          axios.get(`/api/videos/${params.id}`),
          axios.get('/api/videos')
        ])
        
        setVideo(videoRes.data)
        
        // Filter related videos by genre, excluding current video
        const related = allVideosRes.data
          .filter((v: Video) => v.id !== parseInt(params.id as string) && v.genre === videoRes.data.genre)
          .slice(0, 4)
        
        setRelatedVideos(related)
      } catch (error: any) {
        console.error('Error fetching video:', error)
        if (error.response?.status === 401) {
          toast.error('Please login to watch videos')
          router.push('/login')
        } else {
          toast.error('Video not found')
          router.push('/')
        }
      } finally {
        setLoading(false)
      }
    }

    fetchVideo()
  }, [params.id, user, router])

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

  if (!video) {
    return (
      <div className="min-h-screen bg-dark-900">
        <Navbar />
        <div className="flex items-center justify-center h-96">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Video not found</h2>
            <button
              onClick={() => router.push('/')}
              className="btn-primary"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-dark-900">
      <Navbar />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Video Player */}
        <div className="mb-8">
          <VideoPlayer
            url={video.videoUrl.startsWith('http') ? video.videoUrl : `http://localhost:5000${video.videoUrl}`}
            poster={video.thumbnail}
            title={video.title}
          />
        </div>

        {/* Video Info */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h1 className="text-3xl font-bold text-white mb-4">{video.title}</h1>
            
            <div className="flex flex-wrap items-center gap-4 mb-6 text-gray-300">
              <div className="flex items-center space-x-1">
                <FiStar className="w-5 h-5 text-yellow-400 fill-current" />
                <span>{video.rating}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <FiCalendar className="w-5 h-5" />
                <span>{video.year}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <FiClock className="w-5 h-5" />
                <span>{video.duration}</span>
              </div>
              
              <div className="flex items-center space-x-1">
                <FiTag className="w-5 h-5" />
                <span>{video.genre}</span>
              </div>
            </div>
            
            <p className="text-gray-300 text-lg leading-relaxed">
              {video.description}
            </p>
          </div>

          {/* Related Videos */}
          <div>
            <h2 className="text-xl font-bold text-white mb-4">More Like This</h2>
            <div className="space-y-4">
              {relatedVideos.map((relatedVideo) => (
                <VideoCard key={relatedVideo.id} video={relatedVideo} size="small" />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}