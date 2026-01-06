
const express=require('express');
const { savingList, depositSlip } = require('../controllers/savingsControllers');

const router=express.Router();

router.get('/', savingList);

router.post('/', depositSlip);

module.exports=router; 