import React from 'react';
import Icon from '../../../components/AppIcon';

const RequirementsSection = () => {
  const requirements = [
    {
      icon: "User",
      title: "Âge Minimum",
      description: "Avoir au moins 18 ans avec une pièce d\'identité valide",
      color: "text-primary"
    },
    {
      icon: "Car",
      title: "Véhicule Personnel",
      description: "Posséder un véhicule en bon état (moto, voiture, camionnette ou camion)",
      color: "text-accent"
    },
    {
      icon: "FileText",
      title: "Permis de Conduire",
      description: "Permis de conduire valide correspondant au type de véhicule",
      color: "text-success"
    },
    {
      icon: "Shield",
      title: "Assurance Véhicule",
      description: "Assurance véhicule à jour couvrant l\'activité commerciale",
      color: "text-warning"
    },
    {
      icon: "Smartphone",
      title: "Téléphone Mobile",
      description: "Smartphone Android ou iOS pour utiliser l\'application livreur",
      color: "text-primary"
    },
    {
      icon: "MapPin",
      title: "Connaissance Locale",
      description: "Bonne connaissance des quartiers de votre ville de service",
      color: "text-accent"
    }
  ];

  return (
    <div className="bg-card rounded-lg border border-border p-6 mb-8">
      <div className="flex items-center space-x-3 mb-6">
        <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-warning/10">
          <Icon name="AlertCircle" size={20} className="text-warning" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-foreground">Conditions Requises</h3>
          <p className="text-sm text-muted-foreground">Vérifiez que vous remplissez tous les critères</p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {requirements?.map((requirement, index) => (
          <div
            key={index}
            className="flex items-start space-x-3 p-4 rounded-lg bg-muted/50 hover:bg-muted transition-colors duration-200"
          >
            <div className={`flex items-center justify-center w-8 h-8 rounded-lg bg-background ${requirement?.color}`}>
              <Icon name={requirement?.icon} size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="font-medium text-foreground text-sm mb-1">
                {requirement?.title}
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {requirement?.description}
              </p>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-6 p-4 rounded-lg bg-primary/5 border border-primary/20">
        <div className="flex items-start space-x-3">
          <Icon name="Info" size={16} className="text-primary mt-0.5 flex-shrink-0" />
          <div>
            <p className="text-sm text-foreground">
              <span className="font-medium">Important :</span> Tous ces documents devront être fournis lors de la validation de votre dossier. Assurez-vous de les avoir en votre possession avant de soumettre votre candidature.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RequirementsSection;