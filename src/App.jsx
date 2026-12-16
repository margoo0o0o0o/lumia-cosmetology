import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout.jsx';
import Home from './pages/Home.jsx';
import Guide from './pages/Guide.jsx';
import Reviews from './pages/Reviews.jsx';
import Services from './pages/Services.jsx';
import Portfolio from './pages/Portfolio.jsx';
import About from './pages/About.jsx';
import Contacts from './pages/Contacts.jsx';
import AdminLogin from './pages/AdminLogin.jsx';
import AdminPanel from './pages/AdminPanel.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      {/* вход для персонала — отдельная страница без шапки и футера сайта */}
      <Route path="admin" element={<AdminLogin />} />
      <Route path="admin/panel" element={<AdminPanel />} />
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="blog" element={<Guide />} />
        <Route path="contacts" element={<Contacts />} />
        <Route path="portfolio" element={<Portfolio />} />
        <Route path="reviews" element={<Reviews />} />
        <Route path="services" element={<Services />} />
        {/* остальные страницы появятся в следующих задачах */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
