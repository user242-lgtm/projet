import React, { useState } from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const CustomerReviews = ({ productId }) => {
  const [showAllReviews, setShowAllReviews] = useState(false);

  const reviews = [
    {
      id: 1,
      customerName: "Marie Dubois",
      rating: 5,
      date: "2024-10-15",
      title: "Excellent produit, très satisfaite",
      comment: `Produit de très bonne qualité, conforme à la description. La livraison a été rapide et l'emballage soigné. Je recommande vivement ce vendeur pour son professionnalisme.`,
      verified: true,
      helpful: 12
    },
    {
      id: 2,
      customerName: "Jean-Claude Mvondo",
      rating: 4,
      date: "2024-10-10",
      title: "Bon rapport qualité-prix",
      comment: `Le produit fonctionne bien et correspond à mes attentes. Petit bémol sur les instructions en français qui pourraient être plus détaillées, mais dans l'ensemble je suis content de mon achat.`,
      verified: true,
      helpful: 8
    },
    {
      id: 3,
      customerName: "Fatou Diallo",
      rating: 5,
      date: "2024-10-05",
      title: "Parfait pour mes besoins",
      comment: `Exactement ce que je cherchais! La qualité est au rendez-vous et le prix très compétitif. Service client réactif quand j'ai eu une question avant l'achat.`,
      verified: false,
      helpful: 15
    },
    {
      id: 4,
      customerName: "Pierre Kamga",
      rating: 3,
      date: "2024-09-28",
      title: "Correct mais peut mieux faire",
      comment: `Le produit fait le travail mais j'ai eu quelques difficultés lors de l'installation. La documentation pourrait être améliorée. Sinon, ça fonctionne correctement.`,
      verified: true,
      helpful: 5
    },
    {
      id: 5,
      customerName: "Aminata Traoré",
      rating: 5,
      date: "2024-09-20",
      title: "Je recommande sans hésitation",
      comment: `Produit de qualité professionnelle à prix abordable. Très robuste et fiable. C'est mon deuxième achat chez ce vendeur et je ne suis jamais déçue.`,
      verified: true,
      helpful: 20
    }
  ];

  const averageRating = reviews?.reduce((sum, review) => sum + review?.rating, 0) / reviews?.length;
  
  const ratingDistribution = [5, 4, 3, 2, 1]?.map(rating => ({
    rating,
    count: reviews?.filter(review => review?.rating === rating)?.length,
    percentage: (reviews?.filter(review => review?.rating === rating)?.length / reviews?.length) * 100
  }));

  const formatDate = (dateString) => {
    return new Date(dateString)?.toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const displayedReviews = showAllReviews ? reviews : reviews?.slice(0, 3);

  return (
    <div className="space-y-6">
      {/* Reviews Header */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold font-heading text-foreground">
          Avis clients
        </h2>
        <div className="flex items-center space-x-2">
          <div className="flex items-center">
            {[...Array(5)]?.map((_, i) => (
              <Icon
                key={i}
                name="Star"
                size={16}
                className={`${
                  i < Math.floor(averageRating)
                    ? 'text-yellow-400 fill-current' :'text-gray-300'
                }`}
              />
            ))}
          </div>
          <span className="text-sm text-muted-foreground">
            {averageRating?.toFixed(1)} sur 5 ({reviews?.length} avis)
          </span>
        </div>
      </div>
      {/* Rating Summary */}
      <div className="bg-card border border-border rounded-lg p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Average Rating */}
          <div className="text-center space-y-2">
            <div className="text-4xl font-bold text-primary">
              {averageRating?.toFixed(1)}
            </div>
            <div className="flex items-center justify-center">
              {[...Array(5)]?.map((_, i) => (
                <Icon
                  key={i}
                  name="Star"
                  size={20}
                  className={`${
                    i < Math.floor(averageRating)
                      ? 'text-yellow-400 fill-current' :'text-gray-300'
                  }`}
                />
              ))}
            </div>
            <p className="text-sm text-muted-foreground">
              Basé sur {reviews?.length} avis
            </p>
          </div>

          {/* Rating Distribution */}
          <div className="space-y-2">
            {ratingDistribution?.map(({ rating, count, percentage }) => (
              <div key={rating} className="flex items-center space-x-3">
                <span className="text-sm font-medium text-foreground w-8">
                  {rating}★
                </span>
                <div className="flex-1 bg-muted rounded-full h-2">
                  <div
                    className="bg-yellow-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${percentage}%` }}
                  />
                </div>
                <span className="text-sm text-muted-foreground w-8">
                  {count}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
      {/* Individual Reviews */}
      <div className="space-y-4">
        {displayedReviews?.map((review) => (
          <div key={review?.id} className="bg-card border border-border rounded-lg p-6">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-primary text-primary-foreground rounded-full flex items-center justify-center font-semibold">
                  {review?.customerName?.charAt(0)}
                </div>
                <div>
                  <div className="flex items-center space-x-2">
                    <h4 className="font-semibold text-foreground">
                      {review?.customerName}
                    </h4>
                    {review?.verified && (
                      <div className="flex items-center space-x-1 text-success">
                        <Icon name="CheckCircle" size={14} />
                        <span className="text-xs">Achat vérifié</span>
                      </div>
                    )}
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {formatDate(review?.date)}
                  </p>
                </div>
              </div>
              
              <div className="flex items-center">
                {[...Array(5)]?.map((_, i) => (
                  <Icon
                    key={i}
                    name="Star"
                    size={14}
                    className={`${
                      i < review?.rating
                        ? 'text-yellow-400 fill-current' :'text-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h5 className="font-medium text-foreground">
                {review?.title}
              </h5>
              <p className="text-foreground leading-relaxed">
                {review?.comment}
              </p>
            </div>

            <div className="flex items-center justify-between mt-4 pt-3 border-t border-border">
              <button className="flex items-center space-x-1 text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                <Icon name="ThumbsUp" size={14} />
                <span>Utile ({review?.helpful})</span>
              </button>
              
              <button className="text-sm text-muted-foreground hover:text-primary transition-colors duration-200">
                Signaler
              </button>
            </div>
          </div>
        ))}
      </div>
      {/* Show More/Less Button */}
      {reviews?.length > 3 && (
        <div className="text-center">
          <Button
            variant="outline"
            onClick={() => setShowAllReviews(!showAllReviews)}
            iconName={showAllReviews ? "ChevronUp" : "ChevronDown"}
            iconPosition="right"
          >
            {showAllReviews 
              ? "Voir moins d'avis" 
              : `Voir tous les avis (${reviews?.length})`
            }
          </Button>
        </div>
      )}
      {/* Write Review CTA */}
      <div className="bg-muted rounded-lg p-6 text-center">
        <h3 className="text-lg font-semibold text-foreground mb-2">
          Vous avez acheté ce produit ?
        </h3>
        <p className="text-muted-foreground mb-4">
          Partagez votre expérience avec d'autres clients
        </p>
        <Button
          variant="default"
          iconName="Edit"
          iconPosition="left"
        >
          Écrire un avis
        </Button>
      </div>
    </div>
  );
};

export default CustomerReviews;