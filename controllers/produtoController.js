import { Produto } from "../models/Produto.js";

export async function listarProdutos(requisicao,resposta){
    try{
        const produtosGet = await Produto.findAll({order:[["id","ASC"]]})
        resposta.status(200).json(produtosGet)
    } catch (erro){
        resposta.status(500).send("Erro ao listar os produtos")
    }
}

export async function cadastrarProdutos(requisicao,resposta) {
    const newproduto={
            nome: requisicao.body.nome,
            codigo: requisicao.body.codigo,
            descricao: requisicao.body.descricao,
            estoque: requisicao.body.estoque,
            estoqueMinimo: requisicao.body.estoqueMinimo
        }
        //NOME
        if (typeof newproduto.nome !== "string"||!newproduto.nome.trim()) {
            return resposta.status(400).json({mensagem: "Nome do produto é obrigatório e deve ser uma string não vazia."});
        }
        if (newproduto.nome.trim().length > 255) {return resposta.status(400).json({mensagem: "O nome do produto deve conter no máximo 255 caracteres."});
        }
        
        // CÓDIGO
        
        if (typeof newproduto.codigo !== "string" || !newproduto.codigo.trim()) { 
            return resposta.status(400).json({mensagem: "Codigo do produto é obrigatório e deve ser uma string não vazia."
            });
        }
        
        if (newproduto.codigo.trim().length > 255) {
            return resposta.status(400).json({mensagem: "O código do produto deve conter no máximo 255 caracteres."
            });
        }
        
        // DESCRIÇÃO
        
        if (newproduto.descricao) {
            if (typeof newproduto.descricao !== "string") {
                return resposta.status(400).json({
                    mensagem: "Quando informada, a descrição do produto deve ser uma string não vazia."
                });
            }
        
            if (newproduto.descricao.trim().length > 255) {
                return resposta.status(400).json({
                    mensagem: "Quando informada, a descrição do produto deve conter no máximo 255 caracteres."
                });
            }
        }
        
        // ESTOQUE
        //****************** */
        if (
            !Number.isInteger(newproduto.estoque)||
            newproduto.estoque < 0
        ) {
            return resposta.status(400).json({
                mensagem: "Estoque deve ser um número inteiro não negativo."
            });
        }
        
        // ESTOQUE MÍNIMO
        console.log(newproduto.estoqueMinimo)
        if (
            !Number.isInteger(newproduto.estoqueMinimo)||
            newproduto.estoqueMinimo < 0
        ) {
            return resposta.status(400).json({
                mensagem: "Estoque Minimo deve ser um número inteiro não negatico."
            });
        }
        
        try{
            
            newproduto.nome = newproduto.nome.trim();
            newproduto.codigo = newproduto.codigo.trim();
            newproduto.descricao = newproduto.descricao ?? null;

            console.log(newproduto.nome.trim())
            
            const codigoExiste=await Produto.findOne({where: {codigo:newproduto.codigo}})
            if(codigoExiste){
                return resposta.status(409).json({mensagem:"Código de produto já cadastrado."})
            }
            const produtoCadastrado = await Produto.create(newproduto)
            resposta.status(201).json(produtoCadastrado)
        } catch (erro) {
            resposta.status(500).send("Erro ao cadastrar o produto!")
        }
}

export async function buscarProdutoId(requisicao,resposta) {
    const id=Number(requisicao.params.id)
    if(!Number.isInteger(id)||id<1){
        return resposta.status(400).send('Id do produto tem que ser um número inteiro maior ou igual a 1.')
    }
    try{
            const produtoGetId = await Produto.findByPk(id)
            if(!produtoGetId){
                return resposta.status(404).json({"mensagem":"Produto nao encontrado!"})
            }
            resposta.status(200).json(produtoGetId)
        } catch (erro){
            resposta.status(500).send("Erro ao buscar produto!")
        }
    
}

