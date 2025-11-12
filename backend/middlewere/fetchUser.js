import jwt  from "jsonwebtoken";

const fetchUser = async(req, res, next) => {
    try{
        const token = req.header('authToken');
    if(!token) {
        return res.status(400).json("Access Denied")
    }

    const data = jwt.verify(token, process.env.JWT_SECRET);
    req.user = data
    next();

    }catch(error) {
        return res.status(400).json({success: false, message: "Please authenticate using valid token"});
    }
    
}

export default fetchUser;