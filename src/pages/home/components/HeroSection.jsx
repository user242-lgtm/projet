import React from 'react';
import Button from '../../../components/ui/Button';
import Image from '../../../components/AppImage';

const HeroSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-primary/5 to-accent/5 rounded-2xl overflow-hidden mb-12">
      <div className="grid lg:grid-cols-2 gap-8 items-center p-8 lg:p-12">
        {/* Content */}
        <div className="space-y-6">
          <div className="space-y-4">
            <h1 className="text-4xl lg:text-5xl font-bold font-heading text-foreground leading-tight">
              Votre Magasin d'Électronique de Confiance
            </h1>
            <p className="text-lg text-muted-foreground font-body leading-relaxed">
              Découvrez notre large gamme d'équipements électroniques, d'accessoires électriques et d'outils de construction. Qualité garantie et livraison rapide dans toute la région.
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button
              variant="default"
              size="lg"
              iconName="Package"
              iconPosition="left"
              onClick={() => window.location.href = '/product-catalog'}
              className="w-full sm:w-auto">

              Voir nos Produits
            </Button>
            <Button
              variant="outline"
              size="lg"
              iconName="Truck"
              iconPosition="left"
              onClick={() => window.location.href = '/delivery-partner-registration'}
              className="w-full sm:w-auto">

              Devenir Livreur
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center gap-6 pt-4">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm text-muted-foreground font-body">Livraison Rapide</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm text-muted-foreground font-body">Garantie Qualité</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-success rounded-full"></div>
              <span className="text-sm text-muted-foreground font-body">Support Local</span>
            </div>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <div className="aspect-square lg:aspect-[4/3] rounded-xl overflow-hidden bg-muted">
            <Image
              src="https://images.unsplash.com/photo-1682579401399-f65e193d6389"
              alt="Magasin d'électronique moderne avec étagères remplies d'équipements électroniques et d'outils"
              className="w-full h-full object-cover" />

          </div>
          
          {/* Floating Price Card */}
          <div className="absolute bottom-4 right-4 bg-card border border-border rounded-lg p-4 shadow-lg">
            <div className="text-xs text-muted-foreground font-caption">À partir de</div>
            <div className="text-2xl font-bold text-accent font-mono">2 500 XAF</div>
          </div>
        </div>
      </div>
    </section>);

};

export default HeroSection;