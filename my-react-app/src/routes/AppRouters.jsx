
import { Routes, Route } from 'react-router-dom';
import MainPage from '../layouts/MainPeage.jsx';
import Home from '../pages/Home.jsx';
import AboutPage from '../pages/AboutPage.jsx';
import ContactPage from '../pages/ContactPage.jsx';
import Services from '../pages/ServicesPage.jsx';
import AddMovie from '../pages/admin/AddMovie.jsx';

function AppRouters() {
  return (
    <Routes>
      <Route path="/" element={<MainPage />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/services" element={<Services />} />
      </Route>
      <Route path="/admin/add-movie" element={<AddMovie />} />
    </Routes>
  );
}

export default AppRouters