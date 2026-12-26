
import { Router } from "express";

const router = Router()

import conexao from '../config/database.js'

router.get('/', async (req, res) => {

   try {

      const [categorias] = await conexao.query(

         'SELECT * FROM categoria'

      );


      return res.status(200).json({ categoria: categorias })


   } catch (error) {
      
      console.log('Erro ao estabelecer conexão com Banco de Dados', error)

      res.status(500).json({
         mensagem: 'Erro interno ao buscar as categorias.'
      })
   }

})

export default router


