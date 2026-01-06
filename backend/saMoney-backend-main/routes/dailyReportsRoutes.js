const express=require('express');

const {report}=require('../controllers/dailyReportsControllers');


const router=express.Router();

//
router.get('/',report);
module.exports=router; 