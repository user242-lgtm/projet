import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const TrustSignals = () => {
  const testimonials = [
  {
    id: 1,
    name: "Marie Dubois",
    role: "Propriétaire d\'entreprise",
    avatar: "https://images.unsplash.com/photo-1686907455009-e5aff59a55d1",
    avatarAlt: "Portrait professionnel de femme souriante aux cheveux bruns en tailleur bleu marine",
    content: "Service excellent ! J\'ai trouvé tous les équipements électriques pour mon bureau. Livraison rapide et produits de qualité.",
    rating: 5,
    date: "Octobre 2024"
  },
  {
    id: 2,
    name: "Jean-Claude Mbeki",
    role: "Électricien",
    avatar: "https://images.unsplash.com/photo-1674108155857-6f6cc224cc08",
    avatarAlt: "Portrait d\'homme professionnel africain souriant en chemise blanche sur fond neutre",
    content: "En tant qu'électricien, je recommande vivement ce magasin. Produits professionnels et prix compétitifs.",
    rating: 5,
    date: "Septembre 2024"
  },
  {
    id: 3,
    name: "Sophie Kamara",
    role: "Architecte",
    avatar: "https://images.unsplash.com/photo-1620280518494-2b2a293b3af0",
    avatarAlt: "Portrait de femme professionnelle aux cheveux longs avec sourire confiant en veste noire",
    content: "Parfait pour mes projets de construction. Large choix d\'outils et conseils techniques très utiles.",
    rating: 5,
    date: "Octobre 2024"
  }];


  const certifications = [
  {
    id: 1,
    name: "Certification Qualité",
    description: "Produits certifiés conformes aux normes internationales",
    icon: "Award",
    color: "text-success"
  },
  {
    id: 2,
    name: "Garantie Étendue",
    description: "Garantie jusqu\'à 2 ans sur tous nos produits",
    icon: "Shield",
    color: "text-primary"
  },
  {
    id: 3,
    name: "Support Local",
    description: "Équipe technique disponible 6j/7",
    icon: "Headphones",
    color: "text-accent"
  },
  {
    id: 4,
    name: "Livraison Sécurisée",
    description: "Transport sécurisé dans toute la région",
    icon: "Truck",
    color: "text-warning"
  }];


  const renderStars = (rating) => {
    return Array.from({ length: 5 }, (_, index) =>
    <Icon
      key={index}
      name="Star"
      size={16}
      className={`${index < rating ? 'text-warning fill-current' : 'text-muted-foreground'}`} />

    );
  };

  return (
    <section className="mb-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-bold font-heading text-foreground mb-4">
          Pourquoi Nous Choisir ?
        </h2>
        <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
          La confiance de nos clients et notre engagement qualité font notre réputation
        </p>
      </div>
      {/* Certifications Grid */}
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {certifications?.map((cert) =>
        <div
          key={cert?.id}
          className="bg-card border border-border rounded-xl p-6 text-center hover:shadow-md transition-shadow duration-300">

            <div className={`inline-flex items-center justify-center w-12 h-12 rounded-full bg-muted mb-4`}>
              <Icon name={cert?.icon} size={24} className={cert?.color} />
            </div>
            <h3 className="font-semibold font-heading text-foreground mb-2">
              {cert?.name}
            </h3>
            <p className="text-sm text-muted-foreground font-body leading-relaxed">
              {cert?.description}
            </p>
          </div>
        )}
      </div>
      {/* Testimonials */}
      <div className="bg-muted/30 rounded-2xl p-8">
        <div className="text-center mb-8">
          <h3 className="text-2xl font-bold font-heading text-foreground mb-2">
            Témoignages Clients
          </h3>
          <p className="text-muted-foreground font-body">
            Ce que disent nos clients satisfaits
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials?.map((testimonial) =>
          <div
            key={testimonial?.id}
            className="bg-card border border-border rounded-xl p-6 hover:shadow-md transition-shadow duration-300">

              {/* Rating */}
              <div className="flex items-center space-x-1 mb-4">
                {renderStars(testimonial?.rating)}
              </div>

              {/* Content */}
              <blockquote className="text-foreground font-body mb-6 leading-relaxed">
                "{testimonial?.content}"
              </blockquote>

              {/* Author */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full overflow-hidden bg-muted">
                  <Image
                  src={testimonial?.avatar}
                  alt={testimonial?.avatarAlt}
                  className="w-full h-full object-cover" />

                </div>
                <div>
                  <div className="font-semibold font-heading text-foreground">
                    {testimonial?.name}
                  </div>
                  <div className="text-sm text-muted-foreground font-caption">
                    {testimonial?.role}
                  </div>
                  <div className="text-xs text-muted-foreground font-caption">
                    {testimonial?.date}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>);

};

export default TrustSignals;