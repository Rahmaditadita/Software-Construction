const { User } = require('../../../models');

module.exports = async (req, res) => {
    try {
        let userIds = req.query.user_ids || [];

        // ubah jadi array kalau string
        if (typeof userIds === 'string') {
            userIds = userIds.split(',').map(id => parseInt(id));
        }

        const sqlOptions = {
            attributes: ['id', 'name', 'email', 'role', 'profession', 'avatar']
        };

        if (userIds.length) {
            sqlOptions.where = {
                id: userIds
            };
        }

        const users = await User.findAll(sqlOptions);

        return res.json({
            status: 'success',
            data: users
        });

    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};