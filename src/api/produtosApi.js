const API_URL = import.meta.env.VITE_API_URL;

async function pegarProdutos () {

    const res = await fetch(`${API_URL}/produtos`)

} 

export default pegarProdutos