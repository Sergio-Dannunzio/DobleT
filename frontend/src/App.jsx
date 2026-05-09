import { BrowserRouter, Routes, Route } from 'react-router-dom'
import MainLayout from './layouts/MainLayout'
import HomePage from './pages/HomePage'
import ShopPage from './pages/ShopPage'
import CategoryPage from './pages/CategoryPage'
import ProductDetailPage from './pages/ProductDetailPage'
import NotFoundPage from './pages/NotFoundPage'
import ScrollToTop from './components/ScrollToTop'

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/hombres" element={<CategoryPage />} />
          <Route path="/mujeres" element={<CategoryPage />} />
          <Route path="/equipamiento" element={<CategoryPage />} />
          <Route path="/categoria/:slug" element={<CategoryPage />} />
          <Route path="/hombres/:slug" element={<CategoryPage />} />
          <Route path="/mujeres/:slug" element={<CategoryPage />} />
          <Route path="/producto/:slug" element={<ProductDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
