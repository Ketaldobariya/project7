import React from "react";
import "./footer.scss"
import footerLogo from '../../assets/logo/Atlantis_Logo_White.webp'
export default function Footer(){
    return (
        <footer className="FooterBGcolor">
        <div className="footer-container">
            <div className="footer-logo">
                <img src={footerLogo} alt="footer Logo"/>
            </div>
            <div className="footer-Details">
              <div className="footer-paragraphs">
                 <p className="footer-inner-p">Atlantis Resorts</p>
                 <p className="footer-inner-paragraph">Atlantis Dubai</p>
                 <p className="footer-inner-paragraph1">Atlantis Sanya</p>
              </div>

              <div className="footer-paragraphs">
                 <p className="footer-inner-p">Terms & Conditions</p>
                 <p className="footer-inner-paragraph">Privacy Policy</p>
                 <p className="footer-inner-paragraph1">Website Terms | Atlantis</p>
               </div>

               <div className="footer-paragraphs">
                 <p className="footer-inner-p">Kerzner</p>
                 <p className="footer-inner-paragraph">Kerzner International</p>
                 <p className="footer-inner-paragraph1">One&Only</p>
                 <p className="footer-inner-paragraph1">Rare Finds</p>     
                 <p className="footer-inner-paragraph1">Siro</p>
                 <p className="footer-inner-paragraph1">Careers</p>
               </div>
 
            </div>
        </div>
        <div className="footer-advertice">
            <div className="footer-inner-advertice">
                <p>2026 © Kerzner International Limited. All Rights Reserved.</p>
            </div>

        </div>
        </footer>
    );
}