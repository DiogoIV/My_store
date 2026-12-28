import { useContext, useEffect, useState } from 'react'
import { CartContext } from '../../Context/CartContext/CartContext'
import imagens from '../../utils/imagens'

import { Link } from 'react-router-dom'

import './Produtos.css'
import { useParams } from 'react-router-dom'

import { pegarDetalhesProdutos } from '../../api/produtosApi'
import { ProdutosContext } from '../../Context/produtosContext/ProdutosContext'
import { CategoriaContext } from '../../Context/categoriaContext/CategoriaContext'




import { FaStar } from 'react-icons/fa'




function Produtos() {


    const { id } = useParams()
    const [dadosProdutos, setProdutos] = useState([])

    const [erro, setErro] = useState(null)
    const [carregando, setCarregando] = useState(true)

    const { produtos } = useContext(ProdutosContext)



    useEffect(() => {

        setCarregando(true)
        setErro(null)

        async function chamarProdutosApi() {

            try {

                const valorProdutos = await pegarDetalhesProdutos(id)



                if (valorProdutos.status) {

                    setProdutos(valorProdutos.mensagem)

                } else {
                    setErro(valorProdutos.mensagem)
                }



            } catch (error) {

                setErro('Não foi possível conectar ao servidor. Tente novamente.')

                console.error('Erro ao buscar produtos', error)

            } finally {

                setCarregando(false)
            }
        }

        chamarProdutosApi()



    }, [id])



    const { adicionarProduto } = useContext(CartContext)


    const produtosSelecionado = dadosProdutos.find(produto => produto.id === Number(id))


    function produtosRelacionados() {

        if (produtosSelecionado) {

            const produtosRelacio = produtos.filter(item =>
                produtosSelecionado.categoria_id === item.categoria_id && produtosSelecionado.id !== item.id
            )
            return produtosRelacio
        }

        return []
    }

    const produtosRelacio = produtosRelacionados()

    

    const produtosRelacioImagem = produtosRelacio.map(ele =>

        Object.keys(imagens).find(el => el.includes(ele.imagem))

    )

    

    let caminhoImagemPrincipal = ''

    if (produtosSelecionado) {
        caminhoImagemPrincipal = Object.keys(imagens).find(el => el.includes(produtosSelecionado.imagem))

    }



  
    

    const cardProdutosRelacio = produtosRelacio.map((el, index) => {

        

        return (
            <Link to={`/produtos/${el.id}`} className="produto-relacionado-card" key={el.id}>

                <div className="produto-relacionado-img">
                    <img src={imagens[produtosRelacioImagem[index]]} alt={el.alt} />
                </div>

                <div className="produto-relacionado-info">

                    <h3>{el.nome}</h3>

                    <span>
                        R$ {el.preco}
                    </span>


                </div>

            </Link>
        )
    })


   /*Categoria*/
   
   const {categoria} = useContext(CategoriaContext)

   function buscarCategoria () {
        const nomeCategoria = categoria.find(el => el.id === produtosSelecionado.categoria_id)

        
        
        return nomeCategoria.nome
        
   }

    console.log(produtos)

    return (
        <main className='container-principal-produtos'>

            {carregando ? (

                <p>Carregando Produtos</p>

            ) : erro ? (
                <p>{erro}</p>
            ) : !produtosSelecionado ? <p>carregando Produtos</p>: (
                <>
                    <section className='produtos-card'>

                        <div className='descricao-imagem'>
                            <img src={imagens[caminhoImagemPrincipal]} alt={produtosSelecionado.alt} />
                        </div>

                        <div className='card-desc'>

                            <div className='card-valores'>

                                <h1>{produtosSelecionado.nome}</h1>

                                <div className='avaliacoes'>
                                    <div className='estrelas'>
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                        <FaStar />
                                    </div>

                                    <span className='avaliacoes-quantidade'>{`${produtosSelecionado.avaliacao} (${produtosSelecionado.total_avaliacoes} avaliações)`}</span>
                                </div>


                                <div className='card-valores-categoria'>
                                    <p className='preco'> R$    {produtosSelecionado.preco}</p>

                                    <p className='categoria'>Categoria: <span className='categoria-valor'>{buscarCategoria()}</span>
                                    </p>

                                    <p className='categoria'>Rega: <span className='categoria-valor'>{produtosSelecionado.regamento}</span></p>
                                    
                                    <p className='categoria'>Altura: <span className='categoria-valor'>{produtosSelecionado.altura}</span></p>
                                </div>
                            </div>


                            <button type='button' className='btn-card-produtos' onClick={() => adicionarProduto(produtosSelecionado)}>

                                Adicionar ao carrinho

                            </button>

                        </div>

                    </section>


                    <section className='produto-descricao desc01'>

                        <h2>Descrição</h2>
                        <p>{produtosSelecionado.descricao_longa}</p>

                    </section>

                    <section className='produto-descricao'>

                        <h2>Cuidados</h2>

                        <p>{produtosSelecionado.cuidados}</p>
                    </section>

                    <section className='produtos-relacionados'>
                        <h2>Produtos relacionados</h2>

                        <div to="" className='container-card-relacionados'>
                            {cardProdutosRelacio}
                        </div>


                    </section>
                </>
            )}


        </main>
    )
}

export default Produtos