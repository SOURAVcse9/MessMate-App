<p align="center">
  <img src="assets/logo.png" alt="MessMate Logo" width="108" height="108" />
</p>

<h1 align="center">MessMate</h1>

<p align="center">
  Smart, fair, and transparent mess management for shared living in Bangladesh.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-v1.3.1-0F5E4A?style=for-the-badge" alt="Version v1.3.1" />
  <img src="https://img.shields.io/badge/platform-Android-3DDC84?style=for-the-badge&logo=android&logoColor=white" alt="Android" />
  <img src="https://img.shields.io/badge/language-English%20%7C%20%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE-1E40AF?style=for-the-badge" alt="English and Bangla" />
  <a href="https://souravcse9.github.io/MessMate-App/">
    <img src="https://img.shields.io/badge/website-live%20page-10B981?style=for-the-badge" alt="MessMate Website" />
  </a>
  <a href="https://souravcse9.github.io/MessMate-App/bn/">
    <img src="https://img.shields.io/badge/%E0%A6%AC%E0%A6%BE%E0%A6%82%E0%A6%B2%E0%A6%BE-%E0%A6%B8%E0%A6%BE%E0%A6%87%E0%A6%9F-0F5E4A?style=for-the-badge" alt="MessMate Bangla Page" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/SOURAVcse9/MessMate-App/releases/latest/download/MessMate-arm64.apk">
    <img src="https://img.shields.io/badge/%E2%AC%87%EF%B8%8F%20Download%20APK%20(arm64%20%E2%80%94%20Most%20Phones)-0F5E4A?style=for-the-badge" alt="Download APK (arm64)" height="44" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/SOURAVcse9/MessMate-App/releases/latest/download/MessMate-armeabi-v7a.apk">
    <img src="https://img.shields.io/badge/Older%2032--bit%20Phones%20(armeabi--v7a)-475569?style=flat-square" alt="Download APK (armeabi-v7a)" height="26" />
  </a>
</p>

<p align="center">
  <sub>Not sure which to pick? Almost every Android phone made after 2018 uses <b>arm64</b>. Download links always point to the latest release.</sub>
</p>

---

## Features

- **Two-Ledger Accounting**
  - Strictly separates **Meal Fund** (meals, bazar, carry-over stock) and **Shared Costs** (rent, electricity, gas, Wi-Fi, maid).
  - Tracks every taka in exact poisha to prevent rounding drift, with locked closed months and safe minimum-transfer settlement plans.
- **Meals & Bazar**
  - Swipeable daily meal entry capped up to today, copy-previous-day shortcut, and member **Meal Requests** that auto-update the ledger when approved by the manager.
  - **AI Bazar Scanner** for printed & handwritten Bangla/English receipts (rotate, crop, review editable item rows & totals check before saving).
  - Safe manager-only **Mark Paid** settlement sheet with partial payments, payment method (`Cash`, `bKash`, `Nagad`, `Bank`), before/after balance preview, payment history, and Undo.
- **Messaging & Notifications**
  - Group chat with delivery/read ticks (`Seen by`), typing indicators, swipe-to-reply, emoji reactions, `@mentions`, photos, and voice messages.
  - Push notifications for chat mentions, meal requests, bazar, deposits, shared costs, notices, polls, duty turns, month close, and app updates — with per-category mute controls.
- **Everyday Mess Tools**
  - **Duty Roster** with weekly view, **My duties** / **Today** highlights, swap requests, auto-rotation preview, and history-safe editing.
  - **Notices**, **Food Polls**, **Weekly Menu**, **Activity Log** grouped by day, and **Reports & PDF** with full monthly and individual member statements (with proper Bangla shaping in **Noto Sans Bengali**).
- **Offline & Personalization**
  - Works offline for viewing cached mess data and queues changes cleanly when internet drops.
  - Full **English** and **Bangla** switch with crisp bundled **Noto Sans Bengali** font, light & dark themes, and optional app lock.

---

## Screenshots

<sub>All screenshots use a fictional demo mess with fake names and numbers.</sub>

| Home Dashboard | Meal Entry | Two-Ledger Balance |
| :---: | :---: | :---: |
| <img src="assets/screenshots/01-dashboard.png" alt="Home Dashboard" width="240" /> | <img src="assets/screenshots/02-meals.png" alt="Meal Entry" width="240" /> | <img src="assets/screenshots/03-balance.png" alt="My Balance" width="240" /> |

