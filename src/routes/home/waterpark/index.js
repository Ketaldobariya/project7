import React from "react";
import './waterpark.scss';
import waterparkimg from "../../../assets/images/waterpark.webp"
export default function Waterpark(){
    return(
        <div className="waterpark-container">
            <div className="watercard-padding">
            <div className="waterpark-details">
                <div className="waterparkcard-detail">
                   <h2>World’s Largest Waterpark</h2>
                   <span></span>
                   <div className="waterparkcard-paragraph">Discover a world of award-winning adventure. A world of water adventures filled with thrilling rides, for the young and the young at heart. Where adventurers ride rapids, whilst thrill seekers defy gravity, and relaxers soak up the sun. Ground-breaking marine animal experiences and once in a lifetime opportunities to interact with the ocean’s most beloved inhabitants.</div>
                   <div className="waterpark-btn">
                    <button>Explore</button>
                   </div>
                </div>
                <div className="woterpark-image">
                    <img src={waterparkimg} alt="waterpark img"/>

                </div>

            </div>
            </div>

        </div>
    );
}