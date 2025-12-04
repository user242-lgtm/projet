import React from 'react';
import Icon from '../../../components/AppIcon';

const RegistrationHeader = () => {
  return (
    <div className="text-center mb-12">
      {/* Hero Icon */}
      <div className="flex justify-center mb-6">
        <div className="flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-lg">
          <Icon name="Truck" size={32} />
        </div>
      </div>

      {/* Main Heading */}
      <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
        Devenez Partenaire Livreur
      </h1>

      {/* Subtitle */}
      <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
        Rejoignez notre réseau de livraison et générez des revenus supplémentaires en livrant des équipements électroniques et matériels dans votre ville.
      </p>

      {/* Benefits Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="flex flex-col items-center p-4 rounded-lg bg-card border border-border">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-success/10 mb-3">
            <Icon name="DollarSign" size={24} className="text-success" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">Revenus Attractifs</h3>
          <p className="text-sm text-muted-foreground text-center">
            Gagnez jusqu'à 50 000 XAF par mois selon votre disponibilité
          </p>
        </div>

        <div className="flex flex-col items-center p-4 rounded-lg bg-card border border-border">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-primary/10 mb-3">
            <Icon name="Clock" size={24} className="text-primary" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">Horaires Flexibles</h3>
          <p className="text-sm text-muted-foreground text-center">
            Travaillez selon vos disponibilités et gérez votre emploi du temps
          </p>
        </div>

        <div className="flex flex-col items-center p-4 rounded-lg bg-card border border-border">
          <div className="flex items-center justify-center w-12 h-12 rounded-lg bg-accent/10 mb-3">
            <Icon name="Shield" size={24} className="text-accent" />
          </div>
          <h3 className="font-semibold text-foreground mb-2">Support Complet</h3>
          <p className="text-sm text-muted-foreground text-center">
            Formation, assistance technique et support client inclus
          </p>
        </div>
      </div>
    </div>
  );
};

export default RegistrationHeader;