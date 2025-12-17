import { useEffect, useState } from "react";
import { podcastAPI } from "../services/api";

export default function Home({ onViewPodcast, onNavigate }) {
  const [podcasts, setPodcasts] = useState([]);
  const uniqueGenres = [...new Set(podcasts.map((p) => p.genre))];

  const [stats, setStats] = useState({
    shows: 0,
    genres: 0,
    favorites: 0,
  });

  const [selectedGenre, setSelectedGenre] = useState("All");

  // Load podcasts from backend
  useEffect(() => {
    const loadPodcasts = async () => {
      try {
        const data = await podcastAPI.getAll();
        setPodcasts(data);
      } catch (error) {
        console.error('Failed to load podcasts:', error);
      }
    };
    loadPodcasts();
  }, []);

  // Simple count-up animation for stats
  useEffect(() => {
    const targetShows = podcasts.length;
    const targetGenres = uniqueGenres.length;
    const targetFavorites = Math.max(3, Math.round(targetShows / 2));

    const totalFrames = 30;
    let frame = 0;

    const interval = setInterval(() => {
      frame += 1;
      setStats({
        shows: Math.round((targetShows * frame) / totalFrames),
        genres: Math.round((targetGenres * frame) / totalFrames),
        favorites: Math.round((targetFavorites * frame) / totalFrames),
      });

      if (frame >= totalFrames) clearInterval(interval);
    }, 40);

    return () => clearInterval(interval);
  }, [podcasts.length, uniqueGenres.length]);

  // Filter for preview section
  const visiblePodcasts = podcasts
    .filter((p) => selectedGenre === "All" || p.genre === selectedGenre)
    .slice(0, 3);

  return (
    <main className="max-w-6xl mx-auto px-4 py-10 space-y-10">
      {/* HERO */}
      <section className="grid gap-10 md:grid-cols-2 items-center">
        <div>
          <p className="text-xs font-semibold tracking-wide text-blue-600 uppercase mb-2">
            Podcast Library 
          </p>

          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Welcome to{" "}
            <span className="bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent animate-pulse">
              Podverse
            </span>
          </h1>

          <p className="text-gray-600 mb-6">
            Discover, organize, and enjoy the world's best podcasts. 
            Your personal podcast universe awaits with curated content 
            across every genre imaginable.
          </p>

          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => onNavigate('podcasts')}
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border text-sm font-semibold text-gray-700 hover:bg-gray-100"
            >
               Browse Podcasts
            </button>

            <button 
              onClick={() => onNavigate('favorites')}
              className="inline-flex items-center justify-center px-6 py-3 rounded-xl border text-sm font-semibold text-gray-700 hover:bg-gray-100"
            >
               View Favorites
            </button>
          </div>
        </div>

        {/* Stats card */}
        <div className="bg-gradient-to-br from-blue-50 to-gray-100 rounded-2xl shadow-xl border border-blue-200 p-8 space-y-6 hover:shadow-2xl transition-all duration-300">
          <h2 className="text-sm font-semibold text-gray-800 mb-2">
            Podverse Stats
          </h2>

          <div className="grid grid-cols-3 gap-3">
            <StatCard label="Podcasts" value={stats.shows} />
            <StatCard label="Genres" value={stats.genres} />
            <StatCard label="Favorites" value={stats.favorites} />
          </div>

          <div className="mt-4 space-y-2 text-xs text-gray-600">
            <p>✔ React & Tailwind CSS</p>
            <p>✔ Audio player integration</p>
            <p>✔ Favorites & filtering</p>
          </div>
        </div>
      </section>

      {/* GENRE FILTER + PREVIEW */}
      <section className="space-y-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <h2 className="text-xl font-semibold">Featured Podcasts</h2>
            <p className="text-sm text-gray-500">
              Explore sample podcasts by genre.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <FilterChip
              label="All"
              active={selectedGenre === "All"}
              onClick={() => setSelectedGenre("All")}
            />
            {uniqueGenres.map((genre) => (
              <FilterChip
                key={genre}
                label={genre}
                active={selectedGenre === genre}
                onClick={() => setSelectedGenre(genre)}
              />
            ))}
          </div>
        </div>

        {visiblePodcasts.length === 0 ? (
          <p className="text-sm text-gray-500">
            No podcasts found in this genre.
          </p>
        ) : (
          <div className="grid gap-4 md:grid-cols-3">
            {visiblePodcasts.map((p) => (
              <PreviewCard key={p._id} podcast={p} onViewPodcast={onViewPodcast} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

/* helper components */

function StatCard({ label, value }) {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-xl px-4 py-5 shadow-lg border border-white/50 flex flex-col items-center hover:bg-white transition-all duration-300 hover:scale-105">
      <span className="text-2xl font-bold bg-gradient-to-r from-blue-600 to-black bg-clip-text text-transparent">{value}</span>
      <span className="text-[11px] text-gray-500 uppercase tracking-wide">
        {label}
      </span>
    </div>
  );
}

function FilterChip({ label, active, onClick }) {
  return (
    <button
      onClick={onClick}
      className={
        "px-3 py-1.5 rounded-full text-xs font-medium border transition " +
        (active
          ? "bg-blue-600 text-white border-blue-600"
          : "bg-white text-gray-700 border-gray-300 hover:bg-gray-100")
      }
    >
      {label}
    </button>
  );
}

function PreviewCard({ podcast, onViewPodcast }) {
  return (
    <div 
      className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 flex flex-col gap-2 cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105"
      onClick={() => onViewPodcast && onViewPodcast(podcast)}
    >
      <img 
        src={podcast.coverImage} 
        alt={podcast.name}
        className="w-full h-32 object-cover rounded-lg mb-2"
      />
      
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-sm">{podcast.name}</h3>
          <p className="text-xs text-gray-500">
            Host: <span className="font-medium">{podcast.host}</span>
          </p>
        </div>
        <span className="text-[10px] px-2 py-1 rounded-full bg-blue-50 text-blue-700">
          {podcast.genre}
        </span>
      </div>

      <p className="text-xs text-gray-600">
        {podcast.description?.slice(0, 80)}...
      </p>
    </div>
  );
}