import { Expedicao } from '../models/Expedicao.js';
import { Produto } from '../models/Produto.js';
/*import { validarString } from '../utils/validarString.js';
import { validarInteger } from '../utils/validarInteger.js';*/


export async function cadastrarExpedicao(requisicao, resposta) {
    const hoje = new Date().toLocaleDateString('sv-SE', {
        timeZone: 'America/Sao_Paulo'
    });

    const expedicao = {
        produtoId: requisicao.body.produtoId,
        destinatario: requisicao.body.destinatario,
        quantidade: requisicao.body.quantidade,
        dataSolicitacao: hoje,
        observacao: requisicao.body.observacao
    };

    
    /*if (validarInteger(expedicao.produtoId,1)){
        return resposta.status(400).json({mensagem: "O ID do produto deve ser um número inteiro e maior que zero." })}
    if (validarInteger(expedicao.quantidade,1)){
        return resposta.status(400).json({mensagem: "A quantidade deve ser um número inteiro e maior que zero." })}
    
    if (validarString(expedicao.destinatario,255)){
        return resposta.status(400).json({mensagem: "O destinatário deve ser um campo texto e ter no máximo 255 caracteres."})}
    
    if (validarString(expedicao.observacao,255)){
        return resposta.status(400).json({mensagem: "A observação deve ser um campo texto e ter no máximo 255 caracteres."})}*/
    if (!Number.isInteger(expedicao.produtoId)
        || expedicao.produtoId < 1) {
        return resposta.status(400).json({
            mensagem: 'ID de produto inválido.'
        });
    }

    if (typeof expedicao.destinatario !== "string"||!expedicao.destinatario.trim()) {
        return resposta.status(400).json({mensagem: "O destinatário é obrigatório e deve ser uma string não vazia."});
    }
    if (expedicao.destinatario.trim().length > 255) {return resposta.status(400).json({mensagem: "O destinatário deve conter no máximo 255 caracteres."});
    }

    if (
        !Number.isInteger(expedicao.quantidade)||
        expedicao.quantidade < 1
    ) {
        return resposta.status(400).json({
            mensagem: "A quantidade deve ter no mínimo uma unidade."
        });
    }

    if (expedicao.observacao) {
        if (typeof expedicao.observacao !== "string") {
            return resposta.status(400).json({
                mensagem: "Quando informada, a observação deve ser uma string não vazia."
            });
        }
    
        if (expedicao.observacao.trim().length > 255) {
            return resposta.status(400).json({
                mensagem: "Quando informada, a observação deve conter no máximo 255 caracteres."
            });
        }
    }

    try {
        const produto = await Produto.findByPk(
            expedicao.produtoId
        );

        if (!produto) {
            return resposta.status(404).json({mensagem: 'Produto não encontrado.'});
        } else{
            if(produto.estoque<expedicao.quantidade){
               return resposta.status(400).json({mensagem: 'Quantidade da requisição é maior que o estoque do produto.'});
            }
        }

        const criada = await Expedicao.create(expedicao);
        return resposta.status(201).json(criada);

    } catch (erro) {
        if (erro.name === 'SequelizeValidationError') {
            return resposta.status(400).json({
                mensagem: 'Confira os dados da expedição.'
            });
        }

        return resposta.status(500).json({
            mensagem: 'Erro ao cadastrar expedição.'
        });
    }
}

export async function listarExpedicoes(requisicao, resposta) {
    try {
        const expedicoes = await Expedicao.findAll({
            include: {
                model: Produto,
                as: 'produto'
            }
        });

        return resposta.status(200).json(expedicoes);
    } catch (erro) {
        return resposta.status(500).json({
            mensagem: 'Erro ao listar expedições.'
        });
    }
}

