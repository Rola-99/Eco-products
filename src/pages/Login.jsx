import React from "react";
import { Link } from "react-router-dom";
import { Navbar , Footer } from "../components";

const Login = () =>{
    return(
        <>
         <Navbar />
         <div className="container my-3 py-3">
            <h1 className="text-center text-success">Login</h1>
            <hr />
            <div className="row my-4 col-lg-4 col-sm-8 mx-auto">
                <form>
                    <div className="my-3">
                        <label for="display-4">Email address</label>
                        <input 
                         type="email"
                         className="form-control"
                         id="floatingInput"
                         placeholder="name@example.com"
                         autoComplete="user-name"
                        />
                    </div>

                    <div className="my-3">
                        <label for="floatingPassword display-4">Password</label>
                        <input 
                         type="password"
                         className="form-control"
                         id="floatingPassword"
                         placeholder="password"
                         autoComplete="current-password"
                        />
                    </div>
                    <div className="my-3">
                        <p>Are you new Here<Link to="/register" className="text-decoration-underline text-danger">Register</Link> </p>
                    </div>
                    <div className="text-center">
                        <button className="my-2 mx-auto btn btn-dark" type="submit" disabled>
                            Login
                        </button>

                    </div>

                </form>

            </div>

         </div>
        <Footer />
        </>
    )
}
export default Login;