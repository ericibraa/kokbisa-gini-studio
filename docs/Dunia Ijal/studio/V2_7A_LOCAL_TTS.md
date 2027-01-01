# V2.7A · Uji VO lokal Bahasa Indonesia

## Keputusan

**GO terbatas untuk animatic dan uji tempo dengan pemeriksaan manual. NO-GO untuk VO produksi.** Pertahankan Gemini. Pilih Vulkan untuk iterasi. CPU bisa dipakai offline jika Vulkan tidak tersedia, dengan kewajiban mengulang alignment. Jangan memindahkan timing antarbackend.

Sampel lokal di `/tmp/zonos27-1000/codes-gpu/` terdiri dari `netral.wav`, `senang.wav`, `kecewa.wav`, `repeat.wav`, metadata tiap take, `alignment.json` dan `timing.json`. Bandingkan dengan `mild-gpu/`. File QA tetap lokal. Perlu audisi penutur Indonesia untuk menilai aksen, emosi dan akhir suku kata. Penilaian di sini memakai ASR dan pengukuran sinyal, belum ada panel dengar.

## Hasil aktual

Tiga kalimat, 19 kata, seed 42, batas 150 frame codec. Tiap profil diuji berurutan di GPU lalu CPU. Setiap baris meluncurkan CLI baru. RTF adalah jumlah detik dari peluncuran sampai CLI selesai menulis WAV dibagi jumlah detik audio. Angka ini memasukkan pemuatan model dan dekoder, mengecualikan build, unduhan, ASR dan pengulangan netral. Cache tidak dikosongkan. RSS proses dan VRAM seluruh perangkat disampel tiap sekitar 20 ms, puncak termasuk pengulangan. VRAM awal sekitar 1.172–1.208 MiB. Pada APU jangan menjumlahkannya dengan RSS.

| Profil | GGML | Generasi / audio (s) | RTF | RSS / VRAM puncak MiB | Selisih ASR | Cosine antarbaris |
|---|---|---:|---:|---:|---:|---:|
| baseline | Vulkan | 6,77 / 13,00 | 0,52 | 343 / 2.274 | 9/19 | 0,24–0,74 |
| baseline | CPU | 11,52 / 15,80 | 0,73 | 1.510 / 1.193 | 9/19 | 0,24–0,78 |
| mild | Vulkan | 4,85 / 8,00 | 0,61 | 343 / 2.263 | 6/19 | 0,59–0,68 |
| mild | CPU | 8,34 / 8,07 | 1,03 | 1.476 / 1.181 | 5/19 | 0,65–0,72 |
| codes | Vulkan | 5,55 / 8,00 | 0,69 | 343 / 2.258 | 2/19 | 0,36–0,47 |
| codes | CPU | 9,81 / 8,13 | 1,21 | 1.498 / 1.191 | 3/19 | 0,43–0,51 |

- **baseline** memakai embedding dengan dosis 4 untuk emotions.happy atau emotions.disappointed. Transkripsi senang berhenti pada seruan awal di kedua backend. Empat kata terakhir berdurasi nol pada alignment. Validator menolak kedua manifest timing. RTF rendah terpengaruh vokal panjang yang tidak berguna.
- **mild** memakai embedding dengan dosis 1,5, target 12 byte/detik, −21 LUFS dan fmax 18 kHz. Ini profil default adapter untuk konsistensi suara. Pada Vulkan, Whisper melewatkan “bisa” dan membaca “dari tadi” sebagai “Daddy”. Dosis dan kondisi berubah bersamaan sehingga penyebab perbaikan belum terisolasi.
- **codes** memakai kode referensi bawaan dari suara yang sama dengan kondisi mild. Ini pilihan awal untuk mengecek naskah. Pada Vulkan, netral cocok, “bareng” terbaca “balik” dan “Yah” menjadi “Ya”. CPU membaca “Wah” sebagai “Wow” dan “bareng” sebagai “barang”. ASR juga bisa salah. Cosine dihitung pada tiga pasangan embedding MECT-B2 192 dimensi dari WAV hasil sintesis. Nilai lebih rendah menunjukkan risiko pergeseran timbre. Tidak ada ambang identitas yang dikalibrasi.
- Seluruh 24 WAV selesai offline. Enam ulangan netral identik byte demi byte dalam pasangan profil dan backend masing-masing. Itu belum menguji stabilitas lintas seed. Pada codes Vulkan, netral, senang dan kecewa memerlukan 2,37, 1,60 dan 1,58 detik. Netral ulang 1,53 detik. ASR dan alignment tiga baris codes memerlukan tambahan 9,60 detik (GPU sebagai sumber) atau 9,45 detik (CPU sebagai sumber), keduanya dijalankan di CPU.
- Akhir WAV senang codes Vulkan masih kuat, RMS 10 ms terakhir sekitar 0,38 skala penuh, envelope terakhir 1,0. Ada risiko suku kata putus dan mulut menutup mendadak. Uji akhir kata dan jeda dahulu sebelum mempertimbangkan migrasi. Jangan sekadar menambah padding untuk suara yang sudah terpotong.

## QA timing

Lima tes Python dan Ruff lulus. Keempat manifest mild dan codes berhasil melewati createTikTokStyleCaptions dengan opsi FloatingCaptions 950/420 ms. Masing-masing mempertahankan 19 token dengan minimal satu frame per kata. Total termasuk delay dan tail adalah 312/314 frame untuk mild GPU/CPU dan 312/316 untuk codes. Awal kata pertama dibatasi oleh frame pertama envelope di atas 0,05 dikurangi 55 ms karena Whisper memasukkan hening awal. Timestamp mentah tetap tersedia. Periksa tiap take dengan audio karena forced alignment dapat memberi waktu pada kata yang hilang. Belum ada uji render episode atau integrasi produksi.

