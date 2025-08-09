'use client'

import Image from 'next/image'
import Link from 'next/link'
import { FiPlay, FiStar } from 'react-icons/fi'

interface Video {
  id: number
  title: string
  description: string
  thumbnail: string
  duration: string
  genre: string
  rating: number
  year: number
  category: string
}

interface VideoCardProps {
  video: Video
  size?: 'small' | 'medium' | 'large'
}

export default function VideoCard({ video, size = 'medium' }: VideoCardProps) {
  const sizeClasses = {
    small: 'w-48',
    medium: 'w-64',
    large: 'w-80'
  }

  const imageHeight = {
    small: 'h-32',
    medium: 'h-40',
    large: 'h-48'
  }

  return (
    <Link href={`/watch/${video.id}`}>
      <div className={`video-card ${sizeClasses[size]} flex-shrink-0`}>
        <div className="relative">
          <Image
            src={video.thumbnail}
            alt={video.title}
            width={320}
            height={180}
            className={`${imageHeight[size]} w-full object-cover rounded-lg`}
          />
          
          {/* Play overlay */}
          <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-lg flex items-center justify-center">
            <FiPlay className="w-12 h-12 text-white" />
          </div>
          
          {/* Duration badge */}
          <div className="absolute bottom-2 right-2 bg-black/80 text-white text-xs px-2 py-1 rounded">
            {video.duration}
          </div>
        </div>
        
        <div className="mt-3 space-y-1">
          <h3 className="font-semibold text-white group-hover:text-primary-400 transition-colors line-clamp-2">
            {video.title}
          </h3>
          
          <div className="flex items-center space-x-2 text-sm text-gray-400">
            <span>{video.year}</span>
            <span>•</span>
            <span>{video.genre}</span>
            {video.rating > 0 && (
              <>
                <span>•</span>
                <div className="flex items-center space-x-1">
                  <FiStar className="w-3 h-3 text-yellow-400 fill-current" />
                  <span>{video.rating}</span>
                </div>
              </>
            )}
          </div>
          
          <p className="text-sm text-gray-500 line-clamp-2">
            {video.description}
          </p>
        </div>
      </div>
    </Link>
  )
}