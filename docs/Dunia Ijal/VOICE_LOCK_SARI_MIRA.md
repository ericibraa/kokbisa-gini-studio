# Voice Lock — Sari & Mira (Dunia Ijal / KOKBISA.GINI)

Disetujui oleh Eric dari audisi **Sari B** dan **Mira D** (commit awal: `4edc90a`).

## Konfigurasi Produksi Terkunci

Sumber konfigurasi (single source of truth):
- `src/episodes/kar-voice-canon.json` (single source of truth seluruh cast canon: gender, voice ID, prefix gender style, strict model lock, dan larangan fallback)
- `src/episodes/kar-voices.json` (pemetaan speaker -> voice ID, harus sinkron dengan `kar-voice-canon.json`)
- `src/episodes/kar-voice-locks.json` (binding strict model efektif, gender, audio processing, dan larangan fallback/clone untuk Sari & Mira)

| Karakter | Voice ID | Tipe | Effective TTS Model | Fallback Model | Fallback / Clone Voice | Lintas API Key |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **Sari** | `Sulafat` | Global prebuilt | `gemini-3.8-flash-tts` | **Dilarang (`false`)** | **Dilarang (`false`)** | Identik di semua key |
| **Mira** | `Kore` | Global prebuilt | `gemini-3.8-flash-tts` | **Dilarang (`false`)** | **Dilarang (`false`)** | Identik di semua key |

### Parameter Audio Audisi yang Disetujui
- **Filter FFmpeg:** `highpass=f=80,loudnorm=I=-16:TP=-1.5:LRA=11`
- **Format WAV internal:** `44100 Hz`, mono (`1` channel)
- **Output MP3:** `192k`
- **Sari B (`sari_b_sulafat`):** netral `6.13s` (`-1.8 dB`), senang `9.62s` (`-1.7 dB`), kesal `8.62s` (`-1.7 dB`) — model `gemini-3.8-flash-tts`.
- **Mira D (`mira_d_kore`):** netral `5.12s` (`-2.3 dB`), senang `8.10s` (`-1.8 dB`), kesal `8.03s` (`-1.8 dB`) — model `gemini-3.8-flash-tts`.

## Aturan Pipeline (`scripts/generate_audio.py`)

1. **Auto-bind & validasi strict:** Baris `script.json` dengan speaker `Sari` atau `Mira` otomatis terikat ke `Sulafat` / `Kore` dan model `gemini-3.8-flash-tts`. Jika `script.json` menyetel voice atau model berbeda, pipeline **berhenti dengan error**.
2. **Fail-loudly lintas API key:** Saat berpindah API key (mis. Key #2 -> Key #3 -> Key #1), pipeline tetap mempertahankan voice ID dan `gemini-3.8-flash-tts` yang sama. Jika seluruh key gagal/habis kuota pada model tersebut, pipeline **berhenti dan melaporkan error** — tidak pernah fallback ke `gemini-3.8-flash-lite-tts`, tidak melakukan clone, dan tidak mengganti suara.
3. **Preflight & komposisi gender canon (`scripts/voice_consistency.py`):** Sebelum panggilan API pertama, `generate_audio.py` memvalidasi kesesuaian voice ID, strict model lock, larangan fallback, dan konflik gender di `style` (mis. `Lole` laki-laki tidak boleh memakai `'woman'`, `Sari`/`Mira` perempuan tidak boleh memakai `'male'`). Generator otomatis menambahkan anchor gender dari `kar-voice-canon.json` sambil menjaga arahan emosi/intonasi tetap fleksibel. Uji offline tanpa kuota: `.venv/bin/python scripts/validate_voice_locks.py` atau `--preflight-only`.
4. **Cache model-aware & isolasi legacy:** Key cache baris VO baru menyertakan `text`, `effective_style`, `voice`, dan `tts_model` sehingga retake tidak mungkin memakai audio dari model/gender berbeda. Episode existing, manifest/hash, dan cache produksi lama yang sudah disetujui tetap dibekukan dan tidak dihapus atau diregenerasi.
