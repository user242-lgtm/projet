import React from 'react';

import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';

const SearchAndSort = ({ 
  searchTerm, 
  onSearchChange, 
  sortBy, 
  onSortChange, 
  onToggleFilters,
  resultsCount,
  totalCount 
}) => {
  const sortOptions = [
    { value: 'name-asc', label: 'Nom (A-Z)' },
    { value: 'name-desc', label: 'Nom (Z-A)' },
    { value: 'price-asc', label: 'Prix croissant' },
    { value: 'price-desc', label: 'Prix décroissant' },
    { value: 'newest', label: 'Plus récents' },
    { value: 'popular', label: 'Plus populaires' }
  ];

  return (
    <div className="bg-card border border-border rounded-lg p-4 mb-6">
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
        {/* Left Section: Search and Filter Toggle */}
        <div className="flex flex-col sm:flex-row gap-4 flex-1">
          <div className="flex-1 max-w-md">
            <Input
              type="search"
              placeholder="Rechercher des produits..."
              value={searchTerm}
              onChange={(e) => onSearchChange(e?.target?.value)}
              className="w-full"
            />
          </div>
          
          <Button
            variant="outline"
            onClick={onToggleFilters}
            iconName="Filter"
            iconPosition="left"
            iconSize={16}
            className="lg:hidden"
          >
            Filtres
          </Button>
        </div>

        {/* Right Section: Results Count and Sort */}
        <div className="flex flex-col sm:flex-row sm:items-center gap-4">
          {/* Results Count */}
          <div className="text-sm text-muted-foreground whitespace-nowrap">
            {resultsCount === totalCount ? (
              <span>{totalCount} produit{totalCount !== 1 ? 's' : ''}</span>
            ) : (
              <span>
                {resultsCount} sur {totalCount} produit{totalCount !== 1 ? 's' : ''}
              </span>
            )}
          </div>

          {/* Sort Dropdown */}
          <div className="min-w-[200px]">
            <Select
              options={sortOptions}
              value={sortBy}
              onChange={onSortChange}
              placeholder="Trier par..."
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchAndSort;