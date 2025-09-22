const API_URL = "http://localhost:5000/api"


export const getAllTransaction = async() => {
    try{
        const response = await fetch(`${API_URL}/transaction/`)
        return response
    }
    catch(e){
        console.log(e);
        throw e
    }
}

export const getTransaction = async(id) => {
    try{
        const response = await fetch(`${API_URL}/transaction/${id}`)
        return response
    }
    catch(e){
        console.log(e);
        throw e
    }
}


export const addTransaction = async(data) => {
    try{
        const response = await fetch(`${API_URL}/transaction/` ,{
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


export const updateTransaction = async(id, data) => {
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