import React from "react";

const Footer = ()=>{
    return(
        <>
          <footer className="mb-0 text-center">
            <div className="d-flex align-items-center justify-content-center pb-5">
                <div className="col-md-6">
                    <p className="mb-3 mb-md-0"> Made with ❤️ by{" "}
                        <a href="#" className="text-decoration-underline fs-5 text-success" target="_blank" rel="noreferrer">Rola Saleh</a>
                    </p>
                    <a className="text-dark fs-4" href="/" target="_blank" rel="noreferrer"></a>
                    <i className="fa fa-github"></i>

                </div>

            </div>

          </footer>
        
        </>
    );
};
export default Footer;