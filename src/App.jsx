import { BrowserRouter, Navigate, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
import { ToastProvider } from "@/context/ToastContext";
import { AdminDataProvider } from "@/context/AdminDataContext";
import NavigationBar from "@/components/Navbar.jsx";
import HeroSection from "@/components/HeroSection.jsx";
import Footer from "@/components/Footer.jsx";
import ArticleSection from "@/components/ArticleSection.jsx";
import PostPage from "@/pages/PostPage.jsx";
import SignUpPage from "@/pages/SignUpPage.jsx";
import LoginPage from "@/pages/LoginPage.jsx";
import NotFoundPage from "@/pages/NotFoundPage.jsx";
import MemberLayout from "@/layouts/MemberLayout.jsx";
import ProfilePage from "@/pages/member/ProfilePage.jsx";
import ResetPasswordPage from "@/pages/member/ResetPasswordPage.jsx";
import AdminLayout from "@/layouts/AdminLayout.jsx";
import ArticlesPage from "@/pages/admin/ArticlesPage.jsx";
import ArticleFormPage from "@/pages/admin/ArticleFormPage.jsx";
import CategoriesPage from "@/pages/admin/CategoriesPage.jsx";
import AdminProfilePage from "@/pages/admin/AdminProfilePage.jsx";
import NotificationsPage from "@/pages/admin/NotificationsPage.jsx";
import AdminResetPasswordPage from "@/pages/admin/AdminResetPasswordPage.jsx";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <AdminDataProvider>
          <ToastProvider>
            <div className="min-h-screen bg-bg-100 bg-[url('@/assets/flower.png')] bg-cover bg-center bg-fixed">
              <NavigationBar />
              <Routes>
                <Route path="/" element={<><HeroSection /><ArticleSection /></>} />
                <Route path="/post/:postId" element={<PostPage />} />
                <Route path="/signup" element={<SignUpPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/member" element={<MemberLayout />}>
                  <Route path="profile" element={<ProfilePage />} />
                  <Route path="reset-password" element={<ResetPasswordPage />} />
                </Route>
                <Route path="/admin" element={<AdminLayout />}>
                  <Route index element={<Navigate to="articles" replace />} />
                  <Route path="articles" element={<ArticlesPage />} />
                  <Route path="articles/create" element={<ArticleFormPage />} />
                  <Route path="articles/:id/edit" element={<ArticleFormPage />} />
                  <Route path="categories" element={<CategoriesPage />} />
                  <Route path="profile" element={<AdminProfilePage />} />
                  <Route path="notifications" element={<NotificationsPage />} />
                  <Route path="reset-password" element={<AdminResetPasswordPage />} />
                </Route>
                <Route path="*" element={<NotFoundPage />} />
              </Routes>
              <Footer />
            </div>
          </ToastProvider>
        </AdminDataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
