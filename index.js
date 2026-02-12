
    const express = require("express");
const app = express();

app.use(express.json());

app.post("/webhook", (req, res) => {

    const hari = new Date().toLocaleDateString("id-ID", {
        weekday: "long"
    });

    let jadwal = {
        Senin: "07.00-08.30 Matematika\n08.30-10.00 Bahasa Indonesia",
        Selasa: "07.00-08.30 Bahasa Inggris\n08.30-10.00 IPA",
        Rabu: "07.00-08.30 IPS\n08.30-10.00 PPKn",
        Kamis: "07.00-08.30 Seni Budaya\n08.30-10.00 PJOK",
        Jumat: "07.00-08.30 Agama\n08.30-09.30 Prakarya"
    };

    let jawaban = jadwal[hari] || "Hari ini tidak ada jadwal.";

    res.json({
        fulfillmentText: `Jadwal hari ${hari}:\n${jawaban}`
    });
});

app.listen(3000, () => {
    console.log("Server berjalan di port 3000");
});
