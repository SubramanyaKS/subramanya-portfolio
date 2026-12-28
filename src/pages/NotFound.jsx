import React from "react";
import { NavLink } from "react-router-dom";
import { Home, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

const NotFound = () => {
  return (
    <section className="flex items-center justify-center py-16 min-h-[75vh]">
      <div className="max-w-xl mx-auto px-4 text-center w-full">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="p-8 sm:p-12 rounded-2xl border border-cyan-400/20 bg-slate-900/75 backdrop-blur-md"
        >
          <p className="mb-2 font-mono text-cyan-400 text-sm tracking-widest">
            &gt; ERROR 404
          </p>
          <h1 className="mb-3 text-4xl sm:text-5xl font-extrabold text-slate-50">
            Page Not Found
          </h1>
          <p className="mb-6 text-slate-400 leading-relaxed">
            The page you're looking for doesn't exist or has been moved. Let's get you back to the portfolio.
          </p>
          <div className="flex flex-wrap justify-center gap-3">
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
      </div>
    </section>
  );
};

export default NotFound;
