const supabase = require('../config/supabase.js');

const createUser = async (req, res) => {
    const {dni, username} = req.body;

    if(!dni || !username){
        return res.status(400).json({error : 'DNI y username son requeridos'});
    }

    try {
        const {data, error} = await supabase
                                    .from('users')
                                    .insert([{dni,username}])
                                    .select();
        
        if(error) {throw error};
        res.status(201).json(data[0]);
    } catch (error) {
        res.status(500).json({error: error.message});
    }
};

module.exports = {createUser};