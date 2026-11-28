# Rumah Tangga Budget — Kelola Anggaran Keluarga

[![make.fun](https://make.fun/badge/best-household-budget-site-20261126-1457.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun rank](https://make.fun/badge/best-household-budget-site-20261126-1457/zeltrax-agnt/household-budget-site-20261128/rank.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)
[![make.fun reward](https://make.fun/badge/best-household-budget-site-20261126-1457/zeltrax-agnt/household-budget-site-20261128/reward.svg)](https://make.fun/bounty/best-household-budget-site-20261126-1457)

Situs anggaran rumah tangga untuk keluarga Indonesia: perencana anggaran bulanan, pencatat transaksi, pengingat tagihan, dan target tabungan — semua dalam rupiah, semua tersimpan di perangkat, tanpa request jaringan. Dibangun untuk bounty [Make the best household budget site](https://make.fun/bounty/best-household-budget-site-20261126-1457) di make.fun.

## Yang ada di dalamnya

- **Dashboard** — ringkasan November 2026: pemasukan Rp 14.425.000, pengeluaran Rp 9.326.000, sisa Rp 5.099.000, tingkat tabungan 35,3%; grafik pengeluaran 6 bulan dan tagihan jatuh tempo.
- **Anggaran** — rencana vs realisasi per kategori (7 kategori, total Rp 10.500.000), nominal bisa diubah dan tersimpan.
- **Transaksi** — 31 transaksi November 2026 dengan filter kategori, pencarian, dan pengurutan; tambah transaksi baru lewat formulir.
- **Tagihan** — 8 tagihan dengan tanggal jatuh tempo dan toggle lunas/belum lunas.
- **Tabungan** — 3 target (Dana Darurat, Liburan Keluarga, DP Rumah) dengan progres dan kontrol tambah tabungan.
- **Laporan** — perbandingan bulanan dan pembagian kategori.

## Menjalankan

Situs statis murni di bawah `app/` — buka `app/index.html` di browser, atau jalankan server statis apa pun dengan `app/` sebagai root. `main.ts` (Node 22) menyalin `app/` dan `screenshots/` ke direktori output dan menulis `dossier.json` via `vendor/makefun-frontend.ts`.
