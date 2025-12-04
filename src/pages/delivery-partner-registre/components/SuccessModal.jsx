import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const SuccessModal = ({ isOpen, onClose, partnerData }) => {
  if (!isOpen) return null;

  const handleContactSupport = () => {
    window.location.href = '/contact-and-location';
  };

  const handleGoHome = () => {
    window.location.href = '/home';
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50">
      <div className="bg-card rounded-lg shadow-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          {/* Success Icon */}
          <div className="flex justify-center mb-6">
            <div className="flex items-center justify-center w-16 h-16 rounded-full bg-success/10">
              <Icon name="CheckCircle" size={32} className="text-success" />
            </div>
          </div>

          {/* Success Message */}
          <div className="text-center mb-6">
            <h2 className="text-2xl font-bold text-foreground mb-3">
              Inscription Réussie !
            </h2>
            <p className="text-muted-foreground mb-4">
              Félicitations {partnerData?.fullName} ! Votre demande d'inscription comme partenaire livreur a été soumise avec succès.
            </p>
          </div>

          {/* Registration Details */}
          <div className="bg-muted rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-foreground mb-3 flex items-center">
              <Icon name="FileText" size={16} className="mr-2" />
              Détails de votre inscription
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Nom :</span>
                <span className="font-medium text-foreground">{partnerData?.fullName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Téléphone :</span>
                <span className="font-medium text-foreground">{partnerData?.phoneNumber}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Ville :</span>
                <span className="font-medium text-foreground capitalize">{partnerData?.city}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Véhicule :</span>
                <span className="font-medium text-foreground capitalize">{partnerData?.vehicleType}</span>
              </div>
            </div>
          </div>

          {/* Next Steps */}
          <div className="bg-primary/5 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-primary mb-3 flex items-center">
              <Icon name="Info" size={16} className="mr-2" />
              Prochaines Étapes
            </h3>
            <ul className="space-y-2 text-sm text-foreground">
              <li className="flex items-start">
                <Icon name="Clock" size={14} className="mr-2 mt-0.5 text-primary flex-shrink-0" />
                <span>Notre équipe examinera votre dossier sous 24-48 heures</span>
              </li>
              <li className="flex items-start">
                <Icon name="Phone" size={14} className="mr-2 mt-0.5 text-primary flex-shrink-0" />
                <span>Vous recevrez un appel de confirmation sur votre numéro</span>
              </li>
              <li className="flex items-start">
                <Icon name="BookOpen" size={14} className="mr-2 mt-0.5 text-primary flex-shrink-0" />
                <span>Formation et orientation seront programmées après validation</span>
              </li>
              <li className="flex items-start">
                <Icon name="Smartphone" size={14} className="mr-2 mt-0.5 text-primary flex-shrink-0" />
                <span>Accès à l'application livreur sera fourni après formation</span>
              </li>
            </ul>
          </div>

          {/* Contact Information */}
          <div className="bg-accent/5 rounded-lg p-4 mb-6">
            <h3 className="font-semibold text-accent mb-3 flex items-center">
              <Icon name="Headphones" size={16} className="mr-2" />
              Besoin d'Aide ?
            </h3>
            <div className="space-y-2 text-sm">
              <div className="flex items-center text-foreground">
                <Icon name="Phone" size={14} className="mr-2 text-accent" />
                <span>+237 690612323</span>
              </div>
              <div className="flex items-center text-foreground">
                <Icon name="Mail" size={14} className="mr-2 text-accent" />
                <span>partenaires@electronique.cm</span>
              </div>
              <div className="flex items-center text-foreground">
                <Icon name="Clock" size={14} className="mr-2 text-accent" />
                <span>Lundi - Vendredi : 8h00 - 18h00</span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              variant="outline"
              onClick={handleContactSupport}
              iconName="MessageCircle"
              iconPosition="left"
              className="flex-1"
            >
              Nous Contacter
            </Button>
            <Button
              variant="default"
              onClick={handleGoHome}
              iconName="Home"
              iconPosition="left"
              className="flex-1"
            >
              Retour Accueil
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SuccessModal;