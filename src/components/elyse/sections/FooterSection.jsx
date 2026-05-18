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
      <div className="footer-label-row">
        <LineReveal className="footer-col col-brand" lines={["(GET IN TOUCH)"]} />
        <LineReveal className="footer-col col-location" lines={["(LOCATION)"]} />
        <LineReveal className="footer-col col-contact" lines={["(CONTACT)"]} />
      </div>

      {/* Replicates LineReveal structure for the top border */}
      <div className="line-reveal-outer" style={{ position: "relative", overflow: "clip", width: "100%", height: "1px" }}>
        <div className="line-reveal-inner footer-line top" style={{ position: "relative", width: "100%", height: "100%", backgroundColor: "currentColor" }}></div>
      </div>

      <div className="footer-content-row">
        <div className="footer-col col-brand">
          <LineReveal as="h2" className="brand-title" lines={["HOUSE OF THRILL"]} />
        </div>
        <div className="footer-col col-location">
          <LineReveal as="p" className="location-text" lines={["E4/105, Near Vande Mataram Square, ", "Arera Colony, Bhopal, M.P."]} />
        </div>
        <div className="footer-col col-contact">
          <LineReveal as="p" className="contact-highlight" lines={["[EMAIL_ADDRESS]"]} />
          <LineReveal as="p" className="contact-highlight" lines={["+91 7987097199"]} />
        </div>
      </div>

       

      <div className="footer-bottom-row">
        <div className="bottom-left">
          &copy;HOUSE OF THRILL @ 2026 All rights reserved.
        </div>
        <div className="bottom-center">
          <a href="#cookies" className="cookie-link">Manage cookies</a>
        </div>
        <a href="mailto:workzhardik@gmail.com" target="_blank" rel="noopener noreferrer" className="bottom-right">
          Made by ✳ HARDIK LALWANI
        </a>
      </div>
    </footer>
  );
}

export default FooterSection;