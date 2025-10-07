class ServiceConversao{
    ConvertCelsiusToFahrenheit(celsius){
        // if (isNaN(celsius)){
        //     throw new Error("Favor inserir somente números!")
        // }
        
        return parseFloat((parseFloat(celsius) * 9 / 5)+32)
    }
    ConvertFahrenheitToCelsius(){}
}
export default new ServiceConversao()