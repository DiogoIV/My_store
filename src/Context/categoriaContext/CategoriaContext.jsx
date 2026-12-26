import { useState, useEffect } from "react";
import { createContext } from "react";
import pegarCategorias from "../../api/categoriasApi";


export const CategoriaContext = createContext()

export function CategoriaProvider({ children }) {

    const [categoria, setCategoria] = useState([])
    const [carregandoCategoria, setCarregandoCategoria] = useState(true)
    const [erroCategoria, setErroCategoria] = useState(null)

    useEffect(() => {

        async function chamarCategoria() {

            try {

                const Dadoscategoria = await pegarCategorias()

                if (Dadoscategoria.status) {

                    setCategoria(Dadoscategoria.mensagem)

                } else {
                    setErroCategoria(Dadoscategoria.mensagem)

                    

                }


            } catch (error) {

                setErroCategoria('Não foi possível se conectar ao servidor!')

                console.error(`Erro ao chamar a api Categorias ${error}`)

            } finally {

                setCarregandoCategoria(false)

            }


        }


        chamarCategoria()

    }, [])


    return (
            <CategoriaContext.Provider value={{
                categoria,
                carregandoCategoria,
                erroCategoria
            }}>

                {children}

            </CategoriaContext.Provider>
        )


}