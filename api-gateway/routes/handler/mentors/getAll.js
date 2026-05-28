const apiAdapter = require('../../apiAdapter');
const { URL_SERVICE_MENTOR } = process.env; 

// 1. TAMBAHKAN BARIS INI UNTUK MENGECEK ISI URL DI TERMINAL
console.log("Isi URL Mentor saat ini:", URL_SERVICE_MENTOR);

// Proteksi jika URL tidak terbaca dari .env
const targetUrl = URL_SERVICE_MENTOR || "http://localhost:8000";
const api = apiAdapter(targetUrl);

module.exports = async (req, res) => {
    try {
        const media = await api.get('/api/mentors'); 
        return res.json(media.data);
    } catch (error) {
        if (error.response && error.response.status) {
            return res.status(error.response.status).json(error.response.data);
        }
        return res.status(500).json({ 
            status: 'error', 
            message: 'service mentor atau target sedang mati/unavailable' 
        });
    }
}
