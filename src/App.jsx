import NavigationBar from "@/components/Navbar.jsx";
import HeroSection from "@/components/HeroSection.jsx";
import Footer from "@/components/Footer.jsx";
import ArticleSection from "@/components/ArticleSection.jsx";

function App() {
  return (
  <>
    <div className="min-h-screen bg-bg-100 bg-[url('@/assets/flower.png')] bg-cover bg-center bg-fixed">
      <NavigationBar />
      <HeroSection />
      <ArticleSection />
      <Footer />
    </div>
  </>
  )
}

export default App

