import { Router } from "express";

const router = Router();

import conexao from "../config/database.js";

router.get('/', async (req, res) => {



    try {

        const [produtos] = await conexao.query(
            'SELECT id, nome, descricao, imagem, preco, categoria_id, alt  FROM produtos'
        )

        res.status(200).json({ produtos: produtos })


    } catch (error) {

        console.log('Erro ao estabelecer conexão com Banco de Dados', error)

        res.status(500).json({
            mensagem: 'Erro interno ao buscar produto.'
        })
    }

})

router.get('/:id', async (req, res) => {

    try {
        const id = req.params.id

        const [produtos] = await conexao.query(
            `SELECT * FROM produtos where id = ?`,
            [id]
        )

        res.status(200).json({ produtos: produtos })

    } catch (error) {


        console.log('Erro ao estabelecer conexão com Banco de Dados', error)

        res.status(500).json({
            mensagem: 'Erro interno ao buscar produto.'
        })
    }
})


export default router