import React from 'react'

export default function MediaGallery({urls=[]}){
  if(!urls || urls.length===0) return null
  return (
    <div className="media-row">
      {urls.map((u, i)=> (
        u.match(/\.(mp4|webm)$/i)
        ? <video key={i} src={u} controls />
        : <img key={i} src={u} alt={`media-${i}`} />
      ))}
    </div>
  )
}
