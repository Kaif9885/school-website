import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Maximize2 } from "lucide-react";

const categories = ["All", "Campus", "Sports", "Events", "Classroom", "Lab", "Videos"];

const media = [
  { id: 1, type: "image", category: "Campus", src: "/gallery/img/campus1.jpg", title: "Main Building" },
  { id: 2, type: "image", category: "Sports", src: "/gallery/img/sports1.jpg", title: "Annual Sports Day" },
  { id: 3, type: "image", category: "Events", src: "/gallery/img/event1.jpg", title: "Cultural Fest" },
  { id: 4, type: "image", category: "Classroom", src: "/gallery/img/class1.jpg", title: "Modern Classroom" },
  { id: 5, type: "image", category: "Lab", src: "/gallery/img/lab1.jpg", title: "Science Lab" },
  { id: 6, type: "image", category: "Sports", src: "/gallery/img/sports2.jpg", title: "Basketball Court" },
  { id: 7, type: "image", category: "Campus", src: "/gallery/img/campus2.jpg", title: "School Garden" },
  { id: 8, type: "image", category: "Events", src: "/gallery/img/event2.jpg", title: "Graduation Ceremony" },
  { id: 9, type: "image", category: "Lab", src: "/gallery/img/lab2.jpg", title: "Computer Lab" },
  { id: 10, type: "video", category: "Videos", src: "/gallery/video/video1.mp4", title: "School Topper" },
  { id: 11, type: "video", category: "Videos", src: "/gallery/video/video2.mp4", title: "Annual Day Highlights" },
  { id: 12, type: "video", category: "Videos", src: "/gallery/video/video3.mp4", title: "Sports Meet" },
  { id: 13, type: "video", category: "Videos", src: "/gallery/video/video4.mp4", title: "Classroom Activity" },
  { id: 14, type: "video", category: "Videos", src: "/gallery/video/video5.mp4", title: "Science Lab Experiment" },
  { id: 15, type: "video", category: "Videos", src: "/gallery/video/video6.mp4", title: "Library Session" },
  { id: 16, type: "video", category: "Videos", src: "/gallery/video/video7.mp4", title: "Morning Assembly" },
  { id: 17, type: "video", category: "Videos", src: "/gallery/video/video8.mp4", title: "P.T. Session" },
  { id: 18, type: "video", category: "Videos", src: "/gallery/video/video9.mp4", title: "Art & Craft Workshop" },
  { id: 19, type: "video", category: "Videos", src: "/gallery/video/video10.mp4", title: "Music Class" },
  { id: 20, type: "video", category: "Videos", src: "/gallery/video/video11.mp4", title: "Dance Performance" },
  { id: 21, type: "video", category: "Videos", src: "/gallery/video/video12.mp4", title: "Prize Distribution" },
  { id: 22, type: "video", category: "Videos", src: "/gallery/video/video13.mp4", title: "Independence Day" },
  { id: 23, type: "video", category: "Videos", src: "/gallery/video/video14.mp4", title: "Republic Day" },
  { id: 24, type: "video", category: "Videos", src: "/gallery/video/video15.mp4", title: "Farewell Party" },
];

export default function Gallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedMedia, setSelectedMedia] = useState<typeof media[0] | null>(null);

  const filteredMedia = activeCategory === "All" 
    ? media 
    : media.filter(item => item.category === activeCategory);

  return (
    <div>
      {/* Page Header */}
      <section className="relative py-20 text-white text-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="/img/gallery-header.jpg" 
            alt="Gallery Header" 
            className="w-full h-full object-cover"
            onError={(e) => {
              e.currentTarget.src = "https://picsum.photos/seed/gallery-bg/1920/400";
            }}
          />
          <div className="absolute inset-0 bg-amazon-dark/80" />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-5xl font-bold mb-4">School Gallery</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            A glimpse into the life and activities at Glorious High-Tech School (Nursery to 8).
          </p>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4">
          {/* Filter Tabs */}
          <div className="flex flex-wrap justify-center gap-4 mb-16">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-8 py-2 rounded-full font-bold transition-all ${
                  activeCategory === cat 
                    ? "bg-amazon-orange text-amazon-dark shadow-lg" 
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Media Grid */}
          <motion.div 
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredMedia.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.3 }}
                  className="group relative overflow-hidden rounded-3xl aspect-[4/3] cursor-pointer shadow-lg"
                  onClick={() => setSelectedMedia(item)}
                >
                  {item.type === "image" ? (
                    <img
                      src={item.src}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                      onError={(e) => {
                        e.currentTarget.src = `https://picsum.photos/seed/${item.id}/800/600`;
                      }}
                    />
                  ) : (
                    <div className="w-full h-full bg-amazon-dark flex items-center justify-center relative">
                      <video
                        src={item.src}
                        className="w-full h-full object-cover opacity-60 transition-transform duration-500 group-hover:scale-110"
                        muted
                        loop
                        playsInline
                        onMouseOver={(e) => e.currentTarget.play()}
                        onMouseOut={(e) => {
                          e.currentTarget.pause();
                          e.currentTarget.currentTime = 0;
                        }}
                      />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-16 h-16 bg-amazon-orange rounded-full flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform">
                          <Maximize2 className="w-8 h-8 text-amazon-dark ml-1" />
                        </div>
                      </div>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-amazon-dark/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-6">
                    <Maximize2 className="w-10 h-10 mb-4 text-amazon-orange" />
                    <h3 className="text-xl font-bold text-center">{item.title}</h3>
                    <p className="text-amazon-orange text-sm font-medium">{item.category}</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </div>
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedMedia && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-12"
            onClick={() => setSelectedMedia(null)}
          >
            <button 
              className="absolute top-8 right-8 text-white hover:text-amazon-orange transition-colors"
              onClick={() => setSelectedMedia(null)}
            >
              <X className="w-10 h-10" />
            </button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative max-w-5xl w-full"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedMedia.type === "image" ? (
                <img
                  src={selectedMedia.src}
                  alt={selectedMedia.title}
                  className="w-full h-auto rounded-2xl shadow-2xl"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src = `https://picsum.photos/seed/${selectedMedia.id}/1200/800`;
                  }}
                />
              ) : (
                <video
                  src={selectedMedia.src}
                  className="w-full h-auto rounded-2xl shadow-2xl"
                  controls
                  autoPlay
                />
              )}
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent rounded-b-2xl">
                <h3 className="text-2xl font-bold text-white mb-1">{selectedMedia.title}</h3>
                <p className="text-amazon-orange font-medium">{selectedMedia.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
