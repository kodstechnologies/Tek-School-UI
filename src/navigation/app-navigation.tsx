import { BrowserRouter, Route, Routes } from "react-router-dom";
import ScrollToTop from "../components/scroll-to-top";
import Home from "../pages/home";
import HomePageTwo from "../pages/home-2";
import HomePageSix from "../pages/home-6";
import ContactPage from "../pages/contact";
import AboutUsPage from "../pages/about-us";
import NotFoundPage from "../pages/not-found";
import MainSample from "../pages/sample/Mainsample";
import PrivacyPolicyPage from "../pages/landingPage/Policy";
import JavaPage from "../pages/course/JavaPage";
import PythonPage from "../pages/course/PythonPage";
import CloudTek from "../pages/CloudTek";
import AITek from "../pages/AITek";
import WebTek from "../pages/WebTek";
// import usePageTracking from "../hooks/usePageTracking";

// import HomePageThree from "../pages/home-3";
// import HomePageFour from "../pages/home-4";
// import HomePageFive from "../pages/home-5";
// import HomePageSeven from "../pages/home-7";
// import BlogPage from "../pages/blog";
// import BlogGridPage from "../pages/blog-grid";
// import BlogDetailsPage from "../pages/blog-details";
// import ShopPage from "../pages/shop";
// import ShopDetailsPage from "../pages/shop-details";
// import CartPage from "../pages/cart";
// import WishlistPage from "../pages/wishlist";
// import CheckoutPage from "../pages/checkout";
// import ProjectV1Page from "../pages/project-v1";
// import ProjectV2Page from "../pages/project-v2";
// import ProjectV3Page from "../pages/project-v3";
// import ProjectDetailsV1Page from "../pages/project-details-v1";
// import ProjectDetailsV2Page from "../pages/project-details-v2";
// import AboutUsTwoPage from "../pages/about-us-2";
// import TestimonialPage from "../pages/testimonial";
// import PricingPage from "../pages/pricing";
// import FaqPage from "../pages/faq";
// import ServiceV1Page from "../pages/service-v1";
// import ServiceV2Page from "../pages/service-v2";
// import ServiceDetailsPage from "../pages/service-details";
// import TeamV1Page from "../pages/team-v1";
// import TeamV2Page from "../pages/team-v2";
// import TeamDetailsPage from "../pages/team-details";


export default function AppNavigation() {
  // usePageTracking(); 
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/programs" element={<HomePageTwo />} />
        <Route path="/cloud-tek" element={<CloudTek />} />
        <Route path="/ai-tek" element={<AITek />} />
        <Route path="/web-tek" element={<WebTek />} />
        <Route path="/campus" element={<HomePageSix />} />
        <Route path="/about-us" element={<AboutUsPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/courses" element={<MainSample />} />
        <Route path="/policy" element={<PrivacyPolicyPage />} />
           <Route
          path="/java-full-stack-course-in-bangalore"
          element={<JavaPage />}
        />
        <Route
          path="/python-full-stack-course-in-bangalore"
          element={<PythonPage />}
        />
        {/* <Route path="/home-3" element={<HomePageThree />} />
        <Route path="/home-4" element={<HomePageFour />} />
        <Route path="/home-5" element={<HomePageFive />} />
        <Route path="/home-7" element={<HomePageSeven />} />
        <Route path="/service-v1" element={<ServiceV1Page />} />
        <Route path="/service-v2" element={<ServiceV2Page />} />
        <Route path="/service-details" element={<ServiceDetailsPage />} />
        <Route path="/about-us-2" element={<AboutUsTwoPage />} />
        <Route path="/testimonial" element={<TestimonialPage />} />
        <Route path="/pricing" element={<PricingPage />} />
        <Route path="/faq" element={<FaqPage />} />
        <Route path="/team-v1" element={<TeamV1Page />} />
        <Route path="/team-v2" element={<TeamV2Page />} />
        <Route path="/team-details" element={<TeamDetailsPage/>} />
        <Route path="/project-v1" element={<ProjectV1Page />} />
        <Route path="/project-v2" element={<ProjectV2Page />} />
        <Route path="/project-v3" element={<ProjectV3Page/>} />
        <Route path="/project-details-v1" element={<ProjectDetailsV1Page/>} />
        <Route path="/project-details-v2" element={<ProjectDetailsV2Page/>} />
        <Route path="/shop" element={<ShopPage />} />
        <Route path="/shop-details/:id" element={<ShopDetailsPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="/blog" element={<BlogPage />} />
        <Route path="/blog-grid" element={<BlogGridPage />} />
        <Route path="/blog-details/:id" element={<BlogDetailsPage />} /> */}
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  )
}