
import React from 'react';
import { X, Share2, PlayCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const VideoModal = ({ isOpen, onClose, video }) => {
  if (!isOpen || !video) return null;

  return (
    <AnimatePresence>
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
      >
        <div className="absolute inset-0 bg-black/90 backdrop-blur-sm" onClick={onClose} />
        
        <motion.div 
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          className="relative w-full max-w-5xl bg-[#1F2937] rounded-3xl overflow-hidden shadow-2xl border border-white/10 z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <h3 className="text-white font-bold text-lg truncate pr-4">{video.title}</h3>
            <button 
              onClick={onClose}
              className="p-2 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Video Player Placeholder */}
          <div className="relative aspect-video bg-black w-full flex items-center justify-center group">
            <img src={video.thumbnail} alt={video.title} className="absolute inset-0 w-full h-full object-cover opacity-50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-20 h-20 rounded-full bg-primary/80 backdrop-blur-md flex items-center justify-center cursor-pointer hover:scale-110 transition-transform shadow-vibrant-teal">
                <PlayCircle className="w-10 h-10 text-white" />
              </div>
            </div>
            <div className="absolute bottom-4 left-4 right-4 flex justify-between items-center">
              <div className="h-1 flex-1 bg-white/30 rounded-full overflow-hidden mr-4">
                <div className="h-full w-1/3 bg-primary rounded-full"></div>
              </div>
              <span className="text-white text-sm font-medium">{video.duration}</span>
            </div>
          </div>

          {/* Details */}
          <div className="p-6 sm:p-8 overflow-y-auto">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-bold mb-3">
                  {video.category}
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2">{video.title}</h2>
              </div>
              <button className="flex items-center justify-center px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors whitespace-nowrap">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </button>
            </div>
            <p className="text-gray-400 leading-relaxed">
              {video.description}
            </p>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
};

export default VideoModal;
