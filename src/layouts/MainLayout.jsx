import ScrollToTop from "@/components/ScrollToTop"
import TopBanner from "@/components/TopBanner"
import Footer from "@/layouts/include/Footer.jsx"
import Header from "@/layouts/include/Header.jsx"
import { Outlet } from "react-router-dom"

const MainLayout = () => {
  return (
    <>
      <div className="wrap">
        <TopBanner />
        <Header />
        <Outlet />
        <ScrollToTop/>
        <Footer />
      </div>
    </>
  )
}

export default MainLayout