export async function buscarExpedicao(requisicao, resposta) {
    const id = Number(requisicao.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return resposta.status(400).json({
            mensagem: 'ID de expedição inválido.'
        });
    }

    try {
        const expedicao = await Expedicao.findByPk(id, {
            include: { model: Produto, as: 'produto' }
        });

        if (!expedicao) {
            return resposta.status(404).json({
                mensagem: 'Expedição não encontrada.'
            });
        }

        return resposta.status(200).json(expedicao);
    } catch (erro) {
        return resposta.status(500).json({
            mensagem: 'Erro ao buscar expedição.'
        });
    }
}

export async function atualizarExpedicao(requisicao, resposta) {
    const id = Number(requisicao.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return resposta.status(400).json({
            mensagem: 'ID de expedição inválido.'
        });
    }

    const dados = {
        produtoId: requisicao.body.produtoId,
        destinatario: requisicao.body.destinatario,
        quantidade: requisicao.body.quantidade,
        observacao: requisicao.body.observacao
    };

    if (!Number.isInteger(dados.produtoId) || dados.produtoId < 1) {
        return resposta.status(400).json({ mensagem: "ID de produto inválido." });
    }

    if (
        typeof dados.destinatario !== "string" ||
        !dados.destinatario.trim() ||
        !Number.isInteger(dados.quantidade) ||
        dados.quantidade < 1
    ) {
        return resposta.status(400).json({
            mensagem: 'Confira destinatário e quantidade.'
        });
    }

    try {
        const expedicao = await Expedicao.findByPk(id);

        if (!expedicao) {
            return resposta.status(404).json({
                mensagem: 'Expedição não encontrada.'
            });
        }

        const produto = await Produto.findByPk(dados.produtoId);

        if (!produto) {
            return resposta.status(404).json({
                mensagem: 'Produto não encontrado.'
            });
        }

        await expedicao.update(dados);

        return resposta.status(200).json(expedicao);
    } catch (erro) {
        if (erro.name === 'SequelizeValidationError') {
            return resposta.status(400).json({
                mensagem: 'Confira os dados da expedição.'
            });
        }

        return resposta.status(500).json({
            mensagem: 'Erro ao atualizar expedição.'
        });
    }
}

export async function excluirExpedicao(requisicao, resposta) {
    const id = Number(requisicao.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return resposta.status(400).json({
            mensagem: 'ID de expedição inválido.'
        });
    }

    try {
        const removidas = await Expedicao.destroy({
            where: { id: id }
        });

        if (removidas === 0) {
            return resposta.status(404).json({
                mensagem: 'Expedição não encontrada.'
            });
        }

        return resposta.status(204).end();
    } catch (erro) {
        return resposta.status(500).json({
            mensagem: 'Erro ao excluir expedição.'
        });
    }
}

export async function atualizarStatusExpedicao(requisicao, resposta) {
    const id = Number(requisicao.params.id);

    if (!Number.isInteger(id) || id < 1) {
        return resposta.status(400).json({
            mensagem: 'ID de expedição inválido.'
        });
    }

    const status = requisicao.body.status;

    const statusValidos = [
        'PENDENTE', 'EXPEDIDO', 'CANCELADO'
    ];

    if (!statusValidos.includes(status)) {return resposta.status(400).json({mensagem: 'Informe um status válido.'});
    } 


    try {
        const expedicao = await Expedicao.findByPk(id);

        if (!expedicao) {
            return resposta.status(404).json({mensagem: 'Expedição não encontrada.'});
        } else{
            if(expedicao.status==="EXPEDIDO") return resposta.status(409).json({mensagem:"Expedição já realizada."});
            if(expedicao.status==="CANCELADO") return resposta.status(409).json({mensagem:"Expedição foi cancelada."});
        }

        const dados = { status: status };

        if (status === 'EXPEDIDO' && !expedicao.dataExpedicao) {
            dados.dataExpedicao = new Date().toLocaleDateString(
                'sv-SE', { timeZone: 'America/Sao_Paulo' }
            );
        }

        await expedicao.update(dados);

        return resposta.status(200).json(expedicao);
    } catch (erro) {
        return resposta.status(500).json({mensagem: 'Erro ao atualizar status.'});
    }
}

