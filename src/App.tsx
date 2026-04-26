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
import { AuthProvider } from './AuthContext';

// Scroll to top on route change
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
};

// Placeholder for other pages to avoid errors until built
const Placeholder = ({ title }: { title: string }) => (
  <div className="pt-32 pb-20 min-h-screen flex items-center justify-center bg-secondary">
    <div className="text-center">
      <h1 className="text-4xl font-display mb-4 uppercase tracking-widest">{title}</h1>
      <p className="text-muted italic">This section is being curated for your experience.</p>
    </div>
  </div>
);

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
              <Route path="/admin" element={<Admin />} />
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

