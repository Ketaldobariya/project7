import React from "react";
import './exquisiteDining.scss'
import exquisitedinimg1 from '../../../assets/images/exquisiteimg1.webp'
import exquisitedinimg2 from '../../../assets/images/exquitsiteimg2.webp'
export default function ExquisiteDining(){
    return (
        <div className="exquisitedining-container">
            <div className="exquisitedining-details">
                <h2>Exquisite Dining Options</h2>
                <span></span>
                <div className="exquisitedining-paragraph">
                    <p>You will never struggle to find the perfect meal at Atlantis with each resort boasting restaurants from numerous world renowned Michelin Star chefs.</p></div>
            <div className="exquisitedining-btn">
                <button>Explore</button>
            </div>
            </div>
            <div className="exquisitedinimg-photo">
                <div className="exquisitedinimg-flexcard">
                <div className="exquisitedinimg-photo1">
                    <img src={exquisitedinimg1} alt="exquisite din img1"/>
                </div>
                <div className="exquisitedinimg-photo1">
                    <img src={exquisitedinimg2} alt="exquisite din img2"/>
                </div>
                </div>
            </div>

        </div>
    );
}