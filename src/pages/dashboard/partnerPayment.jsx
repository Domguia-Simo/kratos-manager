import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import buca from '../../assets/images/buca.png'
import cerise from '../../assets/images/cerise.png'


const PartnerPayment = () => {

    const navigate = useNavigate()
    const [searchParams, setSearchParams] = useSearchParams()
    const [partner ,setPartner] = useState()
    const [loading ,setLoading] = useState(false)

    // console.log(searchParams.get('partner'));
    
    useEffect(()=>{
        let partner = searchParams.get('partner')
        setPartner(partner)
    },[0])

    if(partner){
        return(
            <React.Fragment>
                <div>
                    <div>
                        <img src={partner == 'buca' ? buca : cerise} alt="" />
                        <button disabled style={{border:'dotted 2px grey'}}> {partner  && partner.toUpperCase()} voyage </button>
                    </div>
                    <div>
                        <form action="">
                            <div>
                                <span>Montant a verser</span>
                                <input type="text" />
                            </div>
    
                            <div>
                                <span>Choix de paiement</span>
                            </div>
    
                            <div>
                                <div></div>
                                <div></div>
                            </div>
    
                            <div>
                                <button>Annuler</button>
                                <button>Initier reversement</button>
                            </div>
    
                        </form>
                    </div>
                </div>
            </React.Fragment>
        )
    }
    else{
        return(
            <React.Fragment>
                <div>
                    Not found
                </div>
            </React.Fragment>
        )
    }
}

export default PartnerPayment