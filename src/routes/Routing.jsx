import React, { Suspense, lazy, useEffect } from "react";
import Navbar from "../components/NavBar";
import { BrowserRouter as Router, Route, Routes, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import routingdetails from "./routingdetails";
import ChatBot from "../components/ChatBot";

const NotFound = lazy(() => import("../pages/NotFound"));

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);

  return null;
};

const PageLoader = () => (
  <div
    className="d-flex justify-content-center align-items-center"
    style={{ minHeight: "65vh" }}
    role="status"
    aria-label="Loading page"
  >
    <div className="route-spinner" />
  </div>
);

const Routing = () => {
  return (
    <Router>
      <ScrollToTop />
      <Navbar />
      <Suspense fallback={<PageLoader />}>
        <Routes>
          {routingdetails.map((data) => {
            const PageComponent = data.element;
            return <Route key={data.id} path={data.path} element={<PageComponent />} />;
          })}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
      <ChatBot />
      <Footer />
    </Router>
  );
};

export default Routing;
