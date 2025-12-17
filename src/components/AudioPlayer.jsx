import { useState, useRef, useEffect } from "react";

export default function AudioPlayer({ episode, onClose }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef(null);

  useEffect(() => {
    const audio = audioRef.current;
    
    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);
    
    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    
    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
    };
  }, []);

  const togglePlay = () => {
    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e) => {
    const audio = audioRef.current;
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    audio.currentTime = percent * duration;
  };

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg p-4">
      <audio ref={audioRef} src={episode.audioUrl} />
      
      <div className="max-w-6xl mx-auto flex items-center gap-4">
        <img 
          src={episode.image} 
          alt={episode.title}
          className="w-12 h-12 rounded object-cover"
        />
        
        <div className="flex-1">
          <h4 className="font-semibold text-sm">{episode.title}</h4>
          <p className="text-xs text-gray-500">{episode.podcast}</p>
        </div>
        
        <button
          onClick={togglePlay}
          className="bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700"
        >
          {isPlaying ? '⏸️' : '▶️'}
        </button>
        
        <div className="flex items-center gap-2 flex-1 max-w-md">
          <span className="text-xs text-gray-500">{formatTime(currentTime)}</span>
          <div 
            className="flex-1 bg-gray-200 h-2 rounded cursor-pointer"
            onClick={handleSeek}
          >
            <div 
              className="bg-blue-600 h-2 rounded"
              style={{ width: `${(currentTime / duration) * 100}%` }}
            />
          </div>
          <span className="text-xs text-gray-500">{formatTime(duration)}</span>
        </div>
        
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      </div>
    </div>
  );
}