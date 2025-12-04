import React, { useState } from 'react';
import Header from '../../components/ui/Header';
import RegistrationHeader from './components/RegistrationHeader';
import RequirementsSection from './components/RequirementsSection';
import RegistrationForm from './components/RegistrationForm';
import SuccessModal from './components/SuccessModal';

const DeliveryPartnerRegistration = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [submittedData, setSubmittedData] = useState(null);

  const handleFormSubmit = async (formData) => {
    setIsSubmitting(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // Store registration data (in real app, this would be sent to backend)
      const registrationData = {
        ...formData,
        registrationId: `LP${Date.now()}`,
        submittedAt: new Date()?.toISOString(),
        status: 'pending'
      };
      
      // Save to localStorage for demo purposes
      const existingRegistrations = JSON.parse(localStorage.getItem('deliveryPartnerRegistrations') || '[]');
      existingRegistrations?.push(registrationData);
      localStorage.setItem('deliveryPartnerRegistrations', JSON.stringify(existingRegistrations));
      
      setSubmittedData(registrationData);
      setShowSuccessModal(true);
      
    } catch (error) {
      console.error('Registration failed:', error);
      // In real app, show error message
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false);
    setSubmittedData(null);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <RegistrationHeader />
        <RequirementsSection />
        <RegistrationForm 
          onSubmit={handleFormSubmit}
          isSubmitting={isSubmitting}
        />
      </main>
      <SuccessModal
        isOpen={showSuccessModal}
        onClose={handleCloseSuccessModal}
        partnerData={submittedData}
      />
      {/* Footer */}
      <footer className="bg-card border-t border-border mt-16">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center">
            <p className="text-sm text-muted-foreground">
              © {new Date()?.getFullYear()} Genie-Électrique - Matériel & Équipements. Tous droits réservés.
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Plateforme de livraison partenaire pour équipements électroniques et matériels
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DeliveryPartnerRegistration;