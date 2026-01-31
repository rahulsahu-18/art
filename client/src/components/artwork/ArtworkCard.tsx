import { motion } from "framer-motion";
import { Artwork } from "@/data/artworks";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ArtworkCardProps {
  artwork: Artwork;
  onClick: (artwork: Artwork) => void;
  index?: number;
}

const ArtworkCard = ({ artwork, onClick, index = 0 }: ArtworkCardProps) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
    >
      <Card
        className="group cursor-pointer overflow-hidden border-border/50 bg-card shadow-soft hover:shadow-hover transition-all duration-300"
        onClick={() => onClick(artwork)}
      >
        <CardContent className="p-0">
          {/* Image Container */}
          <div className="relative aspect-square overflow-hidden">
            <motion.img
              src={artwork.image}
              alt={artwork.title}
              className="h-full w-full object-cover"
              whileHover={{ scale: 1.05 }}
              transition={{ duration: 0.4 }}
            />
            
            {/* Hover Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              whileHover={{ opacity: 1 }}
              className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-foreground/20 to-transparent flex items-end justify-start p-4"
            >
              <span className="text-primary-foreground font-medium text-sm">
                View Details
              </span>
            </motion.div>
          </div>

          {/* Content */}
          <div className="p-4 space-y-2">
            <Badge variant="secondary" className="text-xs font-normal">
              {artwork.category}
            </Badge>
            <h3 className="font-serif text-lg font-semibold text-foreground leading-tight">
              {artwork.title}
            </h3>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ArtworkCard;
