import React from "react";
import mtn from '../../assets/images/mtnMoney.jpg'
import orange from '../../assets/images/orangeMoney.jpg'


const PaymentAccount = () => {
    return(
        <React.Fragment>
            <span style={{padding:'0px 40px'}}>back</span>
            <div>
                <h3 style={{textAlign:'center'}}>Comptes de paiement </h3>
                <div style={{display:'flex' ,justifyContent:'space-evenly'}}>
                    <div className="bordered" style={{padding:20}}>
                        <div style={{textAlign:'center', fontWeight:'bold',paddingBottom:'10px'}}>💰 Recette journaliere</div>
                        <div style={{display:'flex' ,flexDirection:'column' ,gap:10}}>
                            <div className="main-card">
                                <div>
                                    <span>Recette orange money</span>
                                    <span><img src={orange} alt="" height={20} /> 1.500.000 XAF</span>
                                </div>
                                <div>
                                    <span>8%</span>
                                    <span>Janvier</span>
                                </div>
                            </div>
                            <div className="main-card">
                                <div>
                                    <span>Recette Mobile money</span>
                                    <span><img src={mtn} alt="" height={20} /> 1.500.000 XAF</span>
                                </div>
                                <div>
                                    <span>8%</span>
                                    <span>Janvier</span>
                                </div>
                            </div>
                            <div className="main-card">
                                <div>
                                    <span>Recette carte bancaire</span>
                                    <span>💾 1.500.000 XAF</span>
                                </div>
                                <div>
                                    <span>8%</span>
                                    <span>Janvier</span>
                                </div>
                            </div>
                            <div className="main-card">
                                <div>
                                    <span>Wallet <b>(Kratos travel)</b></span>
                                    <span>💳 4.500.000 XAF</span>
                                </div>
                                <div>
                                    <span>8%</span>
                                    <span>Janvier</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div>
                        <div className="bordered" style={{display:'flex' ,justifyContent:'space-evenly' ,alignItems:'center'}}>
                            <div><span style={{color:'grey' ,fontSize:'small'}}>Periode</span> jour</div>
                            <div><span style={{color:'grey' ,fontSize:'small'}}>Systeme partenaire</span> Kratos Travel</div>
                            <div> <button className="auth-btn">Telecherger</button> </div>
                        </div>
                        <div>
                            <h3>Recette journaliere</h3>
                            <table>
                                <thead>
                                    <th>Canal de paiement</th>
                                    <th>Numero compte</th>
                                    <th>Recette journaliere</th>
                                    <th>Date</th>
                                    <th>Heure</th>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Orange Money</td>
                                        <td>694124760</td>
                                        <td>1.500.000 XAF</td>
                                        <td>10.08.2025</td>
                                        <td>11:08:20</td>
                                    </tr>
                                    <tr>
                                        <td>Mobile Money</td>
                                        <td>6776313815</td>
                                        <td>1.500.000 XAF</td>
                                        <td>10.08.2025</td>
                                        <td>11:08:20</td>
                                    </tr>
                                    <tr>
                                        <td>Carte bancaire</td>
                                        <td>Mp0645423588</td>
                                        <td>1.500.000 XAF</td>
                                        <td>10.08.2025</td>
                                        <td>11:08:20</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div>
                            <h3>Journal de synchronisation</h3>
                            <table>
                                <thead>
                                    <th>Partenaire business</th>
                                    <th>Canal de paiement</th>
                                    <th>Motif</th>
                                    <th>Recette journaliere</th>
                                    <th>Date</th>
                                    <th>Heure</th>
                                    <th>Status</th>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>Bucavoyage</td>
                                        <td>Orange Money</td>
                                        <td>Envoie recette</td>
                                        <td>1.500.000 XAF</td>
                                        <td>10.08.2025</td>
                                        <td>11:08:20</td>
                                        <td>✅ Valider</td>
                                    </tr>
                                    <tr>
                                        <td>Cerise voyage</td>
                                        <td>Mobile Money</td>
                                        <td>Envoie recette</td>
                                        <td>500.000 XAF</td>
                                        <td>10.08.2025</td>
                                        <td>11:08:20</td>
                                        <td>✅ Valider</td>
                                    </tr>
                                    <tr>
                                        <td>Cerise voyage</td>
                                        <td>Mobile money</td>
                                        <td>Envoie recette</td>
                                        <td>1.000.000 XAF</td>
                                        <td>10.08.2025</td>
                                        <td>11:08:20</td>
                                        <td>✅ Valider</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </React.Fragment>
    )
}

export default PaymentAccount