# KOKBISA.GINI — Dashboard dokumentasi

Satu pintu untuk **naskah, status tayang, dan produksi**, tanpa mencari satu per satu di folder lama.

## Status per 2 Januari 2027 (pagi WIB)

| Jalur | Tayang terkonfirmasi | Belum tayang / belum terverifikasi |
|---|---|---|
| [S1 — Kutukan Anak Rajin](S1%20-%20Kutukan%20Anak%20Rajin/) | 5/5 | — |
| [S2 — Susahnya Jadi Mantan Anak Rajin](S2%20-%20Susahnya%20Jadi%20Mantan%20Anak%20Rajin/) | 5/5 | — |
| [S3 — Posisi Berbalik](S3%20-%20Posisi%20Berbalik/) | 5/5 | — |
| [S4 — Tutup Buku](S4%20-%20Tutup%20Buku/) | EP1–5 (empat platform) | — |
| [Spesial Weekend](Spesial%20Weekend/README.md) | SW01–02 | SW03 (VO terkunci, visual dikoreksi; master final/jadwal belum terverifikasi); 3 kandidat PRD (usulan SW04–06) |
| [Dunia Ijal](Dunia%20Ijal/README.md) | Belum ada yang terverifikasi | Kursi Ketiga (render selesai; disetujui Eric, belum terjadwal/tayang), Jabatan Apa? (master Astra disetujui Eric, belum tayang), 34 kandidat dan pilot internal terpisah |
| [Q&A / Story](RELEASE_STATUS.md#tayang-terkonfirmasi) | Reels Q&A di FB/YT | Story Q&A belum terverifikasi |

**[Buka peta status lengkap — per episode & link tayang](RELEASE_STATUS.md)**. Tayang berarti ada bukti minimal satu platform; lihat tabel detail untuk tiap platform, bukan asumsi semua kanal.

## Struktur folder

```text
docs/
├── README.md                  # dashboard ini
├── RELEASE_STATUS.md          # ledger tayang dan belum tayang
├── BRAND_AND_STYLE_GUIDE.md
├── PRODUCTION_WORKFLOW.md
├── CONTENT_ROADMAP.md         # riwayat roadmap edutainment awal
├── S1 - Kutukan Anak Rajin/
├── S2 - Susahnya Jadi Mantan Anak Rajin/
├── S3 - Posisi Berbalik/
├── S4 - Tutup Buku/
├── Spesial Weekend/
├── Dunia Ijal/
│   ├── README.md              # indeks PRD, status & skor riset
│   ├── Mulai dari Nol/        # Part 1 dan kandidat Part 2
│   ├── bank-ide/              # naskah hasil riset harian, belum dipilih
│   ├── pilot-internal/        # benchmark Paket Salah Alamat
│   └── studio/                # V2.3, canon, roadmap aset, workflow, QA
├── Story/
├── qna/
└── caption/
```

### Mulai produksi
1. Pilih PRD dari [Dunia Ijal](Dunia%20Ijal/README.md), atau master PRD season/weekend terkait.
2. Baca [playbook V2.3](Dunia%20Ijal/studio/PRODUCTION_PLAYBOOK.md) dan [template brief](Dunia%20Ijal/studio/PRODUCTION_BRIEF.md).
3. Ikuti naskah → Gemini VO → review VO → Codex visual → Studio QA → persetujuan render final. Publish hanya setelah disetujui Eric.
4. Perbarui [status tayang](RELEASE_STATUS.md) dengan link platform yang terverifikasi.

**Dokumen lama sengaja tetap satu salinan**: master season tetap dalam folder season untuk menjaga continuity. Jangan kopikan satu PRD ke folder “tayang” dan “belum tayang”; ledger ini memetakan status per episode. Riset 07.00 WIB menyimpan kandidat baru di `Dunia Ijal/bank-ide/` dan menambah indeks bertanggal. Path lama `docs/standalone/` berpindah ke `docs/Dunia Ijal/` dengan subfolder di atas. Source code, audio dan aset produksi tidak dipindah.
