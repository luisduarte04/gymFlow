import { Request, Response} from "express";
import userService from "../service/userService";


export class UserController{

    async getAll(req: Request, res: Response) {
        const response = new userService()
        await response.getAll()
        return res.status(200).send(response)
    };
    
    async createUser(req: Request, res: Response){
        try{
            const {name, email, password} = req.body
            const response = new userService
            const userCreated = await response.createUser({name, email, password})
            return res.status(200).send({
                nome: userCreated.name,
                email: userCreated.email,
                senha: userCreated.password_hash
            })
        }catch(err){
            console.log(err)
            return res.status(400).send(err)
        }
    }
    
    async deleteUser(req: Request, res: Response){
        try {
            const id = Number(req.params.id)
            const response = new userService()
            return res.status(200).send({message: "Deletado com sucesso", response})
        } catch (err) {
            console.log(err);
            return res.status(400).send({ error: "Erro ao deletar usuário" });
        }
    };
    
    async updateUser(req: Request, res: Response){
        try {
        
        } catch (err) {
            console.log(err);
            return res.status(400).send({ error: "Erro ao atualizar usuário" });
        }
    };
    
    async authenticateUser( req: Request, res: Response) {
        try{
            const { email, password } = req.body
            const response = new userService()
            console.log("Validado com sucesso")
            return res.status(200).send(response)
        }catch(err){
            console.log(err)
            res.status(400).send(err)
        }
    }
}

export default UserController