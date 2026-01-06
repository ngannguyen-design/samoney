const jwt = require('jsonwebtoken');
const db = require('../models/db.js');
const { signupUserModel, signinUserModel } = require('../models/userModel.js');

const createToken = (email, phanquyen) => {
    return jwt.sign({ email, phanquyen }, process.env.SECRET, { expiresIn: '3d' });
}

const signupUser = async (req, res) => {
	const { hotennv, email, matkhau, sdt, phanquyen } = req.body;
    // console.log(req.body);

    try {
        // console.log('sign up user is called');
        const user = await signupUserModel(hotennv, email, matkhau, sdt);
        const { phanquyen } = user;
        console.log(user);
        if(!user) {
            console.log('user is not seen');
            return;
        }

        // create token
        const token = createToken(user.email);

        res.status(200).json( {email, phanquyen ,token, manhanvien} );
    } catch(err) {
        res.status(400).json({error: err.message});
    }
}



const signinUser = async (req, res) => {
	const { email, matkhau } = req.body;
    try {
        const user = await signinUserModel(email, matkhau);

        const { phanquyen, manhanvien } = user;
        const token = createToken(user.email, user.phanquyen);
        res.status(200).json({ email, phanquyen ,token, manhanvien});
    } catch(err) {
        res.status(400).json({error: err.message});
    }
}


module.exports = {
	signinUser,
	signupUser
}