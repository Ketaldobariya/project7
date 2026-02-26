import React from "react";
import HeroSection from "./herosection";
import Resorts from "./resort";
import Waterpark from "./waterpark";
import ExquisiteDining from "./exquisiteDining";
import Entertainment from "./entertainment";
export default function HomePage(){
    return (
        <div>
            <HeroSection/>
            <Resorts/>
            <Waterpark/>
            <ExquisiteDining/>
            <Entertainment/>
        </div>
    );
}