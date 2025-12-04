import React, { useState, useEffect } from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const AddToCartSection = ({ product }) => {
  const [quantity, setQuantity] = useState(1);
  const [selectedVariant, setSelectedVariant] = useState(null);
  const [isAdding, setIsAdding] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (product?.variants && product?.variants?.length > 0) {
      setSelectedVariant(product?.variants?.[0]);
    }
  }, [product]);

  const handleQuantityChange = (change) => {
    const newQuantity = quantity + change;
    if (newQuantity >= 1 && newQuantity <= (product?.stock || 0)) {
      setQuantity(newQuantity);
    }
  };

  const handleAddToCart = async () => {
    if (!product || product?.stock === 0) return;

    setIsAdding(true);
    
    // Simulate API call delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const cartItem = {
      id: product?.id,
      name: product?.name,
      price: product?.price,
      quantity: quantity,
      variant: selectedVariant,
      image: product?.images?.[0]?.url,
      imageAlt: product?.images?.[0]?.alt,
      sku: product?.sku
    };

    // Get existing cart from localStorage
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    
    // Check if item already exists
    const existingItemIndex = existingCart?.findIndex(
      item => item?.id === cartItem?.id && 
      JSON.stringify(item?.variant) === JSON.stringify(cartItem?.variant)
    );

    if (existingItemIndex >= 0) {
      existingCart[existingItemIndex].quantity += quantity;
    } else {
      existingCart?.push(cartItem);
    }

    // Save to localStorage
    localStorage.setItem('cart', JSON.stringify(existingCart));

    // Dispatch cart update event
    window.dispatchEvent(new CustomEvent('cartUpdated', {
      detail: { count: existingCart.length }
    }));

    setIsAdding(false);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  const isOutOfStock = !product || product?.stock === 0;
  const maxQuantity = Math.min(product?.stock || 0, 10);

  return (
    <div className="space-y-6 bg-card border border-border rounded-lg p-6">
      {/* Variant Selection */}
      {product?.variants && product?.variants?.length > 0 && (
        <div className="space-y-3">
          <h4 className="font-medium text-foreground">Options disponibles:</h4>
          <div className="grid grid-cols-2 gap-2">
            {product?.variants?.map((variant, index) => (
              <button
                key={index}
                onClick={() => setSelectedVariant(variant)}
                className={`p-3 rounded-lg border text-sm font-medium transition-all duration-200 ${
                  selectedVariant?.name === variant?.name
                    ? 'border-primary bg-primary text-primary-foreground'
                    : 'border-border bg-background text-foreground hover:border-primary'
                }`}
              >
                {variant?.name}
                {variant?.priceModifier && (
                  <span className="block text-xs opacity-75">
                    {variant?.priceModifier > 0 ? '+' : ''}{variant?.priceModifier} XAF
                  </span>
                )}
              </button>
            ))}
          </div>
        </div>
      )}
      {/* Quantity Selector */}
      <div className="space-y-3">
        <h4 className="font-medium text-foreground">Quantité:</h4>
        <div className="flex items-center space-x-3">
          <button
            onClick={() => handleQuantityChange(-1)}
            disabled={quantity <= 1}
            className="w-10 h-10 rounded-lg border border-border bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors duration-200"
          >
            <Icon name="Minus" size={16} />
          </button>
          
          <div className="flex-1 max-w-20">
            <input
              type="number"
              min="1"
              max={maxQuantity}
              value={quantity}
              onChange={(e) => {
                const value = parseInt(e?.target?.value) || 1;
                if (value >= 1 && value <= maxQuantity) {
                  setQuantity(value);
                }
              }}
              className="w-full text-center py-2 px-3 border border-border rounded-lg bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          
          <button
            onClick={() => handleQuantityChange(1)}
            disabled={quantity >= maxQuantity}
            className="w-10 h-10 rounded-lg border border-border bg-background hover:bg-muted disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center transition-colors duration-200"
          >
            <Icon name="Plus" size={16} />
          </button>
        </div>
        
        <p className="text-xs text-muted-foreground">
          Maximum {maxQuantity} articles par commande
        </p>
      </div>
      {/* Total Price */}
      <div className="bg-muted rounded-lg p-4">
        <div className="flex justify-between items-center">
          <span className="font-medium text-foreground">Total:</span>
          <span className="text-xl font-bold text-primary">
            {new Intl.NumberFormat('fr-FR', {
              style: 'decimal',
              minimumFractionDigits: 0,
              maximumFractionDigits: 0,
            })?.format((product?.price || 0) * quantity + (selectedVariant?.priceModifier || 0) * quantity)?.replace(/,/g, ' ')} XAF
          </span>
        </div>
      </div>
      {/* Add to Cart Button */}
      <div className="space-y-3">
        <Button
          variant={isOutOfStock ? "outline" : "default"}
          size="lg"
          fullWidth
          disabled={isOutOfStock}
          loading={isAdding}
          onClick={handleAddToCart}
          iconName={isOutOfStock ? "AlertCircle" : "ShoppingCart"}
          iconPosition="left"
        >
          {isOutOfStock ? "Rupture de stock" : "Ajouter au panier"}
        </Button>

        {/* Success Message */}
        {showSuccess && (
          <div className="flex items-center space-x-2 p-3 bg-success/10 border border-success/20 rounded-lg text-success">
            <Icon name="CheckCircle" size={20} />
            <span className="font-medium">Produit ajouté au panier avec succès!</span>
          </div>
        )}

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <Button
            variant="outline"
            size="default"
            iconName="Heart"
            iconPosition="left"
            onClick={() => {
              // Add to wishlist functionality
              console.log('Added to wishlist');
            }}
          >
            Favoris
          </Button>
          
          <Button
            variant="outline"
            size="default"
            iconName="Share2"
            iconPosition="left"
            onClick={() => {
              if (navigator.share) {
                navigator.share({
                  title: product?.name,
                  text: product?.description,
                  url: window.location?.href,
                });
              }
            }}
          >
            Partager
          </Button>
        </div>
      </div>
      {/* Delivery Info */}
      <div className="bg-muted/50 rounded-lg p-4 space-y-2">
        <div className="flex items-center space-x-2">
          <Icon name="Truck" size={16} className="text-primary" />
          <span className="text-sm font-medium text-foreground">Livraison disponible</span>
        </div>
        <p className="text-xs text-muted-foreground">
          Livraison gratuite pour les commandes supérieures à 50 000 XAF
        </p>
        <div className="flex items-center space-x-2">
          <Icon name="Shield" size={16} className="text-success" />
          <span className="text-xs text-muted-foreground">Garantie 1 an incluse</span>
        </div>
      </div>
    </div>
  );
};

export default AddToCartSection;