import React from 'react';

const ProductSkeleton = () => {
  return (
    <div className="bg-card border border-border rounded-lg overflow-hidden shadow-sm animate-pulse">
      {/* Image Skeleton */}
      <div className="h-48 bg-muted"></div>
      
      {/* Content Skeleton */}
      <div className="p-4 space-y-3">
        {/* Category */}
        <div className="h-3 bg-muted rounded w-1/3"></div>
        
        {/* Title */}
        <div className="space-y-2">
          <div className="h-4 bg-muted rounded w-3/4"></div>
          <div className="h-4 bg-muted rounded w-1/2"></div>
        </div>
        
        {/* Description */}
        <div className="space-y-2">
          <div className="h-3 bg-muted rounded w-full"></div>
          <div className="h-3 bg-muted rounded w-2/3"></div>
        </div>
        
        {/* Price */}
        <div className="h-5 bg-muted rounded w-1/3"></div>
        
        {/* Stock Status */}
        <div className="h-3 bg-muted rounded w-1/4"></div>
        
        {/* Quantity Selector */}
        <div className="flex items-center justify-between">
          <div className="h-4 bg-muted rounded w-1/4"></div>
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-muted rounded"></div>
            <div className="w-8 h-4 bg-muted rounded"></div>
            <div className="w-8 h-8 bg-muted rounded"></div>
          </div>
        </div>
        
        {/* Add to Cart Button */}
        <div className="h-10 bg-muted rounded"></div>
      </div>
    </div>
  );
};

export default ProductSkeleton;