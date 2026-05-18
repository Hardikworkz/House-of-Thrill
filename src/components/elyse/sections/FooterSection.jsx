import { useEffect } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import LineReveal from "../shared/LineReveal.jsx";
import './footer.css';

gsap.registerPlugin(ScrollTrigger);

function FooterSection() {
  useEffect(() => {
    const footer = document.querySelector('.elyse-footer');
    if (!footer) return;

    const ctx = gsap.context(() => {
      // Animate all text and border line reveals together
      gsap.to('.line-reveal-inner', {
        y: 0,
        duration: 0.8,
        ease: "power2.out",
        stagger: 0.05,
        scrollTrigger: {
          trigger: footer,
          start: "top 90%",
        }
      });
    }, footer);

    return () => ctx.revert();
  }, []);

  return (
    <footer className="elyse-footer">
      <div className="footer-top-section">
        
        {/* Desktop Full-Width Line (Hidden on mobile to match image) */}
        <div className="line-container desktop-only-line">
          <div className="line-reveal-inner line-bg"></div>
        </div>

        {/* Column 1: Brand */}
        <div className="footer-col col-brand">
          <div className="label-container">
            <LineReveal className="footer-label" lines={["(GET IN TOUCH)"]} />
          </div>
          
          {/* Mobile-only Line under GET IN TOUCH (Matches image exactly) */}
          <div className="line-container mobile-only-line">
            <div className="line-reveal-inner line-bg"></div>
          </div>

          <div className="content-container">
            <LineReveal as="h2" className="brand-title" lines={["HOUSE OF THRILL"]} />
          </div>
        </div>

        {/* Column 2: Location */}
        <div className="footer-col col-location">
          <div className="label-container">
            <LineReveal className="footer-label" lines={["(LOCATION)"]} />
          </div>
          <div className="content-container">
            <LineReveal as="p" className="location-text" lines={["E4/105, Near Vande Mataram Square, ", "Arera Colony, Bhopal, M.P."]} />
          </div>
        </div>

        {/* Column 3: Contact */}
        <div className="footer-col col-contact">
          <div className="label-container">
            <LineReveal className="footer-label" lines={["(CONTACT)"]} />
          </div>
          <div className="content-container">
            <LineReveal as="p" className="contact-highlight" lines={["[EMAIL_ADDRESS]"]} />
            <LineReveal as="p" className="contact-highlight" lines={["+91 7987097199"]} />
          </div>
        </div>
      </div>

      <div className="footer-bottom-section">
        {/* Bottom Divider */}
        <div className="line-container bottom-divider">
          <div className="line-reveal-inner line-bg"></div>
        </div>

        <div className="footer-bottom-content">
          <div className="bottom-left">
            &copy;HOUSE OF THRILL @ 2026 All rights reserved.
          </div>
          <div className="bottom-right-group">
            <a href="#cookies" className="cookie-link">Manage cookies</a>
            <a href="mailto:workzhardik@gmail.com" target="_blank" rel="noopener noreferrer" className="bottom-right">
              Made by ✳ HARDIK LALWANI
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterSection;