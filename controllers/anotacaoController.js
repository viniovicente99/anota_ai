import Anotacao from "../models/anotacaoModel.js"

async function getAll(req, res) {

   try {

     const anotacoes = await Anotacao.findAll();

     res.status(200).json(anotacoes);
     
   } catch (error) {

    res.status(500).json({error: 'Erro interno ', error});
    
   }

};

async function getbyID(req, res) {

    const { id_anotacao } = req.params;

    try {

        const searchedTask = await getByInternalID(id_anotacao);

        if(!searchedTask){

            return res.status(204).json({message: 'Anotação não encontrada.'})
        }

        res.status(200).json(searchedTask);

    } catch (error) {

        res.status(500).json({error: 'Erro inesperado.'});

    }   
    
};

async function create(req, res) {

    const {
        descricao,
        data_criacao,
        id_usuario
    } = req.body;

    try {
        let novaAnotacao = {
            descricao: descricao,
            data_criacao : data_criacao,
            finalizada: false
        }

        if(id_usuario != undefined){
            
            novaAnotacao.id_usuario = id_usuario;
        }

        const anotacaoCriada = await Anotacao.create(novaAnotacao);

        res.status(201).json({message: 'Anotação criada com sucesso.'});

    } catch(error){

        res.status(500).json({error: 'Erro ao criar anotação.', error});

        console.log(error);

    }
    
};

async function update(req, res) {
    
};

async function remove(req, res) {
    
};

async function getByInternalID(id_anotacao) {

   try {

    return await Anotacao.findByPk(id_anotacao);

   } catch (error) {

    res.status(500).json({error: 'Erro interno ', error });

   }
};

export default {getAll, getbyID, create, update, remove};