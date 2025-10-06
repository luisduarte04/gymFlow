import { PrismaClient } from "@prisma/client";

export const prisma = new PrismaClient()

export const connectBd = async () => {   
    try{
        await prisma.$connect()
        console.log("Conectado ao banco")
    }catch(err){
        console.log("Erro ao conectar com banco")
    }
}