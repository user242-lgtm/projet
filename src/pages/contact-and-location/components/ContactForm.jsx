import React, { useState } from 'react';
import Input from '../../../components/ui/Input';
import Button from '../../../components/ui/Button';
import Icon from '../../../components/AppIcon';

const ContactForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e?.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when user starts typing
    if (errors?.[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData?.name?.trim()) {
      newErrors.name = 'Le nom est requis';
    }

    if (!formData?.email?.trim()) {
      newErrors.email = 'L\'email est requis';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/?.test(formData?.email)) {
      newErrors.email = 'Format d\'email invalide';
    }

    if (!formData?.phone?.trim()) {
      newErrors.phone = 'Le téléphone est requis';
    } else if (!/^[+]?[0-9\s-()]{8,15}$/?.test(formData?.phone)) {
      newErrors.phone = 'Format de téléphone invalide';
    }

    if (!formData?.message?.trim()) {
      newErrors.message = 'Le message est requis';
    } else if (formData?.message?.trim()?.length < 10) {
      newErrors.message = 'Le message doit contenir au moins 10 caractères';
    }

    return newErrors;
  };

  const handleSubmit = async (e) => {
    e?.preventDefault();
    
    const formErrors = validateForm();
    if (Object.keys(formErrors)?.length > 0) {
      setErrors(formErrors);
      return;
    }

    setIsSubmitting(true);
    setErrors({});

    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      setSubmitSuccess(true);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: ''
      });

      // Hide success message after 5 seconds
      setTimeout(() => {
        setSubmitSuccess(false);
      }, 5000);

    } catch (error) {
      setErrors({
        submit: 'Une erreur est survenue. Veuillez réessayer.'
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (submitSuccess) {
    return (
      <div className="bg-card rounded-lg border border-border p-8 shadow-sm">
        <div className="text-center">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center">
              <Icon name="CheckCircle" size={32} className="text-success" />
            </div>
          </div>
          <h3 className="text-xl font-semibold text-foreground mb-2">
            Message envoyé avec succès !
          </h3>
          <p className="text-muted-foreground mb-6">
            Nous avons bien reçu votre message et vous répondrons dans les plus brefs délais.
          </p>
          <Button 
            variant="outline" 
            onClick={() => setSubmitSuccess(false)}
            iconName="ArrowLeft"
            iconPosition="left"
          >
            Envoyer un autre message
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-card rounded-lg border border-border p-8 shadow-sm">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-foreground mb-2">
          Nous Contacter
        </h2>
        <p className="text-muted-foreground">
          Envoyez-nous un message et nous vous répondrons rapidement.
        </p>
      </div>
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Nom complet"
            type="text"
            name="name"
            placeholder="Votre nom complet"
            value={formData?.name}
            onChange={handleInputChange}
            error={errors?.name}
            required
          />

          <Input
            label="Téléphone"
            type="tel"
            name="phone"
            placeholder="+237 6XX XX XX"
            value={formData?.phone}
            onChange={handleInputChange}
            error={errors?.phone}
            required
          />
        </div>

        <Input
          label="Adresse email"
          type="email"
          name="email"
          placeholder="votre.email@exemple.com"
          value={formData?.email}
          onChange={handleInputChange}
          error={errors?.email}
          required
        />

        <div>
          <label className="block text-sm font-medium text-foreground mb-2">
            Message <span className="text-error">*</span>
          </label>
          <textarea
            name="message"
            rows={5}
            placeholder="Décrivez votre demande ou question..."
            value={formData?.message}
            onChange={handleInputChange}
            className={`
              w-full px-3 py-2 border rounded-md resize-none
              focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary
              transition-colors duration-200
              ${errors?.message 
                ? 'border-error bg-error/5' :'border-border bg-background hover:border-border/80'
              }
            `}
          />
          {errors?.message && (
            <p className="mt-1 text-sm text-error">{errors?.message}</p>
          )}
        </div>

        {errors?.submit && (
          <div className="p-4 bg-error/10 border border-error/20 rounded-md">
            <p className="text-sm text-error">{errors?.submit}</p>
          </div>
        )}

        <Button
          type="submit"
          variant="default"
          loading={isSubmitting}
          disabled={isSubmitting}
          iconName="Send"
          iconPosition="right"
          fullWidth
        >
          {isSubmitting ? 'Envoi en cours...' : 'Envoyer le message'}
        </Button>
      </form>
    </div>
  );
};

export default ContactForm;