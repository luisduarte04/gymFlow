import express from 'express';
import userRoute from "./routes/userRoute";
const app = express();
app.use(express.json());
app.use("/user", userRoute);
const port = 3300;
app.listen(port, () => {
    console.log(`Servidor rodando na porta ${port}`);
});
