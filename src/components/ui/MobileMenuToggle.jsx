import React from 'react';
import Icon from '../AppIcon';

const MobileMenuToggle = ({ isOpen, onToggle }) => {
  return (
    <button
      onClick={onToggle}
      className="p-2 rounded-md hover:bg-muted transition-colors duration-200 md:hidden"
      aria-label={isOpen ? "Fermer le menu" : "Ouvrir le menu"}
      aria-expanded={isOpen}
    >
      <Icon 
        name={isOpen ? "X" : "Menu"} 
        size={24} 
        className="text-foreground" 
      />
    </button>
  );
};

export default MobileMenuToggle;