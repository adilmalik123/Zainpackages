
import React, { useState } from 'react';
import { Helmet } from 'react-helmet';
import { motion } from 'framer-motion';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import VideoCard from '@/components/VideoCard';
import VideoModal from '@/components/VideoModal';

const VideosPage = () => {
  const [selectedVideo, setSelectedVideo] = useState(null);

  const productionVideos = [
    { id: 'p1', title: 'Custom Tissue Box Design Process', description: 'Watch our design team take a concept from sketch to a fully realized 3D mockup.', duration: '3:45', category: 'Production', thumbnail: 'https://images.unsplash.com/photo-1624698971296-b8b01fd1aab9' },
    { id: 'p2', title: 'Offset Printing in Action', description: 'See our state-of-the-art offset printers delivering vibrant, high-resolution colors at scale.', duration: '2:30', category: 'Production', thumbnail: 'https://images.unsplash.com/photo-1503694978374-8a2fa686963a' },
    { id: 'p3', title: 'Packaging & Quality Control', description: 'Every box goes through rigorous quality checks before being securely packaged for delivery.', duration: '4:15', category: 'Production', thumbnail: 'https://images.unsplash.com/photo-1625820104062-387167dd655b' }
  ];

  const testimonialVideos = [
    { id: 't1', title: 'Client Success Stories', description: 'Hear directly from our long-term partners about how our packaging elevated their brand.', duration: '5:20', category: 'Testimonial', thumbnail: 'https://images.unsplash.com/photo-1584313477598-941daf08d31d' },
    { id: 't2', title: 'Business Growth with Zain Packages', description: 'A case study on how premium packaging increased retail sales for a boutique cosmetics brand.', duration: '3:55', category: 'Testimonial', thumbnail: 'https://images.unsplash.com/photo-1567570670593-6596d461ad38' },
    { id: 't3', title: 'Quality Feedback from Partners', description: 'Hospitality managers discuss the durability and aesthetic appeal of our custom tissue boxes.', duration: '4:40', category: 'Testimonial', thumbnail: 'https://images.unsplash.com/photo-1610021684546-0df49fdd1621' }
  ];

  const showcaseVideos = [
    { id: 's1', title: 'Tissue Box Design Gallery', description: 'A fast-paced montage of our most creative and vibrant tissue box designs from the past year.', duration: '1:50', category: 'Showcase', thumbnail: 'https://images.unsplash.com/photo-1591098551421-864da732e63a' },
    { id: 's2', title: 'Graphic Design Portfolio', description: 'Explore the intricate details, typography, and color palettes crafted by our expert designers.', duration: '2:15', category: 'Showcase', thumbnail: 'https://images.unsplash.com/photo-1560775250-9c8a0e9afd38' },
    { id: 's3', title: 'Printing Quality Samples', description: 'Up-close macro shots showcasing the precision of our foil stamping, embossing, and UV coating.', duration: '3:10', category: 'Showcase', thumbnail: 'https://images.unsplash.com/photo-1607825878130-914be8978e27' }
  ];

  return (
    <>
      <Helmet>
        <title>Videos - See Our Work in Action | Zain Packages</title>
        <meta name="description" content="Watch our printing process, tissue box production, and customer testimonials. See the quality of Zain Packages in action." />
      </Helmet>

      <div className="min-h-screen flex flex-col">
        <Header />

        <main className="flex-1">
          {/* Header Section */}
          <section className="py-24 bg-gradient-teal-purple relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
            <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <h1 className="text-5xl md:text-6xl font-black text-white mb-6 tracking-tight">
                  See Our Work in Action
                </h1>
                <p className="text-xl text-white/90 max-w-3xl mx-auto font-medium leading-relaxed">
                  Watch our printing process, tissue box production, and hear directly from our satisfied customers.
                </p>
              </motion.div>
            </div>
          </section>

          {/* Production Process */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-2">Production Process</h2>
                <p className="text-muted-foreground">Behind the scenes of our manufacturing facility.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {productionVideos.map((video, index) => (
                  <motion.div key={video.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                    <VideoCard {...video} onPlay={() => setSelectedVideo(video)} />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Customer Testimonials */}
          <section className="py-20 bg-muted/50">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-2">Customer Testimonials</h2>
                <p className="text-muted-foreground">Hear what our partners have to say about working with us.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {testimonialVideos.map((video, index) => (
                  <motion.div key={video.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                    <VideoCard {...video} onPlay={() => setSelectedVideo(video)} />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>

          {/* Product Showcase */}
          <section className="py-20 bg-background">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
              <div className="mb-12">
                <h2 className="text-3xl font-bold text-foreground mb-2">Product Showcase</h2>
                <p className="text-muted-foreground">A closer look at our premium packaging designs.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {showcaseVideos.map((video, index) => (
                  <motion.div key={video.id} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: index * 0.1 }}>
                    <VideoCard {...video} onPlay={() => setSelectedVideo(video)} />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        </main>

        <Footer />
        
        <VideoModal 
          isOpen={!!selectedVideo} 
          onClose={() => setSelectedVideo(null)} 
          video={selectedVideo} 
        />
      </div>
    </>
  );
};

export default VideosPage;
