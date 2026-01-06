
const { TableName } = require('pg-promise');
const db = require('../models/db.js');

const  changeMinimumDeposit= async(req,res)=>{
    const {name, amount}=req.body
    console.log(req.body);
    try{
      const newMinimumDeposit=await db.query('update thamso set giatri=$1 where tenthamso=$2 returning *',[amount, name]);
      res.status(200).json(newMinimumDeposit)
    } catch (error){
      res.status(400).json({error:error.message})
    }
};
const setSotien= async (req,res)=>{
  try {
      const getinf2 = await db.query('select giatri from thamso where tenthamso=$1',['sotienguitoithieu']);
      res.status(200).json(getinf2)
    } catch (error) {
      res.status(400).json({ error: error.message })
    }
};
module.exports={
        changeMinimumDeposit,
        setSotien
};