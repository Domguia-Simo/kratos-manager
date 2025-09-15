import React from "react";
import { useLocation, useNavigate } from "react-router-dom";

const DashboardHeader = () => {

    const location = useLocation()
    const navigate = useNavigate()
// console.log(location.pathname);

    return(
        <React.Fragment>
            <div className="auth-header-container">
                <div><b>Kratos <span className="green">Manager</span></b></div>

                <div className="link-container">
                    <span className={location.pathname == "/dashboard" ? "active-link":''} onClick={()=>navigate("/dashboard")}>📊 Dashboard</span>
                    <span className={location.pathname == "/dashboard/partner" ? "active-link":''} onClick={()=>navigate("partner")}>🤼 Systeme Partenaire</span>
                    <span className={location.pathname == "/dashboard/transaction" ? "active-link":''} onClick={()=>navigate("transaction")}>💰 Reversements</span>
                </div>

                <div className="header-option-container">
                    <span className="header-option">🔔</span>
                    <span className="header-option">🔍</span>
                    <span className="header-option">⚙</span>
                </div>
            </div>
        </React.Fragment>
    )
}

export default DashboardHeader