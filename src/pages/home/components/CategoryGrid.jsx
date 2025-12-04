import React from 'react';
import Icon from '../../../components/AppIcon';
import Image from '../../../components/AppImage';

const CategoryGrid = () => {
  const categories = [
  {
    id: 1,
    name: "Accessoires Électriques",
    description: "eclairage, alimentation, câblage et plus",
    image: "https://supercatena-97.fr/uploads/media/images/cms/medias/thumb_/cms/medias/65d5fa7a6f52a_images_large.jpeg",
    imageAlt: "image de luminaires suspendus modernes dans un intérieur contemporain avec câblage visible",
    icon: "Zap",
    priceRange: "500 - 5 000 XAF",
    itemCount: "150+ articles",
    path: "/product-catalog?category=electrical"
  },
  {
    id: 2,
    name: "Outils de Construction",
    description: "Perceuses, marteaux, tournevis professionnels et plus...",
    image: "https://www.shutterstock.com/image-vector/construction-tool-pattern-repair-background-260nw-2536552649.jpg",
    imageAlt: "Assortiment d\'outils de construction professionnels disposés sur établi en bois incluant perceuse et marteaux",
    icon: "Hammer",
    priceRange: "2 000 - 25 000 XAF",
    itemCount: "80+ outils",
    path: "/product-catalog?category=tools"
  },
  {
    id: 3,
    name: "Plomberie",
    description: "Tuyaux, raccords, robinets et équipements et plus...",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTZFzPjaK9WTZpWqJGeZ_qCG_HFHwECcd8ggA&s",
    imageAlt: "Équipements de plomberie modernes avec tuyaux en cuivre et raccords métalliques sur surface blanche",
    icon: "Wrench",
    priceRange: "800 - 15 000 XAF",
    itemCount: "120+ produits",
    path: "/product-catalog?category=plumbing"
  },
  {
    id: 4,
    name: "Entretien Maison",
    description: "Produits de nettoyage et maintenance",
    image: "data:image/jpeg;base64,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",
    imageAlt: "Produits d\'entretien ménager colorés arrangés sur étagère blanche avec sprays et détergents",
    icon: "Home",
    priceRange: "300 - 8 000 XAF",
    itemCount: "90+ articles",
    path: "/product-catalog?category=maintenance"
  }];


  const handleCategoryClick = (path) => {
    window.location.href = path;
  };

  return (
    <section className="mb-16">
      <div className="text-center mb-12">
        <h2 className="text-3xl lg:text-4xl font-bold font-heading text-foreground mb-4">
          Nos Catégories
        </h2>
        <p className="text-lg text-muted-foreground font-body max-w-2xl mx-auto">
          Explorez notre sélection complète d'équipements électroniques et d'outils pour tous vos projets
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {categories?.map((category) =>
        <div
          key={category?.id}
          onClick={() => handleCategoryClick(category?.path)}
          className="group bg-card border border-border rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer hover:border-primary/20">

            {/* Image */}
            <div className="relative aspect-[4/3] overflow-hidden">
              <Image
              src={category?.image}
              alt={category?.imageAlt}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />

              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              
              {/* Icon Overlay */}
              <div className="absolute top-4 right-4 w-10 h-10 bg-primary/90 backdrop-blur-sm rounded-lg flex items-center justify-center">
                <Icon name={category?.icon} size={20} className="text-primary-foreground" />
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <h3 className="text-xl font-semibold font-heading text-foreground mb-2 group-hover:text-primary transition-colors duration-200">
                {category?.name}
              </h3>
              <p className="text-muted-foreground font-body text-sm mb-4 leading-relaxed">
                {category?.description}
              </p>
              
              {/* Stats */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground font-caption">Prix:</span>
                  <span className="font-semibold text-accent font-mono">{category?.priceRange}</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground font-caption">Stock:</span>
                  <span className="font-medium text-foreground font-body">{category?.itemCount}</span>
                </div>
              </div>

              {/* CTA */}
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-primary font-body">Voir la catégorie</span>
                  <Icon name="ArrowRight" size={16} className="text-primary group-hover:translate-x-1 transition-transform duration-200" />
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>);

};

export default CategoryGrid;