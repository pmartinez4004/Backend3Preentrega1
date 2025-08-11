import { petsService, usersService } from "../services/index.js"
import mocks from "../utils/mocks.js"

const mockingpets = async (req,res) => {   // Genera pets segun parametro o default 100
    let { cant } = req.query
    if(!cant) cant = 100
    let pets = []
    try{
        for(let i = 0; i < cant; i++){
            pets.push(mocks.crearMockPet())
        }
        res.setHeader('Content-Type', 'application/json')
        res.status(200).json(pets);
    }catch(error){
        res.setHeader('Content-Type', 'application/json')
        return res.status(500).json({
            error: 'Error creando pet'
        })
        
    }
}

const mockingusers = async (req,res) => {   // Genera users segun parametro o default 50
    let { cant } = req.query
    if(!cant) cant = 50 
    let users = []
    try {
        for(let i = 0; i < cant; i++){
            users.push( await mocks.crearMockUsers())
        }
        res.setHeader('Content-Type', 'application/json')
        res.status(200).json(users);
    }catch(error){
        res.setHeader('Content-Type', 'application/json')
        res.status(500).json({
            error: 'Error creando usuario'
        })
    }
}

const generateData = async (req,res) => {       // Almacena en Mongo la cantidad de usuarios y pets
    let {users, pets } = req.body;              // enviados en el body del post

    try {
        const petM = []
        const usersM = []
       
        for(let i = 0; i < users; i++){
            usersM.push( await mocks.crearMockUsers())
        }
        for(let i = 0; i < pets; i++){
            petM.push( await mocks.crearMockPet())
        }
        await Promise.all(usersM.map(async (user) => {
            return await usersService.create(user)
        }))
        await Promise.all(petM.map(async (pet) => {
            return await petsService.create(pet)
        }))
        res.setHeader('Content-Type', 'application/json')
        res.status(200).json({
            success: true,
        });

    }catch(error){
        res.setHeader('Content-Type', 'application/json')
        return res.status(500).json({
            error: "Error creando pets-usuarios"
        })
    }
}

export default {
    mockingpets,
    mockingusers,
    generateData,
}