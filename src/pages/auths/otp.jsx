import React from "react";
import { useNavigate } from "react-router-dom";

const OTP = () => {

    const navigate = useNavigate()

    function submit(e){
        e.preventDefault()
        navigate('/dashboard')
    }

    return(
        <React.Fragment>
            <div className="form-container">
                <span className="title">Code OTP</span><br/>
                <form action="" onSubmit={submit}>
                    <div className="otp-input-container">
                        <input type="text" maxLength={1} />
                        <input type="text"  maxLength={1}/>
                        <input type="text"  maxLength={1}/>
                        <input type="text"  maxLength={1}/>
                        <input type="text"  maxLength={1}/>
                        <input type="text"  maxLength={1}/>
                    </div><br/>

                    <button className="auth-btn">Se connecter</button>

                </form>
            </div>
        </React.Fragment>
    )
}

export default OTP