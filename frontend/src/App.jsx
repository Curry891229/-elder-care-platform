import { Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import Home from './pages/Home'
import NursingHomes from './pages/NursingHomes'
import Articles from './pages/Articles'
import Services from './pages/Services'
import SeniorUniversity from './pages/SeniorUniversity'
import AdminLogin from './pages/admin/AdminLogin'
import AdminDashboard from './pages/admin/AdminDashboard'
import AdminLayout from './pages/admin/AdminLayout'
import NursingHomeManage from './pages/admin/NursingHomeManage'
import ArticleManage from './pages/admin/ArticleManage'
import ServiceManage from './pages/admin/ServiceManage'
import CourseManage from './pages/admin/CourseManage'
import BrandManage from './pages/admin/BrandManage'
import FileUploadPage from './pages/admin/FileUpload'

import AppLayout from './pages/app/AppLayout'
import AppHome from './pages/app/AppHome'
import AppCategories from './pages/app/AppCategories'
import AppCart from './pages/app/AppCart'
import AppProfile from './pages/app/AppProfile'
import AppProductList from './pages/app/AppProductList'
import AppProductDetail from './pages/app/AppProductDetail'
import AppCheckout from './pages/app/AppCheckout'
import AppOrders from './pages/app/AppOrders'

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('admin_token')
  if (!token) return <Navigate to="/admin/login" replace />
  return children
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<><Navbar /><main className="flex-1"><Home /></main><Footer /></>} />
      <Route path="/nursing-homes" element={<><Navbar /><main className="flex-1"><NursingHomes /></main><Footer /></>} />
      <Route path="/articles" element={<><Navbar /><main className="flex-1"><Articles /></main><Footer /></>} />
      <Route path="/services" element={<><Navbar /><main className="flex-1"><Services /></main><Footer /></>} />
      <Route path="/university" element={<><Navbar /><main className="flex-1"><SeniorUniversity /></main><Footer /></>} />

      <Route path="/admin/login" element={<AdminLogin />} />
      <Route path="/admin" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
        <Route index element={<AdminDashboard />} />
        <Route path="nursing-homes" element={<NursingHomeManage />} />
        <Route path="articles" element={<ArticleManage />} />
        <Route path="services" element={<ServiceManage />} />
        <Route path="courses" element={<CourseManage />} />
        <Route path="brands" element={<BrandManage />} />
        <Route path="upload" element={<FileUploadPage />} />
      </Route>

      <Route path="/app" element={<AppLayout />}>
        <Route index element={<AppHome />} />
        <Route path="categories" element={<AppCategories />} />
        <Route path="cart" element={<AppCart />} />
        <Route path="profile" element={<AppProfile />} />
        <Route path="product-list" element={<AppProductList />} />
        <Route path="product-detail" element={<AppProductDetail />} />
        <Route path="checkout" element={<AppCheckout />} />
        <Route path="orders" element={<AppOrders />} />
      </Route>
    </Routes>
  )
}
