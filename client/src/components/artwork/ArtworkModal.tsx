import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { Artwork } from "@/data/artworks";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";

interface ArtworkModalProps {
  artwork: Artwork | null;
  isOpen: boolean;
  onClose: () => void;
}

const ArtworkModal = ({ artwork, isOpen, onClose }: ArtworkModalProps) => {
  if (!artwork) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl p-0 overflow-hidden bg-card border-border">
        <VisuallyHidden>
          <DialogTitle>{artwork.title}</DialogTitle>
        </VisuallyHidden>
        
        <AnimatePresence>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            transition={{ duration: 0.3 }}
            className="grid md:grid-cols-2 gap-0"
          >
            {/* Image */}
            <div className="relative aspect-square md:aspect-auto">
              <img
                src={artwork.image}
                alt={artwork.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Content */}
            <div className="p-6 md:p-8 flex flex-col justify-center space-y-6">
              <div className="space-y-3">
                <Badge variant="secondary" className="text-xs font-normal">
                  {artwork.category}
                </Badge>
                <h2 className="font-serif text-2xl md:text-3xl font-semibold text-foreground">
                  {artwork.title}
                </h2>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {artwork.description}
              </p>

              <div className="pt-4">
                <Button 
                  variant="outline" 
                  onClick={onClose}
                  className="border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                >
                  Close Preview
                </Button>
              </div>
            </div>

            {/* Close Button */}
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="absolute top-4 right-4 rounded-full bg-background/80 backdrop-blur-sm hover:bg-background"
            >
              <X className="h-4 w-4" />
            </Button>
          </motion.div>
        </AnimatePresence>
      </DialogContent>
    </Dialog>
  );
};

export default ArtworkModal;
