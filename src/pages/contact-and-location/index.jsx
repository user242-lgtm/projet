import React from 'react';
import Header from '../../components/ui/Header';
import ContactForm from './components/ContactForm';
import StoreInformation from './components/StoreInformation';
import LocationMap from './components/LocationMap';
import SocialMediaLinks from './components/SocialMediaLinks';

const ContactAndLocation = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="w-full">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-primary/5 via-background to-accent/5 py-16">
          <div className="max-w-7xl mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto">
              <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
                Contactez-Nous
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed">
                Nous sommes là pour vous accompagner dans tous vos projets électroniques et de matériel. 
                Trouvez-nous facilement et découvrez nos services de livraison.
              </p>
            </div>
          </div>
        </section>

        {/* Main Content */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-6">
            {/* Contact Information and Form */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
              <StoreInformation />
              <ContactForm />
            </div>

            {/* Location Map */}
            <div className="mb-16">
              <LocationMap />
            </div>

            {/* Social Media and Emergency Contacts */}
            <SocialMediaLinks />
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-primary text-primary-foreground py-12">
          <div className="max-w-7xl mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div>
                <h3 className="text-lg font-semibold mb-4">Électronique</h3>
                <p className="text-primary-foreground/80 text-sm leading-relaxed">
                  Votre partenaire de confiance pour tous vos besoins en matériel électronique, 
                  équipements de construction et fournitures techniques.
                </p>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Liens Rapides</h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a href="/home" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200">
                      Accueil
                    </a>
                  </li>
                  <li>
                    <a href="/product-catalog" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200">
                      Catalogue Produits
                    </a>
                  </li>
                  <li>
                    <a href="/shopping-cart" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200">
                      Panier
                    </a>
                  </li>
                  <li>
                    <a href="/delivery-partner-registration" className="text-primary-foreground/80 hover:text-primary-foreground transition-colors duration-200">
                      Devenir Livreur
                    </a>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-lg font-semibold mb-4">Contact Rapide</h3>
                <div className="space-y-2 text-sm text-primary-foreground/80">
                  <p>📍  Avenue de l'Indépendance, Yaoundé</p>
                  <p>📞 +237 670774601</p>
                  <p>✉️ gidaschakounte@gmail.com</p>
                </div>
              </div>
            </div>
            
            <div className="border-t border-primary-foreground/20 mt-8 pt-8 text-center">
              <p className="text-primary-foreground/60 text-sm">
                © {new Date()?.getFullYear()} Genie-Électrique - Matériel & Équipements. Tous droits réservés.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
};

export default ContactAndLocation;