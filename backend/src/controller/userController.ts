import { Request, Response} from "express";
import userService from "../service/userService"

const getAll = async (req: Request, res: Response) => {
    const response = await userService.getAll()
    return res.status(200).send(response)

};


const createUser = async (req: Request, res: Response) => {
    try{
        const {name, email, password_hash} = req.body
        const response = await userService.createUser({name, email, password_hash})
        console.log(response)
        return res.status(200).send(response)
    }catch(err){
        console.log(err)
        return res.status(400).send(err)
    }

}

const deleteUser = async (req: Request, res: Response) => {
    try {
        const id = Number(req.params.id)
        const response = await userService.deleteUser(id)
        return res.status(200).send({message: "Deletado com sucesso", response})
    } catch (err) {
        console.log(err);
        return res.status(400).send({ error: "Erro ao deletar usuário" });
    }
};

const updateUser = async (req: Request, res: Response) => {
    try {
    
    } catch (err) {
        console.log(err);
        return res.status(400).send({ error: "Erro ao atualizar usuário" });
    }
};

const authenticateUser = async( req: Request, res: Response) => {
    try{
        const { email, password } = req.body
        const response = await userService.authenticateUser({email, password})
        console.log("Validado com sucesso")
        return res.status(200).send(response)
    }catch(err){
        console.log(err)
        res.status(400).send(err)
    }
}

export default { getAll, createUser, deleteUser, updateUser, authenticateUser};