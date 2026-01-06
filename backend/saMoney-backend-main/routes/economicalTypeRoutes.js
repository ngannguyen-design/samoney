const express=require('express');
const { economicalType,}=require('../controllers/economicalTypeControllers');

const router=express.Router();

//
router.get('/',economicalType);

//router.get('/001',setLoaitk);

module.exports=router; 