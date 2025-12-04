import React from 'react';
import Icon from '../../../components/AppIcon';

const StoreInformation = () => {
  const storeInfo = {
    name: "Genie-Électrique - Matériel & Équipements",
    address: "237, Quartier Awae, Yaoundé, Cameroun",
    phone: "+237 670774601",
    whatsapp: "+237 690613636",
    email: "gidastchakoute@gmail.com",
    website: "www.electronique-materiel.cm"
  };

  const businessHours = [
    { day: "Lundi - Vendredi", hours: "08:00 - 18:00", isOpen: true },
    { day: "Samedi", hours: "08:00 - 16:00", isOpen: true },
    { day: "Dimanche", hours: "Fermé", isOpen: false }
  ];

  const specialNotices = [
    {
      icon: "Clock",
      title: "Horaires des Fêtes",
      description: "Horaires réduits pendant les jours fériés - Consultez notre site web"
    },
    {
      icon: "Truck",
      title: "Livraison Gratuite",
      description: "Livraison gratuite pour les commandes supérieures à 50 000 XAF"
    },
    {
      icon: "Shield",
      title: "Garantie Produits",
      description: "Garantie constructeur sur tous nos produits électroniques"
    }
  ];

  const getCurrentDay = () => {
    const days = ['Dimanche', 'Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi', 'Samedi'];
    return days?.[new Date()?.getDay()];
  };

  const isCurrentlyOpen = () => {
    const now = new Date();
    const currentHour = now?.getHours();
    const currentDay = getCurrentDay();
    
    if (currentDay === 'Dimanche') return false;
    if (currentDay === 'Samedi') return currentHour >= 8 && currentHour < 16;
    return currentHour >= 8 && currentHour < 18;
  };

  return (
    <div className="bg-card rounded-lg border border-border p-8 shadow-sm">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Informations du Magasin
        </h2>
        <p className="text-muted-foreground">
          Votre partenaire de confiance pour tous vos besoins en électronique et matériel.
        </p>
      </div>
      {/* Store Status */}
      <div className="mb-8 p-4 rounded-lg bg-muted/50">
        <div className="flex items-center space-x-3">
          <div className={`w-3 h-3 rounded-full ${isCurrentlyOpen() ? 'bg-success' : 'bg-error'}`} />
          <span className="font-medium text-foreground">
            {isCurrentlyOpen() ? 'Actuellement Ouvert' : 'Actuellement Fermé'}
          </span>
          <span className="text-sm text-muted-foreground">
            • {getCurrentDay()}
          </span>
        </div>
      </div>
      {/* Contact Information */}
      <div className="space-y-6 mb-8">
        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="MapPin" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">Adresse</h3>
            <p className="text-muted-foreground leading-relaxed">
              {storeInfo?.address}
            </p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Phone" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">Téléphone</h3>
            <p className="text-muted-foreground">{storeInfo?.phone}</p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="MessageCircle" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">WhatsApp</h3>
            <p className="text-muted-foreground">{storeInfo?.whatsapp}</p>
          </div>
        </div>

        <div className="flex items-start space-x-4">
          <div className="flex-shrink-0 w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
            <Icon name="Mail" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground mb-1">Email</h3>
            <p className="text-muted-foreground">{storeInfo?.email}</p>
          </div>
        </div>
      </div>
      {/* Business Hours */}
      <div className="mb-8">
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Clock" size={20} className="mr-2" />
          Horaires d'Ouverture
        </h3>
        <div className="space-y-3">
          {businessHours?.map((schedule, index) => (
            <div key={index} className="flex justify-between items-center py-2">
              <span className="text-foreground font-medium">{schedule?.day}</span>
              <span className={`font-medium ${schedule?.isOpen ? 'text-success' : 'text-muted-foreground'}`}>
                {schedule?.hours}
              </span>
            </div>
          ))}
        </div>
      </div>
      {/* Special Notices */}
      <div>
        <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
          <Icon name="Info" size={20} className="mr-2" />
          Informations Importantes
        </h3>
        <div className="space-y-4">
          {specialNotices?.map((notice, index) => (
            <div key={index} className="flex items-start space-x-3 p-3 bg-muted/30 rounded-lg">
              <Icon name={notice?.icon} size={18} className="text-primary mt-0.5 flex-shrink-0" />
              <div>
                <h4 className="font-medium text-foreground text-sm">{notice?.title}</h4>
                <p className="text-muted-foreground text-sm mt-1">{notice?.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default StoreInformation;