import React from "react";
import stat from '../../assets/images/stat.png'
import { useNavigate } from "react-router-dom";
import img1 from '../../assets/images/card-img-1.png'
import img2 from '../../assets/images/card-img-2.png'
import db_icon from '../../assets/images/data_table.png'


const trans = [
    {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel' 
    },
]

const travels = [
    {
        title:'Bucavoyages (Mvan)',
        amount:'100.000 XAF'
    },
    {
        title:'Bucavoyages (Douala)',
        amount:'100.000 XAF'
    },
    {
        title:'Cerisevoyage (Douala)',
        amount:'50.000 XAF'
    },
    {
        title:'Cerisevoyage (Mvan)',
        amount:'50.000 XAF'
    },
]

const Dashboard = () => {

    const navigate = useNavigate()

    return(
        <React.Fragment>

        <div className="dashboard-body">
            <div className="left-block">
                <div className="wallet">
                    <div className="wallet-top">
                        <span>💳</span>
                        <span>⭐</span>
                    </div>
                    <div className="wallet-bottom">
                        <i>wallet principal</i>
                        <div>
                            <b>500.000,00 XAF</b>
                            <span style={{color:'white' ,backgroundColor:'#F59E0B' ,padding:2}}>+4.5%</span>
                        </div>
                    </div>
                </div>

                <div style={{backgroundColor:'#10B98126' ,padding:10 ,borderRadius:10}}>
                    <span>Etat de versement</span>
                    <div style={{display:'flex' ,justifyContent:'space-evenly'}}>
                        <div  onClick={()=>navigate('/dashboard/choose-partner')} style={{ color:'green',display:'flex' ,flexDirection:'column', alignItems:'center', cursor:'pointer'}}>
                            <span>📰</span>
                            {/* <span>1️⃣</span> */}

                            <span>Initier</span>
                        </div>
                        <div  onClick={()=>navigate('/dashboard/pending-transactions')} style={{display:'flex' ,flexDirection:'column', alignItems:'center', cursor:'pointer'}}>
                            <span>📃</span>
                            {/* <span>2️⃣</span> */}

                            <span>Ordonner</span>
                        </div>
                        <div  onClick={()=>navigate("/dashboard/validate-transaction")} style={{display:'flex' ,flexDirection:'column', alignItems:'center', cursor:'pointer'}}>
                            <span>🏦</span>
                            {/* <span>3️⃣</span> */}

                            <span>Valider</span>
                        </div>
                    </div>
                </div>

                <div className="bordered">
                    <b>Reservement initie</b>
                    <div className="travel-container">
                        {travels.map( (travel, idx)=> {
                            return(
                                <div key={idx} className="travel-block">
                                    <div>
                                        <img className="profile-img"/>
                                        <span> {travel.title} </span>
                                    </div>
                                    <i style={{fontSize:'xx-small' ,color:'#10B981' ,paddingTop:10}}>Montant reverser</i>
                                    <b>{travel.amount}</b>
                                </div>
                            )
                        } )}
                    </div>
                </div>

            </div>
            
            <div className="middle-block">
                <div className="main-card-container">
                    <div className="main-card">
                        <div >
                            <div style={{display:'flex', flexDirection:'column'}}>
                                <span>Total Transactions</span>
                                <span style={{display:'flex', gap:'10px',alignItems:'center'}}><img  height={20} src={db_icon} alt="" /> <span>135</span></span>
                            </div>
                            <img src={img1} width={40} height={40} />
                        </div>
                        <div>
                            <span>8%</span>
                            <span>Janvier</span>
                        </div>
                    </div>
                    <div className="main-card">
                        <div>
                            <div style={{display:'flex', flexDirection:'column'}}> 
                                <span>Montant es recettes</span>
                                <span style={{display:'flex', gap:'10px',alignItems:'center'}}><img  height={20} src={db_icon} alt="" /> <span> 1.000.000 XAF</span></span>
                            </div>
                            <img src={img2} width={40} height={40} />
                        </div>
                        <div>
                            <span>8%</span>
                            <span>Janvier</span>
                        </div>
                    </div>
                    <div className="main-card">
                        <div>
                            <div style={{display:'flex', flexDirection:'column'}}>
                                <span>Montant des Versement</span>
                                <span style={{display:'flex', gap:'10px',alignItems:'center'}}><img  height={20} src={db_icon} alt="" /> <span> 500.000</span></span>
                            </div>
                            <img src={img2} width={40} height={40} />
                        </div>
                        <div>
                            <span>8%</span>
                            <span>Janvier</span>
                        </div>
                    </div>
                </div>
                        <br/>
                <div>
                    <b>Historique des transactions</b>
                    <div>
                        <table>
                            <thead>
                                <th>ID</th>
                                <th>Heure</th>
                                <th>Date</th>
                                <th>Montant</th>
                                <th>Systeme Partenaire</th>
                                <th>Partenaire Business</th>
                            </thead>
                            <tbody>
                                {
                                    trans.map((tran ,idx) => {
                                        return(
                                            <tr key={idx}>
                                                <td>{tran.id}</td>
                                                <td>{tran.hour}</td>
                                                <td>{tran.date}</td>
                                                <td>{tran.amount}</td>
                                                <td>{tran.partner}</td>
                                                <td>{tran.business}</td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* <div className="right-block">
                <div>
                    <span>Statistique</span>
                    <img src={stat} alt="Statistique" />
                    <div>
                        <div>
                            <span>Montant des benefices</span>
                            <span>500.000 XAF</span>
                        </div>
                        <div>
                            <span>Montant des recettes</span>
                            <span>500.000 XAF</span>
                        </div>
                        <div>
                            <span>Montant des versement</span>
                            <span>1.000.000 XAF</span>
                        </div>
                    </div>
                </div>

                <div>
                    <span>Gestion des comptes des paiement</span>
                    <div>
                        <span>Aujourd'hui</span>
                        <div>
                            <div></div>
                            <div></div>
                        </div>
                    </div>
                    <div>
                        <span>Hier</span>
                        <div>
                            <div></div>
                            <div></div>
                        </div>
                    </div>
                </div>
            </div> */}
        </div>

        </React.Fragment>
    )
}

export default Dashboard