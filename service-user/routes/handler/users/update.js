const bcrypt = require('bcrypt');
const { User } = require('../../../models');
const Validator = require('fastest-validator');
const v = new Validator();

module.exports = async (req, res) => {
    const schema = {
        name: 'string|optional',
        email: 'email|optional',
        password: 'string|min:6|optional',
        profession: 'string|optional',
        avatar: 'string|optional'
    };

    const validate = v.validate(req.body, schema);
    if (validate.length) {
        return res.status(400).json({
            status: 'error',
            message: validate
        });
    }

    try {
        const id = req.params.id;

        const user = await User.findByPk(id);
        if (!user) {
            return res.status(404).json({
                status: 'error',
                message: 'User not found'
            });
        }

        // cek email kalau diubah
        if (req.body.email) {
            const checkEmail = await User.findOne({
                where: { email: req.body.email }
            });

            if (checkEmail && checkEmail.id !== user.id) {
                return res.status(409).json({
                    status: 'error',
                    message: 'Email already exists'
                });
            }
        }

        // hash password kalau diisi
        let hashedPassword = user.password;
        if (req.body.password) {
            hashedPassword = await bcrypt.hash(req.body.password, 10);
        }

        const {
            name = user.name,
            email = user.email,
            profession = user.profession,
            avatar = user.avatar
        } = req.body;

        await user.update({
            name,
            email,
            password: hashedPassword,
            profession,
            avatar
        });

        return res.json({
            status: 'success',
            data: {
                id: user.id,
                name,
                email,
                profession,
                avatar
            }
        });

    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};