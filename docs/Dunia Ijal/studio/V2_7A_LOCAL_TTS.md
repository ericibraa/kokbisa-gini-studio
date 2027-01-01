# V2.7A · Uji VO lokal Bahasa Indonesia

## Checkpoint sementara · V2.7A belum selesai

Mulai dari main 13de582. Tiga tes kontrak timing dan Ruff lulus. Belum ada hasil sintesis, pengukuran atau keputusan go/no-go. Antrean benchmark sudah dihentikan saat pergantian akun. Kompilasi CLI masih di tahap Rust saat checkpoint. Biarkan build yang masih hidup selesai. Jangan menjalankan dua build bersamaan.

Dari root repo pada laptop yang sama, gunakan perintah berikut. Folder /tmp dapat hilang saat reboot. Jika sudah hilang, gunakan prosedur reproduksi di bawah.

```bash
export Q=/tmp/zonos27-1000
source "$Q/env"
tail "$Q/build2.log"
pgrep -af 'ninja .*zonos3-cli|rustc --crate-name zyphra_textnorm'
# Jika proses sudah berhenti dan CLI belum siap, lanjutkan build dengan bash "$Q/build.sh"
# Setelah CLI siap dan folder gpu/cpu belum ada
bash "$Q/run"
bash "$Q/after"
```

Periksa log gpu.log dan cpu.log serta tiap berkas WAV dan hasil alignment di bawah Q. run memanggil CLI berurutan dengan pembatas jaringan lokal. after membangun spk-encoder-cli, menjalankan Whisper, timing dan score.py. Catat hasil aktual, ulangi tes, ganti bagian checkpoint ini dengan hasil, commit dan push setelah QA. Jangan commit model atau audio. Jangan integrasikan ke produksi.
## Ruang lingkup

Laptop Ubuntu Ryzen 5 7535U, Radeon 680M (RADV REMBRANDT). Dari RAM fisik 24 GB, Linux melihat sekitar 19 GiB RAM dan 4 GiB VRAM perangkat. Model, kompilasi, dependensi dan hasil uji ada di /tmp/zonos27-1000 di mesin uji. Folder sementara ini bisa hilang setelah reboot. Tidak ada pemasangan paket sistem, perubahan driver, pemanggilan Gemini, penggunaan suara cast atau perubahan episode.

Sumber [ZONOS3-Mini resmi](https://github.com/Zyphra/ZONOS3-Mini/tree/9d9dfaae33f8b8303f22966e7b047fb976f261b2/servers/ggml) dengan submodule GGML a05c992 dan zyphra-textnorm bc3157c. Checksum SHA-256 backbone-ptq, zac-keep2, steer dan spk-encoder cocok dengan metadata LFS [GGUF Zyphra](https://huggingface.co/Zyphra/ZONOS3-Mini/tree/main/gguf). Satu embedding AmericanFemale dari assets/default_voices untuk seluruh percobaan. Speaker encoder hanya untuk pengukuran. Tidak ada rekaman referensi pengguna atau sampel Gemini. Pemilihan suara produksi dan persetujuan penggunaannya di luar uji ini.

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
for device in gpu cpu; do
  "$Q/venv/bin/python" scripts/local_vo_qa.py synth "$Q/$device" \
    --cli "$Q/build/zonos3-cli" --source "$SRC" --models "$GGUF" --backend "$device"
  "$Q/venv/bin/python" scripts/local_vo_qa.py align "$Q/$device" --model "$ASR"
  .venv/bin/python scripts/local_vo_qa.py timing "$Q/$device"
done
python3 -B scripts/test_local_vo_qa.py
```

Gunakan folder baru setiap uji. Adapter menolak overwrite dan memeriksa backend yang dilaporkan CLI. Jika GPU gagal, jalankan CPU secara eksplisit di folder baru. HF_HUB_OFFLINE hanya mengatur akses Hub. Saat pengujian lokal, filter seccomp tambahan pada proses QA dan turunannya menolak pembuatan socket IPv4 serta IPv6, diverifikasi sebelum tiap perintah. Sesi pengguna lain tetap online.
