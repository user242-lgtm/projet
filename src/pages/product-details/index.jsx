import React, { useState, useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../../components/ui/Header';
import ProductBreadcrumb from './components/ProductBreadcrumb';
import ProductImageGallery from './components/ProductImageGallery';
import ProductInfo from './components/ProductInfo';
import AddToCartSection from './components/AddToCartSection';
import RelatedProducts from './components/RelatedProducts';
import CustomerReviews from './components/CustomerReviews';
import Icon from '../../components/AppIcon';

const ProductDetails = () => {
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const location = useLocation();

  // Mock product data
  const mockProducts = [
  {
    id: 1,
    name: "Jeu de clés à douilles 46 pièces",
    sku: "SKU-CLD-046",
    category: "Outils manuels",
    price: 25500,
    originalPrice: 32000,
    stock: 15,
    description: `Jeu complet de clés à douilles professionnelles de 46 pièces, idéal pour tous vos travaux de mécanique et de bricolage. Fabriqué en acier chrome-vanadium haute résistance avec finition chromée pour une durabilité exceptionnelle.\n\nCe set comprend des douilles de 8mm à 32mm, des rallonges, un cliquet réversible et tous les accessoires nécessaires pour vos réparations automobiles et travaux de maintenance. Livré dans une mallette de rangement robuste pour un transport et un stockage faciles.`,
    features: [
    "Acier chrome-vanadium haute résistance",
    "Finition chromée anti-corrosion",
    "Cliquet réversible 72 dents",
    "Douilles de 8mm à 32mm incluses",
    "Mallette de rangement incluse",
    "Garantie professionnelle 1 an"],

    specifications: {
      "Matériau": "Acier chrome-vanadium",
      "Nombre de pièces": "46",
      "Taille des douilles": "8-32mm",
      "Type de cliquet": "Réversible 72 dents",
      "Finition": "Chromée",
      "Poids": "2.8 kg"
    },
    tags: ["Professionnel", "Mécanique", "Automobile", "Garantie"],
    images: [
    {
      url: "https://images.unsplash.com/photo-1677144198138-c4e72e36d375",
      alt: "Jeu complet de clés à douilles professionnelles 46 pièces dans mallette de rangement"
    },
    {
      url: "https://images.unsplash.com/photo-1731910549709-bfaffd5e73d9",
      alt: "Vue détaillée des douilles et clés organisées dans la mallette"
    },
    {
      url: "https://images.unsplash.com/photo-1610847575605-989e71100be5",
      alt: "Cliquet réversible et rallonges du jeu de clés à douilles"
    }],

    variants: [
    { name: "Standard", priceModifier: 0 },
    { name: "Avec clés plates", priceModifier: 8500 },
    { name: "Kit complet pro", priceModifier: 15000 }]

  },
  {
    id: 2,
    name: "Perceuse électrique 18V",
    sku: "SKU-PER-18V",
    category: "Outils électriques",
    price: 45000,
    originalPrice: 52000,
    stock: 8,
    description: `Perceuse électrique sans fil 18V haute performance avec batterie lithium-ion longue durée. Parfaite pour percer le bois, le métal et la maçonnerie légère. Moteur brushless pour une efficacité énergétique optimale et une durée de vie prolongée.\n\nÉquipée d'un mandrin auto-serrant 13mm, de 2 vitesses mécaniques et d'un éclairage LED intégré. Livrée avec 2 batteries, chargeur rapide et coffret de transport.`,
    features: [
    "Moteur brushless haute efficacité",
    "2 batteries lithium-ion 18V 2.0Ah",
    "Mandrin auto-serrant 13mm",
    "2 vitesses mécaniques",
    "Éclairage LED intégré",
    "Chargeur rapide 1 heure"],

    specifications: {
      "Tension": "18V",
      "Type de batterie": "Lithium-ion 2.0Ah",
      "Mandrin": "Auto-serrant 13mm",
      "Vitesses": "2 vitesses (0-450/0-1500 tr/min)",
      "Couple max": "50 Nm",
      "Poids": "1.8 kg"
    },
    tags: ["Sans fil", "Professionnel", "LED", "Batteries incluses"],
    images: [
    {
      url: "https://images.unsplash.com/photo-1595266283505-10e7e54fb99a",
      alt: "Perceuse électrique sans fil 18V jaune et noire avec batterie lithium-ion"
    }],

    variants: [
    { name: "Kit de base", priceModifier: 0 },
    { name: "Kit avec forets", priceModifier: 12000 }]

  }];


  useEffect(() => {
    // Simulate loading and get product ID from URL params
    const urlParams = new URLSearchParams(location.search);
    const productId = parseInt(urlParams?.get('id')) || 1;

    setTimeout(() => {
      const foundProduct = mockProducts?.find((p) => p?.id === productId) || mockProducts?.[0];
      setProduct(foundProduct);
      setLoading(false);
    }, 800);
  }, [location?.search]);

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="animate-pulse space-y-8">
            <div className="h-4 bg-muted rounded w-1/3"></div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="aspect-square bg-muted rounded-lg"></div>
              <div className="space-y-4">
                <div className="h-8 bg-muted rounded w-3/4"></div>
                <div className="h-4 bg-muted rounded w-1/2"></div>
                <div className="h-6 bg-muted rounded w-1/3"></div>
                <div className="space-y-2">
                  <div className="h-4 bg-muted rounded"></div>
                  <div className="h-4 bg-muted rounded"></div>
                  <div className="h-4 bg-muted rounded w-2/3"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>);

  }

  if (!product) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-8">
          <div className="text-center space-y-4">
            <Icon name="AlertCircle" size={48} className="text-muted-foreground mx-auto" />
            <h1 className="text-2xl font-bold text-foreground">Produit non trouvé</h1>
            <p className="text-muted-foreground">
              Le produit que vous recherchez n'existe pas ou n'est plus disponible.
            </p>
            <button
              onClick={() => window.location.href = '/product-catalog'}
              className="inline-flex items-center space-x-2 px-4 py-2 bg-primary text-primary-foreground rounded-lg hover:bg-primary/90 transition-colors duration-200">

              <Icon name="ArrowLeft" size={16} />
              <span>Retour au catalogue</span>
            </button>
          </div>
        </div>
      </div>);

  }

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 space-y-12">
        {/* Breadcrumb Navigation */}
        <ProductBreadcrumb product={product} />

        {/* Product Main Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Product Images - Takes 2 columns on large screens */}
          <div className="lg:col-span-2">
            <ProductImageGallery product={product} />
          </div>

          {/* Product Info & Add to Cart - Takes 1 column */}
          <div className="space-y-8">
            <ProductInfo product={product} />
            <AddToCartSection product={product} />
          </div>
        </div>

        {/* Customer Reviews Section */}
        <section>
          <CustomerReviews productId={product?.id} />
        </section>

        {/* Related Products Section */}
        <section>
          <RelatedProducts currentProductId={product?.id} />
        </section>

        {/* Back to Catalog */}
        <div className="text-center pt-8 border-t border-border">
          <button
            onClick={() => window.location.href = '/product-catalog'}
            className="inline-flex items-center space-x-2 px-6 py-3 bg-secondary text-secondary-foreground rounded-lg hover:bg-secondary/90 transition-colors duration-200">

            <Icon name="ArrowLeft" size={16} />
            <span>Retour au catalogue</span>
          </button>
        </div>
      </main>
      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center text-muted-foreground">
            <p>&copy; {new Date()?.getFullYear()} Genie-Électrique - Matériel & Équipements. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>);

};

export default ProductDetails;