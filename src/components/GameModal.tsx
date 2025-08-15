import React from 'react';
import { X, Star, Users, ExternalLink, Play, Download, Heart } from 'lucide-react';

interface Game {
  title: string;
  genre: string;
  rating: number;
  players: string;
  image: string;
  price: string;
  originalPrice: string;
  discount: string;
  status: string;
  color: string;
  description?: string;
  features?: string[];
  affiliateLink?: string;
  trailerLink?: string;
}

interface GameModalProps {
  game: Game | null;
  isOpen: boolean;
  onClose: () => void;
}

const GameModal: React.FC<GameModalProps> = ({ game, isOpen, onClose }) => {
  if (!isOpen || !game) return null;

  const handleAffiliateClick = () => {
    if (game.affiliateLink) {
      window.open(game.affiliateLink, '_blank');
    }
  };

  const handleTrailerClick = () => {
    if (game.trailerLink) {
      window.open(game.trailerLink, '_blank');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative bg-gray-900 rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-gray-800/80 hover:bg-gray-700 p-2 rounded-full transition-colors"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="relative">
          <img src={game.image} alt={game.title} className="w-full h-64 object-cover rounded-t-3xl" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent rounded-t-3xl" />
          
          <div className="absolute bottom-4 left-6 right-6">
            <h2 className="text-4xl font-black text-white mb-2">{game.title}</h2>
            <p className="text-xl text-gray-300 font-semibold">{game.genre}</p>
          </div>
        </div>

        <div className="p-8">
          <div className="grid md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
                Game Details
              </h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Rating:</span>
                  <div className="flex items-center space-x-1">
                    <Star className="h-5 w-5 text-yellow-400 fill-current" />
                    <span className="font-bold">{game.rating}/5</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Active Players:</span>
                  <div className="flex items-center space-x-1">
                    <Users className="h-5 w-5 text-blue-400" />
                    <span className="font-bold">{game.players}</span>
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Status:</span>
                  <span className={`px-3 py-1 rounded-full text-sm font-bold bg-gradient-to-r ${game.color} text-white`}>
                    {game.status}
                  </span>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-green-400 to-blue-400 bg-clip-text text-transparent">
                Pricing
              </h3>
              <div className="bg-gray-800/50 rounded-2xl p-6 border border-gray-700">
                <div className="text-center">
                  <div className="text-3xl font-black text-green-400 mb-2">{game.price}</div>
                  <div className="text-gray-500 line-through text-lg mb-2">{game.originalPrice}</div>
                  <div className={`inline-block px-4 py-2 rounded-full text-white font-bold bg-gradient-to-r ${game.color} animate-pulse`}>
                    Save {game.discount}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              Description
            </h3>
            <p className="text-gray-300 leading-relaxed">
              {game.description || `Experience the ultimate ${game.genre.toLowerCase()} adventure with ${game.title}. Join millions of players in this critically acclaimed title that has redefined gaming. With stunning visuals, immersive gameplay, and endless content, this is a must-have addition to your gaming library.`}
            </p>
          </div>

          <div className="mb-8">
            <h3 className="text-2xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-red-400 bg-clip-text text-transparent">
              Key Features
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {(game.features || [
                'Stunning 4K Graphics',
                'Multiplayer Support',
                'Regular Content Updates',
                'Cross-Platform Play',
                'Achievement System',
                'Mod Support'
              ]).map((feature, index) => (
                <div key={index} className="flex items-center space-x-3 bg-gray-800/30 rounded-lg p-3">
                  <div className="w-2 h-2 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full animate-pulse" />
                  <span className="text-gray-300 font-semibold">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-4">
            <button
              onClick={handleAffiliateClick}
              className={`flex-1 bg-gradient-to-r ${game.color} hover:shadow-2xl px-8 py-4 rounded-2xl text-white font-bold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 group`}
            >
              <ExternalLink className="h-5 w-5 group-hover:animate-bounce" />
              <span>Get Exclusive Deal Now</span>
            </button>
            
            <button
              onClick={handleTrailerClick}
              className="flex-1 border-2 border-purple-500 bg-purple-500/10 hover:bg-purple-500 px-8 py-4 rounded-2xl text-white font-bold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 group"
            >
              <Play className="h-5 w-5 group-hover:animate-spin" />
              <span>Watch Trailer</span>
            </button>
            
            <button className="border-2 border-pink-500 bg-pink-500/10 hover:bg-pink-500 px-6 py-4 rounded-2xl text-white font-bold transition-all duration-300 transform hover:scale-105 group">
              <Heart className="h-5 w-5 group-hover:animate-pulse" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameModal;