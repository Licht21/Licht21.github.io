# Sistem Klasifikasi Derajat Luka Bakar Berbasis Website

Sistem web untuk mengklasifikasikan gambar luka bakar ke dalam **Derajat 1, Derajat 2, atau Derajat 3** menggunakan model TensorFlow. Pengguna dapat mengunggah foto luka bakar, melihat tingkat keyakinan prediksi, deskripsi luka, dan panduan penanganan awal.

> **Peringatan:** Sistem ini dibuat sebagai pendukung skripsi dan bukan alat diagnosis medis. Untuk luka bakar yang serius atau membahayakan, segera hubungi tenaga medis.

## Fitur

- Unggah gambar luka bakar dalam format JPG/JPEG atau PNG.
- Validasi ukuran gambar maksimal 5 MB.
- Pengiriman gambar ke backend melalui multipart HTTP.
- Klasifikasi luka bakar ke derajat 1, 2, atau 3.
- Tampilan persentase tingkat keyakinan prediksi.
- Deskripsi karakteristik setiap derajat luka bakar.
- Rekomendasi penanganan awal berdasarkan derajat luka.
- Tampilan responsif untuk layar lebar dan perangkat berukuran kecil.

## Arsitektur

```text
Browser / Flutter Web
        |
        | POST multipart/form-data
        | field: image
        v
FastAPI Backend (:8000)
        |
        | Preprocessing gambar 224 x 224 RGB
        v
Model TensorFlow (.keras)
        |
        | Softmax + argmax
        v
{ classification: 1 | 2 | 3, confidence: 0-100 }
```

## Teknologi

### Frontend

- Flutter
- Dart
- `image_picker`
- `http`
- ValueNotifier untuk state aplikasi

Kode frontend berada di direktori `frontend_burns/`.

### Backend

- Python
- FastAPI
- Uvicorn
- TensorFlow/Keras
- Pillow
- NumPy

Kode backend berada di direktori `backend_burns/`.

## Struktur Direktori

```text
.
|-- backend_burns/
|   |-- main.py
|   |-- requirements.txt
|   `-- burns_model_final_without_softmax_b16e20lr0001 (2).keras
`-- frontend_burns/
    |-- lib/
    |   |-- components/                  # Komponen tampilan desktop
    |   |-- components/mobile_components/ # Komponen tampilan responsif
    |   |-- state/                       # State klasifikasi dan hasil
    |   |-- utilities/                   # Upload, prediksi, dan validasi
    |   `-- main.dart
    |-- web/
    |-- pubspec.yaml
    `-- test/
```

## Persyaratan

### Frontend

- Flutter SDK
- Dart SDK sesuai dengan environment yang didefinisikan di `pubspec.yaml`
- Browser Chrome atau Edge untuk menjalankan versi web

### Backend

- Python 3.x
- Pip
- Model TensorFlow `.keras` yang tersedia di direktori backend

## Menjalankan Backend

1. Buka terminal dan masuk ke direktori backend:

```powershell
cd backend_burns
```

2. Buat dan aktifkan virtual environment:

```powershell
python -m venv .venv
.venv\Scripts\Activate.ps1
```

3. Instal dependensi:

```powershell
python -m pip install -r requirements.txt
```

4. Jalankan API:

```powershell
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

Dokumentasi API Swagger tersedia di:

- <http://localhost:8000/docs>
- <http://localhost:8000/redoc>

## Menjalankan Frontend

1. Buka terminal baru dan masuk ke direktori frontend:

```powershell
cd frontend_burns
```

2. Ambil dependensi Flutter:

```powershell
flutter pub get
```

3. Jalankan aplikasi web:

```powershell
flutter run -d chrome
```

Frontend saat ini mengakses backend di `http://localhost:8000/predict`. Jika frontend dijalankan dari perangkat lain atau backend berada pada alamat yang berbeda, ubah konstanta `URL` pada `lib/utilities/predict.dart`.

## API Backend

### Prediksi Klasifikasi

```http
POST /predict
Content-Type: multipart/form-data
```

Field request:

| Field | Tipe | Wajib | Keterangan |
|---|---|---:|---|
| `image` | File | Ya | Gambar JPG/JPEG atau PNG |

Contoh menggunakan PowerShell dan `curl.exe`:

```powershell
curl.exe -X POST "http://localhost:8000/predict" `
  -F "image=@C:\path\to\burn-image.jpg"
```

Contoh respons:

```json
{
  "classification": 2,
  "confidence": 87.43
}
```

Makna nilai respons:

| `classification` | Nama kelas |
|---:|---|
| 1 | Luka bakar derajat 1 |
| 2 | Luka bakar derajat 2 |
| 3 | Luka bakar derajat 3 |

Nilai `confidence` adalah persentase dari probabilitas kelas hasil prediksi.

## Alur Pemrosesan Gambar

1. Pengguna memilih atau mengunggah gambar.
2. Flutter memvalidasi format dan ukuran gambar.
3. Gambar dikirim sebagai multipart field bernama `image`.
4. Backend membaca dan mengonversi gambar menjadi RGB.
5. Gambar diperkecil menjadi resolusi `224 x 224`.
6. Gambar dikonversi menjadi array NumPy dan ditambahkan batch dimension.
7. Model TensorFlow menghasilkan skor untuk tiga kelas.
8. Backend menerapkan softmax, memilih kelas dengan probabilitas terbesar, dan mengembalikan hasil beserta confidence.

## Pengujian

Pengujian widget bawaan Flutter dapat dijalankan dari direktori frontend:

```powershell
cd frontend_burns
flutter test
```

## Catatan Pengembangan

- File model dimuat saat server FastAPI dijalankan.
- CORS backend saat ini mengizinkan semua origin.
- Format gambar direkomendasikan JPG/JPEG atau PNG.
- Konfigurasi URL API perlu disesuaikan untuk deployment mobile atau server jarak jauh.
