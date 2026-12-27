import React from "react";
import { Container } from "react-bootstrap";
import { NavLink } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <section
      className="d-flex align-items-center justify-content-center py-5"
      style={{ minHeight: "75vh" }}
    >
      <Container className="text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="mx-auto p-5"
          style={{
            maxWidth: "520px",
            background: "rgba(15, 23, 42, 0.75)",
            backdropFilter: "blur(14px)",
            border: "1px solid rgba(34, 211, 238, 0.2)",
            borderRadius: "20px",
          }}
        >
          <p
            className="mb-2"
            style={{
              fontFamily: "'JetBrains Mono', monospace",
              color: "#22d3ee",
              fontSize: "0.9rem",
              letterSpacing: "0.08em",
            }}
          >
            &gt; ERROR 404
          </p>
          <h1
            className="mb-3"
            style={{
              fontSize: "clamp(2.2rem, 5vw, 3rem)",
              fontWeight: 800,
              color: "#f8fafc",
            }}
          >
            Page Not Found
          </h1>
          <p className="mb-4" style={{ color: "#94a3b8", lineHeight: 1.6 }}>
            The page you're looking for doesn't exist or has been moved. Let's get you back to the portfolio.
          </p>
          <div className="d-flex flex-wrap justify-content-center gap-3">
            <NavLink to="/" className="hero-btn hero-btn-primary">
              <Home size={16} />
              <span>Back to Home</span>
            </NavLink>
            <NavLink to="/project" className="hero-btn hero-btn-secondary">
              <ArrowLeft size={16} />
              <span>View Projects</span>
            </NavLink>
          </div>
        </motion.div>
      </Container>
    </section>
  );
};

export default NotFound;
