import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import Home from "../pages/Home";
import Podcasts from "../pages/Podcasts";
import PodcastDetail from "../pages/PodcastDetail";
import Favorites from "../pages/Favorites";

export default function MainApp() {
  const { user, logout } = useAuth();
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedPodcast, setSelectedPodcast] = useState(null);

  const viewPodcastDetail = (podcast) => {
    setSelectedPodcast(podcast);
    setCurrentPage('detail');
  };

  const navigateToPage = (page) => {
    setCurrentPage(page);
  };

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900">
      <nav className="bg-white border-b">
        <div className="max-w-6xl mx-auto flex justify-between items-center px-4 py-3">
          <h1 className="text-xl font-bold text-blue-600">Podverse</h1>
          
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setCurrentPage('home')}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                currentPage === 'home' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Home
            </button>
            <button 
              onClick={() => setCurrentPage('podcasts')}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                currentPage === 'podcasts' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Podcasts
            </button>
            <button 
              onClick={() => setCurrentPage('favorites')}
              className={`px-3 py-2 rounded-md text-sm font-medium ${
                currentPage === 'favorites' 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:text-blue-600'
              }`}
            >
              Favorites
            </button>
            
            <div className="flex items-center gap-4 ml-4">
              <span className="text-sm text-gray-600">Welcome, {user?.username}</span>
              <button 
                onClick={logout}
                className="px-3 py-2 rounded-md text-sm font-medium bg-red-100 text-red-600 hover:bg-red-200"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
      
      {currentPage === 'home' && <Home onViewPodcast={viewPodcastDetail} onNavigate={navigateToPage} />}
      {currentPage === 'podcasts' && <Podcasts onViewPodcast={viewPodcastDetail} />}
      {currentPage === 'favorites' && <Favorites />}
      {currentPage === 'detail' && selectedPodcast && (
        <PodcastDetail 
          podcast={selectedPodcast} 
          onBack={() => setCurrentPage('podcasts')} 
        />
      )}
    </div>
  );
}