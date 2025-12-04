import React, { useEffect } from 'react';
import Header from '../../components/ui/Header';
import HeroSection from './components/HeroSection';
import CategoryGrid from './components/CategoryGrid';
import FeaturedProducts from './components/FeaturedProducts';
import TrustSignals from './components/TrustSignals';
import PromotionalSection from './components/PromotionalSection';
import ContactInfo from './components/ContactInfo';

const HomePage = () => {
  useEffect(() => {
    // Set page title
    document.title = "Accueil - Genie-Électrique | Matériel & Équipements";
    
    // Set meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription?.setAttribute('content', 'Découvrez notre magasin d\'électronique spécialisé en matériel et équipements. Large gamme d\'accessoires électriques, outils de construction et équipements de plomberie avec livraison rapide.');
    }

    // Scroll to top on page load
    window.scrollTo(0, 0);

    // Initialize cart count display
    const updateCartDisplay = () => {
      const savedCart = localStorage.getItem('cart');
      if (savedCart) {
        try {
          const cartItems = JSON.parse(savedCart);
          const count = Array.isArray(cartItems) ? cartItems?.length : 0;
          window.dispatchEvent(new CustomEvent('cartUpdated', {
            detail: { count }
          }));
        } catch (error) {
          console.error('Error parsing cart data:', error);
        }
      }
    };

    updateCartDisplay();
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="w-full">
        {/* Container for all content */}
        <div className="max-w-7xl mx-auto px-6 py-8">
          {/* Hero Section */}
          <HeroSection />
          
          {/* Category Grid */}
          <CategoryGrid />
          
          {/* Featured Products */}
          <FeaturedProducts />
          
          {/* Trust Signals */}
          <TrustSignals />
          
          {/* Promotional Section */}
          <PromotionalSection />
          
          {/* Contact Information */}
          <ContactInfo />
        </div>
      </main>
    </div>
  );
};

export default HomePage;