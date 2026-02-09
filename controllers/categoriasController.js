import Categorias from "../models/categorias.js";

async function index(req,res) {
    try {
        const categorias = await Categorias.getAllCategorias();
        return res.json(categorias);
    } catch (error) {
        console.log(error);
        return res.status(500).json({error: " Erro ao buscar  categorias"});
    }
}

async  function store(req, res){
    try {
        const categorias = req.body;

        await Categorias.createCategorias(categorias);
        res.status(201).json({ Message: "categorias cadastrado com sucesso!"});
    } catch (error) {
        res.status(500).json({ error: "Erro ao criar categorias"});
    }
}

async function update(req, res) {
    try {
        const {id} =  req.params;
        const categorias =req.body;

        await Categorias.updateCategorias(id, categorias);
        res.status(201).json({menssage: "categorias atualizado com sucesso!"})
    }catch (error) {
        res.json ({error: "Erro ao atualizar categorias!"})
    }
}

async function destroy(req, res) {
    try {
        const {id} = req.params;
        
         await Categorias.deleteCategorias(id);
        res.status(200).json({ Message: "categorias removido com sucesso!"})
    }catch (error) {
        res.json({ message: " Erro ao remover categorias!"})
    }
    
}
export default { index, store, update, destroy };