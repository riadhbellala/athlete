import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';
import Navbar from './components/Shared/Navbar';
import Preloader from './components/Shared/Preloader';
import Footer from './components/Shared/Footer';
import CartDrawer from './components/Shared/CartDrawer';
import { CartProvider } from './context/CartContext';
import Home from './pages/Home';
import Shop from './pages/Shop';
import Checkout from './pages/Checkout';
import About from './pages/About';

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      {/* Intro Animation Layer */}
      <AnimatePresence mode="wait">
        {loading && <Preloader key="preloader" onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {/* Main App Layer */}
      {!loading && (
        <Router>
          <CartProvider>
            <div className="min-h-screen bg-[#050505] text-white selection:bg-white selection:text-black relative">
              <Navbar />
              <CartDrawer />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/shop" element={<Shop />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/about" element={<About />} />
              </Routes>
              <Footer />
            </div>
          </CartProvider>
        </Router>
      )}
    </>
  );
}

export default App;
