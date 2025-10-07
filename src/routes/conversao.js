import express from "express"
import ControllerConversao from '../controller/conversao.js'

const router = express.Router()

//primeiro parametro é o ENDPOINT
router.post('/celFah',ControllerConversao.ConvertCelsiusToFahrenheit)

export default router