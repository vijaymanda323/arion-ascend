import { motion } from "framer-motion";
import { useInView } from "framer-motion";
import { useRef, useState } from "react";
import { X } from "lucide-react";

const galleryImages = [
  {
    id: 1,
    title: "Web Development Workshop",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1531482615713-2afd69097998?w=600&h=400&fit=crop",
  },
  {
    id: 2,
    title: "AI & Machine Learning Bootcamp",
    category: "Bootcamp",
    image: "https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=600&h=400&fit=crop",
  },
  {
    id: 3,
    title: "Leadership Summit 2024",
    category: "Conference",
    image: "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=600&h=600&fit=crop",
  },
  {
    id: 4,
    title: "Data Science Intensive",
    category: "Bootcamp",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=600&h=400&fit=crop",
  },
  {
    id: 5,
    title: "UX Design Masterclass",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&h=600&fit=crop",
  },
  {
    id: 6,
    title: "Startup Pitch Night",
    category: "Event",
    image: "https://images.unsplash.com/photo-1559136555-9303baea8ebd?w=600&h=400&fit=crop",
  },
  {
    id: 7,
    title: "Cloud Architecture Workshop",
    category: "Workshop",
    image: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?w=600&h=400&fit=crop",
  },
  {
    id: 8,
    title: "Cybersecurity Training",
    category: "Bootcamp",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=600&h=600&fit=crop",
  },
];

const GalleryItem = ({ item, index, onClick }: { item: typeof galleryImages[0]; index: number; onClick: () => void }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`relative group cursor-pointer overflow-hidden rounded-2xl ${
        index % 5 === 2 || index % 5 === 4 ? "row-span-2" : ""
      }`}
      onClick={onClick}
    >
      <img
        src={item.image}
        alt={item.title}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500" />
      
      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-end p-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
        <span className="text-gold text-sm font-medium mb-1">{item.category}</span>
        <h3 className="text-primary-foreground text-xl font-bold">{item.title}</h3>
      </div>

      {/* Zoom Icon */}
      <div className="absolute top-4 right-4 w-10 h-10 rounded-full bg-gold flex items-center justify-center scale-0 group-hover:scale-100 transition-transform duration-300">
        <span className="text-foreground text-lg">+</span>
      </div>
    </motion.div>
  );
};

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);
  const headerRef = useRef(null);
  const isHeaderInView = useInView(headerRef, { once: true, margin: "-100px" });

  return (
    <>
      <section id="gallery" className="py-24 bg-background">
        <div className="container mx-auto px-6">
          {/* Section Header */}
          <motion.div
            ref={headerRef}
            initial={{ opacity: 0, y: 30 }}
            animate={isHeaderInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <span className="text-gold font-semibold text-sm uppercase tracking-widest">
              Our Gallery
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mt-4 mb-6">
              Moments of <span className="text-gradient-gold">Excellence</span>
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
              Explore highlights from our workshops, bootcamps, and events that
              have shaped the careers of thousands.
            </p>
          </motion.div>

          {/* Masonry Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 auto-rows-[200px]">
            {galleryImages.map((item, index) => (
              <GalleryItem
                key={item.id}
                item={item}
                index={index}
                onClick={() => setSelectedImage(item)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-primary/95 backdrop-blur-sm p-4"
          onClick={() => setSelectedImage(null)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute -top-12 right-0 w-10 h-10 rounded-full bg-gold flex items-center justify-center text-foreground hover:bg-gold-light transition-colors"
            >
              <X size={20} />
            </button>
            <img
              src={selectedImage.image.replace("w=600", "w=1200").replace("h=400", "h=800").replace("h=600", "h=800")}
              alt={selectedImage.title}
              className="w-full rounded-2xl shadow-2xl"
            />
            <div className="mt-4 text-center">
              <span className="text-gold text-sm font-medium">{selectedImage.category}</span>
              <h3 className="text-primary-foreground text-2xl font-bold mt-1">{selectedImage.title}</h3>
            </div>
          </motion.div>
        </motion.div>
      )}
    </>
  );
};

export default GallerySection;
