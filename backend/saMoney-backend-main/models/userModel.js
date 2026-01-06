const bcrypt = require('bcrypt');
const validator = require('validator');
const db = require('./db.js');

const signupUserModel = async (hotennv, email, matkhau, sdt) => {
	console.log('user model is called');
	if(!email || !matkhau) {
		throw Error('Email and password are required');
	}

	if(!validator.isEmail(email)) {
        throw Error('Email is not valid');
    }

    if(!validator.isStrongPassword(matkhau)) {
        throw Error('Password is not strong enough');
    }

	const exist = await db.oneOrNone('select * from nhanvien where email = $1 limit 1', [email]);
	// console.log(exist);
	if(exist) {
		throw Error('Email already in use');
	}

	const salt = await bcrypt.genSalt(10);
	const hash = await bcrypt.hash(matkhau, salt);
	const user = await db.one('insert into nhanvien(hotennv, email ,matkhau, sdt ,phanquyen) values($1, $2, $3, $4, $5) returning *', [hotennv, email, hash, sdt ,'employee']);
	
	// console.log(user, 'line 29');
	return Promise.resolve(user);
}


const signinUserModel = async (email, matkhau) => {
	if(!email || !matkhau) {
		throw Error('Email and password are required');

	}

	const user = await db.oneOrNone('select * from nhanvien where email = $1 limit 1', [email]);
	if(!user) {
		throw Error('Incorrect email!');
	}
	const match = await bcrypt.compare(matkhau, user.matkhau);
	if(!match) {
		throw Error('Incorrect password!');
	}

	return Promise.resolve(user);
}

module.exports = {
	signupUserModel,
	signinUserModel
}