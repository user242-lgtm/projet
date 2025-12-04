import React from 'react';

import Button from '../../../components/ui/Button';

const CartHeader = ({ itemCount, onContinueShopping }) => {
  return (
    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
      {/* Page Title */}
      <div>
        <h1 className="text-2xl font-bold text-foreground font-heading">
          Mon Panier
        </h1>
        <p className="text-sm text-muted-foreground font-body mt-1">
          {itemCount > 0 
            ? `${itemCount} article${itemCount > 1 ? 's' : ''} dans votre panier`
            : 'Aucun article dans votre panier'
          }
        </p>
      </div>

      {/* Continue Shopping Button */}
      {itemCount > 0 && (
        <Button
          variant="outline"
          onClick={onContinueShopping}
          iconName="ArrowLeft"
          iconPosition="left"
          className="w-full sm:w-auto"
        >
          Continuer les Achats
        </Button>
      )}
    </div>
  );
};

export default CartHeader;