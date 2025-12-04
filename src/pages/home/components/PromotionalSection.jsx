import React from 'react';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const PromotionalSection = () => {
  const currentOffers = [
  {
    id: 1,
    title: "Offre Spéciale Électricité",
    description: "Jusqu\'à 30% de réduction sur tous les accessoires électriques",
    discount: "30%",
    validUntil: "31 Octobre 2024",
    image: "https://images.unsplash.com/photo-1637603460319-ca8db4cccb06",
    imageAlt: "Promotion sur accessoires électriques avec prises et interrupteurs modernes sur fond coloré",
    ctaText: "Profiter de l\'Offre",
    ctaLink: "/product-catalog?category=electrical&promo=true",
    bgColor: "from-accent/10 to-accent/5",
    textColor: "text-accent"
  },
  {
    id: 2,
    title: "Pack Outils Professionnel",
    description: "Achetez 3 outils, obtenez le 4ème gratuit",
    discount: "1+3",
    validUntil: "15 Novembre 2024",
    image: "https://images.unsplash.com/photo-1731694406476-f1990f94cafd",
    imageAlt: "Collection d\'outils professionnels avec perceuses et équipements sur établi de travail",
    ctaText: "Voir les Packs",
    ctaLink: "/product-catalog?category=tools&pack=true",
    bgColor: "from-primary/10 to-primary/5",
    textColor: "text-primary"
  }];


  const deliveryPartnerInfo = {
    title: "Rejoignez Notre Équipe de Livraison",
    description: "Gagnez jusqu\'à 150 000 XAF par mois en devenant partenaire livreur",
    benefits: [
    "Horaires flexibles",
    "Rémunération attractive",
    "Formation gratuite",
    "Support technique"],

    image: "https://images.unsplash.com/photo-1667476410688-19c7c0f744f1",
    imageAlt: "Livreur professionnel souriant avec casque et veste de sécurité près de son véhicule de livraison"
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date?.toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    });
  };

  return (
    <section className="mb-16 space-y-8">
      {/* Current Offers */}
      <div>
        <div className="text-center mb-8">
          <h2 className="text-3xl lg:text-4xl font-bold font-heading text-foreground mb-4">
            Offres du Moment
          </h2>
          <p className="text-lg text-muted-foreground font-body">
            Profitez de nos promotions exceptionnelles
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {currentOffers?.map((offer) =>
          <div
            key={offer?.id}
            className={`relative bg-gradient-to-br ${offer?.bgColor} rounded-2xl overflow-hidden border border-border hover:shadow-lg transition-shadow duration-300`}>

              <div className="grid md:grid-cols-2 items-center">
                {/* Content */}
                <div className="p-8 space-y-4">
                  <div className={`inline-flex items-center px-3 py-1 rounded-full bg-card border text-sm font-semibold font-caption ${offer?.textColor}`}>
                    <Icon name="Tag" size={16} className="mr-2" />
                    -{offer?.discount} OFF
                  </div>
                  
                  <h3 className="text-2xl font-bold font-heading text-foreground">
                    {offer?.title}
                  </h3>
                  
                  <p className="text-muted-foreground font-body leading-relaxed">
                    {offer?.description}
                  </p>
                  
                  <div className="flex items-center space-x-2 text-sm text-muted-foreground font-caption">
                    <Icon name="Clock" size={16} />
                    <span>Valable jusqu'au {formatDate(offer?.validUntil)}</span>
                  </div>
                  
                  <Button
                  variant="default"
                  iconName="ArrowRight"
                  iconPosition="right"
                  onClick={() => window.location.href = offer?.ctaLink}
                  className="w-full md:w-auto">

                    {offer?.ctaText}
                  </Button>
                </div>

                {/* Image */}
                <div className="aspect-[4/3] md:aspect-square">
                  <Image
                  src={offer?.image}
                  alt={offer?.imageAlt}
                  className="w-full h-full object-cover" />

                </div>
              </div>
            </div>
          )}
        </div>
      </div>
      {/* Delivery Partner CTA */}
      <div className="bg-gradient-to-r from-success/10 to-success/5 rounded-2xl overflow-hidden border border-border">
        <div className="grid lg:grid-cols-2 items-center">
          {/* Content */}
          <div className="p-8 lg:p-12 space-y-6">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-success text-success-foreground text-sm font-semibold font-caption">
              <Icon name="Truck" size={16} className="mr-2" />
              Opportunité d'Emploi
            </div>
            
            <h3 className="text-3xl font-bold font-heading text-foreground">
              {deliveryPartnerInfo?.title}
            </h3>
            
            <p className="text-lg text-muted-foreground font-body leading-relaxed">
              {deliveryPartnerInfo?.description}
            </p>
            
            {/* Benefits */}
            <div className="grid sm:grid-cols-2 gap-3">
              {deliveryPartnerInfo?.benefits?.map((benefit, index) =>
              <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-success rounded-full"></div>
                  <span className="text-sm text-foreground font-body">{benefit}</span>
                </div>
              )}
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Button
                variant="default"
                iconName="UserPlus"
                iconPosition="left"
                onClick={() => window.location.href = '/delivery-partner-registration'}
                className="w-full sm:w-auto">

                S'inscrire Maintenant
              </Button>
              <Button
                variant="outline"
                iconName="Phone"
                iconPosition="left"
                onClick={() => window.location.href = '/contact-and-location'}
                className="w-full sm:w-auto">

                Nous Contacter
              </Button>
            </div>
          </div>

          {/* Image */}
          <div className="aspect-[4/3] lg:aspect-square">
            <Image
              src={deliveryPartnerInfo?.image}
              alt={deliveryPartnerInfo?.imageAlt}
              className="w-full h-full object-cover" />

          </div>
        </div>
      </div>
    </section>);

};

export default PromotionalSection;