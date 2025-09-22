import React from "react";
import mtn from '../../assets/images/mtnMoney.jpg'
import orange from '../../assets/images/orangeMoney.jpg'
import back from '../../assets/images/arrow_left_alt.png'
import { useNavigate } from "react-router-dom";

const trans = [
    {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel',
        mode:orange ,
        actor:'ADG',
        status:'Ordonner'
    },
    {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel',
        mode:mtn ,
        actor:'PCA',
        status:'Valide'
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel',
        mode:mtn ,
        actor:'PCA',
        status:'Rejeter'
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel',
        mode:orange ,
        actor:'PCA',
        status:'En attente'
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel',
        mode:mtn ,
        actor:'ADG',
        status:'Ordonner'
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel',
        mode:mtn ,
        actor:'ADG',
        status:'Ordonner'
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel',
        mode:orange ,
        actor:'PCA',
        status:'Valide'
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel',
        mode:mtn ,
        actor:'PCA',
        status:'Valide'
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel',
        mode:mtn ,
        actor:'PCA',
        status:'Valide'
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel',
        mode:mtn ,
        actor:'PCA',
        status:'Valide'
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel',
        mode:orange ,
        actor:'PCA',
        status:'Ordonner'
    },
        {
        id:'001',
        hour:'10:30:53',
        date:'10.8.2025',
        amount:'500.000',
        partner:'Bucavoyage',
        business:'Kratos travel',
        mode:orange ,
        actor:'PCA',
        status:'Ordonner'
    },
    

]



const PendingTransaction = () => {

    const navigate = useNavigate()

    return(
        <React.Fragment>
            <div style={{padding:10, display:'flex', flexDirection:'column', gap:0}} >
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <span style={{cursor:'pointer'}} onClick={()=>navigate(-1)} > <img src={back} alt="" /> </span>
                    <h2>Liste des reversement a ordonner</h2>
                    <span><button  onClick={()=>navigate('/dashboard/transaction')} style={{backgroundColor:'orange'}} >Historique</button></span>
                </div>

                <div>
                    <table>
                        <thead>
                            <th>Systeme Partenaire </th>
                            <th>Partenaire Business</th>
                            <th>Montant</th>
                            <th>Mode de paiement</th>
                            <th>Date</th>
                            <th>Status</th>
                            <th>Action</th>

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
                                        <td style={{padding:5, cursor:'pointer'}} onClick={()=>navigate('/dashboard/transaction-consultation/'+'fake-id')}>👁</td>
                                    </tr>
                                )
                            })
                        }
                        </tbody>

                    </table>
                </div>

            </div>
        </React.Fragment>
    )
}

export default PendingTransaction