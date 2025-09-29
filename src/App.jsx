import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Header from './components/Header';
import Hero from './components/Hero';
import ProductList from './components/ProductList';
import Product from './components/Product';
import Team from './components/Team';
import Contact from './components/Contact';
import Footer from './components/Footer';
function App() {
  return (
    <Router>
      {/* Header */}
      <div className="container-fluid px-0">
        <Header />
        {/* Hero */}
        <Hero />
        {/* Product List */}
        <ProductList />
        {/* Product */}
        <Product />
        {/* Team Section */}
        <Team />
        {/* Contact Section */}
        <Contact />
        {/* Footer */}
        <div className="container-fluid px-0">
          <Footer />
        </div>
      </div>
    </Router>
  );
}

export default App;