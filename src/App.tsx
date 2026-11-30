import { BrowserRouter, Navigate, Route, Routes, useParams } from 'react-router-dom'
import { LangProvider, isLang, preferredLang } from './i18n'
import Layout from './components/Layout'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import ProductPage from './pages/Product'
import Wholesale from './pages/Wholesale'
import Stores from './pages/Stores'
import Warranty from './pages/Warranty'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

function LangRoot() {
  const { lang } = useParams()
  if (!isLang(lang)) return <Navigate to={`/${preferredLang()}`} replace />
  return (
    <LangProvider lang={lang}>
      <Layout />
    </LangProvider>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to={`/${preferredLang()}`} replace />} />
        <Route path="/:lang" element={<LangRoot />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Catalog />} />
          <Route path="products/:slug" element={<ProductPage />} />
          <Route path="wholesale" element={<Wholesale />} />
          <Route path="stores" element={<Stores />} />
          <Route path="warranty" element={<Warranty />} />
          <Route path="about" element={<About />} />
          <Route path="contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}
