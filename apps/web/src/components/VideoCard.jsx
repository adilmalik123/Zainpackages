
import React from 'react';
import { Play, Clock } from 'lucide-react';

const VideoCard = ({ thumbnail, title, description, duration, category, onPlay }) => {
  const getCategoryColor = (cat) => {
    const colors = {
      'Production': 'bg-gradient-teal-purple',
      'Testimonial': 'bg-gradient-orange-coral',
      'Showcase': 'bg-gradient-gold-teal',
    };
    return colors[cat] || 'bg-gray-800';
  };

  return (
    <div 
      className="group relative rounded-3xl overflow-hidden cursor-pointer bg-card border border-border shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 flex flex-col h-full"
      onClick={onPlay}
    >
      <div className="relative aspect-video overflow-hidden">
        <img 
          src={thumbnail} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
        
        {/* Play Button Overlay */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center border border-white/40 group-hover:scale-125 group-hover:bg-white/30 transition-all duration-500 shadow-xl">
            <Play className="w-8 h-8 text-white fill-white ml-1" />
          </div>
        </div>

        {/* Badges */}
        <div className="absolute top-4 left-4 flex gap-2">
          <span className={`px-3 py-1 rounded-full text-xs font-bold text-white shadow-md ${getCategoryColor(category)}`}>
            {category}
          </span>
        </div>
        <div className="absolute bottom-4 right-4">
          <span className="px-3 py-1 rounded-full bg-black/60 backdrop-blur-md text-xs font-bold text-white flex items-center shadow-md">
            <Clock className="w-3 h-3 mr-1" />
            {duration}
          </span>
        </div>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <h3 className="text-xl font-bold mb-2 text-foreground group-hover:text-primary transition-colors duration-300 line-clamp-2">
          {title}
        </h3>
        <p className="text-muted-foreground text-sm line-clamp-2 mt-auto">
          {description}
        </p>
      </div>
    </div>
  );
};

export default VideoCard;
