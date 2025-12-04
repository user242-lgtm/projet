import React, { useState, useEffect } from 'react';
import Icon from '../AppIcon';

const CartIndicator = ({ isMobile = false }) => {
  const [cartCount, setCartCount] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Simulate cart count from localStorage or context
  useEffect(() => {
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const cartItems = JSON.parse(savedCart);
        setCartCount(Array.isArray(cartItems) ? cartItems?.length : 0);
      } catch (error) {
        setCartCount(0);
      }
    }

    // Listen for cart updates
    const handleCartUpdate = (event) => {
      setCartCount(event?.detail?.count || 0);
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 300);
    };

    window.addEventListener('cartUpdated', handleCartUpdate);
    return () => window.removeEventListener('cartUpdated', handleCartUpdate);
  }, []);

  const handleCartClick = () => {
    window.location.href = '/shopping-cart';
  };

  if (isMobile) {
    return (
      <button
        onClick={handleCartClick}
        className="flex items-center justify-between w-full px-4 py-3 rounded-lg bg-accent text-accent-foreground hover:bg-accent/90 transition-colors duration-200"
      >
        <div className="flex items-center space-x-3">
          <Icon name="ShoppingCart" size={20} />
          <span className="font-medium font-body">Mon Panier</span>
        </div>
        {cartCount > 0 && (
          <div className={`
            flex items-center justify-center min-w-[24px] h-6 px-2 rounded-full 
            bg-primary text-primary-foreground text-xs font-semibold font-mono
            ${isAnimating ? 'animate-pulse' : ''}
          `}>
            {cartCount > 99 ? '99+' : cartCount}
          </div>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={handleCartClick}
      className="relative p-2 rounded-md hover:bg-muted transition-colors duration-200 group"
      title="Voir le panier"
    >
      <Icon 
        name="ShoppingCart" 
        size={24} 
        className="text-foreground group-hover:text-primary transition-colors duration-200" 
      />
      {cartCount > 0 && (
        <div className={`
          absolute -top-1 -right-1 flex items-center justify-center 
          min-w-[20px] h-5 px-1.5 rounded-full 
          bg-accent text-accent-foreground text-xs font-semibold font-mono
          shadow-elevation-1
          ${isAnimating ? 'animate-pulse' : ''}
        `}>
          {cartCount > 99 ? '99+' : cartCount}
        </div>
      )}
    </button>
  );
};

export default CartIndicator;