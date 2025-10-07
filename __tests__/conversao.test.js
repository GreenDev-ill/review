import { describe, it, expect} from '@jest/globals'
import ServiceConversao from '../serc/services/conversao.js'
describe ("Testando Celsius to Fahrenheit",() => {
    it("Testando o valor 0", () => {
        const fahrenheit = ServiceConversao.ConvertCelsiusToFahrenheit(0)

        expect(fahrenheit).toBe(32)
    })

    it("Testando o valor 10", () => {
        const fahrenheit = ServiceConversao.ConvertCelsiusToFahrenheit(10)

        expect(fahrenheit).toBe(50)
    })
    it("Testando o valor -25", () => {
        const fahrenheit = ServiceConversao.ConvertCelsiusToFahrenheit(-25)

        expect(fahrenheit).toBe(-13)
    })        
})