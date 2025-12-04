import React, { useState, useEffect, useMemo } from 'react';
import Header from '../../components/ui/Header';
import FilterPanel from './components/FilterPanel';
import SearchAndSort from './components/SearchAndSort';
import CategoryQuickFilters from './components/CategoryQuickFilters';
import ProductGrid from './components/ProductGrid';
import Icon from '../../components/AppIcon';

const ProductCatalog = () => {
  const [loading, setLoading] = useState(true);
  const [isFilterPanelOpen, setIsFilterPanelOpen] = useState(false);
  const [filters, setFilters] = useState({
    search: '',
    categories: [],
    priceRange: { min: 0, max: 50000 },
    sortBy: 'name-asc',
    inStock: false
  });

  // Mock product data
  const mockProducts = [
  {
    id: 1,
    name: "Ampoule LED E27 12W",
    description: "Ampoule LED économique, lumière blanche chaude 3000K, durée de vie 25 000 heures",
    category: "lighting",
    price: 2500,
    originalPrice: 3000,
    discount: 17,
    stock: 45,
    image: "https://images.unsplash.com/photo-1501063318003-4a1c7253b74b",
    imageAlt: "Ampoule LED blanche avec culot E27 sur fond neutre",
    isNew: false
  },
  {
    id: 2,
    name: "Perceuse électrique 750W",
    description: "Perceuse électrique professionnelle avec mandrin 13mm, vitesse variable et fonction percussion",
    category: "construction",
    price: 45000,
    stock: 12,
    image: "https://images.unsplash.com/photo-1633155570430-4352fe7b6835",
    imageAlt: "Perceuse électrique bleue avec foret installé sur établi d\'atelier",
    isNew: true
  },
  {
    id: 3,
    name: "Prise électrique double",
    description: "Prise murale double avec terre, norme française, installation encastrée",
    category: "electrical",
    price: 1800,
    stock: 78,
    image: "https://images.unsplash.com/photo-1612257911111-074bd8388f88",
    imageAlt: "Prise électrique double blanche montée sur mur avec prises de terre",
    isNew: false
  },
  {
    id: 4,
    name: "Robinet mitigeur cuisine",
    description: "Mitigeur évier cuisine avec bec orientable, finition chromée, cartouche céramique",
    category: "plumbing",
    price: 28000,
    originalPrice: 32000,
    discount: 13,
    stock: 8,
    image: "https://images.unsplash.com/photo-1721902022371-efd171e5c2b8",
    imageAlt: "Robinet mitigeur chromé moderne avec bec orientable dans cuisine contemporaine",
    isNew: false
  },
  {
    id: 5,
    name: "Marteau de charpentier 500g",
    description: "Marteau professionnel manche bois, tête acier trempé, poids 500g, arrache-clou intégré",
    category: "construction",
    price: 8500,
    stock: 25,
    image: "https://images.unsplash.com/photo-1646720091524-aa4d0fc34d3b",
    imageAlt: "Marteau de charpentier avec manche en bois et tête métallique sur établi",
    isNew: false
  },
  {
    id: 6,
    name: "Câble électrique 2.5mm² - 100m",
    description: "Câble électrique souple H07V-U, section 2.5mm², couleur bleu, bobine 100 mètres",
    category: "electrical",
    price: 15000,
    stock: 18,
    image: "https://images.unsplash.com/photo-1585118213550-5246ec891d36",
    imageAlt: "Bobine de câble électrique bleu déroulée montrant la section du conducteur",
    isNew: false
  },
  {
    id: 7,
    name: "Serrure de sécurité 3 points",
    description: "Serrure multipoints haute sécurité, 3 points d'ancrage, cylindre européen inclus",
    category: "security",
    price: 65000,
    stock: 6,
    image: "https://images.unsplash.com/photo-1664074855138-bf4387f5e95e",
    imageAlt: "Serrure de sécurité métallique avec cylindre et mécanisme multipoints visible",
    isNew: true
  },
  {
    id: 8,
    name: "Tube PVC évacuation Ø100mm",
    description: "Tube PVC gris évacuation eaux usées, diamètre 100mm, longueur 3 mètres, joint inclus",
    category: "plumbing",
    price: 4200,
    stock: 35,
    image: "https://images.unsplash.com/photo-1709244596176-0e14b3b8a517",
    imageAlt: "Tubes PVC gris de différents diamètres empilés dans entrepôt de matériaux",
    isNew: false
  },
  {
    id: 9,
    name: "Projecteur LED extérieur 50W",
    description: "Projecteur LED étanche IP65, puissance 50W, éclairage blanc froid 6000K, détecteur de mouvement",
    category: "lighting",
    price: 18500,
    originalPrice: 22000,
    discount: 16,
    stock: 14,
    image: "https://images.unsplash.com/photo-1549109925-2cf5d11d9651",
    imageAlt: "Projecteur LED noir rectangulaire avec capteur de mouvement monté sur façade",
    isNew: true
  },
  {
    id: 10,
    name: "Niveau à bulle 60cm",
    description: "Niveau à bulle professionnel aluminium, longueur 60cm, 3 fioles, précision 0.5mm/m",
    category: "construction",
    price: 12000,
    stock: 22,
    image: "https://images.unsplash.com/photo-1577777148195-816d8d17fb0d",
    imageAlt: "Niveau à bulle en aluminium avec fioles vertes posé sur surface de travail",
    isNew: false
  },
  {
    id: 11,
    name: "Disjoncteur différentiel 20A",
    description: "Disjoncteur différentiel 20A type AC, sensibilité 30mA, pouvoir de coupure 4.5kA",
    category: "electrical",
    price: 35000,
    stock: 16,
    image: "https://images.unsplash.com/photo-1576446468897-db09120acae0",
    imageAlt: "Disjoncteur différentiel blanc monté sur rail DIN dans tableau électrique",
    isNew: false
  },
  {
    id: 12,
    name: "Nettoyant multi-surfaces 5L",
    description: "Nettoyant professionnel multi-surfaces, bidon 5 litres, parfum citron, biodégradable",
    category: "maintenance",
    price: 6800,
    stock: 28,
    image: "https://images.unsplash.com/photo-1730730236229-51b1e418a238",
    imageAlt: "Bidon de nettoyant multi-surfaces jaune avec étiquette produit et bouchon de sécurité",
    isNew: false
  }];


  // Simulate loading
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let filtered = [...mockProducts];

    // Search filter
    if (filters?.search) {
      const searchTerm = filters?.search?.toLowerCase();
      filtered = filtered?.filter((product) =>
      product?.name?.toLowerCase()?.includes(searchTerm) ||
      product?.description?.toLowerCase()?.includes(searchTerm)
      );
    }

    // Category filter
    if (filters?.categories?.length > 0) {
      filtered = filtered?.filter((product) =>
      filters?.categories?.includes(product?.category)
      );
    }

    // Price range filter
    if (filters?.priceRange) {
      filtered = filtered?.filter((product) =>
      product?.price >= filters?.priceRange?.min &&
      product?.price <= filters?.priceRange?.max
      );
    }

    // Stock filter
    if (filters?.inStock) {
      filtered = filtered?.filter((product) => product?.stock > 0);
    }

    // Sort products
    switch (filters?.sortBy) {
      case 'name-asc':
        filtered?.sort((a, b) => a?.name?.localeCompare(b?.name));
        break;
      case 'name-desc':
        filtered?.sort((a, b) => b?.name?.localeCompare(a?.name));
        break;
      case 'price-asc':
        filtered?.sort((a, b) => a?.price - b?.price);
        break;
      case 'price-desc':
        filtered?.sort((a, b) => b?.price - a?.price);
        break;
      case 'newest':
        filtered?.sort((a, b) => (b?.isNew ? 1 : 0) - (a?.isNew ? 1 : 0));
        break;
      case 'popular':
        filtered?.sort((a, b) => b?.stock - a?.stock);
        break;
      default:
        break;
    }

    return filtered;
  }, [filters]);

  const handleFiltersChange = (newFilters) => {
    setFilters(newFilters);
  };

  const handleClearFilters = () => {
    setFilters({
      search: '',
      categories: [],
      priceRange: { min: 0, max: 50000 },
      sortBy: 'name-asc',
      inStock: false
    });
  };

  const handleCategoryToggle = (categoryValue) => {
    const currentCategories = filters?.categories || [];
    const newCategories = currentCategories?.includes(categoryValue) ?
    currentCategories?.filter((cat) => cat !== categoryValue) :
    [...currentCategories, categoryValue];

    setFilters((prev) => ({ ...prev, categories: newCategories }));
  };

  const handleAddToCart = async (product, quantity) => {
    try {
      // Get existing cart from localStorage
      const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');

      // Check if product already exists in cart
      const existingItemIndex = existingCart?.findIndex((item) => item?.id === product?.id);

      if (existingItemIndex >= 0) {
        // Update quantity if product exists
        existingCart[existingItemIndex].quantity += quantity;
      } else {
        // Add new product to cart
        existingCart?.push({
          id: product?.id,
          name: product?.name,
          price: product?.price,
          image: product?.image,
          imageAlt: product?.imageAlt,
          quantity: quantity,
          category: product?.category
        });
      }

      // Save updated cart to localStorage
      localStorage.setItem('cart', JSON.stringify(existingCart));

      // Dispatch cart update event
      window.dispatchEvent(new CustomEvent('cartUpdated', {
        detail: { count: existingCart.length }
      }));

      // Show success feedback (you could add a toast notification here)
      console.log(`Ajouté au panier: ${product?.name} (x${quantity})`);

    } catch (error) {
      console.error('Erreur lors de l\'ajout au panier:', error);
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground mb-2">
            <a href="/home" className="hover:text-primary transition-colors duration-200">
              Accueil
            </a>
            <Icon name="ChevronRight" size={16} />
            <span>Catalogue produits</span>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">
            Catalogue des produits
          </h1>
          <p className="text-muted-foreground">
            Découvrez notre gamme complète d'équipements électroniques et de matériel de construction
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Desktop Filter Panel */}
          <aside className="hidden lg:block w-80 flex-shrink-0">
            <FilterPanel
              filters={filters}
              onFiltersChange={handleFiltersChange}
              onClearFilters={handleClearFilters}
              isOpen={false}
              onClose={() => {}}
              isMobile={false} />

          </aside>

          {/* Main Content */}
          <div className="flex-1">
            {/* Search and Sort Controls */}
            <SearchAndSort
              searchTerm={filters?.search}
              onSearchChange={(value) => setFilters((prev) => ({ ...prev, search: value }))}
              sortBy={filters?.sortBy}
              onSortChange={(value) => setFilters((prev) => ({ ...prev, sortBy: value }))}
              onToggleFilters={() => setIsFilterPanelOpen(true)}
              resultsCount={filteredProducts?.length}
              totalCount={mockProducts?.length} />


            {/* Quick Category Filters */}
            <CategoryQuickFilters
              selectedCategories={filters?.categories}
              onCategoryToggle={handleCategoryToggle} />


            {/* Product Grid */}
            <ProductGrid
              products={filteredProducts}
              loading={loading}
              onAddToCart={handleAddToCart} />

          </div>
        </div>

        {/* Mobile Filter Panel */}
        <FilterPanel
          filters={filters}
          onFiltersChange={handleFiltersChange}
          onClearFilters={handleClearFilters}
          isOpen={isFilterPanelOpen}
          onClose={() => setIsFilterPanelOpen(false)}
          isMobile={true} />

      </main>
    </div>);

};

export default ProductCatalog;