import { siteConfig } from '../../siteConfig';

function Footer() {
  return (
    <footer className="site-footer page-wrap" data-scroll-section>
      <div className="footer-main">
        <a className="footer-brand" href="#top">{siteConfig.brand}<span>©</span></a>
        <div className="footer-line">Digital work, made with intent.</div>
        <a className="back-top" href="#top">BACK TO TOP ↑</a>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.brand}. ALL RIGHTS RESERVED.</span><span>INDEPENDENT DIGITAL STUDIO / INDIA</span><div><a href="#studio">ABOUT</a><a href="#team">PEOPLE</a><a href="#work">WORK</a><a href="#services">SERVICES</a><a href="#process">PROCESS</a><a href="#contact">CONTACT</a></div></div>
    </footer>
  );
}

export default Footer;
