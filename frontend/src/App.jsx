import Navbar from './Navbar.jsx'
import Banner from './Banner.jsx'
import bannerimage from './assets/men.webp'
import bannerimage1 from './assets/women.webp'
import Section from './Section.jsx'
import ProductSection from './ProductSection.jsx'
import ProductPage from './ProductPage.jsx'
import GetProducts from './GetProducts.jsx'
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

function Home() {
  return (
      <>
       <Navbar />
    <div className="banner-container">
      <Banner url={bannerimage}/>
      <Banner url={bannerimage1}/>
    </div>
    <Section />
    <ProductSection />
    </>
  )
}

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/category/:id" element={<ProductPage />} />
        <Route path="/products" element={<GetProducts />} />
      </Routes>
    </Router>
  );
}

export default App;