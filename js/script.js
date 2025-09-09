const API_KEY = '1d707ac4c94cac620434e42db90af59c';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';

const SearchForm = document.getElementById('search');
const masukanKota = document.getElementById('i_kota');
const lokasi_terkini = document.getElementById('lokasi_terkini');
const suhuSekarang = document.getElementById('suhu_baru');
const kondisiSekarang = document.getElementById('kondisi_terkini');
const currentHumidity = document.getElementById('kondisi_lembab');

SearchForm.addEventListener('submit', async function(event) {
    event.preventDefault();
    const kota = masukanKota.value.trim();
    if (kota) {
        ambilDataCuaca(kota);
    } else {
        alert('Silakan masukkan nama kota.');
    }
});

async function ambilDataCuaca(city) {
    try {
        const currentData = await dapatkanCuacaSaatIni(city);
        tampilkanCuacaSaatIni(currentData);
    } catch (error) {
        console.error('Gagal memuat data cuaca:', error);
        alert('Gagal memuat data cuaca. Pastikan nama kota benar dan koneksi internet stabil.');
    }
}

async function dapatkanCuacaSaatIni(kota) {
    try {
        const res = await fetch(`${BASE_URL}/weather?q=${kota}&appid=${API_KEY}&units=metric&lang=id`);
        if (!res.ok) {
            alert('Kota tidak ditemukan atau terjadi kesalahan jaringan.');
            throw new Error('Kota tidak ditemukan atau terjadi kesalahan jaringan.');
        }
        const data = await res.json();
        return data;
    } catch (error) {
        console.error('Error saat mengambil data cuaca:', error);
        throw error;
    }
}

function tampilkanCuacaSaatIni(data) {
    lokasi_terkini.textContent = `${data.name}, ${data.sys.country}`;
    suhuSekarang.textContent = `${Math.round(data.main.temp)}°C`;
    kondisiSekarang.textContent = data.weather[0].description;
    currentHumidity.textContent = `Kelembaban: ${data.main.humidity}%`;
}


window.addEventListener('DOMContentLoaded', () => {
    ambilDataCuaca('Jakarta');
});
