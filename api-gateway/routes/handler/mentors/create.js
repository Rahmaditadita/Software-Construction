const apiAdapter = require('../../apiAdapter');
const api = apiAdapter('http://127.0.0.1:8000');

module.exports = async (req, res) => {
    try {
        const mentor = await api.post('/api/mentors', req.body); 
        return res.json(mentor.data);
    } catch (error) {
        if (error.response && error.response.status) {
            return res.status(error.response.status).json(error.response.data);
        }
        return res.status(500).json({ 
            status: 'error', 
            message: 'Gagal menambah data ke service mentor' 
        });
    }
}
