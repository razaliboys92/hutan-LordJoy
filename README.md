# Hutan Pelita (hutan-LordJoy)

Permainan MMORPG 3D ringan dalam pelayar. Buka `index.html` dalam Chrome, Edge, Firefox atau Safari.

**Main bersama rakan:** permainan bersambung ke pelayan kecil (folder `server/`) yang dipasang di Render.com.
Semua pemain yang membuka laman ini masuk ke hutan yang sama: nampak satu sama lain, berbual, duel dan trade.
Kemajuan watak disimpan dalam pelayar pada peranti setiap pemain.

Jika pelayan tidak dapat dihubungi, permainan tetap boleh dimain seorang diri.

## Kawalan ringkas
- Klik tanah atau WASD: berjalan · Q/E: pusing kamera · roda tetikus: zum
- Ruang: serang · 1–4: skill · 5: Himpunan Jurus · R/T: ubat HP/MP
- B: beg · C: watak · O: tetapan · M: peta besar

## Laman web (GitHub Pages)
Settings → Pages → Build and deployment → Source: *Deploy from a branch* → Branch: `main`, folder `/ (root)` → Save.
Alamat: `https://razaliboys92.github.io/hutan-LordJoy/`

## Pelayan multiplayer (Render.com, percuma)
1. Daftar di https://render.com dengan akaun GitHub.
2. **New +** → **Blueprint** → pilih repo `hutan-LordJoy` → **Apply**. Render membaca `render.yaml` dan memasang pelayan.
3. Tunggu status **Live**. Alamat pelayan seperti `https://hutan-lordjoy.onrender.com`.
4. Jika alamat berbeza, tukar `HP_SERVER` dalam `index.html`, atau buka permainan sekali dengan
   `?server=alamat-anda.onrender.com` (disimpan dalam pelayar).

Pelan percuma tidur selepas ~15 minit tanpa pemain; pemain pertama mungkin menunggu sehingga 1 minit.
