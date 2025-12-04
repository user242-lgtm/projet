import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const FeaturedProducts = () => {
  const featuredProducts = [
  {
    id: 1,
    name: "Kit Prises Électriques Premium",
    description: "Ensemble de 6 prises murales avec interrupteurs intégrés",
    price: 8500,
    originalPrice: 10000,
    image: "https://images.unsplash.com/photo-1572310608276-9134d42f127f",
    imageAlt: "Kit de prises électriques blanches premium avec interrupteurs intégrés sur fond neutre",
    category: "Électrique",
    rating: 4.8,
    inStock: true,
    isPopular: true
  },
  {
    id: 2,
    name: "Perceuse Sans Fil Professionnelle",
    description: "Perceuse 18V avec batterie lithium et accessoires",
    price: 45000,
    originalPrice: null,
    image: "data:image/jpeg;base64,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",
    imageAlt: "Perceuse sans fil professionnelle jaune et noire avec batterie lithium sur établi",
    category: "Outils",
    rating: 4.9,
    inStock: true,
    isPopular: false
  },
  {
    id: 3,
    name: "Robinet Mitigeur Moderne",
    description: "Robinet cuisine avec douchette extractible",
    price: 25000,
    originalPrice: 28000,
    image: "https://images.unsplash.com/photo-1653644769382-71203dbe4547",
    imageAlt: "Robinet mitigeur moderne en acier inoxydable avec douchette extractible dans cuisine contemporaine",
    category: "Plomberie",
    rating: 4.7,
    inStock: true,
    isPopular: true
  },
  {
    id: 4,
    name: "Ampoules LED Économiques",
    description: "Pack de 10 ampoules LED 12W blanc chaud",
    price: 12000,
    originalPrice: 15000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp1VJqkeEhFYEjxcoio4tZYj49bUr4NhcbBg&s",
    imageAlt: "Collection d'ampoules LED modernes blanc chaud disposées sur surface blanche avec éclairage doux",
    category: "Électrique",
    rating: 4.6,
    inStock: false,
    isPopular: false
  }];


  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price)?.replace(/,/g, ' ');
  };

  const handleProductClick = (productId) => {
    window.location.href = `/product-details?id=${productId}`;
  };

  const handleAddToCart = (e, product) => {
    e?.stopPropagation();

    // Get existing cart
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');

    // Add product to cart
    const cartItem = {
      id: product?.id,
      name: product?.name,
      price: product?.price,
      image: product?.image,
      imageAlt: product?.imageAlt,
      quantity: 1,
      addedAt: new Date()?.toISOString()
    };

    existingCart?.push(cartItem);
    localStorage.setItem('cart', JSON.stringify(existingCart));

    // Dispatch cart update event
    window.dispatchEvent(new CustomEvent('cartUpdated', {
      detail: { count: existingCart.length }
    }));

    // Show success feedback (you could add a toast notification here)
    alert(`${product?.name} ajouté au panier !`);
  };

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-3xl lg:text-4xl font-bold font-heading text-foreground mb-2">
            Produits Populaires
          </h2>
          <p className="text-muted-foreground font-body">
            Découvrez nos articles les plus demandés
          </p>
        </div>
        
        <Button
          variant="outline"
          iconName="ArrowRight"
          iconPosition="right"
          onClick={() => window.location.href = '/product-catalog'}
          className="hidden sm:flex">

          Voir Tout
        </Button>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {featuredProducts?.map((product) =>
        <div
          key={product?.id}
          onClick={() => handleProductClick(product?.id)}
          className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-primary/20">

            {/* Image Container */}
            <div className="relative aspect-square overflow-hidden">
              <Image
              src={product?.image}
              alt={product?.imageAlt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

              
              {/* Badges */}
              <div className="absolute top-3 left-3 flex flex-col gap-2">
                {product?.isPopular &&
              <div className="bg-accent text-accent-foreground px-2 py-1 rounded-md text-xs font-semibold font-caption">
                    Populaire
                  </div>
              }
                {product?.originalPrice &&
              <div className="bg-success text-success-foreground px-2 py-1 rounded-md text-xs font-semibold font-caption">
                    Promo
                  </div>
              }
              </div>

              {/* Stock Status */}
              <div className="absolute top-3 right-3">
                <div className={`w-3 h-3 rounded-full ${product?.inStock ? 'bg-success' : 'bg-error'}`}></div>
              </div>

              {/* Quick Add Button */}
              {product?.inStock &&
            <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <Button
                variant="default"
                size="icon"
                iconName="Plus"
                onClick={(e) => handleAddToCart(e, product)}
                className="w-10 h-10 rounded-full shadow-lg" />

                </div>
            }
            </div>

            {/* Content */}
            <div className="p-4">
              {/* Category & Rating */}
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-muted-foreground font-caption bg-muted px-2 py-1 rounded">
                  {product?.category}
                </span>
                <div className="flex items-center space-x-1">
                  <Icon name="Star" size={14} className="text-warning fill-current" />
                  <span className="text-xs text-muted-foreground font-mono">{product?.rating}</span>
                </div>
              </div>

              {/* Product Name */}
              <h3 className="font-semibold font-heading text-foreground mb-2 line-clamp-2 group-hover:text-primary transition-colors duration-200">
                {product?.name}
              </h3>

              {/* Description */}
              <p className="text-sm text-muted-foreground font-body mb-3 line-clamp-2">
                {product?.description}
              </p>

              {/* Price */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <span className="text-lg font-bold text-accent font-mono">
                    {formatPrice(product?.price)} XAF
                  </span>
                  {product?.originalPrice &&
                <span className="text-sm text-muted-foreground line-through font-mono">
                      {formatPrice(product?.originalPrice)} XAF
                    </span>
                }
                </div>
                
                {!product?.inStock &&
              <span className="text-xs text-error font-caption">Rupture</span>
              }
              </div>
            </div>
          </div>
        )}
      </div>
      {/* Mobile View All Button */}
      <div className="mt-8 text-center sm:hidden">
        <Button
          variant="outline"
          iconName="ArrowRight"
          iconPosition="right"
          onClick={() => window.location.href = '/product-catalog'}
          fullWidth>

          Voir Tous les Produits
        </Button>
      </div>
    </section>);

};

export default FeaturedProducts;