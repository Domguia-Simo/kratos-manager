import React from "react";
import '../../../styles/partnerStyles.css'
import travel from '../../../assets/images/K-travel.png'
import pay from '../../../assets/images/K-pay.png'
import { useNavigate } from "react-router-dom";
import back from '../../../assets/images/arrow_left_alt.png'


const Partner = () => {

    const navigate = useNavigate()

    return(
        <React.Fragment>
            {/* <span style={{cursor:'pointer' ,padding:'40px'}} onClick={()=>navigate(-1)}> <img src={back} alt="" /> </span> */}
            <div className="partner-body">
                <center>
                    
                <h3 style={{fontWeight:'bold'}}>
                    Quel <span style={{color:'white' ,backgroundColor:'#10B981'}}>système partenaire</span><br/> 
                    souhaitez-vous consulter ?
                </h3>
                {/* <br/> */}
                </center>

                <div className="partner-option-container">
                    <div className="partner-option" onClick={()=>navigate('/dashboard/partner-detail')} >
                        <img src={travel} alt="" />
                        <button className="partner-btn">Kratos Travel</button>
                        <span>Automatiser le suivi et le reversement<br/> des recettes de voyage.</span>
                    </div>
                    <div className="partner-option" onClick={()=>navigate('/dashboard/partner-detail')}>
                        <img src={pay} alt="" />
                        <button className="partner-btn">K-Pay</button>
                        <span>Une plateforme unique pour gérer<br/>paiements et reversements</span>
                    </div>
                </div>

<br/><br/>
                <center>
                    <button className="auth-btn" onClick={()=>navigate("/dashboard/add-partner")}> ➕ Ajouter un systeme partenaire</button>
                </center>
            </div>
        </React.Fragment>
    )
}

export default Partner