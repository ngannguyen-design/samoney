const express = require('express');
const {
	employeeList,
	addEmployee,
	editEmployee,
	deleteEmployee

} = require('../controllers/employeeControllers');

const router = express.Router();

//
router.get('/', employeeList);

//
router.post('/', addEmployee);

//
router.patch('/', editEmployee);

//
router.delete('/', deleteEmployee);

module.exports=router; 