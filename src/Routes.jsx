import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import ShoppingCart from './pages/shopping-cart';
import ProductCatalog from './pages/product-catalog';
import HomePage from './pages/home';
import ProductDetails from './pages/product-details';
import ContactAndLocation from './pages/contact-and-location';
import DeliveryPartnerRegistration from "./pages/delivery-partner-registre";
// import DeliveryPartnerRegistration from './pages/delivery-partner-registration';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<HomePage />} />
        <Route path="/shopping-cart" element={<ShoppingCart />} />
        <Route path="/product-catalog" element={<ProductCatalog />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/product-details" element={<ProductDetails />} />
        <Route path="/contact-and-location" element={<ContactAndLocation />} />
        <Route path="/delivery-partner-registration" element={<DeliveryPartnerRegistration />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;

