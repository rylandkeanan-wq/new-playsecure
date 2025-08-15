import React from 'react';
import { X, ExternalLink, Eye, Clock, ThumbsUp } from 'lucide-react';

interface Video {
  title: string;
  thumbnail: string;
  duration: string;
  views: string;
  category: string;
  url?: string;
  description?: string;
  likes?: string;
}

interface VideoModalProps {
  video: Video | null;
  isOpen: boolean;
  onClose: () => void;
}

const VideoModal: React.FC<VideoModalProps> = ({ video, isOpen, onClose }) => {
  if (!isOpen || !video) return null;

  const handleWatchClick = () => {
    if (video.url) {
      window.open(video.url, '_blank');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
      <div className="relative bg-gray-900 rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto border border-gray-700">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-gray-800/80 hover:bg-gray-700 p-2 rounded-full transition-colors"
        >
          <X className="h-6 w-6" />
        </button>

        <div className="relative">
          <img src={video.thumbnail} alt={video.title} className="w-full h-64 object-cover rounded-t-3xl" />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent rounded-t-3xl" />
          
          <div className="absolute top-4 left-4">
            <span className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-3 py-1 rounded-full text-sm font-bold">
              {video.category}
            </span>
          </div>

          <div className="absolute bottom-4 right-4">
            <span className="bg-black/80 backdrop-blur-sm px-3 py-1 rounded-full text-sm font-bold flex items-center space-x-1">
              <Clock className="h-4 w-4" />
              <span>{video.duration}</span>
            </span>
          </div>
        </div>

        <div className="p-8">
          <h2 className="text-3xl font-black text-white mb-4">{video.title}</h2>
          
          <div className="flex items-center space-x-6 mb-6 text-gray-400">
            <div className="flex items-center space-x-2">
              <Eye className="h-5 w-5" />
              <span className="font-semibold">{video.views}</span>
            </div>
            <div className="flex items-center space-x-2">
              <ThumbsUp className="h-5 w-5" />
              <span className="font-semibold">{video.likes || '12K likes'}</span>
            </div>
          </div>

          <div className="mb-8">
            <h3 className="text-xl font-bold mb-3 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
              About This Video
            </h3>
            <p className="text-gray-300 leading-relaxed">
              {video.description || `Join our expert gaming team as we dive deep into ${video.title}. This comprehensive ${video.category.toLowerCase()} video provides insider knowledge, pro tips, and exclusive insights you won't find anywhere else. Perfect for both casual and hardcore gamers looking to level up their experience.`}
            </p>
          </div>

          <button
            onClick={handleWatchClick}
            className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:shadow-2xl px-8 py-4 rounded-2xl text-white font-bold transition-all duration-300 transform hover:scale-105 flex items-center justify-center space-x-2 group"
          >
            <ExternalLink className="h-5 w-5 group-hover:animate-bounce" />
            <span>Watch Full Video</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;