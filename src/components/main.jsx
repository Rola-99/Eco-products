import React from "react";

const Home = ()=>{
    return(
        <>
          <div className="hero border-1 pb-3">
            <div className="card bg-dark text-white border-0 mx-3">
                <img
                 className="card-img img-fluid"
                 src="./assets/cover4.jpg"
                 alt="Card"
                 style={{height: "50vh" , objectFit: "cover"} }
                />
                <div className="card-img-overlay d-flex align-items-center">
                    <div className="container">
                        <div className="bg-dark opacity-25 p-4 rounded-3 d-inline-block">
                            <h5 className="card-title fs-1 text fw-bold text-white mb-3">Welcome to Eco-World</h5>
                            <p className="card-text fs-5 text-white d-none d-sm-block">Welcome to our store! Discover a wide range of sustainable and eco-friendly products designed for a greener lifestyle. Enjoy high-quality, ethically sourced items that protect our planet without compromising on style. Start your journey toward a better future with us today.</p>

                        </div>
                        
                    </div>

                </div>

            </div>

          </div>
        </>

    )
}
export default Home;