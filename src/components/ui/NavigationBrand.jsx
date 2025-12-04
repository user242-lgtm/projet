import React from 'react';
import Icon from '../AppIcon';

const NavigationBrand = ({ onNavigate }) => {
  const handleHomeClick = () => {
    if (onNavigate) onNavigate();
    window.location.href = '/home';
  };

  return (
    <button
      onClick={handleHomeClick}
      className="flex items-center space-x-3 hover:opacity-80 transition-opacity duration-200"
      title="Retour à l'accueil"
    >
      {/* Logo Icon */}
      <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary text-primary-foreground">
        <Icon name="Zap" size={24} />
      </div>
      
      {/* Brand Text */}
      <div className="hidden sm:block">
        <h1 className="text-xl font-bold font-heading text-primary leading-tight">
          Geni-Électrique
        </h1>
        <p className="text-xs font-caption text-muted-foreground leading-none">
          Matériel & Équipements
        </p>
      </div>
    </button>
  );
};

export default NavigationBrand;