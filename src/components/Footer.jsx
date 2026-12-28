import React from "react";
import { Heart, Github, Linkedin, Twitter, Mail } from "lucide-react";
import { headerdata } from "../data/data";
import { links } from "../utils/constant";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="modern-footer py-6 mt-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="footer-brand text-center md:text-left">
            <span className="footer-name">{headerdata.name}</span>
            <p className="footer-tagline m-0">Software Engineer & Frontend Developer</p>
          </div>

          <div className="footer-credits text-center">
            <p className="m-0">
              Designed & Built with{" "}
              <Heart size={14} className="text-red-500 inline-heart" fill="#ef4444" />{" "}
              using React 19, Vite & Tailwind CSS
            </p>
            <span className="footer-year">&copy; {currentYear} All rights reserved.</span>
          </div>

          <div className="footer-socials flex items-center gap-2">
            <a
              href={links.githubLink}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="GitHub"
            >
              <Github size={16} />
            </a>
            <a
              href={links.linkedinLink}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn"
            >
              <Linkedin size={16} />
            </a>
            <a
              href={links.twitterLink}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="Twitter"
            >
              <Twitter size={16} />
            </a>
            <a
              href={links.gmailLink}
              className="footer-social-link"
              aria-label="Email"
            >
              <Mail size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
