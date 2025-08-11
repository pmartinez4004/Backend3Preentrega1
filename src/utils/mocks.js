import {fakerES_MX as fa} from '@faker-js/faker'
import {createHash} from "./index.js";


const crearMockPet = () => {
    let name= fa.person.firstName()
    let specie= fa.animal.type()
    let adopted = false
    let owner = null;
    let birthDate = fa.date.past({years: 10})
    return {
        name,
        specie,
        adopted,
        owner,
        birthDate
    }
}

const crearMockUsers = async () => {
    let _id= fa.database.mongodbObjectId()
    let first_name= fa.person.firstName()
    let last_name= fa.person.lastName()
    let email = fa.internet.email()
    let role = fa.helpers.arrayElement(["user","admin"])
    let password = await createHash("coder123")
    let pets = []
    return {
        _id,
        first_name,
        last_name,
        email,
        role,
        password,
        pets
    }
}

export default {
    crearMockPet,
    crearMockUsers,
}