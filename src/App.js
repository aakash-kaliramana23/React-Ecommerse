import './App.css';
import Home from './components/Home';
import User from './components/User';
import Contact from './components/Contact';
import FormData from './components/FormData';
import { Routes, Route } from "react-router-dom";
import About from './components/About';
import Cart from './components/Cart';
import Admin from './components/Admin';
import { useState } from 'react';
import ProductDetails from './components/ProductDetails';
import Footer from './components/Footer';
import ProductPage from './components/ProductPage';
import PageNnotFound from './components/PageNotFound';
import 'react-toastify/dist/ReactToastify.css';

function App() {
  const [profiles, setProfiles] = useState([]);
  const [Featured, setFeatured] = useState('');

  return (
    <div>
      <Home />
  <Routes>
  <Route path='/' element={<User />} />
  <Route path='/about' element={<About />} />
  <Route path='/cart' element={<Cart />} />
  <Route path='/contact' element={<Contact />} />
  <Route path='/table' element={<FormData />} />
   <Route path='/Product' element={<ProductPage />} />
  <Route
    path='/admin'
    element={
      <Admin
        profiles={profiles}
        setProfiles={setProfiles}
        Featured={Featured}
        setFeatured={setFeatured}
      />
    }
  />
  <Route path='/product/:id/' element={<ProductDetails />} />
  <Route path='*' element={<PageNnotFound />}/>
</Routes>
<Footer />

    </div>
  );
}

export default App;
