import React, { useState, useEffect } from 'react';
import { Play, Star, Users, TrendingUp, GamepadIcon, Monitor, Smartphone, Shield, Award, Zap, Trophy, Target, Flame, Crown, Rocket, Globe } from 'lucide-react';
import FloatingBubbles from './components/FloatingBubbles';
import GameModal from './components/GameModal';
import VideoModal from './components/VideoModal';

function App() {
  const [scrollY, setScrollY] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [selectedGame, setSelectedGame] = useState(null);
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isGameModalOpen, setIsGameModalOpen] = useState(false);
  const [isVideoModalOpen, setIsVideoModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % 3);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  const featuredGames = [
    {
      title: "Cyberpunk 2077",
      genre: "RPG",
      rating: 4.2,
      players: "1.2M",
      image: "https://images.pexels.com/photos/7915199/pexels-photo-7915199.jpeg?auto=compress&cs=tinysrgb&w=400",
      price: "$59.99",
      originalPrice: "$89.99",
      discount: "30% OFF",
      status: "HOT",
      color: "from-purple-500 to-pink-500",
      affiliateLink: "https://store.steampowered.com/app/1091500/Cyberpunk_2077/",
      trailerLink: "https://www.youtube.com/watch?v=8X2kIfS6fb8",
      description: "Experience the most immersive open-world RPG of the decade. Navigate the neon-lit streets of Night City as V, a cyberpunk mercenary on a quest for immortality.",
      features: ["Stunning Ray-Traced Graphics", "Branching Storylines", "Character Customization", "Futuristic Combat", "Open World Exploration", "Multiple Endings"]
    },
    {
      title: "Elden Ring",
      genre: "Action RPG",
      rating: 4.8,
      players: "2.1M",
      image: "https://images.pexels.com/photos/9072318/pexels-photo-9072318.jpeg?auto=compress&cs=tinysrgb&w=400",
      price: "$59.99",
      originalPrice: "$79.99",
      discount: "25% OFF",
      status: "TRENDING",
      color: "from-orange-500 to-red-500",
      affiliateLink: "https://store.steampowered.com/app/1245620/ELDEN_RING/",
      trailerLink: "https://www.youtube.com/watch?v=E3Huy2cdih0",
      description: "Rise, Tarnished, and be guided by grace to brandish the power of the Elden Ring. A vast world where open fields with a variety of situations await.",
      features: ["Massive Open World", "FromSoftware Combat", "Multiplayer Co-op", "Epic Boss Battles", "Character Building", "Exploration Rewards"]
    },
    {
      title: "Call of Duty: MW3",
      genre: "FPS",
      rating: 4.5,
      players: "5.8M",
      image: "https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=400",
      price: "$69.99",
      originalPrice: "$89.99",
      discount: "22% OFF",
      status: "NEW",
      color: "from-green-500 to-teal-500",
      affiliateLink: "https://store.steampowered.com/app/2519060/Call_of_Duty_Modern_Warfare_III_2023/",
      trailerLink: "https://www.youtube.com/watch?v=mzJGNWOZW5s",
      description: "The ultimate multiplayer and Zombies experience. Modern Warfare III delivers the most advanced Call of Duty experience ever.",
      features: ["Next-Gen Graphics", "Multiplayer Modes", "Zombies Mode", "Campaign Story", "Cross-Platform", "Battle Royale"]
    },
    {
      title: "Baldur's Gate 3",
      genre: "RPG",
      rating: 4.9,
      players: "1.8M",
      image: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=400",
      price: "$49.99",
      originalPrice: "$69.99",
      discount: "28% OFF",
      status: "AWARD",
      color: "from-blue-500 to-cyan-500",
      affiliateLink: "https://store.steampowered.com/app/1086940/Baldurs_Gate_3/",
      trailerLink: "https://www.youtube.com/watch?v=1T22wNvoNiU",
      description: "Gather your party and return to the Forgotten Realms in a tale of fellowship and betrayal, sacrifice and survival.",
      features: ["Turn-Based Combat", "4-Player Co-op", "Character Creation", "Branching Narratives", "Voice Acting", "Mod Support"]
    },
    {
      title: "Spider-Man 2",
      genre: "Action",
      rating: 4.7,
      players: "3.2M",
      image: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=400",
      price: "$54.99",
      originalPrice: "$79.99",
      discount: "31% OFF",
      status: "EXCLUSIVE",
      color: "from-red-500 to-pink-500",
      affiliateLink: "https://store.playstation.com/en-us/product/UP9000-PPSA06407_00-MARVELSSPIDERMAN/",
      trailerLink: "https://www.youtube.com/watch?v=nq1M_Wc4FIc",
      description: "Swing through Marvel's New York as both Peter Parker and Miles Morales in this epic superhero adventure.",
      features: ["Dual Spider-Men", "Web-Swinging", "Combat System", "Story Campaign", "Side Missions", "Photo Mode"]
    },
    {
      title: "Hogwarts Legacy",
      genre: "Adventure",
      rating: 4.6,
      players: "2.7M",
      image: "https://images.pexels.com/photos/1293261/pexels-photo-1293261.jpeg?auto=compress&cs=tinysrgb&w=400",
      price: "$44.99",
      originalPrice: "$69.99",
      discount: "35% OFF",
      status: "BESTSELLER",
      color: "from-yellow-500 to-orange-500",
      affiliateLink: "https://store.steampowered.com/app/990080/Hogwarts_Legacy/",
      trailerLink: "https://www.youtube.com/watch?v=1O6Qstncpnc",
      description: "Experience Hogwarts in the 1800s. Your character is a student who holds the key to an ancient secret.",
      features: ["Magic System", "Hogwarts Exploration", "Creature Care", "Potion Brewing", "Quidditch", "Character Progression"]
    }
  ];

  const categories = [
    { name: "Battle Royale", icon: Target, count: "127 games", color: "from-red-500 to-pink-500", bgColor: "bg-red-500/10" },
    { name: "RPG", icon: Shield, count: "89 games", color: "from-purple-500 to-indigo-500", bgColor: "bg-purple-500/10" },
    { name: "FPS", icon: Zap, count: "156 games", color: "from-orange-500 to-red-500", bgColor: "bg-orange-500/10" },
    { name: "Strategy", icon: Crown, count: "74 games", color: "from-yellow-500 to-orange-500", bgColor: "bg-yellow-500/10" },
    { name: "Mobile", icon: Smartphone, count: "203 games", color: "from-green-500 to-teal-500", bgColor: "bg-green-500/10" },
    { name: "Indie", icon: Rocket, count: "312 games", color: "from-blue-500 to-cyan-500", bgColor: "bg-blue-500/10" }
  ];

  const videos = [
    {
      title: "Top 10 Games of 2024 - Ultimate Guide",
      thumbnail: "https://images.pexels.com/photos/442576/pexels-photo-442576.jpeg?auto=compress&cs=tinysrgb&w=400",
      duration: "12:34",
      views: "1.2M views",
      category: "Reviews",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description: "Our comprehensive review of the year's biggest gaming releases, featuring in-depth analysis and expert opinions.",
      likes: "45K"
    },
    {
      title: "Gaming Setup Guide 2024 - Pro Tips",
      thumbnail: "https://images.pexels.com/photos/3165335/pexels-photo-3165335.jpeg?auto=compress&cs=tinysrgb&w=400",
      duration: "18:45",
      views: "856K views",
      category: "Guides",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description: "Everything you need to know about building the perfect gaming setup in 2024, from hardware to peripherals.",
      likes: "32K"
    },
    {
      title: "Best Gaming Deals This Week - Save Big!",
      thumbnail: "https://images.pexels.com/photos/1293261/pexels-photo-1293261.jpeg?auto=compress&cs=tinysrgb&w=400",
      duration: "9:22",
      views: "623K views",
      category: "Deals",
      url: "https://www.youtube.com/watch?v=dQw4w9WgXcQ",
      description: "Don't miss out on these incredible gaming deals! We've found the best discounts on top titles.",
      likes: "28K"
    }
  ];

  const achievements = [
    { icon: Trophy, label: "5M+ Gamers Served", color: "text-yellow-400" },
    { icon: Award, label: "Industry Expert", color: "text-purple-400" },
    { icon: Globe, label: "Global Coverage", color: "text-blue-400" },
    { icon: Flame, label: "Hottest Deals", color: "text-red-400" }
  ];

  const heroSlides = [
    {
      title: "Game Secure",
      subtitle: "Your Ultimate Gaming Destination",
      description: "Discover exclusive deals, expert reviews, and the hottest gaming content",
      gradient: "from-purple-600 via-pink-600 to-red-600"
    },
    {
      title: "Pro Gaming Hub",
      subtitle: "Where Legends Are Made",
      description: "Join millions of gamers getting the best deals and insider content",
      gradient: "from-blue-600 via-cyan-600 to-teal-600"
    },
    {
      title: "Elite Gaming Network",
      subtitle: "Trusted by 5M+ Gamers",
      description: "Premium gaming content, reviews, and unbeatable affiliate deals",
      gradient: "from-green-600 via-emerald-600 to-cyan-600"
    }
  ];

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'HOT': return <Flame className="h-4 w-4" />;
      case 'TRENDING': return <TrendingUp className="h-4 w-4" />;
      case 'NEW': return <Zap className="h-4 w-4" />;
      case 'AWARD': return <Award className="h-4 w-4" />;
      case 'EXCLUSIVE': return <Crown className="h-4 w-4" />;
      case 'BESTSELLER': return <Trophy className="h-4 w-4" />;
      default: return <Star className="h-4 w-4" />;
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'HOT': return 'bg-red-500';
      case 'TRENDING': return 'bg-orange-500';
      case 'NEW': return 'bg-green-500';
      case 'AWARD': return 'bg-purple-500';
      case 'EXCLUSIVE': return 'bg-pink-500';
      case 'BESTSELLER': return 'bg-yellow-500';
      default: return 'bg-blue-500';
    }
  };

  const handleGameClick = (game) => {
    setSelectedGame(game);
    setIsGameModalOpen(true);
  };

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    setIsVideoModalOpen(true);
  };

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (email) {
      setIsSubscribed(true);
      setTimeout(() => {
        setIsSubscribed(false);
        setEmail('');
      }, 3000);
    }
  };

  const handleExploreGames = () => {
    document.getElementById('games')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWatchReviews = () => {
    document.getElementById('videos')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white overflow-hidden">
      <FloatingBubbles />
      
      {/* Animated Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/20 via-blue-900/20 to-green-900/20"></div>
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute top-3/4 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
          <div className="absolute bottom-1/4 left-1/3 w-96 h-96 bg-green-500/10 rounded-full blur-3xl animate-pulse delay-2000"></div>
        </div>
      </div>

      {/* Header */}
      <header className="relative z-50 border-b border-gray-800/50 backdrop-blur-xl bg-gray-900/80 sticky top-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <GamepadIcon className="h-10 w-10 text-transparent bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 bg-clip-text animate-pulse" />
                <div className="absolute inset-0 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 opacity-20 blur-lg animate-pulse"></div>
              </div>
              <div>
                <span className="text-3xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent animate-pulse">
                  Playsecure
                </span>
                <div className="text-xs text-gray-400 font-semibold tracking-wider">PRO GAMING HUB</div>
              </div>
            </div>
            
            <nav className="hidden md:flex space-x-8">
              {['Games', 'Reviews', 'Videos', 'Deals', 'News'].map((item, index) => (
                <a 
                  key={item}
                  href={`#${item.toLowerCase()}`} 
                  className="relative group hover:text-transparent hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 hover:bg-clip-text transition-all duration-300 font-semibold"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  {item}
                  <div className="absolute -bottom-1 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-500 to-pink-500 group-hover:w-full transition-all duration-300"></div>
                </a>
              ))}
            </nav>
            
            <button className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 px-8 py-3 rounded-xl font-bold text-white hover:from-purple-700 hover:via-pink-700 hover:to-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl group">
              <span className="relative z-10">Join Elite Community</span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
        </div>
      </header>

      {/* Hero Section with Slider */}
      <section className="relative py-24 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900/30 via-pink-900/30 to-red-900/30"></div>
        
        {/* Floating Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-20 left-10 w-4 h-4 bg-purple-500 rounded-full animate-bounce opacity-60"></div>
          <div className="absolute top-40 right-20 w-6 h-6 bg-pink-500 rounded-full animate-bounce delay-300 opacity-60"></div>
          <div className="absolute bottom-40 left-20 w-5 h-5 bg-blue-500 rounded-full animate-bounce delay-700 opacity-60"></div>
          <div className="absolute bottom-20 right-10 w-3 h-3 bg-green-500 rounded-full animate-bounce delay-1000 opacity-60"></div>
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="mb-8">
            <div className={`text-6xl md:text-8xl font-black mb-6 bg-gradient-to-r ${heroSlides[currentSlide].gradient} bg-clip-text text-transparent animate-pulse transition-all duration-1000`}>
              {heroSlides[currentSlide].title}
            </div>
            <div className="text-2xl md:text-3xl font-bold text-gray-200 mb-4 animate-fade-in">
              {heroSlides[currentSlide].subtitle}
            </div>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-4xl mx-auto animate-fade-in delay-300">
              {heroSlides[currentSlide].description}
            </p>
          </div>

          {/* Achievement Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12 max-w-4xl mx-auto">
            {achievements.map((achievement, index) => {
              const Icon = achievement.icon;
              return (
                <div key={index} className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-purple-500/50 transition-all duration-300 transform hover:scale-105 group">
                  <Icon className={`h-8 w-8 mx-auto mb-3 ${achievement.color} group-hover:animate-bounce`} />
                  <div className="text-sm font-bold text-gray-300 group-hover:text-white transition-colors">
                    {achievement.label}
                  </div>
                </div>
              );
            })}
          </div>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button 
              onClick={handleExploreGames}
              className="relative overflow-hidden bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 px-10 py-5 rounded-2xl text-xl font-bold hover:from-purple-700 hover:via-pink-700 hover:to-red-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl group">
              <span className="relative z-10 flex items-center justify-center space-x-2">
                <Rocket className="h-6 w-6" />
                <span>Explore Premium Games</span>
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            
            <button 
              onClick={handleWatchReviews}
              className="relative overflow-hidden border-2 border-purple-500 bg-purple-500/10 px-10 py-5 rounded-2xl text-xl font-bold hover:bg-purple-500 hover:text-white transition-all duration-300 transform hover:scale-105 group">
              <span className="relative z-10 flex items-center justify-center space-x-2">
                <Play className="h-6 w-6" />
                <span>Watch Expert Reviews</span>
              </span>
            </button>
          </div>

          {/* Slide Indicators */}
          <div className="flex justify-center space-x-3 mt-8">
            {heroSlides.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentSlide(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentSlide 
                    ? 'bg-gradient-to-r from-purple-500 to-pink-500 scale-125' 
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Games */}
      <section id="games" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
            Featured Games
          </h2>
          <p className="text-gray-300 text-xl">Hottest titles with exclusive affiliate deals</p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredGames.map((game, index) => (
            <div 
              key={index} 
              className="group relative bg-gray-800/50 backdrop-blur-sm rounded-3xl overflow-hidden hover:bg-gray-750/50 transition-all duration-500 transform hover:scale-105 hover:shadow-2xl border border-gray-700/50 hover:border-purple-500/50"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="relative overflow-hidden">
                <img src={game.image} alt={game.title} className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" />
                
                {/* Status Badge */}
                <div className={`absolute top-4 left-4 ${getStatusColor(game.status)} text-white px-3 py-1 rounded-full text-sm font-bold flex items-center space-x-1 animate-pulse`}>
                  {getStatusIcon(game.status)}
                  <span>{game.status}</span>
                </div>
                
                {/* Discount Badge */}
                <div className={`absolute top-4 right-4 bg-gradient-to-r ${game.color} text-white px-4 py-2 rounded-full text-sm font-bold shadow-lg animate-bounce`}>
                  {game.discount}
                </div>
                
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                
                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="bg-white/20 backdrop-blur-sm rounded-full p-4 hover:bg-white/30 transition-colors">
                    <Play className="h-8 w-8 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-purple-400 group-hover:to-pink-400 group-hover:bg-clip-text transition-all duration-300">
                    {game.title}
                  </h3>
                  <div className="text-right">
                    <div className="text-green-400 font-bold text-lg">{game.price}</div>
                    <div className="text-gray-500 line-through text-sm">{game.originalPrice}</div>
                  </div>
                </div>
                
                <p className="text-gray-400 mb-4 font-semibold">{game.genre}</p>
                
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                      <Star className="h-4 w-4 text-yellow-400 fill-current" />
                      <span className="text-sm font-semibold">{game.rating}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Users className="h-4 w-4 text-blue-400" />
                      <span className="text-sm font-semibold">{game.players}</span>
                    </div>
                  </div>
                </div>
                
                <button 
                  onClick={() => handleGameClick(game)}
                  className={`w-full bg-gradient-to-r ${game.color} hover:shadow-lg px-6 py-3 rounded-xl text-white font-bold transition-all duration-300 transform hover:scale-105 group-hover:animate-pulse`}>
                  View Game Details
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
            Game Categories
          </h2>
          <p className="text-gray-300 text-xl">Discover games by your favorite genres</p>
          <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div 
                key={index} 
                className={`${category.bgColor} backdrop-blur-sm p-8 rounded-2xl text-center hover:bg-gray-750/50 transition-all duration-300 transform hover:scale-110 cursor-pointer group border border-gray-700/50 hover:border-purple-500/50 relative overflow-hidden`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className={`absolute inset-0 bg-gradient-to-r ${category.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`}></div>
                <Icon className={`h-12 w-12 mx-auto mb-4 bg-gradient-to-r ${category.color} bg-clip-text text-transparent group-hover:animate-bounce transition-all duration-300`} />
                <h3 className="font-bold mb-2 group-hover:text-white transition-colors">{category.name}</h3>
                <p className="text-gray-400 text-sm group-hover:text-gray-300 transition-colors">{category.count}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Video Content */}
      <section id="videos" className="relative py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-green-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
            Expert Content
          </h2>
          <p className="text-gray-300 text-xl">Professional gaming reviews, guides, and insider content</p>
          <div className="w-24 h-1 bg-gradient-to-r from-green-500 to-blue-500 mx-auto mt-4 rounded-full"></div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {videos.map((video, index) => (
            <div 
              key={index} 
              onClick={() => handleVideoClick(video)}
              className="group bg-gray-800/50 backdrop-blur-sm rounded-3xl overflow-hidden hover:bg-gray-750/50 transition-all duration-500 transform hover:scale-105 cursor-pointer border border-gray-700/50 hover:border-blue-500/50 relative"
              style={{ animationDelay: `${index * 150}ms` }}
            >
              <div className="relative overflow-hidden">
                <img src={video.thumbnail} alt={video.title} className="w-full h-56 object-cover transition-transform duration-500 group-hover:scale-110" />
                
                {/* Category Badge */}
                <div className="absolute top-4 left-4 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                  {video.category}
                </div>
                
                {/* Duration */}
                <div className="absolute bottom-4 right-4 bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold">
                  {video.duration}
                </div>
                
                {/* Play Overlay */}
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="bg-gradient-to-r from-blue-500 to-purple-500 rounded-full p-4 animate-pulse">
                    <Play className="h-12 w-12 text-white" />
                  </div>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-lg font-bold mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-blue-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300">
                  {video.title}
                </h3>
                <p className="text-gray-400 text-sm font-semibold">{video.views}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Newsletter */}
      <section className="relative py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="relative bg-gradient-to-r from-purple-900/50 via-pink-900/50 to-red-900/50 rounded-3xl p-16 backdrop-blur-sm border border-gray-700/50 overflow-hidden">
            {/* Animated Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
              <div className="absolute top-10 left-10 w-20 h-20 bg-purple-500/10 rounded-full animate-ping"></div>
              <div className="absolute bottom-10 right-10 w-16 h-16 bg-pink-500/10 rounded-full animate-ping delay-1000"></div>
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-blue-500/5 rounded-full animate-pulse"></div>
            </div>
            
            <div className="relative z-10">
              <h2 className="text-5xl font-black mb-6 bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                Join the Elite
              </h2>
              <p className="text-gray-200 text-xl mb-8 font-semibold">
                Get exclusive gaming deals, insider reviews, and early access to premium content
              </p>
              
              <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your gaming email"
                  required
                  className="flex-1 px-6 py-4 rounded-xl bg-gray-800/50 backdrop-blur-sm border border-gray-600 focus:border-purple-500 focus:outline-none text-white placeholder-gray-400 font-semibold transition-all duration-300"
                />
                <button 
                  type="submit"
                  disabled={isSubscribed}
                  className={`px-8 py-4 rounded-xl font-bold transition-all duration-300 transform hover:scale-105 hover:shadow-xl ${
                    isSubscribed 
                      ? 'bg-green-600 hover:bg-green-700' 
                      : 'bg-gradient-to-r from-purple-600 via-pink-600 to-red-600 hover:from-purple-700 hover:via-pink-700 hover:to-red-700'
                  }`}
                >
                  {isSubscribed ? '✓ Subscribed!' : 'Get VIP Access'}
                </button>
              </form>
              
              <p className="text-gray-400 text-sm mt-4">
                Join 5M+ gamers getting exclusive deals • No spam, pure gaming gold
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative bg-gray-950/80 backdrop-blur-sm py-16 px-4 sm:px-6 lg:px-8 border-t border-gray-800/50">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="flex items-center space-x-3 mb-6">
                <GamepadIcon className="h-10 w-10 bg-gradient-to-r from-purple-500 to-pink-500 bg-clip-text text-transparent" />
                <div>
                  <span className="text-3xl font-black bg-gradient-to-r from-purple-400 via-pink-400 to-red-400 bg-clip-text text-transparent">
                    Playsecure
                  </span>
                  <div className="text-xs text-gray-400 font-semibold">PRO GAMING HUB</div>
                </div>
              </div>
              <p className="text-gray-400 font-semibold">Your trusted source for premium gaming content and exclusive affiliate deals.</p>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-lg bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">Games</h4>
              <ul className="space-y-3 text-gray-400">
                {['Action', 'Adventure', 'RPG', 'Strategy', 'FPS', 'Indie'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-white hover:bg-gradient-to-r hover:from-purple-400 hover:to-pink-400 hover:bg-clip-text hover:text-transparent transition-all duration-300 font-semibold">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-lg bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">Content</h4>
              <ul className="space-y-3 text-gray-400">
                {['Expert Reviews', 'Video Guides', 'Gaming News', 'Pro Tips', 'Deals', 'Tutorials'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-white hover:bg-gradient-to-r hover:from-blue-400 hover:to-purple-400 hover:bg-clip-text hover:text-transparent transition-all duration-300 font-semibold">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h4 className="font-bold mb-6 text-lg bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">Support</h4>
              <ul className="space-y-3 text-gray-400">
                {['Help Center', 'Contact Pro Team', 'Privacy Policy', 'Terms of Service', 'Affiliate Program', 'VIP Support'].map((item) => (
                  <li key={item}>
                    <a href="#" className="hover:text-white hover:bg-gradient-to-r hover:from-green-400 hover:to-blue-400 hover:bg-clip-text hover:text-transparent transition-all duration-300 font-semibold">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="border-t border-gray-800 pt-8 text-center">
            <p className="text-gray-400 font-semibold">
              &copy; 2024 Playsecure Pro Gaming Hub. All rights reserved. 
              <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent"> Elite gaming content for serious gamers.</span>
            </p>
          </div>
        </div>
      </footer>

      <GameModal 
        game={selectedGame}
        isOpen={isGameModalOpen}
        onClose={() => setIsGameModalOpen(false)}
      />

      <VideoModal 
        video={selectedVideo}
        isOpen={isVideoModalOpen}
        onClose={() => setIsVideoModalOpen(false)}
      />
    </div>
  );
}

export default App;