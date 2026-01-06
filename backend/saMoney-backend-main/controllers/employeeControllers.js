const db = require('../models/db.js');

const employeeList = async (req,res)=>{
    try {

		const employees = await db.manyOrNone('select * from nhanvien where 1=1', []);
		res.status(200).json([...employees]);
	} catch(err) {
		res.status(400).json({error: err.message})
	}
};

// add new employee
const addEmployee= async(req,res)=>{
            const {hoten, email, sodt,vitri } = req.body
try {
		const employees = await db.query('insert into nhanvien (hotennv, email, sdt,phanquyen) VALUES ($1, $2, $3,$4) returning *',[hoten,email, sodt,vitri]);
		res.status(200).json([...employees]);
	} catch(err) {
		res.status(400).json({error: err.message})
	}};
// edit employee
const editEmployee= async(req,res)=>{
	const {hoten, email, sodt,vitri, manhanvien } = req.body
	try {
		const employees = await db.query('update nhanvien set hotennv=$1, email=$2, sdt=$3, phanquyen=$4 where manhanvien=$5 returning *',[hoten,email, sodt,vitri,manhanvien]);
		res.status(200).json([...employees]);
	} catch(err) {
		res.status(400).json({error: err.message})
	}};
//delete employee
const deleteEmployee= async(req,res)=>{
    const {manv}=req.body
	try {
		const employees = await db.query('delete from nhanvien where manhanvien=$1 returning *',[manv]);
		res.status(200).json([...employees]);
	} catch(err) {
		res.status(400).json({error: err.message})
	}
};


module.exports={
    employeeList,
    addEmployee,
    editEmployee,
    deleteEmployee
};