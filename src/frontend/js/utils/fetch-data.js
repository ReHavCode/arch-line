

import axios from "axios"; 

const fetchData = async (url) => {
    try{
        const response = await axios.get(url);

        return {
            status: response.status ,
            data: response.data
        }

    }catch(error){
        return {
            ok: false,
            status: error.response?.status,
            data: error.response?.data || error.message
        };
    }
    
}


export default fetchData;