## Ruang lingkup

Laptop Ubuntu Ryzen 5 7535U, Radeon 680M (RADV REMBRANDT). Dari RAM fisik 24 GB, Linux melihat sekitar 19 GiB RAM dan 4 GiB VRAM perangkat. Model, kompilasi, dependensi dan hasil uji ada di /tmp/zonos27-1000 di mesin uji. Folder sementara ini bisa hilang setelah reboot. Tidak ada pemasangan paket sistem, perubahan driver, pemanggilan Gemini, penggunaan suara cast atau perubahan episode.

Sumber [ZONOS3-Mini resmi](https://github.com/Zyphra/ZONOS3-Mini/tree/9d9dfaae33f8b8303f22966e7b047fb976f261b2/servers/ggml) dengan submodule GGML a05c992 dan zyphra-textnorm bc3157c. Checksum SHA-256 backbone-ptq, zac-keep2, steer dan spk-encoder cocok dengan metadata LFS [GGUF Zyphra](https://huggingface.co/Zyphra/ZONOS3-Mini/tree/main/gguf). Suara bawaan AmericanFemale (embedding atau codes) dari assets/default_voices untuk seluruh percobaan. Speaker encoder hanya untuk pengukuran. Tidak ada rekaman referensi pengguna atau sampel Gemini. Pemilihan suara produksi dan persetujuan penggunaannya di luar uji ini.

## Kontrak pipeline

- [Manifest dialog P1](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/script.json) menyimpan speaker, voice, model, style, teks dan jeda per baris. Adapter hanya menerima tiga kalimat scratch tetap. Kontrol numerik tidak menggantikan prompt style Gemini.
- [generate_audio.py](../../../scripts/generate_audio.py) mentranskripsi, memangkas, menormalisasi, menyusun jeda dan mengenkode MP3 per adegan. QA memakai satu WAV mentah mono PCM16 44.100 Hz per adegan agar batas ASR dan envelope mengacu ke sampel yang sama. Belum ada mastering, penggabungan dialog atau penyalinan ke public.
- [Video.tsx](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Video.tsx) memulai audio dan FloatingCaptions setelah voDelayFrames. Milidetik caption relatif terhadap audio. [direction.ts](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/direction.ts) membaca speakerTurns dan mouthEnvelopeBySpeaker relatif terhadap adegan, termasuk delay. QA memakai compute_wav_mouth_envelope asli pada 30 fps dengan 8 frame awal dan 16 akhir. Speaker Scratch hanya untuk QA.
- [Whisper Small](https://huggingface.co/Systran/faster-whisper-small) CPU int8, enam thread, bahasa id. Transkripsi bebas dipisahkan dari forced alignment dengan token naskah. WER mengabaikan kapital dan tanda baca. Probabilitas token tidak mengukur akurasi waktu. Validasi urutan kata, durasi positif dan batas WAV tidak menggantikan pelabelan manual.

## Reproduksi lokal

Gunakan checkout resmi dengan submodule, SDK Vulkan dengan glslc, SPIRV-Headers, Rust dan CMake. Unduh empat GGUF di atas ke satu direktori dan model Whisper ke direktori terpisah. Build hanya target CLI. Uji ini memakai Python 3.12 terisolasi, PyAV 16.0.1 karena versi 19.2.0 menolak metadata_errors pada decode. Ganti path sesuai lokasi. Jalankan dari root Studio.

```bash
set -e
Q=$(mktemp -d)
SRC=/path/to/ZONOS3-Mini
GGUF=/path/to/gguf
ASR=/path/to/faster-whisper-small
cmake -S "$SRC/servers/ggml" -B "$Q/build" -DGGML_VULKAN=ON -DCMAKE_BUILD_TYPE=Release
cmake --build "$Q/build" --target zonos3-cli spk-encoder-cli -j 5
python3 -m venv "$Q/venv"
"$Q/venv/bin/pip" install faster-whisper==1.2.1 av==16.0.1 ctranslate2==4.9.5
export HF_HUB_OFFLINE=1
PROFILE=codes  # mild atau codes. Untuk baseline, timing sengaja gagal pada data uji.
for device in gpu cpu; do
  "$Q/venv/bin/python" scripts/local_vo_qa.py synth "$Q/$device" \
    --cli "$Q/build/zonos3-cli" --source "$SRC" --models "$GGUF" --backend "$device" --profile "$PROFILE"
  "$Q/venv/bin/python" scripts/local_vo_qa.py align "$Q/$device" --model "$ASR"
  "$Q/venv/bin/python" scripts/local_vo_qa.py score "$Q/$device" \
    --encoder "$Q/build/spk-encoder-cli" --model "$GGUF/spk-encoder.gguf"
  .venv/bin/python scripts/local_vo_qa.py timing "$Q/$device"
done
python3 -B scripts/test_local_vo_qa.py
```

Gunakan folder baru setiap uji. Adapter menolak overwrite dan memeriksa backend yang dilaporkan CLI. Jika GPU gagal, jalankan CPU secara eksplisit di folder baru. HF_HUB_OFFLINE hanya mengatur akses Hub. Saat pengujian lokal, filter seccomp tambahan pada proses QA dan turunannya menolak pembuatan socket IPv4 serta IPv6, diverifikasi sebelum tiap perintah. Sesi pengguna lain tetap online.
