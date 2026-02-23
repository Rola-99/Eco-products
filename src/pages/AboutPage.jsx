import React from "react";
import {Footer , Navbar } from "../components";

const AboutPage = ()=>{
    return(
        <>
         <Navbar />
         <div className="container my-3 py-3">
            <h1 className="text-center text-success">About Us</h1>
            <hr />
            <p className="lead text-center">
                Welcome to Eco-products, where sustainability meets modern living. We believe that protecting our 
                planet shouldn't mean compromising on quality or style.
                Our mission is to bridge the gap between everyday needs and environmental responsibility.
                By curated a selection 
                of premium eco-friendly products—from solar-powered gadgets to zero-waste 
                essentials—we empower you to make choices that feel good and do good.
                Every product in our store tells a story of recycling, renewal, 
                and respect for nature. Together, let’s redefine the way we consume and build a cleaner future 
                for generations to come.
            </p>
            <h2 className="text-center py-4 text-success">Our Products</h2>
            <div className="row">
                <div className="col-md-3 col-sm-6 mb-3 px-3">
                    <div className="card h-100">
                        <img className="card-img-top img-fluid" src="/1.jpg" alt="" height={160} />
                        <div className="card-body">
                            <h5 className="card-title text-center">Plastic</h5>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 col-sm-6 mb-3 px-3">
                    <div className="card h-100">
                        <img className="card-img-top img-fluid" src="/2.jpg" alt="" height={160} />
                        <div className="card-body">
                            <h5 className="card-title text-center">Solar</h5>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 col-sm-6 mb-3 px-3">
                    <div className="card h-100">
                        <img className="card-img-top img-fluid" src="/3.jpg" alt="" height={160} />
                        <div className="card-body">
                            <h5 className="card-title text-center">Upcycled & Recycled</h5>
                        </div>
                    </div>
                </div>

                <div className="col-md-3 col-sm-6 mb-3 px-3">
                    <div className="card h-100">
                        <img className="card-img-top img-fluid" src="/4.jpg" alt="" height={160} />
                        <div className="card-body">
                            <h5 className="card-title text-center">Home Composting</h5>
                        </div>
                    </div>
                </div>

            </div>


         </div>
        <Footer />
        </>
    )
}

export default AboutPage;