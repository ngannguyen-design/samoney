const jwt=require('jsonwebtoken')
const User=require('../models/userModel');
const db=require('../models/db');

const requireAuth = async (req, res, next) => {
    //
    const {authorization}=req.headers
    if(!authorization){
        return res.status(401).json({error: 'Authorization token required'})
    }
    const token = authorization.split(' ')[1];
    try {
        const { email, phanquyen } = jwt.verify(token, process.env.SECRET)
        if(phanquyen === 'none') {
            
            return res.status(401).json({error: 'Wait for admin to authorize you!'})
        }
        req.user = await db.oneOrNone('select * from nhanvien where email = $1', [email]);
        next();
        
    } catch (error) {
        console.log(error)
        res.status(401).json({error: 'Request is not authorized'})
    }
}