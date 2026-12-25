# Panduan Setup & Menjalankan Kokbisa Gini Publisher

Panduan ini berisi langkah-langkah lengkap (klik-per-klik) untuk menyiapkan API credentials gratis dari **YouTube**, **Instagram**, **TikTok**, serta **Temporary Public URL** untuk Instagram Reels.

---

## 1. Jalankan Web App Secara Lokal

```bash
cd publisher
cp .env.example .env
npm run dev
```

Setelah jalan:
- **Web Dashboard:** `http://localhost:5173`
- **Backend API:** `http://localhost:4310`

> Kamu tidak perlu mengisi semua platform sekaligus. Isi `.env` untuk platform yang ingin dipakai dulu, lalu restart `npm run dev`.

---

## 2. Setup YouTube Shorts (Google Cloud Console)

1. Buka [Google Cloud Console](https://console.cloud.google.com/) lalu buat **New Project** (misal: `kokbisa-publisher`).
2. Masuk ke **APIs & Services → Library**, cari **YouTube Data API v3**, lalu klik **Enable**.
3. Masuk ke **Google Auth Platform** (atau **APIs & Services → OAuth consent screen**) lalu klik **Get started**:
   - **App Information:** Isi *App name* (`Kokbisa Publisher`) dan *User support email* → **Next**.
   - **Audience:** Pilih **External** → **Next**.
   - **Contact Information:** Isi email kamu → **Next** → centang policy → **Create**.
   - Setelah dibuat, di sidebar kiri **Google Auth Platform**:
     - Masuk ke **Audience** → bagian **Test users** → klik **+ Add users** dan masukkan **email akun Google/YouTube kamu**. *(Penting: selama status app masih Testing, hanya email yang didaftarkan di Test users yang bisa login).*
     - Masuk ke **Data Access** → **Add or remove scopes** → tambahkan `.../auth/youtube.upload` dan `.../auth/youtube.readonly` → **Update** → **Save**.
4. Di sidebar kiri **Google Auth Platform**, masuk ke **Clients → + Create client**:
   - Application type: **Web application**.
   - Authorized redirect URIs: tambahkan `http://localhost:4310/api/auth/youtube/callback`
   - Klik **Create**, lalu copy **Client ID** dan **Client Secret** ke `publisher/.env`:
     ```env
     YOUTUBE_CLIENT_ID=xxx.apps.googleusercontent.com
     YOUTUBE_CLIENT_SECRET=GOCSPX-xxx
     ```

---

## 3. Setup Instagram Reels (Meta for Developers)

### Syarat Akun IG
- Akun Instagram kamu **wajib** bertipe **Business** atau **Creator** (bisa diubah gratis di pengaturan aplikasi IG).
- Akun IG tersebut harus **ditautkan ke sebuah Facebook Page**.

### Langkah di Meta Developers
1. Buka [Meta for Developers](https://developers.facebook.com/) → **My Apps → Create App**.
2. Pilih use case **Other** → tipe **Business** (atau **Consumer** jika tersedia untuk Instagram Graph API).
3. Di Dashboard App, klik **Add Product** pada **Facebook Login for Business** (atau **Instagram Graph API**).
4. Masuk ke **Facebook Login → Settings**, di bagian **Valid OAuth Redirect URIs**, tambahkan:
   ```text
   http://localhost:4310/api/auth/instagram/callback
   ```
5. Masuk ke **App Settings → Basic**, copy **App ID** dan **App Secret** ke `publisher/.env`:
   ```env
   META_APP_ID=1234567890
   META_APP_SECRET=abcdef123456
   ```
6. **Catatan Penting:** Selama app dalam **Development Mode** dan kamu login memakai akun Facebook/Instagram milikmu sendiri (yang terdaftar sebagai Admin/Developer di Meta App tersebut), **tidak perlu App Review**.

---

## 4. Setup Temporary Public URL untuk Instagram Reels

Instagram Graph API tidak menerima upload file langsung dari komputer—server Meta harus men-download video dari **HTTPS URL publik**. Pilih salah satu dari 2 opsi gratis berikut:

### Opsi A: Local Tunnel dengan `cloudflared` (Paling Cepat, Tanpa Daftar Akun)
1. Install `cloudflared` di Linux:
   ```bash
   # Contoh via binary resmi Cloudflare:
   curl -L https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64 -o cloudflared
   chmod +x cloudflared && sudo mv cloudflared /usr/local/bin/
   ```
2. Jalankan tunnel ke port backend (`4310`):
   ```bash
   cloudflared tunnel --url http://localhost:4310
   ```
3. Copy URL `https://xxxx.trycloudflare.com` yang muncul ke `publisher/.env`:
   ```env
   MEDIA_HOST_MODE=tunnel
   PUBLIC_TUNNEL_URL=https://xxxx.trycloudflare.com
   ```

### Opsi B: Cloudflare R2 (Gratis 10GB, URL Permanen)
1. Buka dashboard **Cloudflare → R2 Object Storage → Create bucket** (misal `kokbisa-temp-media`).
2. Di tab **Settings** bucket tersebut, aktifkan **Public Development URL** (`https://pub-xxxx.r2.dev`).
3. Buat **R2 API Token** (izin *Object Read & Write* untuk bucket tersebut).
4. Isi di `publisher/.env`:
   ```env
   MEDIA_HOST_MODE=r2
   R2_ACCOUNT_ID=xxx
   R2_ACCESS_KEY_ID=xxx
   R2_SECRET_ACCESS_KEY=xxx
   R2_BUCKET_NAME=kokbisa-temp-media
   R2_PUBLIC_BASE_URL=https://pub-xxxx.r2.dev
   ```
   *(File di R2 akan **otomatis dihapus** oleh aplikasi segera setelah Reels selesai ter-publish).*

---

## 5. Setup TikTok — Draft / Inbox Mode (TikTok for Developers)

1. Buka [TikTok for Developers](https://developers.tiktok.com/) → **Manage apps → Connect an app** (atau Create App).
2. Di bagian **Products**, tambahkan:
   - **Login Kit**
   - **Content Posting API**
3. Pastikan scope `user.info.basic` dan `video.upload` aktif. *(Scope `video.upload` mengirim video ke Inbox/Draft HP tanpa perlu audit ketat seperti Direct Post).*
4. Di pengaturan **Login Kit → Redirect URI**, tambahkan:
   ```text
   http://localhost:4310/api/auth/tiktok/callback
   ```
   *(Jika TikTok meminta HTTPS untuk Redirect URI, kamu bisa arahkan ke URL `cloudflared` kamu: `https://xxxx.trycloudflare.com/api/auth/tiktok/callback` dan set `API_BASE_URL=https://xxxx.trycloudflare.com` di `.env`).*
5. Copy **Client Key** dan **Client Secret** ke `publisher/.env`:
   ```env
   TIKTOK_CLIENT_KEY=awxxxx
   TIKTOK_CLIENT_SECRET=xxxx
   ```

---

## 6. Cara Hubungkan & Publish

1. Buka `http://localhost:5173` → masuk ke tab **Platforms**.
2. Klik **Connect Account** pada masing-masing platform yang sudah diisi di `.env`.
3. Masuk ke tab **Publish**:
   - Pilih video langsung dari **Folder `out/`** (hasil render Remotion kamu) atau upload file `.mp4`.
   - Isi **Judul**, **Caption**, dan **Hashtags** sekali.
   - Centang platform tujuan → klik **Publish All Sekarang**.
4. Untuk TikTok, cek notifikasi Inbox di aplikasi TikTok HP kamu, lalu tap **Post**.
