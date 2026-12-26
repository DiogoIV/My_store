import 'dotenv/config';
import express from 'express';
import cors from 'cors';


import authRouter from './routes/auth.js'
import categoriasRouter from './routes/categorias.js'
import produtosRouter from './routes/produtos.js'


const app = express()

app.use(express.json())
app.use(cors({
    origin: [
        'https://my-store-five-plum.vercel.app',
        'http://localhost:5173'
    ]
}))

app.use('/auth', authRouter)
app.use('/categorias', categoriasRouter)
app.use('/produtos', produtosRouter)



const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log('Servidor Rodando na porta', PORT);
});




