import React, { useEffect, useState } from "react";
import mtn from '../../assets/images/mtnMoney.jpg'
import orange from '../../assets/images/orangeMoney.jpg'
import back from '../../assets/images/arrow_left_alt.png'
import { useNavigate, useParams } from "react-router-dom";
import {Modal} from 'react-responsive-modal'

const trans = [ {
    id:'001',
    hour:'10:30:53',
    date:'10.8.2025',
    amount:'500.000',
    partner:'Bucavoyage',
    business:'Kratos travel',
    mode:orange ,
    actor:'ADG',
    status:'Ordonner'
    },]

const ConsultTransaction = () => {

    const navigate = useNavigate()
    const params = useParams()
    const [modal ,setModal] = useState(false)

// console.log(params);

    useEffect(()=>{
        // getting the consaction info from context, localstorage or api
    },[0])

    return(
        <React.Fragment>

            <RejectionModal  open={modal} setOpen={setModal}/>

            <div style={{padding:'0px 10px', display:'flex', flexDirection:'column', gap:0}} >
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <span style={{cursor:'pointer'}} onClick={()=>navigate(-1)} > <img src={back} alt="" /> </span>
                    <h2>Consultation Reversement</h2>
                    <span><button  onClick={()=>navigate('/dashboard/transaction')} className="auth-btn" >Telecharger</button></span>
                </div>

            <div style={{border:'solid 0px red', width:'fit-content', margin:'auto', display:'flex', flexDirection:'column', gap:20}}>
                <div style={{display:'flex', flexDirection:'column', alignItems:'flex-start' }}>
                    <span>Information generale du versement</span>
                    <div style={{border:'solid 0px red'}}>
                        <table  >
                            <thead>
                                <th>Systeme Partenaire </th>
                                <th>Partenaire Business</th>
                                <th>Montant</th>
                                <th>Mode de paiement</th>
                                <th>Date</th>
                                <th>Status</th>

                            </thead>

                            <tbody>
                            {
                                trans.map((tran ,idx) => {
                                    // console.log(tran.mode);
                                    
                                    return(
                                        <tr key={idx}>
                                            <td>{tran.partner}</td>
                                            <td>{tran.business}</td>
                                            <td>{tran.amount}</td>
                                            <td style={{display:"flex", gap:5, alignItems:'center'}}> 
                                                <img src={tran.mode} width={20} height={15} />
                                                <span>
                                                    {tran.mode.split('/')[tran.mode.split('/').length-1].split('.')[0]}
                                                </span>
                                            </td>
                                            <td>{tran.date}</td>
                                            <td style={{color:'grey'}}>{'En attente ...'}</td>
                                        </tr>
                                    )
                                })
                            }
                            </tbody>

                        </table>
                    </div>
                </div>
                    <br/>

                <div style={{display:'flex', flexDirection:'column',alignItems:'flex-start'}}>
                    <span>Historique du versement</span>    
                    <div style={{border:'solid 0px green'}}>
                        <table>
                            <thead>
                                <th>Initiateur </th>
                                <th>Date</th>
                                <th>Heure</th>
                                <th>Action</th>
                                <th>Commentaire</th>
                            </thead>

                            <tbody>
                                <tr>
                                    <td>DAF</td>
                                    <td>10.08.2025</td>
                                    <td>11:0820</td>
                                    <td>{'Versement ordonner'}</td>
                                    <td >{'---'}</td>
                                </tr>
                            </tbody>

                        </table>
                    </div>                
                </div>
                    <br/>

                <div style={{display:'flex', gap:10 ,border:'solid 0px red', width:'fit-content' ,margin:'auto'}}>
                    <button style={{border:'solid 1px #10B981', color:'#10B981'}} onClick={()=>setModal(true)}>Rejetee</button>
                    <button className="auth-btn">Ordonner</button>
                </div>

                </div>

            </div>
        </React.Fragment>
    )
}

export default ConsultTransaction


const RejectionModal = ({open, setOpen}) => {
    return(
        <Modal open={open} onClose={()=>setOpen(false)}  showCloseIcon={false}>
            <div style={{padding:'0px 20px', fontSize:'large'}}>
                <h3><span style={{borderBottom:'solid 5px #10B981'}}>Selec</span>tionner le motif du rejet</h3>
                <div style={{display:'flex', flexDirection:'column', gap:10}}>
                    <label htmlFor="si" style={{display:'flex', gap:5 ,cursor:'pointer'}}>
                        <input id="si" type="checkbox" />
                        <span>Solde insuffisant</span>
                    </label>

                    <label htmlFor="mdte" style={{display:'flex', gap:5 ,cursor:'pointer'}}>
                        <input id='mdte' type="checkbox" />
                        <span>Montant demander trop eleve</span>
                    </label>

                    <label htmlFor="mtf" style={{display:'flex', gap:5 ,cursor:'pointer'}}>
                        <input id='mtf' type="checkbox" />
                        <span>Montant trop faible</span>
                    </label>

                    <label htmlFor="sdf" style={{display:'flex', gap:5 ,cursor:'pointer'}}>
                        <input id='sdf' type="checkbox" />
                        <span>Suspicion de fraude</span>
                    </label>
                </div>
        <br/>
        <center>
                <button className="auth-btn">Valider</button>
        </center>
            </div>
        </Modal>
    )
}