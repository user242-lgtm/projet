import React from 'react';
import Icon from '../../../components/AppIcon';

const ProductBreadcrumb = ({ product }) => {
  const breadcrumbItems = [
    { label: 'Accueil', href: '/home' },
    { label: 'Produits', href: '/product-catalog' },
    { label: product?.category || 'Catégorie', href: `/product-catalog?category=${encodeURIComponent(product?.category || '')}` },
    { label: product?.name || 'Produit', href: null, current: true }
  ];

  return (
    <nav className="flex items-center space-x-2 text-sm text-muted-foreground mb-6" aria-label="Fil d'Ariane">
      {breadcrumbItems?.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && (
            <Icon name="ChevronRight" size={14} className="text-muted-foreground" />
          )}
          {item?.current ? (
            <span className="text-foreground font-medium line-clamp-1">
              {item?.label}
            </span>
          ) : (
            <a
              href={item?.href}
              className="hover:text-primary transition-colors duration-200 line-clamp-1"
            >
              {item?.label}
            </a>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
};

export default ProductBreadcrumb;