import { motion } from "motion/react";
import { useInView } from "motion/react";
import { useRef, useState } from "react";
import Masonry from "react-responsive-masonry";
import { X } from "lucide-react";
import asan1 from "../../assets/images/asan1.jpeg";
import asan2 from "../../assets/images/asan2.jpeg";
import asan3 from "../../assets/images/asan3.jpeg";
import asan4 from "../../assets/images/asan4.jpeg";
import asan5 from "../../assets/images/asan5.jpeg";
import hisab1 from "../../assets/images/hisab1.jpeg";
import hisab2 from "../../assets/images/hisab2.jpeg";
import hisab3 from "../../assets/images/hisab3.jpeg";
import hisab4 from "../../assets/images/hisab4.jpeg";
import asanplaystore from "../../assets/images/asanplaystore.jpeg";
export function Gallery() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  /*
    TO ADD YOUR OWN GALLERY IMAGES:
    1. Add images to: src/assets/images/gallery/
    2. Import them at the top of this file:
       import gallery1 from "../../assets/images/gallery/image1.jpg";
    3. Replace the URLs in the galleryImages array below with your imported images
  */

  const galleryImages = [
  asan1,
  asan2,
  asan3,
  asan4,
  asan5,
  asanplaystore,
  hisab1,
  hisab2,
  hisab3,
  hisab4,
];
  return (
    <section id="gallery" ref={ref} className="py-32 px-6 bg-black relative overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl font-bold mb-4">
            <span className="bg-gradient-to-r from-violet-400 to-fuchsia-400 bg-clip-text text-transparent">
              Gallery
            </span>
          </h2>
          <p className="text-white/60 text-lg max-w-2xl mx-auto">
            A collection of my creative work and visual experiments
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <Masonry columnsCount={3} gutter="1rem">
            {galleryImages.map((image, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                whileHover={{ scale: 1.05 }}
                className="cursor-pointer relative group overflow-hidden rounded-2xl"
                onClick={() => setSelectedImage(image)}
              >
                <img
                  src={image}
                  alt={`Gallery ${index + 1}`}
                  className="w-full h-auto object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-violet-600/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </motion.div>
            ))}
          </Masonry>
        </motion.div>
      </div>

      {/* Lightbox */}
      {selectedImage && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-6"
          onClick={() => setSelectedImage(null)}
        >
          <button
            className="absolute top-6 right-6 w-12 h-12 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            onClick={() => setSelectedImage(null)}
          >
            <X size={24} />
          </button>
          <motion.img
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            src={selectedImage}
            alt="Selected"
            className="max-w-full max-h-full object-contain rounded-2xl"
          />
        </motion.div>
      )}
    </section>
  );
}
