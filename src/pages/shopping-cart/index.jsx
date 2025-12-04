import React, { useState, useEffect } from 'react';
import Header from '../../components/ui/Header';
import CartHeader from './components/CartHeader';
import CartItem from './components/CartItem';
import OrderSummary from './components/OrderSummary';
import CheckoutForm from './components/CheckoutForm';
import EmptyCart from './components/EmptyCart';
import RemoveConfirmModal from './components/RemoveConfirmModal';

import Icon from '../../components/AppIcon';

const ShoppingCart = () => {
  const [cartItems, setCartItems] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [removeModal, setRemoveModal] = useState({ isOpen: false, itemId: null, itemName: '' });

  // Mock cart data - in real app this would come from localStorage or API
  const mockCartItems = [
  {
    id: 1,
    name: "Ampoule LED 12W E27",
    category: "Éclairage",
    price: 2500,
    quantity: 2,
    image: "https://images.unsplash.com/photo-1693732018933-3bd3ebd68215",
    imageAlt: "Ampoule LED blanche moderne avec culot E27 sur fond neutre"
  },
  {
    id: 2,
    name: "Prise Électrique Double",
    category: "Installation Électrique",
    price: 3500,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1612257911111-074bd8388f88",
    imageAlt: "Prise électrique double blanche montée sur mur avec prises de sécurité"
  },
  {
    id: 3,
    name: "Câble Électrique 2.5mm²",
    category: "Câblage",
    price: 8000,
    quantity: 1,
    image: "https://images.unsplash.com/photo-1490081148872-11a6afbde8bb",
    imageAlt: "Rouleau de câble électrique cuivre avec gaine isolante bleue"
  },
  {
    id: 4,
    name: "Disjoncteur 20A",
    category: "Protection Électrique",
    price: 12000,
    quantity: 3,
    image: "https://images.unsplash.com/photo-1576446468897-db09120acae0",
    imageAlt: "Disjoncteur électrique moderne monté sur rail DIN dans tableau électrique"
  }];


  useEffect(() => {
    // Load cart from localStorage or use mock data
    const savedCart = localStorage.getItem('cart');
    if (savedCart) {
      try {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(Array.isArray(parsedCart) ? parsedCart : mockCartItems);
      } catch (error) {
        setCartItems(mockCartItems);
      }
    } else {
      setCartItems(mockCartItems);
    }
  }, []);

  // Save cart to localStorage whenever cartItems changes
  useEffect(() => {
    if (cartItems?.length > 0) {
      localStorage.setItem('cart', JSON.stringify(cartItems));
      // Dispatch custom event for cart updates
      window.dispatchEvent(new CustomEvent('cartUpdated', {
        detail: { count: cartItems.length }
      }));
    } else {
      localStorage.removeItem('cart');
      window.dispatchEvent(new CustomEvent('cartUpdated', {
        detail: { count: 0 }
      }));
    }
  }, [cartItems]);

  const handleUpdateQuantity = (itemId, newQuantity) => {
    setCartItems((prevItems) =>
    prevItems?.map((item) =>
    item?.id === itemId ? { ...item, quantity: newQuantity } : item
    )
    );
  };

  const handleRemoveItem = (itemId) => {
    const item = cartItems?.find((item) => item?.id === itemId);
    if (item) {
      setRemoveModal({
        isOpen: true,
        itemId: itemId,
        itemName: item?.name
      });
    }
  };

  const confirmRemoveItem = () => {
    setCartItems((prevItems) =>
    prevItems?.filter((item) => item?.id !== removeModal?.itemId)
    );
    setRemoveModal({ isOpen: false, itemId: null, itemName: '' });
  };

  const handleContinueShopping = () => {
    window.location.href = '/product-catalog';
  };

  const handleCheckout = async (formData) => {
    setIsLoading(true);

    // Simulate API call
    try {
      await new Promise((resolve) => setTimeout(resolve, 2000));

      // Clear cart after successful order
      setCartItems([]);
      localStorage.removeItem('cart');

      // Show success message and redirect
      alert(`Commande confirmée !\n\nMerci ${formData?.fullName}, votre commande a été enregistrée.\nVous recevrez un SMS de confirmation au ${formData?.phone}.`);

      // In real app, redirect to order confirmation page
      window.location.href = '/home';
    } catch (error) {
      alert('Erreur lors du traitement de la commande. Veuillez réessayer.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <CartHeader
          itemCount={cartItems?.length}
          onContinueShopping={handleContinueShopping} />


        {cartItems?.length === 0 ?
        <EmptyCart /> :

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="space-y-4">
                {/* Desktop Table Header */}
                <div className="hidden md:grid md:grid-cols-12 md:gap-4 md:items-center p-4 bg-muted rounded-lg">
                  <div className="col-span-6 text-sm font-medium text-foreground font-heading">
                    Produit
                  </div>
                  <div className="col-span-3 text-sm font-medium text-foreground font-heading">
                    Quantité
                  </div>
                  <div className="col-span-2 text-sm font-medium text-foreground font-heading">
                    Total
                  </div>
                  <div className="col-span-1"></div>
                </div>

                {/* Cart Items List */}
                {cartItems?.map((item) =>
              <CartItem
                key={item?.id}
                item={item}
                onUpdateQuantity={handleUpdateQuantity}
                onRemoveItem={handleRemoveItem} />

              )}
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="space-y-6 sticky top-24">
                {/* Order Summary */}
                <OrderSummary cartItems={cartItems} />

                {/* Checkout Form */}
                <CheckoutForm
                onSubmit={handleCheckout}
                isLoading={isLoading} />

              </div>
            </div>
          </div>
        }

        {/* Remove Confirmation Modal */}
        <RemoveConfirmModal
          isOpen={removeModal?.isOpen}
          onClose={() => setRemoveModal({ isOpen: false, itemId: null, itemName: '' })}
          onConfirm={confirmRemoveItem}
          itemName={removeModal?.itemName} />

      </main>
      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8 max-w-7xl">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-3 mb-4 md:mb-0">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Icon name="Zap" size={20} className="text-primary-foreground" />
              </div>
              <div>
                <h3 className="font-semibold text-foreground font-heading">Genie-Électrique</h3>
                <p className="text-xs text-muted-foreground font-caption">Matériel & Équipements</p>
              </div>
            </div>
            <p className="text-sm text-muted-foreground font-body">
              © {new Date()?.getFullYear()} Électronique. Tous droits réservés.
            </p>
          </div>
        </div>
      </footer>
    </div>);

};

export default ShoppingCart;