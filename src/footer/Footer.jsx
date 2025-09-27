import React from "react";
import "../footer/footer.css";
import assetImg from "../assets/assest";
const Footer = () => {
  return (
    <div className="footer-maincontainer">
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-grid">
            {/* Navigation Section */}
            <div className="footer-section">
              <nav className="footer-nav">
                <a href="#home" className="footer-link">
                  Home
                </a>
                <a href="#projects" className="footer-link">
                  Projects
                </a>
                <a href="#skills" className="footer-link">
                  Skills
                </a>
                <a href="#about" className="footer-link">
                  About
                </a>
                <a href="#contact" className="footer-link">
                  Contact
                </a>
              </nav>
            </div>

            {/* Social Links Section */}
            <div className="footer-section">
              <h3 className="footer-title">Connect With Me</h3>
              <div className="social-links">
                <a
                  href="https://github.com/Vengadesanofficial"
                  target="_blank"
                  className="social-link"
                  aria-label="Send me an email"
                >
                  <i className="fas fa-envelope"></i>
                  <img src={assetImg.git} width={35} alt="" />
                </a>
                
                <a
                  target="_blank"
                  href="https://www.linkedin.com/in/vgdan25/"
                  className="social-link"
                  aria-label="Connect on LinkedIn"
                >
                  <i className="fab fa-linkedin"></i>
                  <img src={assetImg.linkedin} width={30} alt="" />
                </a>
                <a
                  target="_blank"
                  href="https://leetcode.com/u/venkatFSDDEV/"
                  className="social-link"
                  aria-label="View my GitHub profile"
                >
                  <i className="fab fa-github"></i>
                  <img src={assetImg.leetcode} width={35} alt="" />
                </a>
              </div>
            </div>

            {/* Contact Info Section */}
            <div className="footer-section">
              <h3 className="footer-title">Get In Touch</h3>
              <div className="contact-info">
                <p className="contact-description">
                  Feel free to reach out for collaborations.......
                </p>
                <div className="contact-item">
                  <i className="fas fa-envelope contact-icon"></i>
                  <a
                    href="mailto:your.email@example.com"
                    className="contact-link"
                  >
                    E-mail : vgdan.1999@gmail.com
                  </a>
                </div>
                <div className="contact-item">
                  <i className="fas fa-phone contact-icon"></i>
                  <a href="tel:+1234567890" className="contact-link">
                    Phone   : +91-8248750050
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="footer-bottom">
            <div className="footer-bottom-content">
              <p className="copyright">
                © 2025 Vengadesan. All rights reserved.
              </p>
             
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
