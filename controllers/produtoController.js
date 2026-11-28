import { Produto } from "../models/Produto.js";

export async function listarProdutos(requisicao,resposta){
    try{
        const produtosGet = await Produto.findAll()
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
        if (!newproduto.nome || typeof newproduto.nome != 'string' || newproduto.nome.trim() == '') 
            {return resposta.status(400).send('Nome do produto é obrigatório e deve ser uma string não vazia.');}
        if (!newproduto.codigo || typeof newproduto.codigo != 'string' || newproduto.codigo.trim() == '') 
            {return resposta.status(400).send('Codigo do produto é obrigatório e deve ser uma string não vazia.');}
        
        if (newproduto.descricao) {
            if(typeof newproduto.descricao != 'string' || newproduto.descricao.trim() == '') 
            {return resposta.status(400).send('Descrição do produto é obrigatório e deve ser uma string não vazia.');}}
        
            if (newproduto.estoque == undefined || typeof newproduto.estoque != 'number' || newproduto.estoque <= 0) {
            return res.status(400).send('Estoque deve ser um número positivo.');}
        if (newproduto.estoqueMinimo == undefined || typeof newproduto.estoqueMinimo != 'number' || newproduto.estoqueMinimo <= 0) {
            return res.status(400).send('Estoque Minimo deve ser um número positivo.');}
        try{
            const produtoCadastrado = await Produto.create(newproduto)
            resposta.status(201).json(produtoCadastrado)
        } catch (erro) {
            resposta.status(500).send("Erro ao cadastrar o produto!")
        }
}

export async function buscarProdutoId(requisicao,resposta) {
    try{
            const produtoGetId = await Produto.findByPk(requisicao.params.id)
            if(!produtoGetId){
                return resposta.status(404).json({"mensagem":"Produto nao encontrado!"})
            }
            resposta.status(200).json(produtoGetId)
        } catch (erro){
            resposta.status(500).send("Erro ao buscar produto!")
        }
    
}

export async function alterarProdutos(requisicao,resposta) {
    const produtoAtualizado={
        nome: requisicao.body.nome,
        codigo: requisicao.body.codigo,
        descricao: requisicao.body.descricao,
        estoque: requisicao.body.estoque,
        estoqueMinimo: requisicao.body.estoqueMinimo
    }
    if (!produtoAtualizado.nome || typeof produtoAtualizado.nome != 'string' || produtoAtualizado.nome.trim() == '') 
        {return resposta.status(400).send('Nome do produto é obrigatório e deve ser uma string não vazia.');}
    if (!produtoAtualizado.codigo || typeof produtoAtualizado.codigo != 'string' || produtoAtualizado.codigo.trim() == '') 
        {return resposta.status(400).send('Codigo do produto é obrigatório e deve ser uma string não vazia.');}
    if (produtoAtualizado.descricao) {
        if(typeof produtoAtualizado.descricao != 'string' || produtoAtualizado.descricao.trim() == '') 
        {return resposta.status(400).send('Descrição do produto é obrigatório e deve ser uma string não vazia.');}}
    if (produtoAtualizado.estoque == undefined || typeof produtoAtualizado.estoque != 'number' || produtoAtualizado.estoque <= 0) {
        return res.status(400).send('Estoque deve ser um número positivo.');}
    if (produtoAtualizado.estoqueMinimo == undefined || typeof produtoAtualizado.estoqueMinimo != 'number' || produtoAtualizado.estoqueMinimo <= 0) {
        return res.status(400).send('Estoque Minimo deve ser um número positivo.');}
    try{
        const produtoListado = await Produto.findByPk(requisicao.params.id)
        if(!produtoListado){
        return resposta.status(400).json({"mensagem":"Produto não encontrado!"})
    }
        await produtoListado.update(produtoAtualizado)
        resposta.status(200).json(produtoListado)
    } catch (erro) {
        resposta.status(500).send("Erro ao cadastrar o produto!")
    }
}

export async function apagarProdutos(requisicao,resposta) {
    try{
        const produtoDelete = await Produto.findByPk(requisicao.params.id)
        if(!produtoDelete){
            return resposta.status(404).json({"mensagem":"Produto nao encontrado!"})
        }
        await produtoDelete.destroy()
        resposta.status(204).send()
    } catch (erro){
        resposta.status(500).send("Erro ao excluir produto!")
    }
}