const API_URL = import.meta.env.VITE_API_URL;

async function pegarProdutos() {

    const res = await fetch(`${API_URL}/produtos`)

    const dados = await res.json()


    

    if (!res.ok) {

        return {

            status: false,
            mensagem: dados.mensagem
            
        }

    }

    return {
        status: true,
        mensagem: dados.produtos
    }

}


async function pegarDetalhesProdutos(id) {

    const res = await fetch(`${API_URL}/produtos/${id}`)

    const dados = await res.json()

    if (!res.ok) {

        return {

            status: false,
            mensagem: dados.mensagem
            
        }

    }

    return {
        status: true,
        mensagem: dados.produtos
    }

}


export { pegarProdutos, pegarDetalhesProdutos }