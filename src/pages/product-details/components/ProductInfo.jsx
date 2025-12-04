import React from 'react';
import Icon from '../../../components/AppIcon';

const ProductInfo = ({ product }) => {
  if (!product) return null;

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    })?.format(price)?.replace(/,/g, ' ') + ' XAF';
  };

  const getStockStatus = (stock) => {
    if (stock > 10) {
      return { text: 'En stock', color: 'text-success', icon: 'CheckCircle' };
    } else if (stock > 0) {
      return { text: `Plus que ${stock} en stock`, color: 'text-warning', icon: 'AlertCircle' };
    } else {
      return { text: 'Rupture de stock', color: 'text-error', icon: 'XCircle' };
    }
  };

  const stockStatus = getStockStatus(product?.stock);

  return (
    <div className="space-y-6">
      {/* Product Name */}
      <div>
        <h1 className="text-2xl md:text-3xl font-bold font-heading text-foreground mb-2">
          {product?.name}
        </h1>
        <p className="text-sm text-muted-foreground">
          Référence: {product?.sku}
        </p>
      </div>
      {/* Price */}
      <div className="space-y-2">
        <div className="flex items-baseline space-x-2">
          <span className="text-3xl font-bold text-primary">
            {formatPrice(product?.price)}
          </span>
          {product?.originalPrice && product?.originalPrice > product?.price && (
            <span className="text-lg text-muted-foreground line-through">
              {formatPrice(product?.originalPrice)}
            </span>
          )}
        </div>
        {product?.originalPrice && product?.originalPrice > product?.price && (
          <div className="inline-flex items-center px-2 py-1 bg-accent text-accent-foreground text-sm font-medium rounded">
            <Icon name="Tag" size={14} className="mr-1" />
            Économisez {formatPrice(product?.originalPrice - product?.price)}
          </div>
        )}
      </div>
      {/* Stock Status */}
      <div className="flex items-center space-x-2">
        <Icon name={stockStatus?.icon} size={20} className={stockStatus?.color} />
        <span className={`font-medium ${stockStatus?.color}`}>
          {stockStatus?.text}
        </span>
      </div>
      {/* Description */}
      <div className="space-y-3">
        <h3 className="text-lg font-semibold text-foreground">Description</h3>
        <p className="text-foreground leading-relaxed">
          {product?.description}
        </p>
      </div>
      {/* Key Features */}
      {product?.features && product?.features?.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-foreground">Caractéristiques principales</h3>
          <ul className="space-y-2">
            {product?.features?.map((feature, index) => (
              <li key={index} className="flex items-start space-x-2">
                <Icon name="Check" size={16} className="text-success mt-0.5 flex-shrink-0" />
                <span className="text-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {/* Technical Specifications */}
      {product?.specifications && Object.keys(product?.specifications)?.length > 0 && (
        <div className="space-y-3">
          <h3 className="text-lg font-semibold text-foreground">Spécifications techniques</h3>
          <div className="bg-muted rounded-lg p-4 space-y-2">
            {Object.entries(product?.specifications)?.map(([key, value]) => (
              <div key={key} className="flex justify-between items-center py-1 border-b border-border last:border-b-0">
                <span className="text-muted-foreground font-medium">{key}:</span>
                <span className="text-foreground">{value}</span>
              </div>
            ))}
          </div>
        </div>
      )}
      {/* Category and Tags */}
      <div className="space-y-3">
        <div className="flex items-center space-x-2">
          <Icon name="Tag" size={16} className="text-muted-foreground" />
          <span className="text-sm text-muted-foreground">Catégorie:</span>
          <span className="text-sm font-medium text-primary">{product?.category}</span>
        </div>
        {product?.tags && product?.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {product?.tags?.map((tag, index) => (
              <span
                key={index}
                className="px-2 py-1 bg-secondary text-secondary-foreground text-xs rounded-full"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductInfo;