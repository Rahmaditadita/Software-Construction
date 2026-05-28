const apiAdapter = require('../../apiAdapter');
const api = apiAdapter('http://127.0.0.1:8000');

module.exports = async (req, res) => {
    try {
        const id = req.params.id;
        const mentor = await api.put(`/api/mentors/${id}`, req.body); 
        
        return res.json(mentor.data);
    } catch (error) {
        if (error.response && error.response.status) {
            return res.status(error.response.status).json(error.response.data);
        }
        return res.status(500).json({ 
            status: 'error', 
            message: 'Gagal memperbarui data ke service mentor' 
        });
    }
}
