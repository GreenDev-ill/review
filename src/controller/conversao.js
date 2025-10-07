import ServiceConversao from '../service/conversao.js'
class ControllerConversao {
    ConvertCelsiusToFahrenheit(req,res){
        try {
            const celsius = req.body.cel    
            //chama o servicee
            const fahrenheit = ServiceConversao.ConvertCelsiusToFahrenheit(celsius)

            //pega o resultado
            res.status(200).send({data: {celsius,fahrenheit}})
        } catch (error) {
            res.status(400).send({msg:error.message})
        }
    }

    ConvertFahrenheitToCelsius(req,res){

    }
}
export default new ControllerConversao()