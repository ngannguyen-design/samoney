const db = require('../models/db.js');

const economicalType = async(req,res)=>{
    try {
		
		const economicalTypes = await db.manyOrNone('select maloaitietkiem, tenloaitietkiem ,laisuathientai, kyhan from loaitietkiem where 1=1', []);
		res.status(200).json([...economicalTypes]);
	} catch(err) {
		res.status(400).json({error: err.message})
	}};

	// const setLoaitk= async (req,res)=>{
	// 	const {maloaitietkiem}=req.body
	// 	try {
	// 		const getinf1 = await db.query('select tenloaitietkiem, laisuathientai from loaitietkiem where maloaitietkiem=$1' ,[maloaitietkiem]);
	// 		res.status(200).json(getinf1)
	// 	  } catch (error) {
	// 		res.status(400).json({ error: error.message })
	// 	  }
	// };
module.exports={
    economicalType
};
