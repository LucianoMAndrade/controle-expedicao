import { expect, it, beforeAll, afterAll, beforeEach } from 'vitest';
import request from 'supertest';
import { app } from '../app.js';
import  {sequelize} from "../database.js"
import {Produto} from "../models/Produto.js"

if(process.env.DB_NAME !=="controle_expedicao_teste"){
    throw new Error("Use o banco de dados de teste.")
}

beforeAll(async()=>{
    await sequelize.sync();
});

beforeEach(async()=>{
    await Produto.destroy({
        where:{}
    });
})

afterAll(async()=>{
    await Produto.destroy({
        where:{}
    });
    await sequelize.close()
});

//NOME
it(
    "POST /produtos: retorna 400 quando o nome não existe.",async()=>{
        const produto={
            
            codigo:"ROL-001",
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Nome do produto é obrigatório e deve ser uma string não vazia.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando o nome é vazio.",async()=>{
        const produto={
            nome:"",
            codigo:"ROL-001",
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Nome do produto é obrigatório e deve ser uma string não vazia.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando o nome não é uma string.",async()=>{
        const produto={
            nome:1235,
            codigo:"ROL-001",
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Nome do produto é obrigatório e deve ser uma string não vazia.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando o nome é nulo.",async()=>{
        const produto={
            nome:null,
            codigo:"ROL-001",
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Nome do produto é obrigatório e deve ser uma string não vazia.")
        
    }
);

it(
    "POST /produtos: retorna 400 quando o nome possui mais de 255 caracteres.",async()=>{
        const produto={
            nome:" "+"A".repeat(256)+"",
            codigo:"ROL-001",
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("O nome do produto deve conter no máximo 255 caracteres.")
        
    }
);
//CÓDIGO

it(
    "POST /produtos: retorna 400 quando o código não existe.",async()=>{
        const produto={
            nome:"Rolamento",
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Codigo do produto é obrigatório e deve ser uma string não vazia.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando o código é vazio.",async()=>{
        const produto={
            nome:"Rolamento",
            codigo:"",
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Codigo do produto é obrigatório e deve ser uma string não vazia.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando o código não é uma string.",async()=>{
        const produto={
            nome:"Rolamento",
            codigo:1234,
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Codigo do produto é obrigatório e deve ser uma string não vazia.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando o código é nulo.",async()=>{
        const produto={
            nome:"Rolamento",
            codigo:null,
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Codigo do produto é obrigatório e deve ser uma string não vazia.")
        
    }
);

it(
    "POST /produtos: retorna 400 quando o código possui mais de 255 caracteres.",async()=>{
        const produto={
            nome:"Rolamento",
            codigo:" "+"A".repeat(256)+"",
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("O código do produto deve conter no máximo 255 caracteres.")
        
    }
);


//DESCRICAO

it(
    "POST /produtos: grava um produto no banco de dados mesmo com a descrição não existindo.",async()=>{
        const produto={
            nome:"Rolamento",
            codigo:"ROL-002",
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);

        expect(resposta.status).toBe(201);

        const salvo = await Produto.findByPk(resposta.body.id);

        expect(salvo).not.toBeNull();
        expect(salvo.nome).toBe(produto.nome);
        expect(salvo.codigo).toBe(produto.codigo);
        expect(salvo.estoque).toBe(produto.estoque);
        expect(salvo.estoqueMinimo).toBe(produto.estoqueMinimo);
    }
);
it(
    "POST /produtos: grava um produto no banco de dados mesmo com a descrição nula.",async()=>{
        const produto={
            nome:"Rolamento",
            codigo:"ROL-003",
            descricao:null,
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);

        expect(resposta.status).toBe(201);

        const salvo = await Produto.findByPk(resposta.body.id);

        expect(salvo).not.toBeNull();
        expect(salvo.nome).toBe(produto.nome);
        expect(salvo.codigo).toBe(produto.codigo);
        expect(salvo.estoque).toBe(produto.estoque);
        expect(salvo.estoqueMinimo).toBe(produto.estoqueMinimo);
    }
);
it(
    "POST /produtos: retorna 400 quando a descricao não é uma string.",async()=>{
        const produto={
            nome:"Rolamento",
            codigo:"ROL-DESC1",
            descricao:1234,
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Quando informada, a descrição do produto deve ser uma string não vazia.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando a descrição possui mais de 255 caracteres.",async()=>{
        const produto={
            nome:"Rolamento",
            codigo:"ROL-001",
            descricao:" "+"A".repeat(256)+"",
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Quando informada, a descrição do produto deve conter no máximo 255 caracteres.")
        
    }
);

//ESTOQUE
it(
    "POST /produtos: retorna 400 quando o estoque é negativo.",
    async function () {
        //ARRANGE
        const produto={
            nome:"Rolamento",
            codigo:"ROL-001",
            estoque:-1,
            estoqueMinimo:0
        };
        //ACT
        const resposta=await request(app).post("/produtos").send(produto);
        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Estoque deve ser um número inteiro não negativo.")
        
    }
);

it(
    "POST /produtos: retorna 400 quando o estoque não é informado.",
    async function () {
        //ARRANGE
        const produto={
            nome:"Rolamento",
            codigo:"ROL-001",
            estoqueMinimo:0
        };
        //ACT
        const resposta=await request(app).post("/produtos").send(produto);
        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Estoque deve ser um número inteiro não negativo.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando o estoque é nulo.",
    async function () {
        //ARRANGE
        const produto={
            nome:"Rolamento",
            codigo:"ROL-001",
            estoque:null,
            estoqueMinimo:0
        };
        //ACT
        const resposta=await request(app).post("/produtos").send(produto);
        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Estoque deve ser um número inteiro não negativo.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando o estoque não é um número inteiro",
    async function () {
        //ARRANGE
        const produto={
            nome:"Rolamento",
            codigo:"ROL-001",
            estoque:10.54,
            estoqueMinimo:0
        };
        //ACT
        const resposta=await request(app).post("/produtos").send(produto);
        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Estoque deve ser um número inteiro não negativo.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando o estoque não é do tipo número inteiro",
    async function () {
        //ARRANGE
        const produto={
            nome:"Rolamento",
            codigo:"ROL-001",
            estoque:"abc",
            estoqueMinimo:0
        };
        //ACT
        const resposta=await request(app).post("/produtos").send(produto);
        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Estoque deve ser um número inteiro não negativo.")
        
    }
);


//ESTOQUE MÍNIMO
it(
    "POST /produtos: retorna 400 quando o estoque mínimo é negativo.",
    async function () {
        //ARRANGE
        const produto={
            nome:"Rolamento",
            codigo:"ROL-001",
            estoque:50,
            estoqueMinimo:-10
        };
        //ACT
        const resposta=await request(app).post("/produtos").send(produto);
        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Estoque Minimo deve ser um número inteiro não negatico.")
        
    }
);

it(
    "POST /produtos: retorna 400 quando o estoque mínimo não é informado.",
    async function () {
        //ARRANGE
        const produto={
            nome:"Rolamento",
            codigo:"ROL-001",
            estoque:50,
        };
        //ACT
        const resposta=await request(app).post("/produtos").send(produto);
        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Estoque Minimo deve ser um número inteiro não negatico.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando o estoque mínimo é nulo.",
    async function () {
        //ARRANGE
        const produto={
            nome:"Rolamento",
            codigo:"ROL-001",
            estoque:100,
            estoqueMinimo:null
        };
        //ACT
        const resposta=await request(app).post("/produtos").send(produto);
        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Estoque Minimo deve ser um número inteiro não negatico.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando o estoque mínimo não é um número inteiro.",
    async function () {
        //ARRANGE
        const produto={
            nome:"Rolamento",
            codigo:"ROL-001",
            estoque:10,
            estoqueMinimo:10.54
        };
        //ACT
        const resposta=await request(app).post("/produtos").send(produto);
        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Estoque Minimo deve ser um número inteiro não negatico.")
        
    }
);
it(
    "POST /produtos: retorna 400 quando o estoque mínimo não é do tipo número inteiro.",
    async function () {
        //ARRANGE
        const produto={
            nome:"Rolamento",
            codigo:"ROL-001",
            estoque:100,
            estoqueMinimo:"abc"
        };
        //ACT
        const resposta=await request(app).post("/produtos").send(produto);
        //ASSERT
        expect(resposta.status).toBe(400);
        expect(resposta.body.mensagem).toBe("Estoque Minimo deve ser um número inteiro não negatico.")
        
    }
);


it(
    "POST /produtos: grava um produto no banco de dados.",async()=>{
        const produto={
            nome:"Rolamento",
            codigo:"ROL-001",
            estoque:10,
            estoqueMinimo:0
        };
        
        const resposta=await request(app).post("/produtos").send(produto);

        expect(resposta.status).toBe(201);

        const salvo = await Produto.findByPk(resposta.body.id);

        expect(salvo).not.toBeNull();
        expect(salvo.codigo).toBe(produto.codigo);
        expect(salvo.estoque).toBe(produto.estoque);
    }
);

//GETs

it("GET /produtos: lista os produtos.",async()=>{
    const produto1=await Produto.create({
        nome:"Rolamento-01",
        codigo:"Teste-Lista-01",
        estoque:100,
        estoqueMinino:10

    })
    const produto2=await Produto.create({
        nome:"Rolamento-02",
        codigo:"Teste-Lista-01",
        estoque:100,
        estoqueMinino:10
    })

    const resposta=await request(app).get("/produtos");

    expect(resposta.status).toBe(200);
    expect(Array.isArray(resposta.body)).toBe(true);
    expect(resposta.body).toHaveLength(2);
    expect(resposta.body[0].id).toBe(produto1.id);
    expect(resposta.body[1].id).toBe(produto2.id);
})

it("GET /produtos: Localizar um produto pelo ID.",async()=>{
    const produto1=await Produto.create({
        nome:"Rolamento-01",
        codigo:"Teste-Lista-01",
        estoque:100,
        estoqueMinino:10

    })
    
    const resposta=await request(app).get(`/produtos/${produto1.id}`);

    expect(resposta.status).toBe(200);
    expect(resposta.body.id).toBe(produto1.id);
    expect(resposta.body.codigo).toBe(produto1.codigo);
    
})

it("GET /produtos: Retornar 404 para um produto inexistente.",async()=>{
    const produto1=await Produto.create({
        nome:"Rolamento-01",
        codigo:"Teste-Lista-01",
        estoque:100,
        estoqueMinino:10

    })
    await produto1.destroy();
    
    const resposta=await request(app).get("/produtos/"+produto1.id);

    expect(resposta.status).toBe(404);
    
})

it("GET /produtos: Retornar 404 para um id de produto inválido.",async()=>{

    const resposta=await request(app).get("/produtos/abc");

    expect(resposta.status).toBe(400);
    
})

//PUT

it("PUT /produtos: atualiza os dados de um produto. ",async()=>{
    const produto1=await Produto.create({
        nome:"Rolamento-01",
        codigo:"Teste-Lista-01",
        estoque:100,
        estoqueMinimo:10

    })
    const produto1Alterado={
        nome:"Rolamento-01-Alterado",
        codigo:"Teste-Lista-01-Alterado",
        estoqueMinimo:50
    }
    const resposta=await request(app).put("/produtos/"+produto1.id).send(produto1Alterado);
    expect(resposta.status).toBe(200);
    const salvo=await Produto.findByPk(produto1.id)
    expect(salvo).not.toBeNull();
    expect(salvo.nome).toBe(produto1Alterado.nome)
    expect(salvo.codigo).toBe(produto1Alterado.codigo)
    expect(salvo.estoqueMinimo).toBe(50)
})

it("DELETE /produtos: Exclui um produto. ",async()=>{
    const produto1=await Produto.create({
        nome:"Rolamento-50",
        codigo:"Teste-Lista-50",
        estoque:30,
        estoqueMinimo:3

    })
    const resposta=await request(app).delete("/produtos/"+produto1.id);
    expect(resposta.status).toBe(200);
    expect(resposta.body.mensagem).toBe("Produto excluído com sucesso.");
    const salvo=await Produto.findByPk(produto1.id)
    expect(salvo).toBeNull();
})