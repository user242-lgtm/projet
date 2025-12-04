import React from 'react';
import Image from '../../../components/AppImage';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CartItem = ({ item, onUpdateQuantity, onRemoveItem }) => {
  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price)?.replace(/,/g, ' ');
  };

  const handleQuantityChange = (newQuantity) => {
    if (newQuantity < 1) return;
    onUpdateQuantity(item?.id, newQuantity);
  };

  const lineTotal = item?.price * item?.quantity;

  return (
    <div className="bg-card border border-border rounded-lg p-4 shadow-sm">
      {/* Desktop Layout */}
      <div className="hidden md:grid md:grid-cols-12 md:gap-4 md:items-center">
        {/* Product Image */}
        <div className="col-span-2">
          <div className="w-20 h-20 rounded-md overflow-hidden bg-muted">
            <Image
              src={item?.image}
              alt={item?.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Info */}
        <div className="col-span-4">
          <h3 className="font-semibold text-foreground font-heading text-sm">
            {item?.name}
          </h3>
          <p className="text-xs text-muted-foreground font-body mt-1">
            {item?.category}
          </p>
          <p className="text-sm font-medium text-primary font-mono mt-1">
            {formatPrice(item?.price)} XAF
          </p>
        </div>

        {/* Quantity Controls */}
        <div className="col-span-3">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleQuantityChange(item?.quantity - 1)}
              disabled={item?.quantity <= 1}
              className="h-8 w-8"
            >
              <Icon name="Minus" size={14} />
            </Button>
            <span className="w-12 text-center font-mono text-sm font-medium">
              {item?.quantity}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleQuantityChange(item?.quantity + 1)}
              className="h-8 w-8"
            >
              <Icon name="Plus" size={14} />
            </Button>
          </div>
        </div>

        {/* Line Total */}
        <div className="col-span-2">
          <p className="font-semibold text-foreground font-mono text-sm">
            {formatPrice(lineTotal)} XAF
          </p>
        </div>

        {/* Remove Button */}
        <div className="col-span-1 flex justify-end">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemoveItem(item?.id)}
            className="h-8 w-8 text-error hover:text-error hover:bg-error/10"
          >
            <Icon name="Trash2" size={16} />
          </Button>
        </div>
      </div>
      {/* Mobile Layout */}
      <div className="md:hidden">
        <div className="flex space-x-3">
          {/* Product Image */}
          <div className="w-16 h-16 rounded-md overflow-hidden bg-muted flex-shrink-0">
            <Image
              src={item?.image}
              alt={item?.imageAlt}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Product Info */}
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-foreground font-heading text-sm truncate">
              {item?.name}
            </h3>
            <p className="text-xs text-muted-foreground font-body">
              {item?.category}
            </p>
            <p className="text-sm font-medium text-primary font-mono mt-1">
              {formatPrice(item?.price)} XAF
            </p>
          </div>

          {/* Remove Button */}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => onRemoveItem(item?.id)}
            className="h-8 w-8 text-error hover:text-error hover:bg-error/10 flex-shrink-0"
          >
            <Icon name="Trash2" size={16} />
          </Button>
        </div>

        {/* Quantity Controls & Total */}
        <div className="flex items-center justify-between mt-3 pt-3 border-t border-border">
          <div className="flex items-center space-x-2">
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleQuantityChange(item?.quantity - 1)}
              disabled={item?.quantity <= 1}
              className="h-8 w-8"
            >
              <Icon name="Minus" size={14} />
            </Button>
            <span className="w-12 text-center font-mono text-sm font-medium">
              {item?.quantity}
            </span>
            <Button
              variant="outline"
              size="icon"
              onClick={() => handleQuantityChange(item?.quantity + 1)}
              className="h-8 w-8"
            >
              <Icon name="Plus" size={14} />
            </Button>
          </div>
          <p className="font-semibold text-foreground font-mono text-sm">
            {formatPrice(lineTotal)} XAF
          </p>
        </div>
      </div>
    </div>
  );
};

export default CartItem;