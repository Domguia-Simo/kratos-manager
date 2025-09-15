import React from "react";
import daf from '../../assets/images/daf.png'
import adg from '../../assets/images/adg.png'
import pca from '../../assets/images/pca.png'
import { useNavigate } from "react-router-dom";


const Index = () => {

    const navigate = useNavigate()

    return(
        <React.Fragment>
            <div className="auth-body">
                <div className="profile-title">
                    <b className="green">Veuillez sélectionner votre profil....</b><br/>
                    <span>Votre choix de profil détermine les services et autorisations disponibles.</span>
                </div>

                <div className="profile-container">
                    <div className="profile"  onClick={()=>navigate('login')}>
                        <img src={daf}  />
                        <div>
                            <span>DAF</span>
                            <span>(Directeur adminstratif et fiancier)</span>
                        </div>
                    </div>

                    <div className="profile"  onClick={()=>navigate('login')}>
                        <img src={adg}  />
                        <div>
                            <span>ADG</span>
                            <span>(Administrateur Directeur Generale)</span>
                        </div>
                    </div>

                    <div className="profile"  onClick={()=>navigate('login')}>
                        <img src={pca}  />
                        <div>
                            <span>PCA</span>
                            <span>(President du conseil d'Administration)</span>
                        </div>
                    </div>
                </div>
            </div>
        </React.Fragment>   
    )
}

export default Index