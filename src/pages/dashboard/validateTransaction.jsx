import React from "react";
import orange from '../../assets/images/orangeMoney.jpg'
import mtn from '../../assets/images/mtnMoney.jpg'
import back from '../../assets/images/arrow_left_alt.png'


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


const ValidateTransaction = () => {
    return(
        <React.Fragment>
            <div>
                <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
                    <span style={{cursor:'pointer'}} onClick={()=>navigate(-1)} > <img src={back} alt="" /> </span>
                    <h2>Liste des reversement a valider</h2>
                    <span></span>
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
                                        <td></td>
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

export default ValidateTransaction