import React from "react";
import './entertainment.scss';
import Entertainmentimg from '../../../assets/images/entertaintmentimg.webp'
export default function Entertainment(){
    return(
        <div className="entertainment-container">
            <div className="entertainment-padding">
            <div className="entertainment-details">
                <div className="entertainment-image">
                    <img src={Entertainmentimg} alt="entertainment img"/>

                </div>
                <div className="entertainment-detail">
                   <h2>Non-Stop Entertainment</h2>
                   <span></span>
                   <div className="entertainment-paragraph">Atlantis Resorts are the quintessential day through to night entertainment destinations, offering a range of activities suitable for guests of all ages.</div>
                   <div className="entertainment-btn">
                    <button>Explore</button>
                   </div>
                </div>

            </div>
            </div>

        </div>
    );
}