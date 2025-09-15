import React from "react";
import "../styles/authStyles.css"

const AuthHeader = () => {
    return(
        <React.Fragment>
            <div className="auth-header-container">
                <div><b>Kratos <span className="green">Manager</span></b></div>
                <div className="header-option-container">
                    <span className="header-option">🔔</span>
                    <span className="header-option">🔍</span>
                    <span className="header-option">⚙</span>
                </div>
            </div>
        </React.Fragment>
    )
}

export default AuthHeader