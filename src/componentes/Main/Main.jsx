import { useEffect, useState, useContext } from "react";
import { Link } from "react-router-dom";


import './Main.css'

import { IoFlowerOutline, IoIosArrowBack, IoIosArrowForward, PiCactusBold, LuFlower, PiPlant, PiGridFour } from '../../assets/icons'

import { ambiente_decorado_destaque, restaurante_decorado_destaque, sala_decorado_destaque } from '../../assets/imagens/ofertas_destaques'

import { destaques } from "../../data/destaques/destaque";

import ProductCard from "../ProductCard/ProductCard";

import pegarCategorias from '../../api/categoriasApi.js';

import { ProdutosContext } from "../../Context/produtosContext/ProdutosContext.jsx";



function Main() {


    /*destaques*/


    const [index, setIndex] = useState(0)


    const destaquesatual = destaques[index]

    function next() {
        setIndex((next) =>
            next === destaques.length - 1 ? 0 : next + 1
        )
    }

    function prev() {
        setIndex((prev) =>
            prev === 0 ? destaques.length - 1 : prev - 1
        )
    }

    /*categorias*/

    const [categoriaSelecionada, setCategoriaSelecionada] = useState(0);

    const [categoriaDados, setCategoriaDados] = useState([])

    const [carregandoCategoria, setCarregandoCategoria] = useState(true)

    const [erroCategoria, setErroCategoria] = useState(null)



    useEffect(() => {

        setErroCategoria(null)

        setCarregandoCategoria(true)

        const chamarApi = async () => {

            try {

                const categorias = await pegarCategorias()

                if (categorias.status === true) {

                    setCategoriaDados(categorias.mensagem)

                } else {

                    setErroCategoria(categorias.mensagem)

                }

            } catch (error) {

                setErroCategoria('Não foi possível se conectar ao servidor!')

                console.error(`Erro ao chamar a api Categorias ${error}`)



            } finally {

                setCarregandoCategoria(false)

            }

        }

        chamarApi()




    }, [])

    const todasCategorias = [
        {
            id: 0,
            nome: 'Todos'
        },
        ...categoriaDados,

    ]





    const iconesCategorias = {
        Todos: PiGridFour,
        Cactos: PiCactusBold,
        Flores: LuFlower,
        Suculentas: IoFlowerOutline,
        'Plantas verdes': PiPlant
    }


    const categoriasredender = todasCategorias.map((cat) => {

        const Icon = iconesCategorias[cat.nome]

        return (
            <div className="card_categorie" key={cat.id}>

                <button className={`btn_categorie ${cat.id === categoriaSelecionada ? 'active' : ''}`} onClick={() => setCategoriaSelecionada(cat.id)}>

                    <Icon className="icon_categorie" />

                    <span className="desc-categorie">
                        {cat.nome}
                    </span>
                </button>

            </div>
        )
    })



    /* cards*/

    const { produtos, erro, carregando } = useContext(ProdutosContext)

    const [vermais, setMais] = useState(false)

    function verificar() {
        if (!vermais) {

            return produtos.slice(0, 8)
        } else {
            return produtos
        }
    }


    const produtosFiltrados = categoriaSelecionada === 0 ? verificar() : produtos.filter(el => el.categoria_id === categoriaSelecionada)


    const cards = produtosFiltrados.map((el) => {

        return <ProductCard key={el.id} produto={el} />
    })



    return (

        <main className="container-main">

            <section className="container-carousel" >

                <div className="container_img_destaque" key={destaquesatual.id}>
                    <img src={destaquesatual.img} alt={destaques.alt} className="img_carousel" />

                </div>

                <div className="desc-carousel">
                    <h2>{destaquesatual.titulo}</h2>
                    <p>
                        {destaquesatual.desc}
                    </p>
                    <Link to={`/carousel/${destaquesatual.slug}`} className="btn-ver-mais">Ver mais</Link>
                </div>

                <div className="carousel-controls">

                    <button className="btn_left" onClick={prev}>
                        <IoIosArrowBack />

                    </button>


                    <button className="btn_right" onClick={next}><IoIosArrowForward /></button>
                </div>
            </section>

            <section className="container_categorie">

                {carregandoCategoria ? <p>Carregando as categorais...</p> : erroCategoria ? <p>{erroCategoria}</p> : carregandoCategoria.length === 0 ?  <p>Categorias Indisponiveis</p>: categoriasredender}


            </section>

            <section className="container_products">

                {carregando === true ? <p>Carregando os produtos...</p> : erro ? <p>{erro}</p> : produtos.length === 0 ? <p>Produtos Indisponiveis</p>: (

                    <>

                        <div className='container-products-cards'>

                            {cards}

                        </div>

                        {categoriaSelecionada === 0 && (

                            <button onClick={() => setMais(!vermais)} className='btn-exibir'>
                                {vermais ? 'Mostrar menos ▲' : "Mostrar mais ▼"}
                            </button>
                        )

                        }
                    </>
                )}


            </section>

            <section className="container_destaques">

                <div className="desc_destaques">
                    <h2>Inspire-se para transformar seu espaço</h2>
                    <p>Veja como plantas podem transformar diferentes ambientes.</p>
                </div>

                <div className="container_img-destaques ">

                    <div className="img_destaques img-destaques-01">
                        <img src={sala_decorado_destaque} alt="sala_decorada" />
                    </div>

                    <div className="img_destaques">
                        <img src={restaurante_decorado_destaque} alt="Restaurante_decorado" />
                    </div>

                    <div className="img_destaques img-destaques-03">
                        <img src={ambiente_decorado_destaque} alt="ambiente_decorado" />
                    </div>

                </div>

            </section>

        </main>
    )
}

export default Main