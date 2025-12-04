import React from 'react';
import Icon from '../../../components/AppIcon';

const ContactInfo = () => {
  const contactDetails = {
    phone: "+237 6 90613636",
    email: "gidastchakounte@gmail.com",
    address: "237 Yaoundé , Cameroun",
    hours: {
      weekdays: "Lundi - Vendredi: 8h00 - 18h00",
      saturday: "Samedi: 8h00 - 16h00",
      sunday: "Dimanche: Fermé"
    }
  };

  const quickActions = [
    {
      id: 1,
      title: "Appelez-nous",
      description: "Support téléphonique direct",
      icon: "Phone",
      action: () => window.open(`tel:${contactDetails?.phone}`, '_self'),
      color: "text-success"
    },
    {
      id: 2,
      title: "Envoyez un Email",
      description: "Réponse sous 24h",
      icon: "Mail",
      action: () => window.open(`mailto:${contactDetails?.email}`, '_self'),
      color: "text-primary"
    },
    {
      id: 3,
      title: "Visitez le Magasin",
      description: "Voir notre localisation",
      icon: "MapPin",
      action: () => window.location.href = '/contact-and-location',
      color: "text-accent"
    }
  ];

  const currentYear = new Date()?.getFullYear();

  return (
    <section className="bg-muted/30 rounded-2xl p-8 lg:p-12">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Contact Information */}
        <div className="space-y-8">
          <div>
            <h3 className="text-2xl font-bold font-heading text-foreground mb-4">
              Contactez-Nous
            </h3>
            <p className="text-muted-foreground font-body leading-relaxed">
              Notre équipe est là pour vous accompagner dans tous vos projets électroniques et de construction.
            </p>
          </div>

          {/* Contact Details */}
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Icon name="Phone" size={20} className="text-primary" />
              </div>
              <div>
                <div className="font-semibold font-heading text-foreground">Téléphone</div>
                <div className="text-muted-foreground font-mono">{contactDetails?.phone}</div>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Icon name="Mail" size={20} className="text-primary" />
              </div>
              <div>
                <div className="font-semibold font-heading text-foreground">Email</div>
                <div className="text-muted-foreground font-mono">{contactDetails?.email}</div>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                <Icon name="MapPin" size={20} className="text-primary" />
              </div>
              <div>
                <div className="font-semibold font-heading text-foreground">Adresse</div>
                <div className="text-muted-foreground font-body">{contactDetails?.address}</div>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h4 className="font-semibold font-heading text-foreground mb-4 flex items-center">
              <Icon name="Clock" size={20} className="mr-2 text-primary" />
              Horaires d'Ouverture
            </h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground font-body">Lundi - Vendredi</span>
                <span className="font-medium text-foreground font-mono">8h00 - 18h00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground font-body">Samedi</span>
                <span className="font-medium text-foreground font-mono">8h00 - 16h00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground font-body">Dimanche</span>
                <span className="font-medium text-error font-mono">Fermé</span>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="space-y-6">
          <div>
            <h4 className="text-xl font-bold font-heading text-foreground mb-4">
              Actions Rapides
            </h4>
            <p className="text-muted-foreground font-body">
              Choisissez le moyen de contact qui vous convient le mieux
            </p>
          </div>

          <div className="space-y-4">
            {quickActions?.map((action) => (
              <button
                key={action?.id}
                onClick={action?.action}
                className="w-full bg-card border border-border rounded-xl p-6 text-left hover:shadow-md hover:border-primary/20 transition-all duration-300 group"
              >
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 bg-muted rounded-lg flex items-center justify-center group-hover:bg-primary/10 transition-colors duration-300`}>
                    <Icon name={action?.icon} size={24} className={`${action?.color} group-hover:text-primary transition-colors duration-300`} />
                  </div>
                  <div className="flex-1">
                    <h5 className="font-semibold font-heading text-foreground group-hover:text-primary transition-colors duration-300">
                      {action?.title}
                    </h5>
                    <p className="text-sm text-muted-foreground font-body">
                      {action?.description}
                    </p>
                  </div>
                  <Icon name="ArrowRight" size={20} className="text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all duration-300" />
                </div>
              </button>
            ))}
          </div>

          {/* Footer Note */}
          <div className="bg-card border border-border rounded-xl p-6 text-center">
            <div className="text-sm text-muted-foreground font-body">
              © {currentYear} Genie-Électrique - Matériel & Équipements
            </div>
            <div className="text-xs text-muted-foreground font-caption mt-1">
              Votre partenaire de confiance pour tous vos besoins électroniques
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;