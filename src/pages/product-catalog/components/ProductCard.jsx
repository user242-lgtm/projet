import React, { useState } from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const ProductCard = ({ product, onAddToCart }) => {
  const [quantity, setQuantity] = useState(1);
  const [isAdding, setIsAdding] = useState(false);

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price)?.replace(/,/g, ' ') + ' XAF';
  };

  const handleAddToCart = async () => {
    setIsAdding(true);
    await onAddToCart(product, quantity);
    setTimeout(() => setIsAdding(false), 500);
  };

  const handleQuantityChange = (delta) => {
    const newQuantity = Math.max(1, Math.min(product?.stock, quantity + delta));
    setQuantity(newQuantity);
  };

  const getStockStatus = () => {
    if (product?.stock === 0) return { text: 'Rupture de stock', color: 'text-error' };
    if (product?.stock <= 5) return { text: `Plus que ${product?.stock} en stock`, color: 'text-warning' };
    return { text: 'En stock', color: 'text-success' };
  };

  const stockStatus = getStockStatus();

  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-all duration-200 group">
      {/* Product Image */}
      <div className="relative h-48 overflow-hidden bg-muted">
        <Image
          src={product?.image}
          alt={product?.imageAlt}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
        {product?.isNew && (
          <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-2 py-1 rounded-md text-xs font-semibold">
            Nouveau
          </div>
        )}
        {product?.discount && (
          <div className="absolute top-2 right-2 bg-error text-error-foreground px-2 py-1 rounded-md text-xs font-semibold">
            -{product?.discount}%
          </div>
        )}
      </div>
      {/* Product Info */}
      <div className="p-4">
        <div className="mb-2">
          <span className="text-xs text-muted-foreground font-medium uppercase tracking-wide">
            {product?.category}
          </span>
        </div>
        
        <h3 className="font-semibold text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-200">
          {product?.name}
        </h3>
        
        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
          {product?.description}
        </p>

        {/* Price */}
        <div className="mb-3">
          {product?.originalPrice && product?.originalPrice !== product?.price ? (
            <div className="flex items-center space-x-2">
              <span className="text-lg font-bold text-foreground">
                {formatPrice(product?.price)}
              </span>
              <span className="text-sm text-muted-foreground line-through">
                {formatPrice(product?.originalPrice)}
              </span>
            </div>
          ) : (
            <span className="text-lg font-bold text-foreground">
              {formatPrice(product?.price)}
            </span>
          )}
        </div>

        {/* Stock Status */}
        <div className="mb-4">
          <span className={`text-xs font-medium ${stockStatus?.color}`}>
            {stockStatus?.text}
          </span>
        </div>

        {/* Quantity Selector & Add to Cart */}
        {product?.stock > 0 ? (
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">Quantité:</span>
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  disabled={quantity <= 1}
                  className="w-8 h-8 rounded-md border border-border flex items-center justify-center hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  <Icon name="Minus" size={14} />
                </button>
                <span className="w-8 text-center text-sm font-medium">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  disabled={quantity >= product?.stock}
                  className="w-8 h-8 rounded-md border border-border flex items-center justify-center hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
                >
                  <Icon name="Plus" size={14} />
                </button>
              </div>
            </div>
            
            <Button
              variant="default"
              fullWidth
              loading={isAdding}
              onClick={handleAddToCart}
              iconName="ShoppingCart"
              iconPosition="left"
              iconSize={16}
            >
              {isAdding ? 'Ajout...' : 'Ajouter au panier'}
            </Button>
          </div>
        ) : (
          <Button variant="outline" fullWidth disabled>
            Indisponible
          </Button>
        )}
      </div>
    </div>
  );
};

export default ProductCard;