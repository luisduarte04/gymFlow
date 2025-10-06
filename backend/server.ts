import express from 'express';
import userRoute from "./src/routes/userRoute";
import {connectBd} from "./src/database/db"

const app = express();
app.use(express.json());
const port = 3300;



app.use("/user", userRoute)


app.listen(port, () => {
    try{
        console.log(`Servidor rodando na porta ${port}`)
        connectBd()
    }catch(err){
        console.log("Erro ao iniciar servidor")
    }
})