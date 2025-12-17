import { useState } from "react";
import AudioPlayer from "../components/AudioPlayer";

export default function PodcastDetail({ podcast, onBack }) {
  const [currentEpisode, setCurrentEpisode] = useState(null);

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <button
        onClick={onBack}
        className="mb-6 flex items-center gap-2 text-gray-600 hover:text-gray-800 transition-colors"
      >
        ← Back to Podcasts
      </button>

      <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
        <div className="md:flex">
          <div className="md:w-1/3">
            <img
              src={podcast.coverImage}
              alt={podcast.name}
              className="w-full h-64 md:h-full object-cover"
            />
          </div>
          
          <div className="md:w-2/3 p-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h1 className="text-3xl font-bold text-black mb-2">{podcast.name}</h1>
                <p className="text-gray-600 font-medium">Host: {podcast.host}</p>
              </div>
              <span className="bg-gray-200 text-gray-700 px-4 py-2 rounded-full text-sm font-medium">
                {podcast.genre}
              </span>
            </div>

            <div className="flex items-center gap-4 mb-6">
              <div className="flex items-center gap-1">
                <span className="text-gray-500">⭐</span>
                <span className="font-semibold">{podcast.rating}</span>
              </div>
              <div className="text-sm text-gray-600">
                {podcast.listens?.toLocaleString()} listens
              </div>
              {podcast.trending && (
                <span className="bg-gray-100 text-gray-600 px-2 py-1 rounded-full text-xs font-medium">
                  🔥 Trending
                </span>
              )}
            </div>

            <p className="text-gray-700 mb-6 leading-relaxed">
              {podcast.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-6">
              {podcast.tags?.map((tag) => (
                <span
                  key={tag}
                  className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-xs font-medium"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>
        </div>

        {podcast.episodes && podcast.episodes.length > 0 && (
          <div className="border-t bg-gray-50 p-8">
            <h2 className="text-2xl font-bold text-black mb-6">Episodes</h2>
            <div className="space-y-4">
              {podcast.episodes.map((episode, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-black mb-1">
                        {episode.title}
                      </h3>
                      <p className="text-sm text-gray-600">Duration: {episode.duration}</p>
                    </div>
                    
                    <button
                      onClick={() => setCurrentEpisode({
                        title: episode.title,
                        podcast: podcast.name,
                        image: podcast.coverImage,
                        audioUrl: episode.audioUrl || episode.spotifyUrl || "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3"
                      })}
                      className="border px-4 py-2 rounded-lg text-sm font-medium text-gray-700 hover:bg-gray-100 flex items-center gap-2"
                    >
                      ▶ Play Episode
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {currentEpisode && (
        <AudioPlayer 
          episode={currentEpisode} 
          onClose={() => setCurrentEpisode(null)} 
        />
      )}
    </main>
  );
}