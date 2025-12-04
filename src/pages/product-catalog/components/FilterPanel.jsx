import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Button from '../../../components/ui/Button';

const FilterPanel = ({ 
  filters, 
  onFiltersChange, 
  onClearFilters, 
  isOpen, 
  onClose,
  isMobile = false 
}) => {
  const [localFilters, setLocalFilters] = useState(filters);

  const categories = [
    { value: 'electrical', label: 'Accessoires électriques' },
    { value: 'construction', label: 'Outils de construction' },
    { value: 'plumbing', label: 'Fournitures de plomberie' },
    { value: 'maintenance', label: 'Entretien domestique' },
    { value: 'lighting', label: 'Éclairage' },
    { value: 'security', label: 'Sécurité' }
  ];

  const sortOptions = [
    { value: 'name-asc', label: 'Nom (A-Z)' },
    { value: 'name-desc', label: 'Nom (Z-A)' },
    { value: 'price-asc', label: 'Prix croissant' },
    { value: 'price-desc', label: 'Prix décroissant' },
    { value: 'newest', label: 'Plus récents' },
    { value: 'popular', label: 'Plus populaires' }
  ];

  const handleFilterChange = (key, value) => {
    const newFilters = { ...localFilters, [key]: value };
    setLocalFilters(newFilters);
    onFiltersChange(newFilters);
  };

  const handleCategoryToggle = (categoryValue) => {
    const currentCategories = localFilters?.categories || [];
    const newCategories = currentCategories?.includes(categoryValue)
      ? currentCategories?.filter(cat => cat !== categoryValue)
      : [...currentCategories, categoryValue];
    
    handleFilterChange('categories', newCategories);
  };

  const handlePriceChange = (type, value) => {
    const priceRange = { ...localFilters?.priceRange };
    priceRange[type] = parseInt(value) || 0;
    handleFilterChange('priceRange', priceRange);
  };

  const handleClearAll = () => {
    const clearedFilters = {
      search: '',
      categories: [],
      priceRange: { min: 0, max: 50000 },
      sortBy: 'name-asc',
      inStock: false
    };
    setLocalFilters(clearedFilters);
    onFiltersChange(clearedFilters);
    onClearFilters();
  };

  const formatPrice = (price) => {
    return new Intl.NumberFormat('fr-FR', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })?.format(price)?.replace(/,/g, ' ');
  };

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Search */}
      <div>
        <Input
          type="search"
          label="Rechercher un produit"
          placeholder="Nom, description, référence..."
          value={localFilters?.search || ''}
          onChange={(e) => handleFilterChange('search', e?.target?.value)}
          className="w-full"
        />
      </div>

      {/* Categories */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Catégories</h3>
        <div className="space-y-2">
          {categories?.map((category) => (
            <Checkbox
              key={category?.value}
              label={category?.label}
              checked={(localFilters?.categories || [])?.includes(category?.value)}
              onChange={() => handleCategoryToggle(category?.value)}
            />
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="font-semibold text-foreground mb-3">Fourchette de prix (XAF)</h3>
        <div className="space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <Input
              type="number"
              label="Prix minimum"
              placeholder="0"
              value={localFilters?.priceRange?.min || ''}
              onChange={(e) => handlePriceChange('min', e?.target?.value)}
              min="0"
            />
            <Input
              type="number"
              label="Prix maximum"
              placeholder="50 000"
              value={localFilters?.priceRange?.max || ''}
              onChange={(e) => handlePriceChange('max', e?.target?.value)}
              min="0"
            />
          </div>
          <div className="text-xs text-muted-foreground">
            Fourchette: {formatPrice(localFilters?.priceRange?.min || 0)} - {formatPrice(localFilters?.priceRange?.max || 50000)} XAF
          </div>
        </div>
      </div>

      {/* Sort Options */}
      <div>
        <Select
          label="Trier par"
          options={sortOptions}
          value={localFilters?.sortBy || 'name-asc'}
          onChange={(value) => handleFilterChange('sortBy', value)}
        />
      </div>

      {/* Stock Filter */}
      <div>
        <Checkbox
          label="Produits en stock uniquement"
          checked={localFilters?.inStock || false}
          onChange={(e) => handleFilterChange('inStock', e?.target?.checked)}
        />
      </div>

      {/* Clear Filters */}
      <div className="pt-4 border-t border-border">
        <Button
          variant="outline"
          fullWidth
          onClick={handleClearAll}
          iconName="RotateCcw"
          iconPosition="left"
          iconSize={16}
        >
          Effacer tous les filtres
        </Button>
      </div>
    </div>
  );

  if (isMobile) {
    return (
      <>
        {/* Mobile Overlay */}
        {isOpen && (
          <div className="fixed inset-0 z-50 lg:hidden">
            <div 
              className="absolute inset-0 bg-black bg-opacity-50"
              onClick={onClose}
            />
            <div className="absolute top-0 left-0 w-80 h-full bg-card shadow-lg overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-lg font-semibold text-foreground">Filtres</h2>
                  <button
                    onClick={onClose}
                    className="p-2 rounded-md hover:bg-muted transition-colors duration-200"
                  >
                    <Icon name="X" size={20} />
                  </button>
                </div>
                <FilterContent />
              </div>
            </div>
          </div>
        )}
      </>
    );
  }

  return (
    <div className="bg-card border border-border rounded-lg p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-lg font-semibold text-foreground">Filtres</h2>
        <Icon name="Filter" size={20} className="text-muted-foreground" />
      </div>
      <FilterContent />
    </div>
  );
};

export default FilterPanel;