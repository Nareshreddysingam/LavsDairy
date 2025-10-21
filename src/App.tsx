
import React, { useState } from 'react';
import { useAuth } from './context/AuthContext';
import { AuthProvider } from './context/AuthContext';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { ProductGrid } from './components/ProductGrid';
import { Reviews } from './components/Reviews';
import { About } from './components/About';
import { OIAOChatBot } from './components/OIAOChatBot';
import AuthModal from './components/AuthModal';
import { AdminPanel } from './components/AdminPanel';

const AppContent: React.FC = () => {
  const { isAdmin } = useAuth();
  const [showAuthModal, setShowAuthModal] = useState(false);

  if (isAdmin) {
    return <AdminPanel />;
  }

  return (
    <>
  <Header onAuthClick={() => setShowAuthModal(true)} />
      <Hero />
      <ProductGrid />
      <About />
      <Reviews />
      <Footer />
      <OIAOChatBot />
      <AuthModal isOpen={showAuthModal} onClose={() => setShowAuthModal(false)} />
      {/* TODO: Add Cart modal here if needed */}
    </>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <CartProvider>
          <AppContent />
        </CartProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;