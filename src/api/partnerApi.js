const API_URL = "http://localhost:5000/api"


export const getAllPartner = async() => {
    try{
        const response = await fetch(`${API_URL}/partner/`)
        return response
    }
    catch(e){
        console.log(e);
        throw e
    }
}

export const getPartner = async(id) => {
    try{
        const response = await fetch(`${API_URL}/partner/${id}`)
        return response
    }
    catch(e){
        console.log(e);
        throw e
    }
}


export const addPartner = async(data) => {
    try{
        const response = await fetch(`${API_URL}/partner/` ,{
            method:'post',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(data)
        })
        return response
    }
    catch(e){
        console.log(e);
        throw e
    }
}


export const updatePartner = async(id, data) => {
    try{
        const response = await fetch(`${API_URL}/partner/${id}` ,{
            method:'put',
            headers:{
                'content-type':'application/json'
            },
            body:JSON.stringify(data)
        })
        return response
    }
    catch(e){
        console.log(e);
        throw e
    }
}