import React, { useEffect } from "react";
import Navbar from "../components/NavBar";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import routingdetails from "./routingdetails";
import ChatBot from "../components/ChatBot";
import NotFound from "../pages/NotFound";

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};

const Routing = () => {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Routes>
        {routingdetails.map((data) => {
          const PageComponent = data.element;
          return <Route key={data.id} path={data.path} element={<PageComponent />} />;
        })}
        <Route path="*" element={<NotFound />} />
      </Routes>
      <ChatBot />
      <Footer />
    </Router>
  );
};

export default Routing;
