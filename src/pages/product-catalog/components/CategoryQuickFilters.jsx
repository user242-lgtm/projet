import React from 'react';
import Icon from '../../../components/AppIcon';

const CategoryQuickFilters = ({ selectedCategories, onCategoryToggle }) => {
  const quickCategories = [
    { 
      value: 'electrical', 
      label: 'Électrique', 
      icon: 'Zap',
      color: 'bg-yellow-100 text-yellow-800 border-yellow-200'
    },
    { 
      value: 'construction', 
      label: 'Construction', 
      icon: 'Hammer',
      color: 'bg-orange-100 text-orange-800 border-orange-200'
    },
    { 
      value: 'plumbing', 
      label: 'Plomberie', 
      icon: 'Droplets',
      color: 'bg-blue-100 text-blue-800 border-blue-200'
    },
    { 
      value: 'maintenance', 
      label: 'Entretien', 
      icon: 'Wrench',
      color: 'bg-green-100 text-green-800 border-green-200'
    },
    { 
      value: 'lighting', 
      label: 'Éclairage', 
      icon: 'Lightbulb',
      color: 'bg-purple-100 text-purple-800 border-purple-200'
    },
    { 
      value: 'security', 
      label: 'Sécurité', 
      icon: 'Shield',
      color: 'bg-red-100 text-red-800 border-red-200'
    }
  ];

  return (
    <div className="mb-6">
      <h3 className="text-sm font-medium text-foreground mb-3">Filtres rapides</h3>
      <div className="flex flex-wrap gap-2">
        {quickCategories?.map((category) => {
          const isSelected = selectedCategories?.includes(category?.value);
          return (
            <button
              key={category?.value}
              onClick={() => onCategoryToggle(category?.value)}
              className={`
                flex items-center space-x-2 px-3 py-2 rounded-full text-sm font-medium
                border transition-all duration-200 hover:scale-105
                ${isSelected 
                  ? `${category?.color} shadow-sm` 
                  : 'bg-muted text-muted-foreground border-border hover:bg-muted/80'
                }
              `}
            >
              <Icon name={category?.icon} size={14} />
              <span>{category?.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryQuickFilters;