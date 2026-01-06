const express=require('express');
const {changeRegulation,createTypePeriod,changeMinimumDeposit,changeInterestRates}=require('../controllers/changeRegulationsControllers');

const router=express.Router();

//
router.post('/',createTypePeriod);

//
router.patch('/',changeInterestRates);

module.exports=router; 