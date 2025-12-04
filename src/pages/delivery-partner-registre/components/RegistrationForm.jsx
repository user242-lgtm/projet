import React, { useState } from 'react';
import Button from '../../../components/ui/Button';
import Input from '../../../components/ui/Input';
import Select from '../../../components/ui/Select';
import { Checkbox } from '../../../components/ui/Checkbox';
import Icon from '../../../components/AppIcon';

const RegistrationForm = ({ onSubmit, isSubmitting }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    phoneNumber: '',
    city: '',
    vehicleType: '',
    workingHours: {
      start: '',
      end: ''
    },
    workingDays: [],
    coverageArea: '',
    hasLicense: false,
    hasInsurance: false,
    agreeToTerms: false
  });

  const [errors, setErrors] = useState({});

  const cityOptions = [
    { value: 'douala', label: 'Douala' },
    { value: 'yaounde', label: 'Yaoundé' },
    { value: 'bafoussam', label: 'Bafoussam' },
    { value: 'bamenda', label: 'Bamenda' },
    { value: 'garoua', label: 'Garoua' },
    { value: 'maroua', label: 'Maroua' },
    { value: 'ngaoundere', label: 'Ngaoundéré' },
    { value: 'bertoua', label: 'Bertoua' }
  ];

  const vehicleTypeOptions = [
    { value: 'moto', label: 'Moto (jusqu\'à 20 kg)', description: 'Idéal pour les petits colis' },
    { value: 'voiture', label: 'Voiture (jusqu\'à 100 kg)', description: 'Pour les livraisons moyennes' },
    { value: 'camionnette', label: 'Camionnette (jusqu\'à 500 kg)', description: 'Pour les gros équipements' },
    { value: 'camion', label: 'Camion (plus de 500 kg)', description: 'Pour les livraisons industrielles' }
  ];

  const daysOfWeek = [
    { id: 'lundi', label: 'Lundi' },
    { id: 'mardi', label: 'Mardi' },
    { id: 'mercredi', label: 'Mercredi' },
    { id: 'jeudi', label: 'Jeudi' },
    { id: 'vendredi', label: 'Vendredi' },
    { id: 'samedi', label: 'Samedi' },
    { id: 'dimanche', label: 'Dimanche' }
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

  const handleWorkingHoursChange = (type, value) => {
    setFormData(prev => ({
      ...prev,
      workingHours: {
        ...prev?.workingHours,
        [type]: value
      }
    }));
  };

  const handleDayToggle = (dayId) => {
    setFormData(prev => ({
      ...prev,
      workingDays: prev?.workingDays?.includes(dayId)
        ? prev?.workingDays?.filter(day => day !== dayId)
        : [...prev?.workingDays, dayId]
    }));
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.fullName?.trim()) {
      newErrors.fullName = 'Le nom complet est requis';
    }

    if (!formData?.phoneNumber?.trim()) {
      newErrors.phoneNumber = 'Le numéro de téléphone est requis';
    } else if (!/^[+]?[0-9\s-()]{8,15}$/?.test(formData?.phoneNumber?.trim())) {
      newErrors.phoneNumber = 'Format de téléphone invalide';
    }

    if (!formData?.city) {
      newErrors.city = 'Veuillez sélectionner une ville';
    }

    if (!formData?.vehicleType) {
      newErrors.vehicleType = 'Veuillez sélectionner un type de véhicule';
    }

    if (!formData?.workingHours?.start) {
      newErrors.workingHoursStart = 'Heure de début requise';
    }

    if (!formData?.workingHours?.end) {
      newErrors.workingHoursEnd = 'Heure de fin requise';
    }

    if (formData?.workingDays?.length === 0) {
      newErrors.workingDays = 'Sélectionnez au moins un jour de travail';
    }

    if (!formData?.hasLicense) {
      newErrors.hasLicense = 'Un permis de conduire valide est requis';
    }

    if (!formData?.hasInsurance) {
      newErrors.hasInsurance = 'Une assurance véhicule est requise';
    }

    if (!formData?.agreeToTerms) {
      newErrors.agreeToTerms = 'Vous devez accepter les conditions générales';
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
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Personal Information Section */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10">
            <Icon name="User" size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Informations Personnelles</h3>
            <p className="text-sm text-muted-foreground">Vos coordonnées de contact</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Nom Complet"
            type="text"
            placeholder="Entrez votre nom complet"
            value={formData?.fullName}
            onChange={(e) => handleInputChange('fullName', e?.target?.value)}
            error={errors?.fullName}
            required
          />

          <Input
            label="Numéro de Téléphone"
            type="tel"
            placeholder="+237 6XX XXX XXX"
            value={formData?.phoneNumber}
            onChange={(e) => handleInputChange('phoneNumber', e?.target?.value)}
            error={errors?.phoneNumber}
            required
          />

          <div className="md:col-span-2">
            <Select
              label="Ville de Service"
              placeholder="Sélectionnez votre ville"
              options={cityOptions}
              value={formData?.city}
              onChange={(value) => handleInputChange('city', value)}
              error={errors?.city}
              required
            />
          </div>
        </div>
      </div>
      {/* Vehicle Information Section */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-accent/10">
            <Icon name="Truck" size={20} className="text-accent" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Informations Véhicule</h3>
            <p className="text-sm text-muted-foreground">Détails de votre moyen de transport</p>
          </div>
        </div>

        <div className="space-y-6">
          <Select
            label="Type de Véhicule"
            placeholder="Choisissez votre type de véhicule"
            options={vehicleTypeOptions}
            value={formData?.vehicleType}
            onChange={(value) => handleInputChange('vehicleType', value)}
            error={errors?.vehicleType}
            required
          />

          <Input
            label="Zone de Couverture"
            type="text"
            placeholder="Ex: Centre-ville, Akwa, Bonanjo..."
            description="Précisez les quartiers où vous souhaitez livrer"
            value={formData?.coverageArea}
            onChange={(e) => handleInputChange('coverageArea', e?.target?.value)}
          />

          <div className="space-y-4">
            <Checkbox
              label="Je possède un permis de conduire valide"
              checked={formData?.hasLicense}
              onChange={(e) => handleInputChange('hasLicense', e?.target?.checked)}
              error={errors?.hasLicense}
              required
            />

            <Checkbox
              label="Mon véhicule est assuré"
              checked={formData?.hasInsurance}
              onChange={(e) => handleInputChange('hasInsurance', e?.target?.checked)}
              error={errors?.hasInsurance}
              required
            />
          </div>
        </div>
      </div>
      {/* Availability Section */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex items-center space-x-3 mb-6">
          <div className="flex items-center justify-center w-10 h-10 rounded-lg bg-success/10">
            <Icon name="Clock" size={20} className="text-success" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Disponibilité</h3>
            <p className="text-sm text-muted-foreground">Vos horaires de travail préférés</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="Heure de Début"
              type="time"
              value={formData?.workingHours?.start}
              onChange={(e) => handleWorkingHoursChange('start', e?.target?.value)}
              error={errors?.workingHoursStart}
              required
            />

            <Input
              label="Heure de Fin"
              type="time"
              value={formData?.workingHours?.end}
              onChange={(e) => handleWorkingHoursChange('end', e?.target?.value)}
              error={errors?.workingHoursEnd}
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-foreground mb-3">
              Jours de Travail <span className="text-error">*</span>
            </label>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {daysOfWeek?.map((day) => (
                <label
                  key={day?.id}
                  className={`
                    flex items-center justify-center p-3 rounded-lg border cursor-pointer transition-all duration-200
                    ${formData?.workingDays?.includes(day?.id)
                      ? 'border-primary bg-primary/5 text-primary' :'border-border hover:border-primary/50 text-muted-foreground hover:text-foreground'
                    }
                  `}
                >
                  <input
                    type="checkbox"
                    className="sr-only"
                    checked={formData?.workingDays?.includes(day?.id)}
                    onChange={() => handleDayToggle(day?.id)}
                  />
                  <span className="text-sm font-medium">{day?.label}</span>
                </label>
              ))}
            </div>
            {errors?.workingDays && (
              <p className="mt-2 text-sm text-error">{errors?.workingDays}</p>
            )}
          </div>
        </div>
      </div>
      {/* Terms and Conditions */}
      <div className="bg-card rounded-lg border border-border p-6">
        <Checkbox
          label="J'accepte les conditions générales et la politique de confidentialité"
          description="En cochant cette case, vous acceptez de respecter nos conditions de service et notre politique de confidentialité."
          checked={formData?.agreeToTerms}
          onChange={(e) => handleInputChange('agreeToTerms', e?.target?.checked)}
          error={errors?.agreeToTerms}
          required
        />
      </div>
      {/* Submit Button */}
      <div className="flex justify-center pt-4">
        <Button
          type="submit"
          variant="default"
          size="lg"
          loading={isSubmitting}
          iconName="UserPlus"
          iconPosition="left"
          className="px-8"
        >
          {isSubmitting ? 'Inscription en cours...' : 'Devenir Partenaire Livreur'}
        </Button>
      </div>
    </form>
  );
};

export default RegistrationForm;