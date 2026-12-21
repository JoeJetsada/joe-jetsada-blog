import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "@/context/AuthContext";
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

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
    <div className="min-h-screen bg-bg-100 bg-[url('@/assets/flower.png')] bg-cover bg-center bg-fixed">
      <NavigationBar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <ArticleSection />
            </>
          }
        />
        <Route path="/post/:postId" element={<PostPage />} />
        <Route path="/signup" element={<SignUpPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/member" element={<MemberLayout />}>
          <Route path="profile" element={<ProfilePage />} />
          <Route path="reset-password" element={<ResetPasswordPage />} />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
      <Footer />
    </div>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
