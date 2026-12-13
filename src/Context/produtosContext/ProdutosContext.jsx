import { createContext } from "react";
import { pegarProdutos } from '../../api/produtosApi'

export const ProdutosContext = createContext()

export function ProdutosProvider({ Children }) {

    const [produtos, setProdutos] = useState(null)
    const [erro, setErro] = useState(null)
    const [carregando, setCarregando] = useState(true)



    useEffect(() => {


        async function chamarApi() {

            try {

                const valorProdutos = await pegarProdutos()
                setProdutos(produtos)

                if (valorProdutos.status) {

                    setProdutos(valorProdutos.mensagem)

                } else {
                    setErro(valorProdutos.mensagem)
                }

            } catch (error) {
                
                setErro('Não foi possível conectar ao servidor. Tente novamente.')

                console.error('Erro ao chamar Api Produtos', error)
                
            }

        }

        chamarApi()

    }, [])


}