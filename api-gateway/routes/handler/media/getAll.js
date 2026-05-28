const apiAdapter = require ('../../apiAdapter');
const {
     URL_SERVICE_MEDIA
} = process.env;

const api = apiAdapter(URL_SERVICE_MEDIA);

module.exports = async (req, res) => {
    try {
        const media = await api.get('/media')
        return res.json(media.data);
    } catch (error) {
        // TAMPILKAN DETAIL ERROR ASLI DI TERMINAL NODE.JS
        console.error("Detail Error Sistem:", error.message);

        if (error.response && error.response.status) {
            return res.status(error.response.status).json(error.response.data);
        }
        return res.status(500).json({ 
            status: 'error', 
            message: 'service mentor atau target sedang mati/unavailable',
            error_reason: error.message // Menampilkan alasan di Postman juga agar instan ketahuan
        });
    }
}

