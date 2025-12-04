import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const EmptyCart = () => {
  const handleContinueShopping = () => {
    window.location.href = '/product-catalog';
  };

  return (
    <div className="flex flex-col items-center justify-center py-16 px-4">
      <div className="text-center max-w-md">
        {/* Empty Cart Icon */}
        <div className="w-24 h-24 mx-auto mb-6 bg-muted rounded-full flex items-center justify-center">
          <Icon name="ShoppingCart" size={48} className="text-muted-foreground" />
        </div>

        {/* Empty State Message */}
        <h2 className="text-2xl font-semibold text-foreground font-heading mb-3">
          Votre panier est vide
        </h2>
        
        <p className="text-muted-foreground font-body mb-8 leading-relaxed">
          Découvrez notre large gamme de matériel électronique et d'équipements pour vos projets de construction et maintenance.
        </p>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            variant="default"
            size="lg"
            onClick={handleContinueShopping}
            iconName="Package"
            iconPosition="left"
            fullWidth
          >
            Voir nos Produits
          </Button>
          
          <Button
            variant="outline"
            size="default"
            onClick={() => window.location.href = '/home'}
            iconName="Home"
            iconPosition="left"
            fullWidth
          >
            Retour à l'Accueil
          </Button>
        </div>

        {/* Popular Categories */}
        <div className="mt-12 pt-8 border-t border-border">
          <h3 className="text-sm font-medium text-foreground font-heading mb-4">
            Catégories Populaires
          </h3>
          <div className="grid grid-cols-2 gap-3">
            <div className="p-3 bg-muted rounded-lg text-center">
              <Icon name="Zap" size={20} className="text-primary mx-auto mb-1" />
              <p className="text-xs text-muted-foreground font-body">Électricité</p>
            </div>
            <div className="p-3 bg-muted rounded-lg text-center">
              <Icon name="Wrench" size={20} className="text-primary mx-auto mb-1" />
              <p className="text-xs text-muted-foreground font-body">Outils</p>
            </div>
            <div className="p-3 bg-muted rounded-lg text-center">
              <Icon name="Home" size={20} className="text-primary mx-auto mb-1" />
              <p className="text-xs text-muted-foreground font-body">Maison</p>
            </div>
            <div className="p-3 bg-muted rounded-lg text-center">
              <Icon name="Settings" size={20} className="text-primary mx-auto mb-1" />
              <p className="text-xs text-muted-foreground font-body">Équipements</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EmptyCart;