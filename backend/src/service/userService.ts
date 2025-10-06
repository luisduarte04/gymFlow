import { error } from "console";
import {prisma} from "../database/db"
import bcrypt from "bcryptjs";

const getAll = () => {
    return prisma.user.findMany()
}

const createUser = async (data: {name: string; email: string; password_hash: string;}) => {
    const hashedPassword = await bcrypt.hash(data.password_hash, 10);
    return prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            password_hash: hashedPassword
        }
    })
}

const deleteUser = (id: number) => {
    return prisma.user.delete({
        where: {
            id: Number(id)
        }
    })
}
const updateUser = () => {

}

const authenticateUser = async (data: {email : string, password: string}) => {
    const user = await prisma.user.findFirst({
        where: {
            email: data.email
        }
    })
    if(!user){
        throw new Error("Usuário não encontrado")
    }
    const isPasswordValid = await bcrypt.compare(data.password, user.password_hash);
    if(!isPasswordValid){
        throw new Error("Senha inválida")
    }
}
export default {getAll, createUser, deleteUser, updateUser, authenticateUser}