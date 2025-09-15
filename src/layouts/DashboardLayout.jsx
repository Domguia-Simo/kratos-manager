import React from "react";
import '../styles/dashboardStyles.css'
import DashboardHeader from "../components/DashboardHeader";
import { Outlet } from "react-router-dom";

const DashboardLayout = () => {
    return(
        <React.Fragment>

            <DashboardHeader/>
            <div className="dashboard-container">
                <Outlet/>
            </div>

        </React.Fragment>
    )
}

export default DashboardLayout