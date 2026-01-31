import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { artworks, Artwork } from "@/data/artworks";
import ArtworkCard from "@/components/artwork/ArtworkCard";
import ArtworkModal from "@/components/artwork/ArtworkModal";
import { Button } from "@/components/ui/button";

const FeaturedSection = () => {
  const [selectedArtwork, setSelectedArtwork] = useState<Artwork | null>(null);
  const featuredArtworks = artworks.filter((a) => a.featured).slice(0, 4);

  return (
    <section className="py-20 bg-muted/30">
      <div className="container px-4 md:px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-4">
            Featured Creations
          </h2>
          <p className="text-muted-foreground max-w-lg mx-auto">
            A curated selection of Payal's most beloved handcrafted pieces, 
            each telling its own unique story.
          </p>
        </motion.div>

        {/* Artwork Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredArtworks.map((artwork, index) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              onClick={setSelectedArtwork}
              index={index}
            />
          ))}
        </div>

        {/* View All Link */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12"
        >
          <Button
            asChild
            variant="outline"
            size="lg"
            className="group border-primary text-primary hover:bg-primary hover:text-primary-foreground rounded-full px-8"
          >
            <Link to="/gallery">
              View All Artworks
              <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </Button>
        </motion.div>
      </div>

      {/* Artwork Modal */}
      <ArtworkModal
        artwork={selectedArtwork}
        isOpen={!!selectedArtwork}
        onClose={() => setSelectedArtwork(null)}
      />
    </section>
  );
};

export default FeaturedSection;
