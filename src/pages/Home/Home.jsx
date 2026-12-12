import {pegarProdutos} from '../../api/produtosApi'

import Main from '../../componentes/Main/Main'
import { useEffect, useState } from 'react'


function Home() {

    const [produtos, setProdutos] = useState([])

    
    useEffect(()=> {
        

        async function chamarApi() {
            
            try {

                const produtos = await pegarProdutos()
                setProdutos(produtos)

            } catch(error) {

                console.error('Erro ao chamar Api Produtos',error)
                return         
            }

        }

        chamarApi()

    }, [])


    return (
        <Main produtos={produtos} />
    )
}

export default Home