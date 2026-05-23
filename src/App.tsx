import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { Home } from './components/Home.tsx';
import { ProductList } from './components/ProductList.tsx';
import { ProductDetail } from './components/ProductDetail.tsx';
import { Cart } from './components/Cart.tsx';
import { Checkout } from './components/Checkout.tsx';
import { Confirmation } from './components/Confirmation.tsx';
import { Admin } from './components/Admin.tsx';
import { About } from './components/About.tsx';
import { Contact } from './components/Contact.tsx';
import { Profile } from './components/Profile.tsx';
import { CartProvider } from './CartContext';
import { AuthProvider, useAuth } from './AuthContext';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

const ProtectedAdminRoute: React.FC = () => {
  const { user, isAdmin, accessDenied, loading, signInWithGoogle } = useAuth();

  useEffect(() => {
    if (!loading && !user && !accessDenied) {
      void signInWithGoogle();
    }
  }, [loading, user, accessDenied, signInWithGoogle]);

  if (loading) {
    return <div className="pt-40 text-center font-display italic">Authenticating...</div>;
  }

  if (accessDenied) {
    return (
      <div className="pt-40 pb-24 text-center px-6 min-h-screen bg-secondary flex items-center justify-center">
        <div className="max-w-md w-full bg-white p-12 border border-rose-light/10 shadow-2xl">
          <h2 className="text-3xl font-display italic mb-6">Access Denied</h2>
          <p className="text-muted font-light leading-relaxed italic text-sm">
            You are not authorized to access the admin panel.
          </p>
        </div>
      </div>
    );
  }

  if (!user || !isAdmin) {
    return <div className="pt-40 text-center font-display italic">Redirecting to Google login...</div>;
  }

  return <Admin />;
};

function App() {
  return (
    <Router>
      <AuthProvider>
        <CartProvider>
          <ScrollToTop />
        <div className="flex flex-col min-h-screen">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/products" element={<ProductList />} />
              <Route path="/products/:category" element={<ProductList />} />
              <Route path="/product/:id" element={<ProductDetail />} />
              <Route path="/cart" element={<Cart />} />
              <Route path="/checkout" element={<Checkout />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="/about" element={<About />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/admin" element={<ProtectedAdminRoute />} />
              <Route path="/profile" element={<Profile />} />
            </Routes>
          </main>
          <Footer />
        </div>
        </CartProvider>
      </AuthProvider>
    </Router>
  );
}

export default App;

