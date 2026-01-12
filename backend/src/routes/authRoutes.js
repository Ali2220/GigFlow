const express = require('express')
const router = express.Router()
const {validateRegister, validateLogin} = require('../middlewares/validation')

router.post('/register', validateRegister)

module.exports = router