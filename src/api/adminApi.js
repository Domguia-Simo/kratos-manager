const API_URL = "http://localhost:5000/api"

export const login = async (email ,password) =>{
    try{
        const response = await fetch(`${API_URL}/auth/login`, {
            method:'post',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify({email ,password})
        })
        const data = response.json()
        return response
        // if(!response.ok){
        //     throw
        // }
    }
    catch(e){
        console.log(e);
        throw e
    }
}
