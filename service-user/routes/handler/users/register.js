const bcrypt = require('bcrypt');
const { User } = require('../../../models');
const Validator = require('fastest-validator');
const v = new Validator();

module.exports = async (req, res) => {
    const schema = {
        name: 'string|empty:false',
        email: 'email|empty:false',
        password: 'string|min:6',
        profession: 'string|optional',
    }

    const validate = v.validate(req.body, schema);
    if (validate.length) {
        return res.status(400).json({
            status: 'error',
            message: validate
        });
    }

    try {
        const hashedPassword = await bcrypt.hash(req.body.password, 10);

        const user = await User.create({
            name: req.body.name,
            email: req.body.email,
            password: hashedPassword,
            profession: req.body.profession,
            role: 'student'
        });

        return res.status(201).json({
            status: 'success',
            message: 'Register berhasil',
            data: {
                id: user.id,
                name: user.name,
                email: user.email,
            }
        });

    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
    const user =await User.findOne({
        where: {email: req.body.email}
    });
    if(user) {
       return res.status(409).json({
        status: 'error',
        messsage: 'email already exist'
       })
    }
    const password = await bcrypt.hash(req.body.password, 10);
    const data = {
        password,
        name: req.body.name,
        email: req.body.email,
        profession: req.body.profession,
        role: 'student'
    };
    const createdUser = await User.create(data);

    return res.json({
        status: 'success',
        data: {
            id: createdUser.id
        }
    });
}