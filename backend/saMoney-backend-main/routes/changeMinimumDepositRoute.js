const express=require('express');
const {changeMinimumDeposit,setSotien}=require('../controllers/changeMinimumDepositController');

const router=express.Router();

//
router.patch('/',changeMinimumDeposit);

router.get('/', setSotien);

module.exports=router; 