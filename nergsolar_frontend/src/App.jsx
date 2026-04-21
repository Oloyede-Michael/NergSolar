import {
  BrowserRouter as Router,
  Routes,
  Route,
  Outlet,
} from "react-router-dom";
import Footer from "./components/Footer";
import Navbar from "./components/Navbar";
import LandingPage from "./components/LandingPage";
import ProductPage from "./components/Products";
import SalesPage from "./components/SalesPage";
import EducationPage from "./components/EducationPage";

const MainLayout = () => {
  return (
    <div className="min-h-screen flex flex-col overflow-x-hidden">
      <Navbar />
      <div className="grow overflow-x-hidden">
        <Outlet />
      </div>
      <Footer />
    </div>
  );
};

export default function App() {
  return (
    <Router>
      <div className="overflow-x-hidden">
        {" "}
        {/* Wrap Router */}
        <Routes>
          <Route element={<MainLayout />}>
            <Route path="/" element={<LandingPage />} />
            <Route path="/products/all" element={<ProductPage />} />
            <Route path="/sale" element={<SalesPage />} />
            <Route path="/education" element={<EducationPage />} />
          </Route>
        </Routes>
      </div>
    </Router>
  );
}
