import { error } from "console";
import {prisma} from "../database/db"
import bcrypt from "bcrypt";
import {UserRepository} from "../repositories/userRepository"

interface User {
    name: string,
    email: string,
    password: string
}

export class UserService{
    async getAll() {
    return prisma.user.findMany()
    }


    async createUser ({name, email, password}: User){
        const password_hash = await bcrypt.hash(password, 10)
        const userExist = await prisma.user.findUnique({
            where: {
                email
            }
        })
        if(userExist){
            throw new Error("User exists in the system")
        }
        const user =  new UserRepository()
        const userCreated = await user.create({
            name, 
            email,
            password_hash
        })
        return userCreated

    };

    async deleteUser(id: number){
        return prisma.user.delete({
            where: {
                id: Number(id)
            }
        })
    }
}

export default UserService