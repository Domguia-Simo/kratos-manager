import React from "react";
import travel from '../../../assets/images/K-travel.png'
import pay from '../../../assets/images/K-pay.png'
import { useNavigate } from "react-router-dom";
import back from '../../../assets/images/arrow_left_alt.png'


const ChoosePartner = () => {

    const navigate = useNavigate()

    return(
        <React.Fragment>
            <span style={{cursor:'pointer' ,padding:'40px'}} onClick={()=>navigate(-1)}> <img src={back} alt="" /> </span>
            <div className="partner-body">
                <center>
                    
                <h3 style={{fontWeight:'bold'}}>
                    Avec quel  <span style={{color:'white' ,backgroundColor:'#10B981'}}>système </span> souhaitez vous <br/> 
                    effectuer un reversement ?
                </h3>
                {/* <br/> */}
                <button style={{backgroundColor:'orange'}}>Historique des transactions</button>
                </center>

                <div className="partner-option-container">
                    <div className="partner-option" onClick={()=>navigate('/dashboard/choose-sub-partner?partner=kratos')} >
                        <img src={travel} alt="" />
                        <button className="partner-btn">Kratos Travel</button>
                        <span style={{fontSize:'small'}}>Automatiser le suivi et le reversement<br/> des recettes de voyage.</span>
                    </div>
                    <div className="partner-option" onClick={()=>navigate('/dashboard/choose-sub-partner?partner=kpay')}>
                        <img src={pay} alt="" />
                        <button className="partner-btn">K-Pay</button>
                        <span>Une plateforme unique pour gérer<br/>paiements et reversements</span>
                    </div>
                </div>

            </div>
        </React.Fragment>
    )
}

export default ChoosePartner