import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout/Layout.jsx';
import Home from './pages/Home.jsx';
import Guide from './pages/Guide.jsx';
import NotFound from './pages/NotFound.jsx';

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="blog" element={<Guide />} />
        {/* Остальные страницы появятся в следующих задачах */}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
