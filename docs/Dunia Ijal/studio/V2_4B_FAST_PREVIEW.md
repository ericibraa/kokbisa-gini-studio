# Studio V2.4B — Fast Preview

1 Januari 2027 · Pembanding checkout `1f5310c` · [Profil awal](V2_4A_PERFORMANCE_BASELINE.md) · [Uji overlay](V2_4A_1_OVERLAY_RELIABILITY.md)

## Cara review

1. Jalankan `npm run dev` dan buka alamat yang dicetak Studio. Pilih [P1](http://localhost:3000/DuniaIjal-MulaiDariNol-P1), [gang ramai](http://localhost:3000/Universe-Neighborhood-Life-C) atau [warung V2.2](http://localhost:3000/Universe-Visual-Polish-V22). Tautan memakai port lokal default.
2. Mulai dari **Full Quality**. Saat fokus berada di Studio di luar kolom input atau dialog, tekan **Alt+P** untuk Fast Preview. Status muncul sesaat di bagian atas Studio. Sebaiknya pause saat berpindah karena canvas dibuat ulang.
3. Gunakan spasi untuk playback. Tekan G, masukkan nomor frame dan tekan Enter untuk memeriksa pose tertentu. Coba f2490 → f1381 → f2490 di P1.
4. Tekan **Alt+P** lagi untuk Full Quality sebelum menilai cahaya, detail bahan, fokus, bayangan atau tepi siluet. Reload juga mengembalikan Full Quality. Pilihan berlaku di tab yang sama selama modul aktif dan hanya untuk tiga komposisi di atas. Kontrol V2.2 seperti view, profile dan lens tetap berlaku saat kembali ke Full Quality.

[Perbandingan teras dan ponsel](../../../out/v24b-aKyOOs/studio/p1.jpg) · [Gang dan warung, Full di kiri dan Fast di kanan](../../../out/v24b-aKyOOs/studio/sets.jpg). Bukti lokal di `out/v24b-aKyOOs` diabaikan Git.

## Pemisahan preview dari ekspor

- Audit Remotion dan @remotion/three 4.0.548 menggunakan implementasi terpasang. [Hook preview](../../../src/shared/three/useStudioFastPreview.ts) memakai `useRemotionEnvironment()` yang membaca context aktif termasuk render di browser. Listener dan state Fast hanya tersedia untuk canvas yang ikut serta saat `isStudio && !isRendering && !isClientSideRendering && !isPlayer`. Snapshot server dan semua konteks lain selalu Full.
- Prototipe checkbox Default Props menulis pilihan ke Root.tsx melalui Studio. Versi akhir menyimpan pilihan di memori tab. Tidak ada schema, input prop, localStorage atau perubahan konfigurasi ekspor. Notifikasi berada di luar komposisi.
- [StudioCanvas3D](../../../src/shared/three/StudioBase3D.tsx) mempertahankan ukuran logis, kamera, exposure dan tone mapping. Fast memakai DPR 0,5 sehingga drawing buffer menjadi 540×960, seperempat piksel pada mesin uji DPR 1. Fast melewati shadow map, antialias WebGL, target HDR MSAA 4× dan seluruh MiniatureLens termasuk AO dan depth blur. Cahaya dapat terlihat lebih terang, latar lebih tajam dan tepi lebih bergerigi. Geometri, karakter, aksi, overlay DOM, VO dan jam Remotion tetap sama.
- Fast memakai frameloop demand. Perubahan frame memanggil invalidate setelah commit agar gerak kamera imperatif dan seek saat pause tetap terlihat. Full mengikuti perilaku bawaan ThreeCanvas, termasuk advance manual saat render. Perpindahan mode membuat ulang konteks WebGL agar antialias dan target lama tidak terbawa.
- [P1](../../../src/episodes/dunia-ijal-mulai-dari-nol-p1/Video.tsx) sekarang memakai dua referensi array area yang stabil. Block di Neighborhood sudah memakai memo, tetapi sebelumnya menerima array baru setiap frame. Pergantian lokasi, profil, kamera dan acting tetap mengikuti frame. Perubahan ini juga berlaku di Full Quality.

## Playback terukur

Host Ryzen 5 7535U, Radeon Rembrandt, profil Chrome desktop 159 terisolasi yang sama, 1280×900, tab terlihat, Fit, 1×. Audio keluaran Chrome pengujian dibisukan. Tidak ada ekspor bersamaan dengan sampel yang dihitung. Metode mengikuti V2.4A dengan MutationObserver pada nomor frame timeline, dari update pertama hingga terakhir. Hitung (jumlah update − 1) / selang detik. Ini proksi pembaruan timeline, bukan pengukuran presentasi monitor. Jendela sekitar 1 detik untuk gang dan warung, 1,73 detik untuk P1. Hasil sedikit di atas 30 berasal dari jendela pendek dan jitter timer. Komposisi tetap 30 fps.

| Shot | Sebelum, FPS valid | Fast, FPS valid | Median sebelum → Fast |
| --- | --- | --- | --- |
| Life C ramai, wide f157 | 18,40 / 22,29 / 20,11 | 24,23 / 26,94 / 25,25 | 20,11 → 25,25 |
| V2.2 Uang pas f396 | 26,69 / 25,52 / 26,77 | 30,50 / 30,60 / 30,50 | 26,69 → 30,50 |
| P1 dialog teras f2465 | 12,54 / 12,56 | 25,29 / 24,44 / 24,16 | 12,55 → 24,44 |

Satu percobaan P1 di masing-masing mode tidak menghasilkan update. Keduanya dikeluarkan dan Fast diulang. Navigasi ulang sesekali lambat. Angka hanya mencerminkan playback setelah pemuatan. [Data per putaran](../../../out/v24b-aKyOOs/studio/report.txt).

Sebagai pemeriksaan silang, satu putaran Fast terpisah menghitung panggilan WebGL clear pada canvas 540×960. Hasilnya 25,18 per detik di gang, 29,86 di warung dan 24,28 di teras. Masing-masing merekam 25, 30 dan 42 clear untuk 26, 30 dan 42 update timeline. Ini memeriksa penggambaran canvas secara terpisah dari indikator waktu Studio.

P1 Full Quality setelah perubahan mencatat 16,55 / 14,54 / 14,72 FPS, median 14,72. Stabilisasi props membantu, tetapi belum mencapai target sendiri. Fast mencapai 1,95× baseline teras. Uji ini mengukur paket perubahan, tanpa mengatribusikan kenaikan tertentu ke satu efek. Sisa biaya mencakup pembaruan aktor, React dan pengiriman geometri. Pada baseline gang terdapat 1.863 draw warna bahkan sebelum shadow. Di teras laju waktu Fast mencapai 29,21–29,60 frame/detik sementara sebagian nomor frame terlewati. Belum ada bukti playback 30 FPS terkunci.

## Regresi

- Saat pause selama satu detik pada Fast, jumlah clear WebGL tidak bertambah pada ketiga shot. Setiap seek menambah satu clear. Screenshot kembali ke f2490 setelah f1381 dan cut f86→87 identik. Gang f173→160→173 dan warung f412→52→412 juga identik. Toggle balik memulihkan buffer 1080×1920 dan antialias. [Catatan seek](../../../out/v24b-aKyOOs/studio/seeklog).
- Registry CLI sebelum dan sesudah identik untuk 184 entri. P1 tetap 3.325 frame, 110,83 detik. Uji pascaperubahan sengaja mengirim `--props='{"fastPreview":true}'` untuk membuktikan bahwa input itu tidak mengaktifkan mode ringan.
- PNG Swangle asli 1080×1920 pada Life C f173, V2.2 f412, P1 f2490 dan S4 Ep05 f30 identik byte demi byte dengan checkout awal. MP4 Vulkan Headless Shell concurrency 2 juga identik pada P1 f83–90, f1370–1381, f2490–2501 dan S4 Ep05 f28–33. Perbandingan selalu di jalur yang sama.
- [Pemeriksa overlay](../../../scripts/check-overlay.mjs) juga lulus untuk 38 frame MP4 terhadap referensi Swangle V2.4A.1 termasuk payload dan timestamp AAC. [Hash dan hasil per frame](../../../out/v24b-aKyOOs/render/verified). Jalur GPU tetap opt-in eksperimental. Swangle tetap default.
- `npm run lint` dan `tsc --noEmit` lulus. Tidak ada render episode penuh atau perubahan master.
