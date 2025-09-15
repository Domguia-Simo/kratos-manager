import React from "react";
import { Outlet } from "react-router-dom";
import AuthHeader from "../components/AuthHeader";

const AuthLayout = () => {
    return(
        <React.Fragment>
            <AuthHeader/>
            <div className="auth-container">
                <Outlet/>
            </div>
        </React.Fragment>
    )
}

export default AuthLayout