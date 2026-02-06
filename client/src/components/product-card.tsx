import { motion } from "framer-motion";
import { ShoppingCart, Star, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { Product } from "@shared/schema";
import { useCartStore } from "@/lib/cartStore";
import { useToast } from "@/hooks/use-toast";

interface ProductCardProps {
  product: Product;
  index: number;
}

export function ProductCard({ product, index }: ProductCardProps) {
  const addItem = useCartStore((s) => s.addItem);
  const { toast } = useToast();

  const handleAddToCart = () => {
    addItem(product);
    toast({
      title: "Added to cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative glass-card rounded-md overflow-visible transition-all duration-300"
      style={{
        transform: "translateZ(0)",
      }}
      data-testid={`card-product-${product.id}`}
    >
      <div className="relative overflow-hidden rounded-t-md">
        <div className="aspect-[4/3] bg-gradient-to-br from-card to-background flex items-center justify-center relative">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
            data-testid={`img-product-${product.id}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
        </div>

        {product.badge && (
          <div className="absolute top-3 left-3">
            <Badge variant="default" className="bg-accent text-accent-foreground text-[10px] tracking-wider uppercase">
              <Zap className="w-3 h-3 mr-1" />
              {product.badge}
            </Badge>
          </div>
        )}
      </div>

      <div className="p-4">
        <div className="flex items-center gap-1 mb-2">
          <span className="text-[10px] text-primary tracking-[0.2em] uppercase font-medium">{product.category}</span>
        </div>

        <h3 className="font-semibold text-foreground text-sm mb-1 leading-snug" data-testid={`text-product-name-${product.id}`}>
          {product.name}
        </h3>

        <p className="text-muted-foreground text-xs mb-3 line-clamp-2 leading-relaxed">
          {product.description}
        </p>

        <div className="flex items-center gap-1 mb-3">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star
              key={i}
              className={`w-3 h-3 ${
                i < Math.floor(product.rating)
                  ? "fill-accent text-accent"
                  : "text-muted-foreground/30"
              }`}
            />
          ))}
          <span className="text-[10px] text-muted-foreground ml-1">{product.rating.toFixed(1)}</span>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="text-lg font-bold text-foreground" data-testid={`text-price-${product.id}`}>
            ${product.price.toFixed(2)}
          </span>
          <Button
            size="sm"
            onClick={handleAddToCart}
            className="bg-primary text-primary-foreground border border-primary-border gap-1.5"
            data-testid={`button-add-to-cart-${product.id}`}
          >
            <ShoppingCart className="w-3.5 h-3.5" />
            Add
          </Button>
        </div>
      </div>
    </motion.div>
  );
}
