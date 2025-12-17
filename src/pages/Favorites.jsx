import { useState, useEffect } from "react";
import { userAPI } from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Favorites() {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadFavorites = async () => {
      if (!user?.token) {
        setLoading(false);
        return;
      }
      
      try {
        const userFavorites = await userAPI.getFavorites(user.token);
        setFavorites(userFavorites);
      } catch (error) {
        console.error('Failed to load favorites:', error);
      } finally {
        setLoading(false);
      }
    };
    
    loadFavorites();
  }, [user]);

  async function removeFavorite(podcast) {
    if (!user?.token) return;
    
    const podcastId = podcast._id || podcast.id;
    
    try {
      await userAPI.removeFavorite(podcastId, user.token);
      setFavorites(favorites.filter((p) => (p._id || p.id) !== podcastId));
    } catch (error) {
      console.error('Failed to remove favorite:', error);
    }
  }

  if (loading) {
    return (
      <main className="max-w-6xl mx-auto px-4 py-8">
        <div className="text-center">Loading favorites...</div>
      </main>
    );
  }

  return (
    <main className="max-w-6xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h2 className="text-2xl font-bold">Favorites</h2>
        <p className="text-sm text-gray-500">
          {favorites.length === 0 
            ? "No favorite podcasts yet" 
            : `${favorites.length} favorite podcast${favorites.length !== 1 ? 's' : ''}`
          }
        </p>
      </div>

      {favorites.length === 0 ? (
        <div className="text-center py-16">
          <div className="text-gray-500 text-lg mb-2">No favorites yet</div>
          <div className="text-gray-400 text-sm">
            Start adding podcasts to your favorites from the browse page
          </div>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((podcast) => (
            <div
              key={podcast._id || podcast.id}
              className="bg-white border border-gray-100 rounded-xl shadow-md hover:shadow-xl transition-all duration-300 p-5 flex flex-col gap-3"
            >
              <div className="relative overflow-hidden rounded-lg">
                <img
                  src={podcast.coverImage}
                  alt={podcast.name}
                  className="w-full h-40 object-cover"
                />
              </div>

              <div>
                <h3 className="font-semibold">{podcast.name}</h3>
                <p className="text-xs text-gray-500">
                  Host: {podcast.host}
                </p>
                <p className="text-xs text-gray-400">{podcast.genre}</p>
              </div>

              <p className="text-sm text-gray-600">
                {podcast.description?.slice(0, 100)}...
              </p>

              <div className="mt-auto">
                <button
                  onClick={() => removeFavorite(podcast)}
                  className="text-xs font-medium text-red-600 hover:text-red-700"
                >
                  Remove from favorites
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}