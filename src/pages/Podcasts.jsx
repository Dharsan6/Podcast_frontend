import { useState, useEffect } from "react";
import { podcastAPI, userAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";
import AudioPlayer from "../components/AudioPlayer";

export default function Podcasts({ onViewPodcast }) {
  const { user } = useAuth();
  const [search, setSearch] = useState("");
  const [genre, setGenre] = useState("All");
  const [sortBy, setSortBy] = useState("none");
  const [favorites, setFavorites] = useState([]);
  const [currentEpisode, setCurrentEpisode] = useState(null);
  const [podcasts, setPodcasts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Load podcasts and favorites from backend
  useEffect(() => {
    const loadData = async () => {
      try {
        const podcastData = await podcastAPI.getAll();
        setPodcasts(podcastData);
        
        if (user?.token) {
          const userFavorites = await userAPI.getFavorites(user.token);
          setFavorites(userFavorites);
        }
      } catch (error) {
        console.error('Failed to load data:', error);
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [user]);

  async function toggleFavorite(podcast) {
    if (!user?.token) return;
    
    const podcastId = podcast._id || podcast.id;
    const exists = favorites.find((p) => (p._id || p.id) === podcastId);

    try {
      if (exists) {
        await userAPI.removeFavorite(podcastId, user.token);
        setFavorites(favorites.filter((p) => (p._id || p.id) !== podcastId));
      } else {
        await userAPI.addFavorite(podcastId, user.token);
        setFavorites([...favorites, podcast]);
      }
    } catch (error) {
      console.error('Failed to update favorites:', error);
    }
  }

  // Filter
  const filtered = podcasts.filter((p) => {
    const text = (
      p.name +
      p.host +
      p.genre +
      p.description
    ).toLowerCase();

    const matchSearch = text.includes(search.toLowerCase());
    const matchGenre = genre === "All" || p.genre === genre;

    return matchSearch && matchGenre;
  });

  // Sort
  const sorted = [...filtered].sort((a, b) => {
    switch (sortBy) {
      case "rating":
        return b.rating - a.rating;
      case "popularity":
        return (b.popularity ?? 0) - (a.popularity ?? 0);
      case "newest":
        return new Date(b.createdAt) - new Date(a.createdAt);
      default:
        return 0;
    }
  });

  const genres = ["All", ...new Set(podcasts.map((p) => p.genre))];

  if (loading) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center">Loading podcasts...</div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      {/* Header + Controls */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
        <div>
          <h2 className="text-2xl font-bold">Podcasts</h2>
          <p className="text-sm text-gray-500">
            Showing {sorted.length} of {podcasts.length} podcasts
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          {/* Search */}
          <input
            type="text"
            placeholder="Search podcasts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm w-48 focus:outline-none focus:ring-2 focus:ring-gray-300"
          />

          {/* Filter */}
          <select
            value={genre}
            onChange={(e) => setGenre(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            {genres.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
          >
            <option value="none">Sort: Default</option>
            <option value="rating">Sort: Top Rated</option>
            <option value="popularity">Sort: Most Popular</option>
            <option value="newest">Sort: Newest</option>
          </select>
        </div>
      </div>

      {/* Grid */}
      {sorted.length === 0 ? (
        <p className="text-gray-500 text-sm">
          No podcasts found. Try changing search or filter.
        </p>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {sorted.map((p) => {
            const isFav = favorites.some((f) => (f._id || f.id) === (p._id || p.id));

            return (
              <div
                key={p._id || p.id}
                className="bg-white border border-gray-100 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 flex flex-col gap-3 hover:scale-105 hover:border-gray-300 cursor-pointer"
                onClick={() => onViewPodcast && onViewPodcast(p)}
              >
                <div className="relative overflow-hidden rounded-lg">
                  <img
                    src={p.coverImage}
                    alt={p.name}
                    className="w-full h-40 object-cover transition-transform duration-300 hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                <div>
                  <h3 className="font-semibold">{p.name}</h3>
                  <p className="text-xs text-gray-500">
                    Host: {p.host}
                  </p>
                  <p className="text-xs text-gray-400">{p.genre}</p>
                </div>

                <p className="text-sm text-gray-600">
                  {p.description.slice(0, 100)}...
                </p>

                <div className="mt-auto flex justify-between items-center">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleFavorite(p);
                    }}
                    className={`text-xs font-medium ${
                      isFav ? "text-gray-600" : "text-gray-600"
                    }`}
                  >
                    {isFav ? "♥ Remove favorite" : "♡ Add to favorites"}
                  </button>

                  {p.episodes && p.episodes[0] && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentEpisode({
                          title: p.episodes[0].title,
                          podcast: p.name,
                          image: p.coverImage,
                          audioUrl: p.episodes[0].audioUrl || p.episodes[0].spotifyUrl || "https://www.learningcontainer.com/wp-content/uploads/2020/02/Kalimba.mp3"
                        });
                      }}
                      className="border px-4 py-2 rounded-lg text-xs font-medium text-gray-700 hover:bg-gray-100 flex items-center gap-1"
                    >
                      ▶ Play Now
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
      
      {currentEpisode && (
        <AudioPlayer 
          episode={currentEpisode} 
          onClose={() => setCurrentEpisode(null)} 
        />
      )}
    </main>
  );
}