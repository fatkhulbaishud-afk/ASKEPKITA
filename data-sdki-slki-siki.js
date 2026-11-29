window.ASKEPKITA_DATA = {
  dsTags: [
    "BAB cair",
    "Perut mules / nyeri perut",
    "Lemas",
    "Haus terus / mulut kering",
    "Mengeluh nyeri",
    "Nyeri akut",
    "Sulit tidur karena nyeri"
  ],
  doTags: [
    "Feses cair / encer",
    "Frekuensi BAB meningkat",
    "Bising usus hiperaktif",
    "Turgor kulit menurun",
    "Tampak meringis",
    "Bersikap protektif",
    "Gelisah",
    "Frekuensi nadi meningkat",
    "Tekanan darah meningkat",
    "Diaforesis"
  ],
  diagnoses: [
    {
      code: "D.0020",
      name: "Diare",
      keywords: [
        "diare",
        "bab cair",
        "feses cair",
        "mules",
        "bising usus hiperaktif",
        "lemas"
      ]
    },
    {
      code: "D.0077",
      name: "Nyeri Akut",
      keywords: [
        "nyeri akut",
        "mengeluh nyeri",
        "nyeri",
        "meringis",
        "protektif",
        "gelisah",
        "nadi meningkat",
        "sulit tidur",
        "diaforesis"
      ]
    }
  ],
  slkiOutcomes: [
    {
      diagnosisCode: "D.0020",
      title: "Eliminasi Fekal Membaik",
      criteria: [
        "Konsistensi feses membaik",
        "Frekuensi defekasi membaik",
        "Peristaltik usus membaik"
      ]
    },
    {
      diagnosisCode: "D.0077",
      title: "Tingkat Nyeri Menurun",
      criteria: [
        "Keluhan nyeri menurun",
        "Meringis menurun",
        "Sikap protektif menurun",
        "Gelisah menurun",
        "Kesulitan tidur menurun",
        "Frekuensi nadi membaik"
      ]
    }
  ],
  sikiInterventions: [
    {
      diagnosisCode: "D.0020",
      title: "Manajemen Diare",
      actions: [
        "Identifikasi penyebab diare (mis. inflamasi gastrointestinal, iritasi makanan)",
        "Monitor warna, volume, frekuensi, dan konsistensi feses",
        "Anjurkan makanan porsi kecil dan sering secara bertahap",
        "Kolaborasi pemberian obat antimotilitas / rehidrasi sesuai indikasi"
      ]
    },
    {
      diagnosisCode: "D.0077",
      title: "Manajemen Nyeri",
      actions: [
        "Identifikasi lokasi, karakteristik, durasi, frekuensi, kualitas, dan intensitas nyeri",
        "Identifikasi skala nyeri (FLACC, Wong-Baker FACES, atau VAS/NRS sesuai usia)",
        "Berikan teknik nonfarmakologis untuk mengurangi rasa nyeri",
        "Fasilitasi istirahat dan tidur",
        "Kolaborasi pemberian analgetik, jika perlu"
      ]
    },
    {
      diagnosisCode: "D.0077",
      title: "Pemberian Analgesik",
      actions: [
        "Identifikasi karakteristik nyeri (pencetus, pereda, kualitas, lokasi, intensitas, frekuensi)",
        "Identifikasi riwayat alergi obat dan kontraindikasi",
        "Monitor tanda-tanda vital dan efek samping sebelum serta sesudah pemberian analgesik",
        "Dokumentasikan respons terhadap analgesik dan efek yang tidak diinginkan"
      ]
    }
  ]
};
