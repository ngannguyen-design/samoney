
const db = require('../models/db.js');

const createTypePeriod= async (req,res)=>{
    const {name, amount} = req.body
    console.log(req.body);
    // add to the database
    console.log(name, amount);
    try {

      const newTypePeriod = await db.query('insert into loaitietkiem (tenloaitietkiem, laisuathientai, tinhtrang) VALUES ($1, $2,$3) returning *',[name,amount,true]);

      res.status(200).json(newTypePeriod)
    } catch (error) {
      res.status(400).json({ error: error.message })
    }
};

const changeInterestRates= async(req,res)=>{
  const {prop,amount} = req.body
  console.log( {prop,amount});

  // update to the database
  try {
    const newInterestRates = await db.query('update loaitietkiem set laisuathientai=$1 where tenloaitietkiem=$2 returning *',[amount, prop]);

    res.status(200).json(newInterestRates)
  } catch (error) {
    res.status(400).json({ error: error.message })
  }
};


module.exports={
        createTypePeriod,
        changeInterestRates
};