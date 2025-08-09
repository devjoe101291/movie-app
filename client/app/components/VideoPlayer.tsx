'use client'

import ReactPlayer from 'react-player'
import { useState } from 'react'

interface VideoPlayerProps {
  url: string
  poster?: string
  title?: string
}

export default function VideoPlayer({ url, poster, title }: VideoPlayerProps) {
  const [playing, setPlaying] = useState(false)
  const [volume, setVolume] = useState(0.8)
  const [muted, setMuted] = useState(false)

  return (
    <div className="relative w-full aspect-video bg-black rounded-lg overflow-hidden">
      <ReactPlayer
        url={url}
        width="100%"
        height="100%"
        playing={playing}
        volume={volume}
        muted={muted}
        controls={true}
        light={poster}
        pip={true}
        stopOnUnmount={false}
        config={{
          file: {
            attributes: {
              controlsList: 'nodownload',
              disablePictureInPicture: false
            }
          }
        }}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onError={(error) => console.error('Video error:', error)}
      />
      
      {title && (
        <div className="absolute top-4 left-4 bg-black/80 text-white px-3 py-1 rounded-lg">
          <h2 className="font-semibold">{title}</h2>
        </div>
      )}
    </div>
  )
}