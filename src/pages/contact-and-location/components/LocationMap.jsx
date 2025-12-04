import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';

const LocationMap = () => {
  const [mapView, setMapView] = useState('location'); // 'location' or 'coverage'
  
  // Store coordinates (Douala, Cameroon)
  const storeLocation = {
    lat: 4.0511,
    lng: 9.7679,
    name: "Geni-Électrique - Matériel & Équipements"
  };

  const deliveryZones = [
    {
      name: "Zone Centre",
      color: "#2276c5ff",
      description: "Livraison gratuite - Délai: 2-4h"
    },
    {
      name: "Zone Étendue", 
      color: "#f59e0b",
      description: "Frais de livraison: 2 000 XAF - Délai: 4-8h"
    },
    {
      name: "Zone Périphérique",
      color: "#ef4444", 
      description: "Frais de livraison: 5 000 XAF - Délai: 1-2 jours"
    }
  ];

  const nearbyLandmarks = [
    "Marché Central de Douala",
    "Cathédrale Saint-Pierre et Saint-Paul",
    "Pont du Wouri",
    "Hôtel de Ville de Douala"
  ];

  return (
    <div className="bg-card rounded-lg border border-border shadow-sm overflow-hidden">
      {/* Map Header */}
      <div className="p-6 border-b border-border">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground mb-2">
              Localisation & Zones de Livraison
            </h2>
            <p className="text-muted-foreground">
              Trouvez-nous facilement et découvrez nos zones de couverture.
            </p>
          </div>
          
          {/* View Toggle */}
          <div className="flex bg-muted rounded-lg p-1">
            <button
              onClick={() => setMapView('location')}
              className={`
                px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
                ${mapView === 'location' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <Icon name="MapPin" size={16} className="mr-2 inline" />
              Localisation
            </button>
            <button
              onClick={() => setMapView('coverage')}
              className={`
                px-4 py-2 rounded-md text-sm font-medium transition-all duration-200
                ${mapView === 'coverage' ?'bg-card text-foreground shadow-sm' :'text-muted-foreground hover:text-foreground'
                }
              `}
            >
              <Icon name="Truck" size={16} className="mr-2 inline" />
              Zones de Livraison
            </button>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-0">
        {/* Map Container */}
        <div className="lg:col-span-2 h-96 lg:h-[500px] relative">
          <iframe
            width="100%"
            height="100%"
            loading="lazy"
            title={storeLocation?.name}
            referrerPolicy="no-referrer-when-downgrade"
            src={`https://www.google.com/maps?q=${storeLocation?.lat},${storeLocation?.lng}&z=14&output=embed`}
            className="border-0"
          />
          
          {/* Map Overlay Info */}
          <div className="absolute top-4 left-4 bg-card/95 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-border">
            <div className="flex items-center space-x-2 mb-1">
              <Icon name="MapPin" size={16} className="text-primary" />
              <span className="font-medium text-foreground text-sm">Notre Magasin</span>
            </div>
            <p className="text-xs text-muted-foreground">
              237 yaoundé , Cameroun
            </p>
          </div>
        </div>

        {/* Information Panel */}
        <div className="p-6 bg-muted/30">
          {mapView === 'location' ? (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="Navigation" size={20} className="mr-2 text-primary" />
                Comment nous trouver
              </h3>
              
              <div className="space-y-4 mb-6">
                <div className="flex items-start space-x-3">
                  <Icon name="Car" size={18} className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-foreground text-sm">En voiture</h4>
                    <p className="text-muted-foreground text-sm">
                      Parking gratuit disponible devant le magasin
                    </p>
                  </div>
                </div>
                
                <div className="flex items-start space-x-3">
                  <Icon name="Bus" size={18} className="text-primary mt-1 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-foreground text-sm">Transport public</h4>
                    <p className="text-muted-foreground text-sm">
                      Arrêt de bus "Marché Central" à 200m
                    </p>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="font-medium text-foreground mb-3">Points de repère</h4>
                <ul className="space-y-2">
                  {nearbyLandmarks?.map((landmark, index) => (
                    <li key={index} className="flex items-center space-x-2 text-sm text-muted-foreground">
                      <Icon name="MapPin" size={14} className="text-primary" />
                      <span>{landmark}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center">
                <Icon name="Truck" size={20} className="mr-2 text-primary" />
                Zones de Livraison
              </h3>
              
              <div className="space-y-4">
                {deliveryZones?.map((zone, index) => (
                  <div key={index} className="p-3 bg-card rounded-lg border border-border">
                    <div className="flex items-center space-x-3 mb-2">
                      <div 
                        className="w-4 h-4 rounded-full"
                        style={{ backgroundColor: zone?.color }}
                      />
                      <h4 className="font-medium text-foreground">{zone?.name}</h4>
                    </div>
                    <p className="text-sm text-muted-foreground pl-7">
                      {zone?.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-primary/10 rounded-lg">
                <div className="flex items-start space-x-3">
                  <Icon name="Info" size={18} className="text-primary mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-medium text-primary text-sm mb-1">
                      Livraison Express
                    </h4>
                    <p className="text-primary/80 text-sm">
                      Livraison le jour même disponible pour les commandes passées avant 14h00.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LocationMap;