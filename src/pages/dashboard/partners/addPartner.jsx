import React from "react";
import back from '../../../assets/images/arrow_left_alt.png'
import { useNavigate } from "react-router-dom";

const AddPartner = () => {
    
    const navigate = useNavigate()
    
    return(
        <React.Fragment>
                <br/>
            <span style={{padding:'40px' ,cursor:'pointer'}} onClick={()=>navigate(-1)} > <img src={back} alt="" /> </span>
            <div className="partner-body">
                <div className="form-container">
                    <span className="title" > <span style={{borderBottom:'solid 5px #10B981'}}>Ajout</span>er un system partenaire</span>
                    <form action="">
                        <div style={{display:'flex', gap:30}}>
                            <div style={{display:'flex' ,flexDirection:'column' ,gap:15}}>
                                <div className="form-group">
                                    <span>Nom de la Structure</span>
                                    <input type="text" placeholder="Entrer le nom de la structure"/>
                                </div>
                                <div className="form-group">
                                    <span>URL du systeme</span>
                                    <input type="text" placeholder="Entrer l'URL du systeme" />
                                </div>
                                <div className="form-group">
                                    <span>Mode d'authentification</span>
                                    <input type="text" placeholder="Entrer le mode d'authentification" />
                                </div>
                            </div>

                            <div className="form-group">
                                <span>Description de la strcuture</span>
                                <textarea style={{height:200, border:'solid 1px rgba(0,0,0,0.2)' ,borderRadius:10, textAlign:'center'}} name="" id="" placeholder="Faite une description de la structure" ></textarea>
                            </div>
                        </div>
                        <button className="auth-btn">Ajouter system</button>
                    </form>
                </div>
            </div>            
        </React.Fragment>
    )
}

export default AddPartner
