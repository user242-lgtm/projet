import React from 'react';
import Image from '../../../components/AppImage';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const RelatedProducts = ({ currentProductId }) => {
  const relatedProducts = [
  {
    id: 2,
    name: "Perceuse électrique 18V",
    price: 45000,
    originalPrice: 52000,
    image: "https://images.unsplash.com/photo-1595266283505-10e7e54fb99a",
    imageAlt: "Perceuse électrique sans fil jaune et noire avec batterie lithium-ion",
    rating: 4.6,
    reviews: 89,
    category: "Outils électriques",
    inStock: true
  },
  {
    id: 3,
    name: "Jeu de tournevis professionnel",
    price: 12500,
    image: "https://images.unsplash.com/photo-1628278161090-44356c1b5dfd",
    imageAlt: "Set complet de tournevis professionnels avec manches ergonomiques dans boîtier",
    rating: 4.8,
    reviews: 156,
    category: "Outils manuels",
    inStock: true
  },
  {
    id: 4,
    name: "Multimètre numérique",
    price: 18500,
    image: "https://images.unsplash.com/photo-1687038520693-e528c10e450a",
    imageAlt: "Multimètre numérique professionnel avec écran LCD et sondes de mesure",
    rating: 4.4,
    reviews: 67,
    category: "Instruments de mesure",
    inStock: false
  },
  {
    id: 5,
    name: "Câble électrique 2.5mm²",
    price: 8500,
    image: "https://images.unsplash.com/photo-1636434588571-2b8df139f504",
    imageAlt: "Rouleau de câble électrique cuivre isolé pour installation domestique",
    rating: 4.2,
    reviews: 234,
    category: "Câbles et fils",
    inStock: true
  }];


  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price)?.replace(/,/g, ' ') + ' XAF';
  };

  const handleProductClick = (productId) => {
    // Navigate to product details
    window.location.href = `/product-details?id=${productId}`;
  };

  const handleAddToCart = (product, e) => {
    e?.stopPropagation();

    if (!product?.inStock) return;

    const cartItem = {
      id: product?.id,
      name: product?.name,
      price: product?.price,
      quantity: 1,
      image: product?.image,
      imageAlt: product?.imageAlt
    };

    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingItemIndex = existingCart?.findIndex((item) => item?.id === cartItem?.id);

    if (existingItemIndex >= 0) {
      existingCart[existingItemIndex].quantity += 1;
    } else {
      existingCart?.push(cartItem);
    }

    localStorage.setItem('cart', JSON.stringify(existingCart));

    window.dispatchEvent(new CustomEvent('cartUpdated', {
      detail: { count: existingCart.length }
    }));
  };

  // Filter out current product
  const filteredProducts = relatedProducts?.filter((product) => product?.id !== currentProductId);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-heading text-foreground">
          Produits similaires
        </h2>
        <Button
          variant="outline"
          size="sm"
          iconName="ArrowRight"
          iconPosition="right"
          onClick={() => window.location.href = '/product-catalog'}>

          Voir tout
        </Button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {filteredProducts?.slice(0, 4)?.map((product) =>
        <div
          key={product?.id}
          className="bg-card border border-border rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
          onClick={() => handleProductClick(product?.id)}>

            {/* Product Image */}
            <div className="relative aspect-square overflow-hidden">
              <Image
              src={product?.image}
              alt={product?.imageAlt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

              
              {/* Discount Badge */}
              {product?.originalPrice && product?.originalPrice > product?.price &&
            <div className="absolute top-2 left-2 bg-accent text-accent-foreground px-2 py-1 rounded text-xs font-medium">
                  -{Math.round((product?.originalPrice - product?.price) / product?.originalPrice * 100)}%
                </div>
            }

              {/* Stock Status */}
              {!product?.inStock &&
            <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                  <span className="text-white font-medium text-sm">Rupture de stock</span>
                </div>
            }

              {/* Quick Add Button */}
              {product?.inStock &&
            <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <Button
                variant="default"
                size="icon"
                iconName="Plus"
                onClick={(e) => handleAddToCart(product, e)}
                className="w-8 h-8" />

                </div>
            }
            </div>

            {/* Product Info */}
            <div className="p-4 space-y-3">
              <div>
                <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors duration-200">
                  {product?.name}
                </h3>
                <p className="text-xs text-muted-foreground mt-1">
                  {product?.category}
                </p>
              </div>

              {/* Rating */}
              <div className="flex items-center space-x-1">
                <div className="flex items-center">
                  {[...Array(5)]?.map((_, i) =>
                <Icon
                  key={i}
                  name="Star"
                  size={12}
                  className={`${
                  i < Math.floor(product?.rating) ?
                  'text-yellow-400 fill-current' : 'text-gray-300'}`
                  } />

                )}
                </div>
                <span className="text-xs text-muted-foreground">
                  ({product?.reviews})
                </span>
              </div>

              {/* Price */}
              <div className="space-y-1">
                <div className="flex items-baseline space-x-2">
                  <span className="text-lg font-bold text-primary">
                    {formatPrice(product?.price)}
                  </span>
                  {product?.originalPrice && product?.originalPrice > product?.price &&
                <span className="text-sm text-muted-foreground line-through">
                      {formatPrice(product?.originalPrice)}
                    </span>
                }
                </div>
              </div>

              {/* Add to Cart Button */}
              <Button
              variant={product?.inStock ? "outline" : "secondary"}
              size="sm"
              fullWidth
              disabled={!product?.inStock}
              iconName={product?.inStock ? "ShoppingCart" : "AlertCircle"}
              iconPosition="left"
              onClick={(e) => handleAddToCart(product, e)}>

                {product?.inStock ? "Ajouter" : "Indisponible"}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>);

};

export default RelatedProducts;