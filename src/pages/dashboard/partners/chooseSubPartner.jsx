import React, { useEffect } from "react";
import  buca from '../../../assets/images/buca.png'
import cerise from '../../../assets/images/cerise.png'
import arrowRight from '../../../assets/images/arrow_circle_right.png'
import { useNavigate, useSearchParams } from "react-router-dom";
import back from '../../../assets/images/arrow_left_alt.png'

const ChooseSubPartner = () => {

    const navigate = useNavigate()
    const [searchParams, setSearchParams] = useSearchParams()
// console.log(searchParams);

    useEffect(()=>{
        // getting the subpartners of a partner
    },[0])

    function toPayment(partner){
        navigate('/dashboard/partner-payment?partner='+partner)
    }

    return(
        <React.Fragment>
            <span style={{cursor:'pointer' ,padding:'40px'}} onClick={()=>navigate(-1)}> <img src={back} alt="" /> </span>
            <div className="partner-body">
                <center>
                    
                <h3 style={{fontWeight:'bold'}}>
                    Avec quel  <span style={{color:'white' ,backgroundColor:'#10B981'}}>partenaire</span> souhaitez vous <br/> 
                    effectuer un reversement ?
                </h3>
                </center>

                <div className="sub-partner-option-container">
                    <div style={{ borderRadius:10,padding:10, border:'solid 1px rgba(0,0,0,0.3)'}}>
                        <div className="sub-partner-option">
                            <div>
                                <img src={buca} alt="" />
                                <div>
                                    <button onClick={()=>toPayment('buca')} style={{width:'200px'}} className="partner-btn">Buca voyage</button>
                                    <span>Située à Yaoundé, BucaVoyage offre la réservation et la gestion de billets</span>
                                </div>
                            </div>
                            <div style={{cursor:'pointer'}} onClick={()=>toPayment('buca')}>
                                <img src={arrowRight} alt="" />
                            </div>
                        </div>
                    </div>

                    <div style={{ borderRadius:10,padding:10, border:'solid 1px rgba(0,0,0,0.3)'}}>
                        <div className="sub-partner-option">
                            <div>
                                <img src={cerise} alt="" />
                                <div>
                                    <button onClick={()=>toPayment('cerise')} style={{width:'200px'}} className="partner-btn">Cerises voyage</button>
                                    <span>Située à Yaoundé, CerisesVoyage offre la réservation et la gestion de billets</span>
                                </div>
                            </div>
                            <div style={{cursor:'pointer'}} onClick={()=>toPayment('cerise')}>
                                <img src={arrowRight} alt="" />
                            </div>
                        </div>
                    </div>
                </div>


            </div>
        </React.Fragment>
    )
}

export default ChooseSubPartner