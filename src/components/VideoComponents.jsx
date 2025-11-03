import React from 'react'
import myVideo from "../assets/cloud.mp4"

const VideoComponents = () => {
  return (
    <div>
        <video src={myVideo} autoPlay muted loop  playsInline
      className="absolute top-0 left-0 w-full h-full object-cover -z-10"> </video>
    </div>
  )
}

export default VideoComponents