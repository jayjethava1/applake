import { HashRouter, Route, Routes } from 'react-router-dom'
import { Layout } from '../components/Layout'
import { HomePage } from '../pages/HomePage'
import { AboutPage } from '../pages/AboutPage'
import { ServicesPage } from '../pages/ServicesPage'
import { ProductsPage } from '../pages/ProductsPage'
import { ContactPage } from '../pages/ContactPage'
import { PrivacyPage } from '../pages/PrivacyPage'
import { TermsPage } from '../pages/TermsPage'
import { AccountDeletionPage } from '../pages/AccountDeletionPage'
import { ChildSafetyPage } from '../pages/ChildSafetyPage'

export function AppRoutes() {
  return (
    <HashRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPage />} />
          <Route path="/terms" element={<TermsPage />} />
          <Route path="/account-deletion" element={<AccountDeletionPage />} />
          <Route path="/child-safety" element={<ChildSafetyPage />} />
        </Routes>
      </Layout>
    </HashRouter>
  )
}
