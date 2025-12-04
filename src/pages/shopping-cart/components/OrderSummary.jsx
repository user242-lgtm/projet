import React from 'react';

const OrderSummary = ({ cartItems, deliveryFee = 2000 }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price)?.replace(/,/g, ' ');
  };

  const subtotal = cartItems?.reduce((sum, item) => sum + (item?.price * item?.quantity), 0);
  const total = subtotal + deliveryFee;

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-foreground font-heading mb-4">
        Résumé de la Commande
      </h2>
      <div className="space-y-3">
        {/* Subtotal */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground font-body">
            Sous-total ({cartItems?.length} article{cartItems?.length > 1 ? 's' : ''})
          </span>
          <span className="font-medium text-foreground font-mono">
            {formatPrice(subtotal)} XAF
          </span>
        </div>

        {/* Delivery Fee */}
        <div className="flex justify-between items-center">
          <span className="text-sm text-muted-foreground font-body">
            Frais de livraison
          </span>
          <span className="font-medium text-foreground font-mono">
            {formatPrice(deliveryFee)} XAF
          </span>
        </div>

        {/* Divider */}
        <div className="border-t border-border my-3"></div>

        {/* Total */}
        <div className="flex justify-between items-center">
          <span className="text-base font-semibold text-foreground font-heading">
            Total
          </span>
          <span className="text-lg font-bold text-primary font-mono">
            {formatPrice(total)} XAF
          </span>
        </div>
      </div>
      {/* Delivery Info */}
      <div className="mt-4 p-3 bg-muted rounded-md">
        <div className="flex items-start space-x-2">
          <div className="w-2 h-2 bg-success rounded-full mt-2 flex-shrink-0"></div>
          <div>
            <p className="text-xs font-medium text-foreground font-body">
              Livraison estimée
            </p>
            <p className="text-xs text-muted-foreground font-body">
              2-3 jours ouvrables dans Yaoundé
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;