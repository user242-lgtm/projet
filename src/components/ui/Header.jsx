import React, { useState } from 'react';
import { useLocation } from 'react-router-dom';
import Icon from '../AppIcon';
import CartIndicator from './CartIndicator';
import MobileMenuToggle from './MobileMenuToggle';
import NavigationBrand from './NavigationBrand';

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  const navigationItems = [
    { 
      label: "Accueil", 
      path: "/home", 
      icon: "Home", 
      tooltip: "Page d\'accueil du magasin" 
    },
    { 
      label: "Produits", 
      path: "/product-catalog", 
      icon: "Package", 
      tooltip: "Catalogue des produits électroniques" 
    },
    { 
      label: "Panier", 
      path: "/shopping-cart", 
      icon: "ShoppingCart", 
      tooltip: "Votre panier d\'achats" 
    },
    { 
      label: "Devenir Livreur", 
      path: "/delivery-partner-registration", 
      icon: "Truck", 
      tooltip: "Rejoignez notre équipe de livraison" 
    },
    { 
      label: "Contact", 
      path: "/contact-and-location", 
      icon: "MapPin", 
      tooltip: "Nous contacter et localisation" 
    }
  ];

  const isActivePath = (path) => {
    return location?.pathname === path || (path === '/home' && location?.pathname === '/');
  };

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-100 bg-card border-b border-border shadow-elevation-1">
      <div className="w-full px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <NavigationBrand onNavigate={closeMobileMenu} />

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navigationItems?.map((item) => (
              <a
                key={item?.path}
                href={item?.path}
                title={item?.tooltip}
                className={`
                  flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium font-body
                  transition-all duration-200 ease-out hover:bg-muted
                  ${isActivePath(item?.path) 
                    ? 'text-primary bg-muted' :'text-foreground hover:text-primary'
                  }
                `}
                onClick={closeMobileMenu}
              >
                <Icon name={item?.icon} size={18} />
                <span>{item?.label}</span>
              </a>
            ))}
          </nav>

          {/* Desktop Cart & Mobile Menu Toggle */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:block">
              <CartIndicator />
            </div>
            <div className="md:hidden">
              <MobileMenuToggle 
                isOpen={isMobileMenuOpen}
                onToggle={toggleMobileMenu}
                navigationItems={navigationItems}
                onNavigate={closeMobileMenu}
              />
            </div>
          </div>
        </div>
      </div>
      {/* Mobile Navigation Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-200 md:hidden">
          <div 
            className="absolute inset-0 bg-black bg-opacity-50"
            onClick={closeMobileMenu}
          />
          <div className="absolute top-0 right-0 w-80 h-full bg-card shadow-elevation-3 animate-slide-in">
            <div className="p-6">
              <div className="flex items-center justify-between mb-8">
                <h2 className="text-lg font-semibold font-heading text-foreground">Menu</h2>
                <button
                  onClick={closeMobileMenu}
                  className="p-2 rounded-md hover:bg-muted transition-colors duration-200"
                >
                  <Icon name="X" size={20} />
                </button>
              </div>
              
              <nav className="space-y-2">
                {navigationItems?.map((item) => (
                  <a
                    key={item?.path}
                    href={item?.path}
                    className={`
                      flex items-center space-x-3 px-4 py-3 rounded-lg text-base font-medium font-body
                      transition-all duration-200 ease-out
                      ${isActivePath(item?.path)
                        ? 'text-primary bg-muted border-l-4 border-primary' :'text-foreground hover:text-primary hover:bg-muted'
                      }
                    `}
                    onClick={closeMobileMenu}
                  >
                    <Icon name={item?.icon} size={20} />
                    <span>{item?.label}</span>
                  </a>
                ))}
              </nav>

              <div className="mt-8 pt-6 border-t border-border">
                <CartIndicator isMobile={true} />
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;