| Bazar & Receipts | More & Tools |
| :---: | :---: |
| <img src="assets/screenshots/04-bazar.png" alt="Bazar & Expenses" width="240" /> | <img src="assets/screenshots/05-more.png" alt="More Screen" width="240" /> |

---

## How to Install

1. Tap the **Download APK** button above (`MessMate-arm64.apk` for most phones, or `MessMate-armeabi-v7a.apk` for older 32-bit phones).
2. Open the downloaded `.apk` file from your browser or **Files** app.
3. If Android asks, tap **Settings** → enable **Allow from this source** (install unknown apps) for your browser or file manager.
4. Tap **Install**, then open **MessMate** and sign in.

## How to Update

- MessMate automatically checks for new versions on launch and sends a notification when an update is released.
- Tap **Update Now** inside **About MessMate** (or download from the buttons above) and install **directly over** your existing app — **do not uninstall**, so your cached data stays intact.

## Requirements

- **OS:** Android 7.0 or newer (Android 13+ recommended for notification permission controls)
- **Storage:** ~40–50 MB free for download and installation
- **Internet:** Required to sign in and sync with mess members (cached data remains readable offline)

---

## Privacy & Account Deletion

- **What is stored:** Your account profile (name, email, optional phone/room/avatar), your mess records (meals, bazar, deposits, shared expenses, duties, polls, notices, activity log), chat messages (plus optional photos/voice notes), a push notification token, and non-personal crash diagnostics (disabled in debug builds). MessMate shows **no ads** and never sells your data.
- **Permissions:** Only optional `Camera` (receipts/chat photos), `Microphone` (chat voice messages), and `Notifications` (alerts on Android 13+). No broad gallery/storage permission is requested.
- **Delete your account:** Open **MessMate → More → Settings → Danger Zone → Delete Account** and type `DELETE` to confirm (30-day grace period; signing back in cancels the request), or email support below.

---

## বাংলা সংক্ষিপ্ত বিবরণ

**MessMate** বাংলাদেশের ছাত্রাবাস ও ব্যাচেলর মেসের জন্য তৈরি একটি সহজ ও নির্ভুল মেস ম্যানেজমেন্ট অ্যাপ।

- **দুই আলাদা হিসাব:** মিল ফান্ড ও শেয়ার্ড খরচ (ভাড়া, বিদ্যুৎ, গ্যাস, ওয়াইফাই, বুয়া) আলাদা রেখে পয়সা পর্যন্ত নির্ভুল হিসাব।
- **মিল, বাজার ও নিরাপদ পেমেন্ট:** মিল রিকোয়েস্ট, রসিদের ছবি থেকে টেক্সট স্ক্যান, এবং ম্যানেজারের জন্য কনফার্মেশন ও Undo-সহ **Mark Paid** পেমেন্ট শিট।
- **চ্যাট ও নোটিফিকেশন:** ভয়েস মেসেজ, ছবি, `@mention`, read receipt (`Seen by`), এবং নতুন আপডেট ও ইভেন্টের পুশ নোটিফিকেশন।
- **সঠিক বাংলা PDF:** মাসিক ও ব্যক্তিগত স্টেটমেন্ট PDF-এ **Noto Sans Bengali** ফন্টে স্পষ্ট যুক্তাক্ষরসহ বাংলা প্রিন্ট।
- **ইনস্টল করার নিয়ম:** উপরের **Download APK** বাটনে ট্যাপ করে ফাইলটি ডাউনলোড করুন → ফাইলটি ওপেন করে প্রয়োজনে **Allow unknown apps / Allow from this source** চালু করুন → **Install** করুন। আপডেটের সময় পুরোনো অ্যাপ আনইনস্টল করবেন না।

---

## Support & Developer

- **Developer:** Sourav Debnath
- **Support Email:** [sdebnath22.cse@bu.ac.bd](mailto:sdebnath22.cse@bu.ac.bd)
- **Support Hours:** 9:00 AM – 10:00 PM (BST)
- **Releases:** [All MessMate Releases](https://github.com/SOURAVcse9/MessMate-App/releases)
