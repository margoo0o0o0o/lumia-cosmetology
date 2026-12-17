import { Routes, Route } from 'react-router-dom';
import AuthProvider from './auth/AuthProvider.jsx';
import RequireAuth from './auth/RequireAuth.jsx';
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
import Cabinet from './pages/Cabinet.jsx';
import CabinetLogin from './pages/CabinetLogin.jsx';
import CabinetRegister from './pages/CabinetRegister.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <AuthProvider>
      <Routes>
        {/* вход для персонала: отдельные страницы без шапки и футера сайта */}
        <Route path="admin" element={<AdminLogin />} />
        <Route
          path="admin/panel"
          element={
            <RequireAuth admin>
              <AdminPanel />
            </RequireAuth>
          }
        />

        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="blog" element={<Guide />} />
          <Route path="contacts" element={<Contacts />} />
          <Route path="portfolio" element={<Portfolio />} />
          <Route path="reviews" element={<Reviews />} />
          <Route path="services" element={<Services />} />

          {/* личный кабинет клиента: /cabinet закрыт для гостей */}
          <Route path="cabinet/login" element={<CabinetLogin />} />
          <Route path="cabinet/register" element={<CabinetRegister />} />
          <Route
            path="cabinet"
            element={
              <RequireAuth>
                <Cabinet />
              </RequireAuth>
            }
          />

          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </AuthProvider>
  );
}
