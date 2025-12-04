import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const CheckoutForm = ({ onSubmit, isLoading = false }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    address: '',
    city: '',
    deliveryOption: ''
  });

  const [errors, setErrors] = useState({});

  const cityOptions = [
    { value: 'yaounde', label: 'Yaoundé' },
    { value: 'douala', label: 'Douala' },
    { value: 'bafoussam', label: 'Bafoussam' },
    { value: 'bamenda', label: 'Bamenda' },
    { value: 'garoua', label: 'Garoua' },
    { value: 'maroua', label: 'Maroua' }
  ];

  const deliveryOptions = [
    { 
      value: 'standard', 
      label: 'Livraison Standard (2-3 jours) - 2 000 XAF',
      description: 'Livraison dans les zones urbaines principales'
    },
    { 
      value: 'express', 
      label: 'Livraison Express (24h) - 5 000 XAF',
      description: 'Livraison rapide dans Yaoundé et Douala uniquement'
    },
    { 
      value: 'pickup', 
      label: 'Retrait en Magasin - Gratuit',
      description: 'Récupérez votre commande directement en magasin'
    }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.fullName?.trim()) {
      newErrors.fullName = 'Le nom complet est requis';
    }

    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Le numéro de téléphone est requis';
    } else if (!/^[0-9+\s-()]{8,}$/?.test(formData?.phone?.trim())) {
      newErrors.phone = 'Format de téléphone invalide';
    }

    if (!formData?.address?.trim()) {
      newErrors.address = 'L\'adresse de livraison est requise';
    }

    if (!formData?.city) {
      newErrors.city = 'Veuillez sélectionner une ville';
    }

    if (!formData?.deliveryOption) {
      newErrors.deliveryOption = 'Veuillez choisir une option de livraison';
    }

    setErrors(newErrors);
    return Object.keys(newErrors)?.length === 0;
  };

  const handleSubmit = (e) => {
    e?.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-foreground font-heading mb-6">
        Informations de Livraison
      </h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Full Name */}
        <Input
          label="Nom Complet"
          type="text"
          placeholder="Entrez votre nom complet"
          value={formData?.fullName}
          onChange={(e) => handleInputChange('fullName', e?.target?.value)}
          error={errors?.fullName}
          required
        />

        {/* Phone Number */}
        <Input
          label="Numéro de Téléphone"
          type="tel"
          placeholder="+237 6XX XXX XXX"
          value={formData?.phone}
          onChange={(e) => handleInputChange('phone', e?.target?.value)}
          error={errors?.phone}
          required
        />

        {/* Delivery Address */}
        <Input
          label="Adresse de Livraison"
          type="text"
          placeholder="Quartier, rue, numéro de maison..."
          value={formData?.address}
          onChange={(e) => handleInputChange('address', e?.target?.value)}
          error={errors?.address}
          required
        />

        {/* City Selection */}
        <Select
          label="Ville"
          placeholder="Sélectionnez votre ville"
          options={cityOptions}
          value={formData?.city}
          onChange={(value) => handleInputChange('city', value)}
          error={errors?.city}
          required
        />

        {/* Delivery Options */}
        <Select
          label="Option de Livraison"
          placeholder="Choisissez votre mode de livraison"
          options={deliveryOptions}
          value={formData?.deliveryOption}
          onChange={(value) => handleInputChange('deliveryOption', value)}
          error={errors?.deliveryOption}
          required
        />

        {/* Submit Button */}
        <div className="pt-4">
          <Button
            type="submit"
            variant="default"
            size="lg"
            fullWidth
            loading={isLoading}
            iconName="ShoppingCart"
            iconPosition="left"
          >
            {isLoading ? 'Traitement...' : 'Confirmer la Commande'}
          </Button>
        </div>
      </form>
      {/* Security Notice */}
      <div className="mt-4 p-3 bg-muted rounded-md">
        <div className="flex items-start space-x-2">
          <Icon name="Shield" size={16} className="text-success mt-0.5 flex-shrink-0" />
          <p className="text-xs text-muted-foreground font-body">
            Vos informations sont sécurisées et ne seront utilisées que pour le traitement de votre commande.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CheckoutForm;