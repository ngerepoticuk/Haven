/* REBRAND: ganti nama/tagline/warna di sini. Fitur dari _engine (dibagi). */
window.APP = {
  "id": "planner-Haven",
  "nama": "Haven",
  "tagline": "Rumah teratur, ibu bahagia",
  "logo": "",
  "modul": [
    "beranda",
    "fokus",
    "checklist",
    "ritme",
    "jadwalkeluarga",
    "menu",
    "anak",
    "sasaran",
    "kalender",
    "pustaka",
    "jurnal",
    "catatan",
    "tinjau",
    "skor",
    "tantangan",
    "pencapaian",
    "cetak",
    "panduan"
  ],
  "labels": {
    "beranda": "Beranda",
    "fokus": "Fokus Hari Ini",
    "checklist": "Checklist & Tugas",
    "ritme": "Ritme",
    "sasaran": "Sasaran",
    "kalender": "Kalender",
    "pustaka": "Pustaka",
    "jurnal": "Jurnal",
    "catatan": "Catatan",
    "tinjau": "Tinjauan",
    "skor": "Skor Keseimbangan",
    "tantangan": "Tantangan",
    "pencapaian": "Pencapaian",
    "cetak": "Studio Cetak",
    "panduan": "Panduan",
    "jadwalkeluarga": "Agenda Keluarga",
    "menu": "Menu Keluarga",
    "anak": "Tumbuh Kembang"
  },
  "navGroups": [
    {
      "label": "Hari Ini",
      "ids": [
        "beranda",
        "fokus",
        "checklist",
        "ritme"
      ]
    },
    {
      "label": "Keluarga",
      "ids": [
        "jadwalkeluarga",
        "menu",
        "anak"
      ]
    },
    {
      "label": "Rencana",
      "ids": [
        "sasaran",
        "kalender",
        "pustaka"
      ]
    },
    {
      "label": "Refleksi",
      "ids": [
        "jurnal",
        "catatan",
        "tinjau"
      ]
    },
    {
      "label": "Progres",
      "ids": [
        "skor",
        "tantangan",
        "pencapaian",
        "cetak",
        "panduan"
      ]
    }
  ],
  "ai": {
    "provider": "gemini",
    "model": "gemini-2.0-flash"
  },
  "spec": {
    "onboardHabits": [
      {
        "nama": "Rutinitas pagi anak lancar",
        "domain": "anak",
        "p": 0.7
      },
      {
        "nama": "Meal prep / rencana makan",
        "domain": "rumah",
        "p": 0.6
      },
      {
        "nama": "Me-time 20 menit",
        "domain": "diri",
        "p": 0.45
      },
      {
        "nama": "Quality time tanpa HP",
        "domain": "anak",
        "p": 0.6
      },
      {
        "nama": "Ngobrol berdua pasangan",
        "domain": "pasangan",
        "p": 0.5
      }
    ],
    "onboardRoutine": {
      "nama": "Rutinitas Pagi",
      "waktu": "pagi",
      "items": [
        "Mulai dengan tenang",
        "Tetapkan 1 niat utama",
        "Siapkan yang dibutuhkan hari ini"
      ]
    },
    "habitPacks": [
      {
        "nama": "Paket Anak",
        "icon": "flame",
        "warna": "#c2708a",
        "habits": [
          {
            "nama": "Rutinitas pagi anak lancar",
            "domain": "anak"
          },
          {
            "nama": "Quality time tanpa HP",
            "domain": "anak"
          }
        ]
      },
      {
        "nama": "Paket Rumah",
        "icon": "flame",
        "warna": "#c2703b",
        "habits": [
          {
            "nama": "Meal prep / rencana makan",
            "domain": "rumah"
          },
          {
            "nama": "Beres-beres 15 menit",
            "domain": "rumah"
          }
        ]
      },
      {
        "nama": "Paket Diri Sendiri",
        "icon": "flame",
        "warna": "#a78bfa",
        "habits": [
          {
            "nama": "Me-time 20 menit",
            "domain": "diri"
          }
        ]
      }
    ],
    "goalTemplates": [
      {
        "judul": "Sistem rumah yang tidak kacau",
        "domain": "rumah",
        "horizon": "kuartal",
        "sub": [
          "Jadwal cuci & masak mingguan",
          "Command center keluarga",
          "Ajak anak beres mainan",
          "Declutter 1 area/mgg"
        ]
      },
      {
        "judul": "Me-time rutin tanpa rasa bersalah",
        "domain": "diri",
        "horizon": "bulan",
        "sub": [
          "Blok 2 jam 'jam ibu'/mgg",
          "Hobi lama dihidupkan lagi"
        ]
      },
      {
        "judul": "Tabungan pendidikan anak jalan",
        "domain": "keuangan",
        "horizon": "tahun",
        "sub": [
          "Buka rekening terpisah",
          "Auto-debit bulanan"
        ]
      }
    ],
    "kind": "mom",
    "kindLabel": "ibu & keluarga",
    "scoreLabel": "Skor Keseimbangan",
    "wheelLabel": "Roda Keluarga",
    "heroTitle": "Mengurus semua orang,<br>tanpa lupa mengurus diri.",
    "heroSub": "Rumah yang hangat dimulai dari ibu yang terisi ulang.",
    "niatPh": "Niat hari ini… mis. Sabar & hadir penuh untuk anak",
    "jurnalPh": "Bagaimana hatimu hari ini, Bu? Apa yang menguras dan mengisi?",
    "domains": [
      {
        "key": "anak",
        "label": "Anak",
        "color": "#c2708a"
      },
      {
        "key": "rumah",
        "label": "Rumah",
        "color": "#c2703b"
      },
      {
        "key": "pasangan",
        "label": "Pasangan",
        "color": "#e0699a"
      },
      {
        "key": "diri",
        "label": "Diri Sendiri",
        "color": "#a78bfa"
      },
      {
        "key": "sehat",
        "label": "Kesehatan",
        "color": "#5c8a6e"
      },
      {
        "key": "keuangan",
        "label": "Keuangan",
        "color": "#d9a441"
      }
    ],
    "seedBrain": {
      "nama": "Bunda",
      "peran": "ibu 2 anak, WFH",
      "musim": "Tahun Hadir & Seimbang",
      "nilai": [
        "keluarga",
        "kesabaran",
        "syukur"
      ],
      "fokus": "rutinitas rumah rapi & me-time rutin",
      "tantangan": "mom-guilt & kehabisan energi"
    },
    "seedHabits": [
      {
        "nama": "Rutinitas pagi anak lancar",
        "domain": "anak",
        "p": 0.7
      },
      {
        "nama": "Meal prep / rencana makan",
        "domain": "rumah",
        "p": 0.6
      },
      {
        "nama": "Me-time 20 menit",
        "domain": "diri",
        "p": 0.45
      },
      {
        "nama": "Quality time tanpa HP",
        "domain": "anak",
        "p": 0.6
      },
      {
        "nama": "Ngobrol berdua pasangan",
        "domain": "pasangan",
        "p": 0.5
      },
      {
        "nama": "Beres-beres 15 menit",
        "domain": "rumah",
        "p": 0.72
      }
    ],
    "seedGoals": [
      {
        "judul": "Sistem rumah yang tidak kacau",
        "domain": "rumah",
        "horizon": "kuartal",
        "kenapa": "kepala lebih tenang",
        "sub": [
          "Jadwal cuci & masak mingguan",
          "Command center keluarga",
          "Ajak anak beres mainan",
          "Declutter 1 area/mgg"
        ],
        "doneN": 2,
        "deadline": "2026-09-23"
      },
      {
        "judul": "Me-time rutin tanpa rasa bersalah",
        "domain": "diri",
        "horizon": "bulan",
        "kenapa": "ibu yang terisi lebih sabar",
        "sub": [
          "Blok 2 jam 'jam ibu'/mgg",
          "Hobi lama dihidupkan lagi"
        ],
        "doneN": 1
      },
      {
        "judul": "Tabungan pendidikan anak jalan",
        "domain": "keuangan",
        "horizon": "tahun",
        "sub": [
          "Buka rekening terpisah",
          "Auto-debit bulanan"
        ],
        "doneN": 1
      }
    ],
    "checklistTemplates": [
      {
        "jenis": "rutinitas",
        "nama": "Ritme Pagi Keluarga",
        "waktu": "pagi",
        "icon": "sun",
        "warna": "#c2708a",
        "items": [
          "Siapkan sarapan & bekal",
          "Cek jadwal anak hari ini",
          "5 menit untuk diri sendiri"
        ]
      },
      {
        "jenis": "proyek",
        "nama": "Rapikan Rumah Sepekan",
        "waktu": null,
        "icon": "home",
        "warna": "#5c9070",
        "items": [
          "Dapur & kulkas",
          "Kamar anak",
          "Cucian & setrika",
          "Dokumen penting",
          "Belanja mingguan"
        ]
      }
    ],
    "guide": {
      "intro": "Rumah teratur, ibu bahagia. Kelola keluarga tanpa kehilangan dirimu sendiri.",
      "sub": null,
      "start": [
        {
          "j": "Susun menu",
          "d": "Menu Keluarga: isi rencana makan 7 hari, daftar belanja jadi otomatis."
        },
        {
          "j": "Rekam tumbuh anak",
          "d": "Di Tumbuh Kembang, simpan milestone & momen berharga."
        },
        {
          "j": "Jaga me-time",
          "d": "Jangan lupa centang waktu untuk dirimu di kebiasaan."
        }
      ],
      "faq": [
        {
          "q": "Sibuk, kapan ngisinya?",
          "a": "Sambil nunggu masakan matang pun cukup. App ini dibuat untuk ibu yang sibuk, bukan menambah beban."
        }
      ]
    },
    "challenges": [
      {
        "nama": "7 Hari Makan Malam Bersama",
        "hari": 7,
        "icon": "heart",
        "warna": "#c2708a",
        "desc": "Meja makan penuh cerita."
      },
      {
        "nama": "30 Hari Me-Time 15 Menit",
        "hari": 30,
        "icon": "sparkles",
        "warna": "#5c9070",
        "desc": "Ibu bahagia, rumah bahagia."
      }
    ]
  },
  "tema": {
    "theme": "light",
    "vars": {
      "--bg": "#fdf6f4",
      "--surface": "#ffffff",
      "--surface2": "#f7e9e6",
      "--ink": "#2c2124",
      "--muted": "#7c6669",
      "--primary": "#c2708a",
      "--primary-deep": "#a3506c",
      "--accent": "#e0a0b0",
      "--on-primary": "#ffffff",
      "--line": "#efe0dc",
      "--line2": "#e3cdc8",
      "--ok": "#34d399",
      "--warn": "#fbbf24",
      "--danger": "#f87171",
      "--font-d": "\"Baloo 2\", sans-serif",
      "--font-b": "\"Nunito Sans\", sans-serif",
      "--font-m": "\"JetBrains Mono\", monospace"
    }
  },
  "themes": [
    {
      "key": "clay",
      "nama": "Rose Clay",
      "light": true,
      "vars": {
        "--bg": "#fdf6f4",
        "--surface": "#ffffff",
        "--surface2": "#f7e9e6",
        "--ink": "#2c2124",
        "--muted": "#7c6669",
        "--primary": "#c2708a",
        "--primary-deep": "#a3506c",
        "--accent": "#e0a0b0",
        "--on-primary": "#ffffff",
        "--line": "#efe0dc",
        "--line2": "#e3cdc8",
        "--ok": "#34d399",
        "--warn": "#fbbf24",
        "--danger": "#f87171"
      }
    },
    {
      "key": "terakota",
      "nama": "Terakota",
      "light": true,
      "vars": {
        "--bg": "#fdf7f1",
        "--surface": "#ffffff",
        "--surface2": "#f6ebdd",
        "--ink": "#2b231c",
        "--muted": "#7a6c5f",
        "--primary": "#c2703b",
        "--primary-deep": "#a35528",
        "--accent": "#e0955c",
        "--on-primary": "#ffffff",
        "--line": "#ede2d4",
        "--line2": "#ddccb8",
        "--ok": "#34d399",
        "--warn": "#fbbf24",
        "--danger": "#f87171"
      }
    },
    {
      "key": "sage",
      "nama": "Sage",
      "light": true,
      "vars": {
        "--bg": "#f2f8f4",
        "--surface": "#ffffff",
        "--surface2": "#e6f1ea",
        "--ink": "#212b25",
        "--muted": "#647069",
        "--primary": "#5c9070",
        "--primary-deep": "#477056",
        "--accent": "#8cbf9e",
        "--on-primary": "#ffffff",
        "--line": "#dcebe0",
        "--line2": "#c8dcce",
        "--ok": "#34d399",
        "--warn": "#fbbf24",
        "--danger": "#f87171"
      }
    },
    {
      "key": "senja",
      "nama": "Senja Hangat",
      "vars": {
        "--bg": "#17110f",
        "--surface": "#211814",
        "--surface2": "#2b201b",
        "--ink": "#f3e8e6",
        "--muted": "#a08c88",
        "--primary": "#e08a9a",
        "--primary-deep": "#c2708a",
        "--accent": "#f0a8b4",
        "--on-primary": "#1e0c10",
        "--line": "#33241f",
        "--line2": "#46322a",
        "--ok": "#34d399",
        "--warn": "#fbbf24",
        "--danger": "#f87171"
      }
    }
  ]
};
