import {prisma} from "../database/db"
import { Prisma } from "@prisma/client"

export class UserRepository{
    async create(data: Prisma.UserCreateInput){
        const user = await prisma.user.create({
            data
        })
        return user
    }
}