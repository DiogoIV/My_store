import { createContext } from "react";
import { pegarProdutos } from '../../api/produtosApi'
import { useState, useEffect } from "react";

export const ProdutosContext = createContext()

export function ProdutosProvider({ children }) {

    const [produtos, setProdutos] = useState([])
    const [erro, setErro] = useState(null)
    const [carregando, setCarregando] = useState(true)



    useEffect(() => {

        setCarregando(true)

        setErro(null)

        async function chamarApi() {

            try {

                const valorProdutos = await pegarProdutos()

                

                if (valorProdutos.status) {

                    setProdutos(valorProdutos.mensagem)

                } 

                if (!valorProdutos.status) {
                    setErro(valorProdutos.mensagem)
                }

            } catch (error) {
                
                setErro('Não foi possível conectar ao servidor. Tente novamente.')

                console.error('Erro ao chamar Api Produtos', error)
                
            } finally {

                setCarregando(false)

            }

        }

        chamarApi()

    }, [])

    


    return (
        <ProdutosContext.Provider value={

            {
                produtos,
                erro,
                carregando

            }
        }>
        
            {children}


        </ProdutosContext.Provider>

        
    )

    

}