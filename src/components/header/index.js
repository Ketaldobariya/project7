import React from "react";
import './header.scss';
import downArro from "../../assets/images/bottom Arro.svg"
import AtlasLogo from "../../assets/logo/Atlantis_Logo_White.webp"
export default function Header(){
    return(
        <div className="bgcolor">
        <header className="Header">
        <div className="top-header">
                <div className="enbutton">          
                <button>EN
                    <img src={downArro} alt="Bottom Arrow"/>
                </button>
                </div>
                <div className="Logo-container">
                <div className="atlasLogo">
                    <img src={AtlasLogo} alt="Atlas Logo"/>
                </div>     
                </div>
        </div>
        <div className="border-bottom"></div>
        <div className="bottom-header">
            <div className="bottom-header-details">
                <p>Atlantis Dubai</p>
                <p>Atlantis Sanya</p>
                <p>Careers</p>
                <p>New Developments</p>
            </div>

        </div>
        </header>
        </div>
    );
}