export async function alterarProdutos(requisicao, resposta) {

    const produtoAtualizado = {
        nome: requisicao.body.nome,
        codigo: requisicao.body.codigo,
        descricao: requisicao.body.descricao,
        //estoque: requisicao.body.estoque,
        estoqueMinimo: requisicao.body.estoqueMinimo
    }

    // NOME
    if (typeof produtoAtualizado.nome !== "string" || !produtoAtualizado.nome.trim()) {
        return resposta.status(400).json({
            mensagem: "Nome do produto é obrigatório e deve ser uma string não vazia."
        });
    }

    if (produtoAtualizado.nome.trim().length > 255) {
        return resposta.status(400).json({
            mensagem: "O nome do produto deve conter no máximo 255 caracteres."
        });
    }

    // CODIGO
    if (typeof produtoAtualizado.codigo !== "string" || !produtoAtualizado.codigo.trim()) {
        return resposta.status(400).json({
            mensagem: "Codigo do produto é obrigatório e deve ser uma string não vazia."
        });
    }

    if (produtoAtualizado.codigo.trim().length > 255) {
        return resposta.status(400).json({
            mensagem: "O código do produto deve conter no máximo 255 caracteres."
        });
    }

    // DESCRIÇÃO
    if (produtoAtualizado.descricao) {

        if (typeof produtoAtualizado.descricao !== "string") {
            return resposta.status(400).json({
                mensagem: "Quando informada, a descrição do produto deve ser uma string não vazia."
            });
        }

        if (produtoAtualizado.descricao.trim().length > 255) {
            return resposta.status(400).json({
                mensagem: "Quando informada, a descrição do produto deve conter no máximo 255 caracteres."
            });
        }
    }

    // ESTOQUE
    // if (produtoAtualizado.estoque == undefined || typeof produtoAtualizado.estoque != 'number' || produtoAtualizado.estoque <= 0) {
    //     return resposta.status(400).json({
    //         mensagem: "Estoque deve ser um número positivo."
    //     });
    // }

    // ESTOQUE MÍNIMO
    if (
        produtoAtualizado.estoqueMinimo == undefined ||
        typeof produtoAtualizado.estoqueMinimo != 'number' ||
        produtoAtualizado.estoqueMinimo <0
    ) {
        return resposta.status(400).json({
            mensagem: "Estoque Minimo deve ser um número positivo."
        });
    }

    const id = Number(requisicao.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return resposta.status(400).json({
            mensagem: "Id do produto tem que ser um número inteiro maior ou igual a 1."
        });
    }

    try {
        const produtoListado = await Produto.findByPk(requisicao.params.id);

        if (!produtoListado) {
            return resposta.status(400).json({
                mensagem: "Produto não encontrado!"
            });
        }

        produtoListado.nome = produtoListado.nome.trim();
        produtoListado.codigo = produtoListado.codigo.trim();
        produtoListado.descricao = produtoListado.descricao ?? null;

        const codigoExiste = await Produto.findOne({
            where: { codigo: produtoAtualizado.codigo }
        });

        if (codigoExiste && codigoExiste.id !== id) {
            return resposta.status(409).json({
                mensagem: "Código de produto já cadastrado."
            });
        }

        await produtoListado.update(produtoAtualizado);

        resposta.status(200).json(produtoListado);

    } catch (erro) {
        resposta.status(500).json({
            mensagem: "Erro ao cadastrar o produto!"
        });
    }
}

export async function apagarProdutos(requisicao, resposta) {

    const id = Number(requisicao.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return resposta.status(400).json({
            mensagem: "Id do produto tem que ser um número inteiro maior ou igual a 1."
        });
    }

    try {

        const produtoDelete = await Produto.findByPk(requisicao.params.id);

        if (!produtoDelete) {
            return resposta.status(404).json({
                mensagem: "Produto nao encontrado!"
            });
        }

        await produtoDelete.destroy();

        resposta.status(200).json({ mensagem: "Produto excluído com sucesso." })

    } catch (erro) {
        resposta.status(500).json({
            mensagem: "Erro ao excluir produto!"
        });
    }
}