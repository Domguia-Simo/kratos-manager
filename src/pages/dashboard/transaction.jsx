import React from "react";
import back from '../../assets/images/arrow_left_alt.png'
import mtn from '../../assets/images/mtnMoney.jpg'
import orange from '../../assets/images/orangeMoney.jpg'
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

const Transaction = () => {

    const navigate = useNavigate()

    function getColorCode(state){
        switch(state){
            case 'Ordonner':
                return 'orange'
            case 'Valide':
                return 'green'
            case 'Rejeter':
                return 'crimson'
            default:
                return 'grey'
        }
    }

    return(
        <React.Fragment>
            <div style={{padding:10, display:'flex', flexDirection:'column', gap:30}} >
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <span style={{cursor:'pointer'}} onClick={()=>navigate(-1)} >  </span>
                    <h3>Historique des reversements</h3>
                    <span><button className="auth-btn" > 💾 Telecharger </button></span>
                </div>

                <div>
                    <table>
                        <thead>
                            <th>ID</th>
                            <th>Systeme Partenaire </th>
                            <th>Partenaire Business</th>
                            <th>Montant</th>
                            <th>Mode de paiement</th>
                            <th>Date</th>
                            <th>Acteur</th>
                            <th>Status actuel</th>

                        </thead>

                        <tbody>
                        {
                            trans.map((tran ,idx) => {
                                // console.log(tran.mode);
                                
                                return(
                                    <tr key={idx}>
                                        <td>{tran.id}</td>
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
                                        <td>{tran.actor}</td>
                                        <td style={{color:getColorCode(tran.status)}} >{tran.status}</td>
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

export default Transaction