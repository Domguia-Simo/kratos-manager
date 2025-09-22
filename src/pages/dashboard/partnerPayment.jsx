import React, { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import buca from '../../assets/images/buca-large.png'
import cerise from '../../assets/images/cerise.png'

import mtn from '../../assets/images/mtnMoney.jpg'
import orange from '../../assets/images/orangeMoney.jpg'


import styles from '../../styles/paymentForm.module.css'


const PartnerPayment = () => {

    const navigate = useNavigate()
    const [searchParams, setSearchParams] = useSearchParams()
    const [partner ,setPartner] = useState()
    const [formData, setFormData] = useState({
        amount:'',
        option:'',
        phone:'',
        mode:"mobile"
    })
    const [loading ,setLoading] = useState(false)

    // console.log(searchParams.get('partner'));
    
    useEffect(()=>{
        let partner = searchParams.get('partner')
        setPartner(partner)
    },[0])


    async function initiate(e){
        e.preventDefault()
        console.log(formData);
    }

    function handleChange(e){
        setFormData({...formData, [e.target.name]:e.target.value})
    }

    if(partner){
        return(
            <React.Fragment>
                <div className={styles.paymentContainer}>
                    <div className={styles.paymentLeft}>
                        <img src={partner == 'buca' ? buca : cerise} alt="" />
                        <button disabled style={{border:'dotted 2px grey'}}> {partner  && partner.toUpperCase()} voyage  Yoaunde</button>
                    </div>
                    <div className={styles.paymentRight} >
                        <form action="" onSubmit={initiate}>
                            <div className="form-group">
                                <span>Montant a verser</span>
                                <input type="text" name='amount' value={formData.amount} onChange={handleChange} placeholder="Entrer le montant a reverser" />
                            </div>
    
                            <div className="form-group">
                                <span>Choix de paiement</span>
                                <div className={styles.paymentMode}>
                                    <span onClick={()=>setFormData({...formData, mode:'mobile'})} className={formData.mode == 'mobile' ? styles.activeMode:''}>Paiement Mobile</span>
                                    <span onClick={()=>setFormData({...formData, mode:'bancaire'})} className={formData.mode == 'bancaire' ? styles.activeMode:''}>Paiement Bancaire</span>
                                </div>
                            </div>
    
                            {
                                formData.mode == 'mobile' ? 
                                <>
                                    <div className={styles.mobileOption}>
                                        <label htmlFor="orange">
                                            <img src={orange} alt="" />
                                            <input id='orange' type="radio" name="option" onClick={handleChange} value={'orange'} />
                                        </label>
                                        <label htmlFor="mtn">
                                            <img src={mtn} alt="" />
                                            <input id='mtn' type="radio" name="option" onClick={handleChange} value={'mtn'}/>
                                        </label>
                                    </div>

                                    <div>
                                        <input type="text" value={formData.phone} name="phone" onChange={handleChange}  placeholder="6********" />
                                    </div>
                                
                                </>
                                :
                                <div>Par carte bancaire</div>
                            }
    
                            <div className={styles.btnContainer}>
                                <button onClick={()=>navigate(-1)} className={styles.cancel}>Annuler</button>
                                <button className={styles.validate}>Initier reversement</button>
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