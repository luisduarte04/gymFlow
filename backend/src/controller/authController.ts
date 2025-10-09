import { Request, Response} from "express";
import authService from "../service/authService"

const login = async (req: Request, res: Response) => {
    try{
        const {email, password} = req.body
        const response = await authService.login({email, password})
        return res.status(200).send(response)
    }catch(err){
        console.log(err)
    }
}
export default {login}