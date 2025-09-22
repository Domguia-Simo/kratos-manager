import React from "react";
import { useLocation, useNavigate } from "react-router-dom";
import analytic from '../assets/images/analytics.png'
import money_bag from '../assets/images/money_bag.svg'
import crowd from '../assets/images/crowdsource.png'

import bell from '../assets/images/notifications_active.png'
import search from '../assets/images/search.svg'

const DashboardHeader = () => {

    const location = useLocation()
    const navigate = useNavigate()
// console.log(location.pathname);

    return(
        <React.Fragment>
            <div className="auth-header-container">
                <div><b>Kratos <span className="green">Manager</span></b></div>

                <div className="link-container">
                    <span className={location.pathname == "/dashboard" ? "active-link":''} onClick={()=>navigate("/dashboard")}>
                    <img src={analytic} alt="" /> <span>Dashboard</span>
                    </span>
                    <span className={location.pathname == "/dashboard/partner" ? "active-link":''} onClick={()=>navigate("partner")}>
                    <img src={crowd} alt="" /> 
                    <span>Systeme Partenaire</span></span>
                    <span className={location.pathname == "/dashboard/transaction" ? "active-link":''} onClick={()=>navigate("transaction")}> <img src={money_bag} alt="" /> Reversements</span>
                </div>

                <div className="header-option-container">
                    <span className="header-option"><img src={bell} style={{width:16, height:16}} alt="" /></span>
                    <span className="header-option"><img src={search} style={{width:16, height:16}} alt="" /></span>
                    {/* <span className="header-option">⚙</span> */}
                </div>
            </div>
        </React.Fragment>
    )
}

export default DashboardHeader