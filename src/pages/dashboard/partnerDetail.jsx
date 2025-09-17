import React from "react";
import { useNavigate } from "react-router-dom";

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
]

const PartnerDetail = () => {
    
    const navigate = useNavigate()
    
    return(
        <React.Fragment>
            <div style={{display:'flex' ,flexDirection:'column', gap:30 ,padding:20}}>
                <div style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
                    <span>back &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;  <b>Detail sur le partenaire</b></span>
                    <span><button style={{backgroundColor:'orange'}} onClick={()=>navigate("/dashboard/payment-account")} >Effectuer un reversement</button></span>
                </div>

                <div style={{display:'flex', gap:20, justifyContent:'space-evenly'}}>
                    <div style={{fontSize:'smaller', display:'flex', flexDirection:'column', gap:10}}>
                        <div className="bordered" style={{display:"flex", flexDirection:'column', gap:5, alignItems:'center', padding:20}}>
                            <img src="" alt="" style={{width:'100px', height:'100px', backgroundColor:'grey', borderRadius:50}} />
                            <span>Buca voyage Yaounde (Mvan)</span>
                        </div>
                        <div className="bordered" style={{padding:20}}>
                            <div style={{textAlign:'center', borderBottom:'solid 1px grey',padding:'5px 0px', marginBottom:5}}>Information de l'agence</div>
                            <div style={{display:'flex', flexDirection:'column', gap:5}}>
                                <span> <span style={{color:'grey'}}>Email</span> bucavoyage@gmail.com </span>
                                <span> <span style={{color:'grey'}} >Siege</span> Yaounde </span>
                                <span> <span style={{color:'grey'}}>Numero de telephone</span> 6******** </span>
                                <span> <span style={{color:'grey'}}>Destination</span> Douala </span>
                                <span> <span style={{color:'grey'}}>Nom Fondateur</span> Domguia Simo </span>

                            </div>
                        </div>
                    </div>
                    <div>
                        <div>
                            <h3 style={{textAlign:'center'}}>Historique des versement</h3>
                             <table>
                            <thead>
                                <th>ID</th>
                                <th>Heure</th>
                                <th>Date</th>
                                <th>Montant</th>
                                <th>Systeme Partenaire</th>
                                {/* <th>Partenaire Business</th> */}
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
                                                {/* <td>{tran.business}</td> */}
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                            </table>
                        </div>

                        <div>
                            <h3 style={{textAlign:'center'}}>Noms des points des paiements</h3>
                             <table>
                            <thead>
                                <th>Nom du point</th>
                                <th>Nom du gerant</th>
                                <th>Numero</th>
                                <th>Email</th>
                                <th>Nom du terminal</th>
                                {/* <th>Partenaire Business</th> */}
                            </thead>
                            <tbody>
                                <tr>
                                    <td>Mvan</td>
                                    <td>Mbarge Martin Jean</td>
                                    <td>6********</td>
                                    <td>mbargemartinjean@gmail.com</td>
                                    <td>Mvanbucavoyage</td>
                                </tr>
                                <tr>
                                    <td>Nsam</td>
                                    <td>Bella Jeanine</td>
                                    <td>6********</td>
                                    <td>bellajeanine@gmail.com</td>
                                    <td>Nsambucavoyage</td>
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

export default PartnerDetail