import React from 'react';
import Icon from '../../../components/AppIcon';
import Button from '../../../components/ui/Button';

const RemoveConfirmModal = ({ isOpen, onClose, onConfirm, itemName }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative bg-card border border-border rounded-lg shadow-lg max-w-md w-full p-6">
        {/* Header */}
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-error/10 rounded-full flex items-center justify-center">
            <Icon name="AlertTriangle" size={20} className="text-error" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground font-heading">
              Supprimer l'article
            </h3>
          </div>
        </div>

        {/* Content */}
        <div className="mb-6">
          <p className="text-muted-foreground font-body">
            Êtes-vous sûr de vouloir supprimer <span className="font-medium text-foreground">"{itemName}"</span> de votre panier ?
          </p>
          <p className="text-sm text-muted-foreground font-body mt-2">
            Cette action ne peut pas être annulée.
          </p>
        </div>

        {/* Actions */}
        <div className="flex space-x-3">
          <Button
            variant="outline"
            onClick={onClose}
            fullWidth
          >
            Annuler
          </Button>
          <Button
            variant="destructive"
            onClick={onConfirm}
            iconName="Trash2"
            iconPosition="left"
            fullWidth
          >
            Supprimer
          </Button>
        </div>
      </div>
    </div>
  );
};

export default RemoveConfirmModal;