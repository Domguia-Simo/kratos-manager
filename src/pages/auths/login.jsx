import React from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {

    const navigate = useNavigate()

    function submit(e){
        e.preventDefault()
        navigate('/otp')
    }

    return(
        <React.Fragment>
            <span style={{padding:'0px 20px', cursor:'pointer'}} onClick={()=>navigate("/otp")}>back</span>
            <div className="form-container">
                <span className="title">Se connecter</span>
                <form action="" onSubmit={submit}>
                    <div className="form-group">
                        <span>E-mail</span>
                        <input type="text" placeholder="Entrez votre addess e-mail" />
                    </div>

                    <div className="form-group">
                        <span>Mot de passe</span>
                        <input type="password" placeholder="Entrez votre mot de passe" />
                    </div>

                    <button className="auth-btn">Se connecter</button>
                </form>
            </div>
        </React.Fragment>
    )
}

export default Login