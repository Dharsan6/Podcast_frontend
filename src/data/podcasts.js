export const podcasts = [
  {
    id: "1",
    name: "Spidey-Verse Concept",
    host: "Marvel Universe Studios",
    genre: "Movies",
    description:
      "Exploring the Spider-Verse timeline, characters, variants, villains, and multiverse theories.",
    coverImage: "https://i.pinimg.com/1200x/ed/7b/f7/ed7bf7bb5afa2b7a739513643b79b5e8.jpg",
    rating: 4.9,
    popularity: 97,
    trending: true,
    explicit: false,
    language: "English",
    publisher: "Marvel Podcast Network",
    listens: 230455,
    tags: ["spiderman", "marvel", "multiverse"],
    createdAt: "2024-06-12",
    updatedAt: "2024-09-20",
    episodes: [
      { season: 1, episodeNumber: 1, title: "Understanding the Spider-Verse", duration: "42:10", audioUrl: "/audio/spidey1.mp3" },
      { season: 1, episodeNumber: 2, title: "Across the Multiverse", duration: "37:22", audioUrl: "/audio/spidey2.mp3" }
    ]
  },

  {
    id: "2",
    name: "Atomic Habits – Book Insights",
    host: "James Clear (Inspired)",
    genre: "Books",
    description:
      "Breaking down Atomic Habits with real-life applications and practical self-improvement lessons.",
    coverImage: "https://i.pinimg.com/1200x/39/d9/d6/39d9d620d911c59cddd87302a2810bc3.jpg",
    rating: 4.9,
    popularity: 95,
    trending: true,
    explicit: false,
    language: "English",
    publisher: "Habit Press",
    listens: 210443,
    tags: ["habits", "self-help", "productivity"],
    createdAt: "2024-07-01",
    updatedAt: "2024-09-17",
    episodes: [
      { season: 1, episodeNumber: 1, title: "Identity-Based Habits", duration: "29:55", audioUrl: "/audio/atomic1.mp3" }
    ]
  },

  {
    id: "3",
    name: "The Zodiac Killer",
    host: "Dark Chronicles Studio",
    genre: "Crime",
    description:
      "A deep dive into the unsolved mystery of the Zodiac Killer and the psychological profile behind the crimes.",
    coverImage: "https://i.pinimg.com/736x/c5/40/04/c540049f202108097991be84c82d0e55.jpg",
    rating: 4.8,
    popularity: 92,
    trending: true,
    explicit: true,
    language: "English",
    publisher: "True Crime Network",
    listens: 188542,
    tags: ["crime", "mystery", "serial-killer"],
    createdAt: "2024-05-15",
    updatedAt: "2024-09-02",
    episodes: [
      { 
        season: 1, 
        episodeNumber: 1, 
        title: "The Man Who Solved 26/11, Kasaab & Indrani Mukherjee | Rakesh Maria", 
        duration: "2:38:00", 
        audioUrl: "/audio/zodiac1.mp3",
        spotifyUrl: "https://open.spotify.com/episode/1eHrW1eYltYq2jeInoFxIb?si=25308a2360c044fc"
      }
    ]
  },

  {
    id: "4",
    name: "Cinema Talks",
    host: "Film Buffs",
    genre: "Movies",
    description:
      "Movie reviews, film breakdowns, actor deep dives, and cinema history.",
    coverImage: "https://i.pinimg.com/1200x/63/8c/34/638c344dd3cbb9e4a8724179bdc7de0c.jpg",
    rating: 4.6,
    popularity: 84,
    trending: false,
    explicit: false,
    language: "English",
    publisher: "Film Media",
    listens: 128443,
    tags: ["movies", "film", "reviews"],
    createdAt: "2024-06-01",
    updatedAt: "2024-08-15",
    episodes: [
      { season: 1, episodeNumber: 1, title: "Top Films of 2024", duration: "33:08", audioUrl: "/audio/cinema1.mp3" }
    ]
  },

  {
    id: "5",
    name: "Messi – The Greatest",
    host: "Football Central",
    genre: "Sports",
    description:
      "The journey, legacy, and brilliance of Lionel Messi.",
    coverImage: "https://i.pinimg.com/1200x/25/77/e6/2577e681d628ef876bd54974535dc12f.jpg",
    rating: 4.8,
    popularity: 96,
    trending: true,
    explicit: false,
    language: "English",
    publisher: "Sports Media Hub",
    listens: 250432,
    tags: ["football", "messi", "sports"],
    createdAt: "2024-06-10",
    updatedAt: "2024-09-03",
    episodes: [
      { season: 1, episodeNumber: 1, title: "Rise of the GOAT", duration: "48:20", audioUrl: "/audio/messi1.mp3" }
    ]
  },

  {
    id: "6",
    name: "Daily News Now",
    host: "Global Update Team",
    genre: "News",
    description: "Daily updates on world events.",
    coverImage: "https://i.pinimg.com/736x/d6/36/38/d63638f6ee217688c09e893ee23df24d.jpg",
    rating: 4.4,
    popularity: 87,
    trending: true,
    explicit: false,
    language: "English",
    publisher: "Global Media",
    listens: 142221,
    tags: ["news", "world", "daily"],
    createdAt: "2024-05-22",
    updatedAt: "2024-09-11",
    episodes: [
      { season: 1, episodeNumber: 1, title: "Today's Global Headlines", duration: "12:33", audioUrl: "/audio/news1.mp3" }
    ]
  },

  {
    id: "7",
    name: "Laugh Out Loud",
    host: "Comedy Crew",
    genre: "Comedy",
    description: "Funny stories, jokes, and entertainment.",
    coverImage: "https://i.pinimg.com/1200x/6c/04/b6/6c04b64c6a669f60c538265f43c4ec09.jpg",
    rating: 4.5,
    popularity: 90,
    trending: true,
    explicit: false,
    language: "English",
    publisher: "Laugh Media",
    listens: 172554,
    tags: ["comedy", "funny"],
    createdAt: "2024-07-02",
    updatedAt: "2024-09-01",
    episodes: [
      { season: 1, episodeNumber: 1, title: "Funniest Stories Ever", duration: "24:12", audioUrl: "/audio/laugh1.mp3" }
    ]
  },

  {
    id: "8",
    name: "Stay Disciplined",
    host: "Peak Living",
    genre: "Self Improvement",
    description: "Build habits, discipline, and consistency.",
    coverImage: "https://i.pinimg.com/736x/80/aa/89/80aa8965d695b26756f8efe64fb98fe3.jpg",
    rating: 4.7,
    popularity: 91,
    trending: true,
    explicit: false,
    language: "English",
    publisher: "Focus Media",
    listens: 190221,
    tags: ["discipline", "motivation"],
    createdAt: "2024-06-14",
    updatedAt: "2024-09-10",
    episodes: [
      { season: 1, episodeNumber: 1, title: "How Discipline Changes Your Life", duration: "27:40", audioUrl: "/audio/discipline1.mp3" }
    ]
  },

  {
    id: "9",
    name: "The Greatest TV Shows",
    host: "Screen Masters",
    genre: "Entertainment",
    description: "Ranking the most iconic TV shows.",
    coverImage: "https://i.pinimg.com/736x/95/05/8c/95058c2634ee3f29c899d396d36c703c.jpg",
    rating: 4.6,
    popularity: 89,
    trending: false,
    explicit: false,
    language: "English",
    publisher: "ScreenHub",
    listens: 154322,
    tags: ["tv", "entertainment"],
    createdAt: "2024-04-28",
    updatedAt: "2024-08-30",
    episodes: [
      { season: 1, episodeNumber: 1, title: "Top 10 Shows Ever", duration: "39:50", audioUrl: "/audio/tv1.mp3" }
    ]
  },

  {
    id: "10",
    name: "Wonders of the World",
    host: "Travel Earth",
    genre: "Travel",
    description: "Exploring ancient wonders and mysteries.",
    coverImage: "https://i.pinimg.com/1200x/4c/59/94/4c5994e64c7f9b289a22785683ea3c6b.jpg",
    rating: 4.7,
    popularity: 93,
    trending: true,
    explicit: false,
    language: "English",
    publisher: "Travel Media",
    listens: 182233,
    tags: ["travel", "history"],
    createdAt: "2024-06-22",
    updatedAt: "2024-09-12",
    episodes: [
      { season: 1, episodeNumber: 1, title: "The Great Pyramid", duration: "31:18", audioUrl: "/audio/wonder1.mp3" }
    ]
  },

  {
    id: "11",
    name: "Mindset Mastery",
    host: "Peak Habits",
    genre: "Self Improvement",
    description: "Mental strategies for success.",
    coverImage: "https://i.pinimg.com/1200x/a4/9d/42/a49d42160420f9cb145457b2739ecace.jpg",
    rating: 4.8,
    popularity: 94,
    trending: true,
    explicit: false,
    language: "English",
    publisher: "Peak Life Co.",
    listens: 210432,
    tags: ["mindset"],
    createdAt: "2024-06-20",
    updatedAt: "2024-09-10",
    episodes: [
      { season: 1, episodeNumber: 1, title: "Master Your Thoughts", duration: "26:45", audioUrl: "/audio/mind1.mp3" }
    ]
  },

  {
    id: "12",
    name: "Money Matters",
    host: "Financial Guru",
    genre: "Finance",
    description: "Personal finance, investing, and wealth building strategies. Learn how to manage your money and build financial freedom.",
    coverImage: "https://i.pinimg.com/736x/2d/8e/4c/2d8e4c8f9a1b2c3d4e5f6789abcdef01.jpg",
    rating: 4.7,
    popularity: 89,
    trending: true,
    explicit: false,
    language: "English",
    publisher: "Finance Media",
    listens: 145632,
    tags: ["finance", "investing", "money"],
    createdAt: "2024-05-11",
    updatedAt: "2024-09-01",
    episodes: [
      { season: 1, episodeNumber: 1, title: "Building Your First Investment Portfolio", duration: "35:20", audioUrl: "/audio/finance1.mp3" }
    ]
  }
];
