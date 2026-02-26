import React from "react";
import './resort.scss';
import resortcard1 from "../../../assets/images/resort1.webp"
import resortcard2 from "../../../assets/images/resort2.webp"
export default function Resorts(){
    return(
        <div className="resorts-container">
            <div className="resorts-inner-container">
                <div className="resort-heading">
                    <h2>Atlantis Resorts</h2>
                    <span></span>
                    <div className="resotr-hedding-details">Discover a world away from your everyday at our Atlantis resorts in Dubai and China. These iconic entertainment resorts are world famous for their stunning architecture, unique Rooms and Suites, out-of-this-world dining and thrilling attractions such as Aquaventure Waterpark.</div>
                </div>


                <div className="Resort-Card">
                    <div className="resortcard1">
                        <div className="resordcard-padding">
                        <div className="resortcardimg">
                            <img src={resortcard1} alt="Resort Card1"/>
                        </div>
                        <div className="resortcard-details-main">
                        <div className="resortcard-details">
                            <div className="resortcard-hedding">
                                <h4>Atlantis, The Palm</h4>
                            </div>
                            <div className="resortcard-paragraph">
                                <p>This Dubai icon is the ultimate holiday destination for both couples and families to make lifetime memories. From thrill-seekers to foodies, sun lovers to explorers, there is an unforgettable experience for everyone.</p>
                            </div>
                             <div className="resortcard-Button">
                                <button>Explore</button>
                             </div>
                             </div>
                        </div>
                        </div>

                    </div>



                    <div className="resortcard1">
                        <div className="resordcard-padding">
                        <div className="resortcardimg">
                            <img src={resortcard2} alt="Resort Card2"/>
                        </div>
                        <div className="resortcard-details-main">
                        <div className="resortcard-details">
                            <div className="resortcard-hedding">
                                <h4>Atlantis The Royal</h4>
                            </div>
                            <div className="resortcard-paragraph">
                                <p>A daring destination resort with extraordinary stays, dining, attractions and entertainment where you’ll be left with a feeling of wonderment. The most anticipated hotel is now open.</p>
                            </div>
                             <div className="resortcard-Button">
                                <button>Explore</button>
                             </div>
                             </div>
                        </div>
                        </div>
                        
                    </div>

                </div>


            </div>
        </div>
    );
}