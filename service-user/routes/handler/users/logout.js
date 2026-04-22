const { User } = require('../../../models');
const RefreshToken = require('../../../models/RefreshToken');

module.exports = async (req, res) => {
    try {
        const userId = req.body.user_id;

        const user = await User.findByPk(userId);
        if (!user) {
            return res.status(404).json({
                status: 'error',
                message: 'User not found'
            });
        }

        await RefreshToken.destroy({
            where: { user_id: userId }
        });

        return res.json({
            status: 'success',
            message: 'Refresh token deleted'
        });

    } catch (error) {
        return res.status(500).json({
            status: 'error',
            message: error.message
        });
    }
};