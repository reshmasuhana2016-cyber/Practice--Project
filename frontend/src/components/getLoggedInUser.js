
const getLoggedInUser  = async() => {
    const token = localStorage.getItem("authToken");
    if(!token) return null;

    try {
        const response = await fetch(`${process.env.REACT_APP_API_URL}/api/users/getuser`, {
            method: "GET",
            headers: {
                "authToken": token
            }
        });
        const data = await response.json();
        if(data.success) return data.data

    }catch(error) {
        return null;
    }
}

export default getLoggedInUser;