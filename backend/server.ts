import express from 'express';
import userRoute from "./src/routes/userRoute";
import {connectBd} from "./src/database/db"
import authRoute from './src/routes/authRoute';

const app = express();
app.use(express.json());
const port = 3300;



app.use("/user", userRoute)
app.use("/auth", authRoute)


app.listen(port, () => {
    try{
        console.log(`Servidor rodando na porta ${port}`)
        connectBd()
    }catch(err){
        console.log("Erro ao iniciar servidor")
    }
})