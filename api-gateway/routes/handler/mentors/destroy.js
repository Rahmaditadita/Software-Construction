const apiAdapter = require('../../apiAdapter');
const api = apiAdapter('http://127.0.0.1:8000'); // Terhubung langsung ke Laravel port 8000

module.exports = async (req, res) => {
    try {
        const id = req.params.id; // Mengambil ID dari URL Postman (misal angka 2 atau 6)
        const mentor = await api.delete(`/api/mentors/${id}`); 
        return res.json(mentor.data);
    } catch (error) {
        if (error.response && error.response.status) {
            return res.status(error.response.status).json(error.response.data);
        }
        return res.status(500).json({ 
            status: 'error', 
            message: 'Service mentor tidak merespons atau data tidak ditemukan' 
        });
    }
}
