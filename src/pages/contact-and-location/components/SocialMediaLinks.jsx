import React from 'react';
import Icon from '../../../components/AppIcon';

const SocialMediaLinks = () => {
  const socialLinks = [
    {
      name: "Facebook",
      icon: "Facebook",
      url: "https://facebook.com/electronique-materiel",
      description: "Suivez nos dernières actualités et promotions",
      followers: "2,5K abonnés"
    },
    {
      name: "WhatsApp Business",
      icon: "MessageCircle",
      url: "https://wa.me/237690613636",
      description: "Contact direct pour vos questions urgentes",
      followers: "Support 24/7"
    },
    {
      name: "Instagram",
      icon: "Instagram", 
      url: "https://instagram.com/electronique_materiel",
      description: "Découvrez nos produits en images",
      followers: "1,8K abonnés"
    },
    {
      name: "YouTube",
      icon: "Youtube",
      url: "https://youtube.com/@electronique-materiel",
      description: "Tutoriels et guides d\'installation",
      followers: "950 abonnés"
    }
  ];

  const emergencyContacts = [
    {
      title: "Service Après-Vente",
      phone: "+237 690613636",
      hours: "Lun-Ven: 08:00-17:00",
      icon: "Wrench"
    },
    {
      title: "Urgences Techniques",
      phone: "+237 6690613636", 
      hours: "24h/24 - 7j/7",
      icon: "AlertCircle"
    }
  ];

  return (
    <div className="space-y-8">
      {/* Social Media Section */}
      <div className="bg-card rounded-lg border border-border p-8 shadow-sm">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Suivez-nous sur les Réseaux Sociaux
          </h2>
          <p className="text-muted-foreground">
            Restez connectés pour les dernières nouveautés et offres spéciales.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {socialLinks?.map((social, index) => (
            <a
              key={index}
              href={social?.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group p-4 bg-muted/30 rounded-lg border border-border hover:border-primary/30 hover:bg-primary/5 transition-all duration-200"
            >
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center group-hover:bg-primary/20 transition-colors duration-200">
                  <Icon name={social?.icon} size={24} className="text-primary" />
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors duration-200">
                    {social?.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                    {social?.description}
                  </p>
                  <p className="text-xs text-primary font-medium mt-2">
                    {social?.followers}
                  </p>
                </div>
                <Icon 
                  name="ExternalLink" 
                  size={16} 
                  className="text-muted-foreground group-hover:text-primary transition-colors duration-200" 
                />
              </div>
            </a>
          ))}
        </div>
      </div>
      {/* Emergency Contacts Section */}
      <div className="bg-card rounded-lg border border-border p-8 shadow-sm">
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-foreground mb-2">
            Contacts d'Urgence
          </h2>
          <p className="text-muted-foreground">
            Pour vos besoins urgents et le service après-vente.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {emergencyContacts?.map((contact, index) => (
            <div key={index} className="p-6 bg-error/5 border border-error/20 rounded-lg">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-12 h-12 bg-error/10 rounded-lg flex items-center justify-center">
                  <Icon name={contact?.icon} size={24} className="text-error" />
                </div>
                <div>
                  <h3 className="font-semibold text-foreground mb-2">
                    {contact?.title}
                  </h3>
                  <div className="space-y-1">
                    <p className="text-foreground font-medium flex items-center">
                      <Icon name="Phone" size={16} className="mr-2 text-error" />
                      {contact?.phone}
                    </p>
                    <p className="text-sm text-muted-foreground flex items-center">
                      <Icon name="Clock" size={16} className="mr-2 text-muted-foreground" />
                      {contact?.hours}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 p-4 bg-warning/10 border border-warning/20 rounded-lg">
          <div className="flex items-start space-x-3">
            <Icon name="AlertTriangle" size={20} className="text-warning mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-medium text-warning mb-1">
                Note Importante
              </h4>
              <p className="text-warning/80 text-sm">
                Pour les urgences techniques en dehors des heures d'ouverture, des frais supplémentaires peuvent s'appliquer. Contactez-nous d'abord par WhatsApp pour une évaluation rapide.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SocialMediaLinks;