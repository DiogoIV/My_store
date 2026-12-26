import { useContext, useEffect, useState } from 'react'
import { CartContext } from '../../Context/CartContext/CartContext'


import { Link } from 'react-router-dom'

import './Produtos.css'
import { useParams } from 'react-router-dom'

import { pegarDetalhesProdutos } from '../../api/produtosApi'
import { ProdutosContext } from '../../Context/produtosContext/ProdutosContext'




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



    const cardProdutosRelacio = produtosRelacio.map((el) => {

        return (
            <Link to={`/produtos/${el.id}`} className="produto-relacionado-card" key={el.id}>

                <div className="produto-relacionado-img">
                    <img src={el.imagem} alt={el.alt} />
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

    return (
        <main className='container-principal-produtos'>

            {carregando ? (

                <p>Carregando Produtos</p>

            ) : erro ? (
                <p>{erro}</p>
            ) : (
                <>
                    <section className='produtos-card'>

                        <div className='descricao-imagem'>
                            <img src={produtosSelecionado.imagem} alt={produtosSelecionado.alt} />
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

                                    <span className='avaliacoes-quantidade'>{`${produtosSelecionado.avaliacao} (${produtosSelecionado.totalAvaliacoes} avaliações)`}</span>
                                </div>


                                <div className='card-valores-categoria'>
                                    <p className='preco'> R$    {produtosSelecionado.preco}</p>

                                    <p className='categoria'>Categoria: <span className='categoria-valor'>{produtosSelecionado.categoria}</span>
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
                        <p>{produtosSelecionado.descricaoLonga}</p>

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