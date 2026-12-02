const API_URL = import.meta.env.VITE_API_URL;

async function pegarProdutos () {

    const res = await fetch(`${API_URL}/produtos`)

    const dados = await res.json()

    return dados.produtos

}


export default pegarProdutos