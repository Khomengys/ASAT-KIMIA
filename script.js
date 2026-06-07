const theorySections = [
  {
    title: "Larutan Penyangga: Definisi dan Sifat",
    tag: "Buffer",
    body: [
      "Larutan penyangga atau buffer adalah larutan yang dapat mempertahankan pH ketika ditambah sedikit asam, sedikit basa, atau ketika diencerkan. Perubahan pH tetap ada, tetapi kecil.",
      "Syarat pentingnya: harus ada pasangan asam lemah dengan basa konjugasinya, atau basa lemah dengan asam konjugasinya.",
      "Larutan penyangga tidak berarti kebal terhadap asam/basa sebanyak apa pun. Jika komponen penyangga habis, pH akan berubah tajam."
    ]
  },
  {
    title: "Penyangga Asam",
    tag: "Rumus dari file",
    body: [
      "Penyangga asam tersusun dari asam lemah HA dan basa konjugasi A-. Basa konjugasi biasanya berasal dari garam, misalnya CH3COOH dengan CH3COONa.",
      "Saat ditambah asam: A- + H+ -> HA. Saat ditambah basa: HA + OH- -> A- + H2O.",
      "<span class='formula'>[H+] = Ka x mol asam lemah / mol basa konjugasi</span>",
      "<span class='formula'>pH = pKa + log(mol basa konjugasi / mol asam lemah)</span>"
    ]
  },
  {
    title: "Penyangga Basa",
    tag: "Rumus dari file",
    body: [
      "Penyangga basa tersusun dari basa lemah B dan asam konjugasi BH+. Contoh umum: NH3 dengan NH4Cl atau NH3 dengan (NH4)2SO4.",
      "Saat ditambah asam: B + H+ -> BH+. Saat ditambah basa: BH+ + OH- -> B + H2O.",
      "<span class='formula'>[OH-] = Kb x mol basa lemah / mol asam konjugasi</span>",
      "<span class='formula'>pOH = pKb + log(mol asam konjugasi / mol basa lemah), pH = 14 - pOH</span>"
    ]
  },
  {
    title: "Cara MBS/MRS untuk Campuran Asam-Basa",
    tag: "Wajib latihan",
    body: [
      "Hitung mol H+ dan mol OH- terlebih dahulu. Mol = M x volume dalam liter x valensi.",
      "Jika setelah reaksi sisa zat lemah dan terbentuk garam konjugasinya, campuran menjadi buffer.",
      "Jika tidak ada sisa, biasanya menjadi garam/hidrolisis. Jika sisa kuat, sifat larutan mengikuti asam kuat atau basa kuat yang tersisa."
    ]
  },
  {
    title: "Kapasitas Buffer",
    tag: "Konsep",
    body: [
      "Kapasitas buffer menunjukkan seberapa kuat larutan menahan perubahan pH setelah ditambah sedikit asam/basa.",
      "Kapasitas makin baik ketika jumlah komponen asam-basa konjugasi besar dan perbandingannya tidak terlalu timpang.",
      "Pengenceran idealnya tidak mengubah pH secara signifikan, tetapi menurunkan kapasitas karena jumlah partikel per liter menjadi lebih kecil."
    ]
  },
  {
    title: "Buffer Tubuh dan Aplikasi",
    tag: "Kehidupan",
    body: [
      "Darah manusia dipertahankan sekitar pH 7,35-7,45 oleh sistem buffer karbonat, hemoglobin, dan oksihemoglobin.",
      "Di dalam sel terdapat sistem buffer fosfat. Air liur juga memanfaatkan pasangan H2PO4- dan HPO4^2-.",
      "Dalam pangan dan kosmetik, buffer dipilih agar pH stabil sesuai kebutuhan produk dan keamanan."
    ]
  },
  {
    title: "Kelarutan",
    tag: "Ksp",
    body: [
      "Kelarutan menyatakan jumlah maksimum zat yang dapat larut dalam pelarut pada suhu dan tekanan tertentu.",
      "Faktor yang memengaruhi kelarutan: jenis pelarut, suhu, tekanan untuk gas, ion senama, dan pH.",
      "Senyawa hidroksida logam umumnya lebih larut dalam suasana asam karena H+ mengikat OH- sehingga kesetimbangan pelarutan bergeser."
    ]
  },
  {
    title: "Tetapan Hasil Kali Kelarutan",
    tag: "Rumus dari file",
    body: [
      "Ksp adalah hasil kali konsentrasi ion-ion dalam larutan jenuh, masing-masing dipangkatkan koefisien reaksi ionisasinya.",
      "Ag2CrO4(s) <=> 2Ag+ + CrO4^2-, maka <span class='formula'>Ksp = [Ag+]^2[CrO4^2-] = 4s^3</span>.",
      "Ca3(PO4)2(s) <=> 3Ca^2+ + 2PO4^3-, maka <span class='formula'>Ksp = [Ca^2+]^3[PO4^3-]^2 = 108s^5</span>."
    ]
  },
  {
    title: "Qsp, Endapan, dan Ion Senama",
    tag: "Lab Ksp",
    body: [
      "Qsp dihitung seperti Ksp, tetapi memakai konsentrasi ion saat dicampurkan, belum tentu pada keadaan jenuh.",
      "Jika Qsp < Ksp larutan belum jenuh. Jika Qsp = Ksp larutan jenuh. Jika Qsp > Ksp terbentuk endapan.",
      "Penambahan ion senama menggeser kesetimbangan ke arah endapan sehingga kelarutan zat menurun, tetapi nilai Ksp tetap selama suhu tetap."
    ]
  },
  {
    title: "Pemisahan dan Pengendapan Bertingkat",
    tag: "Aplikasi",
    body: [
      "Ion dapat dipisahkan dengan pereaksi pengendap jika nilai Ksp garamnya berbeda jauh.",
      "Endapan mulai terbentuk ketika konsentrasi ion pengendap minimum memenuhi Qsp = Ksp.",
      "Untuk garam MA: [A-] minimum = Ksp/[M+]. Untuk M(OH)2: [OH-] minimum = akar(Ksp/[M^2+])."
    ]
  }
];

const blueprint = [
  ["Larutan Penyangga", "Karakteristik dan sifat-sifat umum larutan penyangga.", "Ingat batas: hanya tahan sedikit asam/basa/pengenceran, bukan jumlah tak terbatas."],
  ["Larutan Penyangga", "Identifikasi komponen campuran pembentuk sistem penyangga.", "Cari pasangan lemah-konjugasi, atau reaksi kuat dengan lemah yang menyisakan zat lemah."],
  ["Larutan Penyangga", "Perhitungan pH campuran asam kuat dan basa lemah sisa.", "Gunakan MBS: H+ menghabiskan sebagian basa lemah, sisa basa + garam asam konjugasi menjadi buffer basa."],
  ["Larutan Penyangga", "Penentuan volume komponen untuk membuat larutan penyangga dengan pH tertentu.", "Ubah target pH menjadi rasio mol komponen, lalu hubungkan dengan M x V."],
  ["Larutan Penyangga", "Perhitungan massa garam konjugasi yang harus ditambahkan pada asam lemah.", "Dari pH = pKa + log garam/asam, cari mol garam, lalu massa = mol x Mr."],
  ["Larutan Penyangga", "Sistem penyangga alami utama di dalam tubuh manusia.", "Darah: karbonat, hemoglobin, oksihemoglobin. Dalam sel: fosfat."],
  ["Larutan Penyangga", "Analisis sifat keasaman pada berbagai variasi campuran penyangga.", "Buffer asam tetap asam lemah; buffer basa tetap basa lemah. Lakmus mengikuti daerah pH."],
  ["Larutan Penyangga", "Analisis kuantitatif mol/volume dan komponen pada sistem penyangga basa.", "Untuk basa lemah + asam kuat: sisa B dan terbentuk BH+."],
  ["Larutan Penyangga", "Pengaruh penambahan sedikit asam kuat terhadap komponen larutan penyangga.", "Asam kuat menambah H+. Pada buffer asam, H+ memakan A-. Pada buffer basa, H+ memakan B."],
  ["Larutan Penyangga", "Perhitungan volume asam kuat valensi dua untuk membuat buffer dari basa lemah.", "H2SO4 memberi 2 mol H+ per mol, jadi valensi wajib masuk MBS."],
  ["Larutan Penyangga", "Mekanisme kerja komponen penyangga fosfat dalam mengikat ion luar.", "HPO4^2- mengikat H+, H2PO4- mengikat OH-."],
  ["Larutan Penyangga", "Aplikasi kesetimbangan buffer darah pada fenomena fisiologis.", "CO2, H2CO3, HCO3- saling terkait; napas membantu mengatur CO2."],
  ["Larutan Penyangga", "Analisis efektivitas kapasitas buffer dari data konsentrasi.", "Komponen lebih pekat dan rasio lebih seimbang biasanya lebih efektif."],
  ["Larutan Penyangga", "Evaluasi nilai pKa asam organik untuk kestabilan pH produk kosmetik.", "Buffer paling efektif ketika pH target dekat dengan pKa."],
  ["Larutan Penyangga", "Fungsi praktis larutan penyangga pada produk pangan komersial.", "Buffer pangan menjaga pH stabil agar mutu dan keamanan lebih terkontrol."],
  ["Larutan Penyangga", "Perubahan pH dan kapasitas buffer pasca intervensi asam kuat.", "Hitung ulang mol komponen setelah H+ bereaksi."],
  ["Larutan Penyangga", "Analisis perbandingan komponen dan massa zat pada buffer asam format.", "Gunakan rasio garam/asam dari pH dan pKa, lalu ubah mol ke massa."],
  ["Larutan Penyangga", "Faktor mendasar yang memengaruhi kapasitas kerja buffer.", "Jumlah mol komponen, konsentrasi total, dan rasio komponen adalah pusatnya."],
  ["Larutan Penyangga", "Dampak perlakuan fisik/kimia terhadap pergeseran pH buffer.", "Pengenceran kecil: pH relatif tetap. Penambahan kuat berlebih: buffer rusak."],
  ["Larutan Penyangga", "Penentuan pKa dari perbandingan komponen dan pH.", "pKa = pH - log(basa konjugasi/asam lemah)."],
  ["Ksp", "Definisi dan konsep dasar tetapan hasil kali kelarutan.", "Ksp berlaku untuk larutan jenuh pada suhu tertentu."],
  ["Ksp", "Hubungan kelarutan s dengan Ksp senyawa biner.", "MA: Ksp = s^2. M2A atau MA2: Ksp = 4s^3."],
  ["Ksp", "Perhitungan massa zat terlarut dalam volume larutan jenuh.", "Cari s dari Ksp, mol = s x V, massa = mol x Mr."],
  ["Ksp", "Hubungan kelarutan s dengan Ksp senyawa poliatomik.", "Koefisien ion membuat pangkat Ksp berubah, misalnya M3A2 menjadi 108s^5."],
  ["Ksp", "Perhitungan kelarutan basa sukar larut dari Ksp murni.", "Untuk M(OH)2: Ksp = 4s^3. Untuk M(OH)3: Ksp = 27s^4."],
  ["Ksp", "Perbandingan kelarutan akibat ion senama.", "Ion senama memperkecil kelarutan karena Qsp terdorong mendekati/melewati Ksp."],
  ["Ksp", "Pengaruh pH terhadap kelarutan.", "Asam meningkatkan kelarutan hidroksida; basa menurunkannya."],
  ["Ksp", "Urutan kemudahan larut berdasarkan nilai Ksp.", "Bandingkan s, bukan Ksp mentah, jika rumus garam berbeda."],
  ["Ksp", "Prediksi endapan melalui Qsp dan Ksp.", "Qsp lebih besar daripada Ksp berarti endapan muncul."],
  ["Ksp", "Konsentrasi minimal ion pengendap.", "Set kondisi mulai mengendap: Qsp = Ksp."],
  ["Ksp", "Kejenuhan cairan biologis berdasarkan data klinis ion.", "Jika Qsp melewati Ksp, garam biologis bisa mengendap."],
  ["Ksp", "Urutan pengendapan selektif dua ion logam dengan sulfat.", "Ion yang butuh [SO4^2-] lebih kecil mengendap lebih dahulu."],
  ["Ksp", "Pergeseran kesetimbangan akibat ion senama pada basa sukar larut.", "Menambah OH- menggeser ke padatan; menambah H+ melarutkan sebagian."],
  ["Ksp", "Konsentrasi ion setelah pencampuran volume seimbang.", "Konsentrasi setelah campur = mol awal / volume total."],
  ["Ksp", "Tindakan agar pengendapan garam halida mulai terjadi.", "Naikkan konsentrasi ion penyusun sampai Qsp > Ksp."],
  ["Ksp", "Efek pengenceran terhadap endapan garam biner dari Qsp dan Ksp.", "Pengenceran menurunkan Qsp dan dapat melarutkan sebagian endapan."],
  ["Ksp", "Efektivitas pemisahan ion melalui pengendapan bertingkat.", "Pemisahan baik jika rentang konsentrasi pengendap antar ion cukup jauh."],
  ["Ksp", "Manipulasi lingkungan terhadap Ksp dan Qsp.", "Ksp tetap pada suhu tetap; Qsp berubah jika konsentrasi berubah."],
  ["Ksp", "Regulasi pH terhadap Qsp dan kelarutan endapan hidroksida.", "Menurunkan pH mengurangi OH- sehingga hidroksida lebih mudah larut."],
  ["Ksp", "Kelarutan dalam larutan garam lain dan batas tidak terbentuk endapan.", "Hitung s dalam ion senama dan pastikan Qsp tidak melewati Ksp."]
].map((item, index) => ({ id: index + 1, topic: item[0], point: item[1], focus: item[2] }));

const flashcards = [
  ["Buffer", "Apa syarat utama larutan penyangga?", "Ada pasangan asam lemah-basa konjugasi atau basa lemah-asam konjugasi."],
  ["Rumus", "Rumus pH buffer asam?", "pH = pKa + log(mol basa konjugasi / mol asam lemah)."],
  ["Rumus", "Rumus pH buffer basa?", "pOH = pKb + log(mol asam konjugasi / mol basa lemah), lalu pH = 14 - pOH."],
  ["MBS", "Jika asam kuat + basa lemah masih menyisakan basa lemah, larutannya apa?", "Buffer basa, karena ada sisa basa lemah dan garam asam konjugasinya."],
  ["MBS", "Jika kuat dan lemah habis tepat?", "Bukan buffer; biasanya garam yang mengalami hidrolisis."],
  ["Tubuh", "Buffer utama dalam darah?", "Karbonat, hemoglobin, dan oksihemoglobin."],
  ["Tubuh", "Buffer fosfat bekerja dengan pasangan apa?", "H2PO4- dan HPO4^2-."],
  ["Ksp", "Apa arti Ksp?", "Tetapan hasil kali konsentrasi ion pada larutan jenuh."],
  ["Ksp", "AgCl(s) <=> Ag+ + Cl-, maka Ksp?", "Ksp = [Ag+][Cl-] = s^2."],
  ["Ksp", "CaF2(s) <=> Ca2+ + 2F-, maka Ksp?", "Ksp = [Ca2+][F-]^2 = 4s^3."],
  ["Ksp", "Qsp > Ksp berarti?", "Larutan lewat jenuh dan endapan terbentuk."],
  ["Ksp", "Qsp < Ksp berarti?", "Larutan belum jenuh, belum mengendap."],
  ["Ion senama", "Apa efek penambahan ion senama?", "Kelarutan turun, tetapi Ksp tetap jika suhu tetap."],
  ["pH", "Hidroksida logam lebih larut dalam suasana apa?", "Suasana asam, karena H+ mengurangi OH-."],
  ["Kapasitas", "Kapan kapasitas buffer besar?", "Saat total mol komponen besar dan rasio komponen tidak terlalu timpang."],
  ["Asam basa", "Kenapa harus hafal kuat/lemah?", "Karena rumus buffer hanya berlaku untuk pasangan lemah-konjugasi, bukan kuat-kuat."]
];

const acidBaseData = [
  { title: "Asam kuat yang wajib cepat dikenali", items: ["HCl", "HBr", "HI", "HNO3", "HClO4", "H2SO4"], note: "Trik: H-halogen kuat kecuali HF, lalu HNO3, HClO4, H2SO4." },
  { title: "Basa kuat yang wajib cepat dikenali", items: ["LiOH", "NaOH", "KOH", "RbOH", "CsOH", "Ca(OH)2", "Sr(OH)2", "Ba(OH)2"], note: "Trik: golongan IA hidroksida kuat; Ca, Sr, Ba juga kuat." },
  { title: "Asam lemah yang sering muncul", items: ["CH3COOH", "HCOOH", "HF", "HCN", "H2CO3", "H3PO4", "asam sitrat"], note: "Asam organik dan asam dengan Ka kecil biasanya lemah." },
  { title: "Basa lemah yang sering muncul", items: ["NH3", "NH4OH", "CH3NH2", "anilin"], note: "Amonia dan amina adalah keluarga basa lemah yang sering dipakai untuk buffer." }
];

const practiceQuestions = [
  {
    source: "PH Penyangga FIKS 26",
    title: "Identifikasi buffer dari campuran",
    kind: "multi",
    prompt: "Manakah campuran yang membentuk larutan penyangga?",
    options: [
      "50 mL NH4OH 0,1 M + 25 mL H2SO4 0,1 M",
      "100 mL CH3COOH 0,2 M + 100 mL NaOH 0,1 M",
      "50 mL HCOOH 0,1 M + 50 mL HCOOK 0,2 M",
      "100 mL HCl 0,1 M + 100 mL NaOH 0,1 M"
    ],
    answer: [1, 2],
    solution: [
      "A: NH4OH = 5 mmol, H2SO4 memberi H+ = 5 mmol. Habis tepat, bukan buffer.",
      "B: CH3COOH = 20 mmol, OH- = 10 mmol. Sisa CH3COOH 10 mmol dan terbentuk CH3COO- 10 mmol, buffer asam.",
      "C: HCOOH + HCOOK adalah asam lemah + garamnya, buffer asam.",
      "D: HCl dan NaOH kuat-kuat habis tepat, bukan buffer."
    ],
    table: [["Campuran", "Mula-mula", "Bereaksi", "Sisa"], ["B", "HA 20 mmol, OH- 10 mmol", "10 mmol", "HA 10 mmol, A- 10 mmol"], ["A", "B 5 mmol, H+ 5 mmol", "5 mmol", "habis tepat"]]
  },
  {
    source: "PH Penyangga FIKS 26",
    title: "pH buffer asetat",
    kind: "single",
    prompt: "200 mL CH3COOH 0,2 M dicampur 200 mL Ca(OH)2 0,05 M. Ka = 10^-5. Berapakah pH buffer?",
    options: ["5 - log 2", "5", "5 + log 2", "9", "9 + log 2"],
    answer: 1,
    solution: [
      "Mol CH3COOH = 0,2 x 0,2 = 0,04 mol = 40 mmol.",
      "Mol OH- dari Ca(OH)2 = 0,05 x 0,2 x 2 = 0,02 mol = 20 mmol.",
      "Sisa asam lemah = 20 mmol, garam CH3COO- terbentuk = 20 mmol.",
      "pH = pKa + log(garam/asam) = 5 + log(20/20) = 5."
    ],
    table: [["Zat", "Mula-mula", "Bereaksi", "Sisa"], ["CH3COOH", "40 mmol", "20 mmol", "20 mmol"], ["OH-", "20 mmol", "20 mmol", "0"], ["CH3COO-", "0", "+20 mmol", "20 mmol"]]
  },
  {
    source: "PM 2 Kimia",
    title: "Massa NaOH untuk buffer",
    kind: "single",
    prompt: "CH3COOH 0,1 M sebanyak 200 mL ditambah NaOH hingga pH = 5 - log 4. Ka = 10^-5. Massa NaOH yang ditambahkan adalah?",
    options: ["0,16 g", "0,24 g", "0,40 g", "0,80 g", "1,00 g"],
    answer: 0,
    solution: [
      "pH = pKa + log(A-/HA). Karena pH = 5 - log 4, maka A-/HA = 1/4.",
      "Mol awal HA = 0,1 x 0,2 = 0,02 mol.",
      "Jika x mol NaOH bereaksi, A- = x dan HA sisa = 0,02 - x.",
      "x/(0,02 - x) = 1/4, maka 4x = 0,02 - x, x = 0,004 mol.",
      "Massa NaOH = 0,004 x 40 = 0,16 g."
    ],
    table: [["Zat", "Mula-mula", "Bereaksi", "Sisa"], ["CH3COOH", "0,020 mol", "x", "0,020 - x"], ["OH-", "x", "x", "0"], ["CH3COO-", "0", "+x", "x"]]
  },
  {
    source: "PPT Larutan Penyangga",
    title: "Sifat buffer",
    kind: "single",
    prompt: "Pernyataan yang paling tepat tentang larutan penyangga adalah ...",
    options: [
      "pH buffer tidak akan berubah sama sekali.",
      "Buffer dapat dibuat dari asam lemah dengan garam apa saja.",
      "Buffer selalu memiliki pH lebih dari 7.",
      "pH buffer relatif tidak berubah saat ditambah sedikit asam atau basa.",
      "Buffer tetap stabil walau ditambah asam/basa sebanyak apa pun."
    ],
    answer: 3,
    solution: ["Kata kuncinya adalah relatif dan sedikit. Buffer punya kapasitas terbatas."]
  },
  {
    source: "PPT Ksp",
    title: "Ksp dari kelarutan Ag2CrO4",
    kind: "single",
    prompt: "Jika kelarutan Ag2CrO4 = s mol/L, bentuk Ksp yang benar adalah ...",
    options: ["s^2", "2s^2", "4s^3", "27s^4", "108s^5"],
    answer: 2,
    solution: ["Ag2CrO4(s) <=> 2Ag+ + CrO4^2-. Maka [Ag+] = 2s dan [CrO4^2-] = s. Ksp = (2s)^2(s) = 4s^3."]
  },
  {
    source: "PH Ksp CBT",
    title: "Ion F- dalam CaF2 jenuh",
    kind: "single",
    prompt: "Diketahui Ksp CaF2 = 4 x 10^-12. Konsentrasi ion F- dalam larutan jenuh CaF2 adalah ...",
    options: ["1 x 10^-4 M", "2 x 10^-4 M", "4 x 10^-4 M", "8 x 10^-4 M", "1 x 10^-3 M"],
    answer: 1,
    solution: ["CaF2 <=> Ca2+ + 2F-. Ksp = 4s^3. 4s^3 = 4 x 10^-12, maka s = 10^-4. [F-] = 2s = 2 x 10^-4 M."]
  },
  {
    source: "PH Ksp CBT",
    title: "Massa AgCl larut",
    kind: "single",
    prompt: "Ksp AgCl = 1 x 10^-10. Massa AgCl dalam 500 mL larutan jenuh adalah ... (Mr AgCl = 143,5)",
    options: ["0,72 mg", "1,44 mg", "2,15 mg", "4,30 mg", "7,20 mg"],
    answer: 0,
    solution: ["AgCl: Ksp = s^2, maka s = 10^-5 M. Mol dalam 0,5 L = 5 x 10^-6 mol. Massa = 5 x 10^-6 x 143,5 g = 0,0007175 g = 0,7175 mg."]
  },
  {
    source: "Diskusi Soal Ksp",
    title: "Prediksi endapan CaC2O4",
    kind: "multi",
    prompt: "100 mL CaCl2 0,20 M dicampur 100 mL Na2C2O4 0,10 M. Ksp CaC2O4 = 2,3 x 10^-9. Pernyataan yang benar adalah ...",
    options: [
      "[Ca2+] setelah campur = 0,10 M",
      "[C2O4^2-] setelah campur = 0,05 M",
      "Qsp = 5 x 10^-3",
      "Karena Qsp > Ksp, endapan terbentuk",
      "Tidak terbentuk endapan karena larutan belum jenuh"
    ],
    answer: [0, 1, 2, 3],
    solution: [
      "Volume total = 200 mL, maka konsentrasi masing-masing terdilusi setengah.",
      "Qsp = [Ca2+][C2O4^2-] = 0,10 x 0,05 = 5 x 10^-3.",
      "Qsp jauh lebih besar dari Ksp, maka endapan CaC2O4 terbentuk."
    ]
  },
  {
    source: "Kisi-kisi PAS",
    title: "Ion senama",
    kind: "multi",
    prompt: "Manakah pernyataan yang tepat tentang penambahan ion senama pada larutan jenuh AgCl?",
    options: [
      "Kelarutan AgCl menurun.",
      "Kesetimbangan bergeser ke arah padatan.",
      "Nilai Ksp berubah menjadi lebih kecil.",
      "Qsp dapat berubah karena konsentrasi ion berubah.",
      "AgCl pasti menjadi lebih larut."
    ],
    answer: [0, 1, 3],
    solution: ["Ion senama menaikkan salah satu konsentrasi ion sehingga kesetimbangan bergeser ke pembentukan padatan. Ksp tetap selama suhu tetap."]
  },
  {
    source: "Kisi-kisi PAS",
    title: "Minimal ion pengendap",
    kind: "single",
    prompt: "Ion Ag+ 5 x 10^-4 M akan diendapkan sebagai AgCl. Jika Ksp AgCl = 1 x 10^-10, [Cl-] minimum agar endapan mulai terbentuk adalah ...",
    options: ["2 x 10^-7 M", "5 x 10^-7 M", "1 x 10^-6 M", "2 x 10^-6 M", "1 x 10^-10 M"],
    answer: 0,
    solution: ["Saat mulai mengendap, Qsp = Ksp. [Cl-] = Ksp/[Ag+] = 10^-10/(5 x 10^-4) = 2 x 10^-7 M."]
  }
];

const saltPresets = [
  { name: "AgCl", cation: "Ag+", anion: "Cl-", m: 1, n: 1, ksp: 1e-10 },
  { name: "CaF2", cation: "Ca2+", anion: "F-", m: 1, n: 2, ksp: 4e-12 },
  { name: "Ag2CrO4", cation: "Ag+", anion: "CrO4^2-", m: 2, n: 1, ksp: 4e-12 },
  { name: "BaSO4", cation: "Ba2+", anion: "SO4^2-", m: 1, n: 1, ksp: 1e-10 },
  { name: "Mg(OH)2", cation: "Mg2+", anion: "OH-", m: 1, n: 2, ksp: 8e-12 },
  { name: "Al(OH)3", cation: "Al3+", anion: "OH-", m: 1, n: 3, ksp: 2.7e-33 }
];

const examTemplates = {
  1: () => [
    qSingle("Kisi 1", "Pernyataan paling tepat tentang larutan penyangga adalah ...", ["Menjaga pH relatif tetap saat ditambah sedikit asam/basa", "Selalu pH 7", "Tidak punya kapasitas batas", "Hanya terbentuk dari asam kuat dan basa kuat"], 0, ["Buffer menahan perubahan pH kecil karena komponen zat terlarut menangkap H+ atau OH-."]),
    qSingle("Kisi 1", "Larutan buffer asetat diberi sedikit akuades. Perubahan pH yang diharapkan adalah ...", ["Relatif kecil", "Langsung menjadi 7", "Selalu naik 2 satuan", "Selalu turun 2 satuan"], 0, ["Pengenceran menurunkan konsentrasi, tetapi rasio komponen tetap sehingga pH relatif tidak berubah."])
  ],
  2: () => [
    qMulti("Kisi 2", "Pasangan yang dapat membentuk buffer adalah ...", ["CH3COOH dan CH3COONa", "NH3 dan NH4Cl", "HCl dan NaCl", "NaOH dan KOH"], [0, 1], ["Cari pasangan lemah dengan konjugasinya."]),
    qSingle("Kisi 2", "100 mL CH3COOH 0,2 M direaksikan dengan 100 mL NaOH 0,1 M. Hasilnya ...", ["Buffer asam", "Buffer basa", "Asam kuat", "Netral kuat-kuat"], 0, ["Asam lemah 20 mmol, OH- 10 mmol, sisa asam lemah 10 mmol dan terbentuk CH3COO- 10 mmol."])
  ],
  3: () => [
    qSingle("Kisi 3", "100 mL NH3 0,2 M dicampur 50 mL HCl 0,2 M. pKb NH3 = 5. pH campuran adalah ...", ["9", "9 - log 2", "9 + log 2", "5"], 0, ["NH3 20 mmol, H+ 10 mmol, sisa NH3 10 mmol, NH4+ 10 mmol. pOH = 5 + log(10/10) = 5, pH = 9."]),
    qSingle("Kisi 3", "80 mL NH3 0,1 M dicampur 20 mL HCl 0,1 M. pKb = 5. pH = ...", ["9 + log 3", "9 - log 3", "5 + log 3", "5 - log 3"], 0, ["NH3 8 mmol, H+ 2 mmol, sisa NH3 6 mmol, NH4+ 2 mmol. pOH = 5 + log(2/6) = 5 - log 3, pH = 9 + log 3."])
  ],
  4: () => [
    qSingle("Kisi 4", "Untuk membuat buffer asam pH = pKa + log 2 dari 100 mL HA 0,1 M, mol garam A- yang dibutuhkan adalah ...", ["20 mmol", "10 mmol", "5 mmol", "2 mmol"], 0, ["Mol HA = 10 mmol. Rasio A-/HA = 2, maka A- = 20 mmol."]),
    qSingle("Kisi 4", "CH3COOH 0,1 M sebanyak 200 mL ingin dibuat pH = 5. Ka = 10^-5. Volume CH3COONa 0,1 M yang diperlukan adalah ...", ["200 mL", "100 mL", "50 mL", "25 mL"], 0, ["pH = pKa berarti rasio garam/asam = 1. Mol asam 20 mmol, maka perlu garam 20 mmol = 200 mL x 0,1 M."])
  ],
  5: () => [
    qSingle("Kisi 5", "100 mL HA 0,2 M, pKa = 5, ingin pH = 5 + log 2. Jika Mr garam KA = 100, massa garam yang ditambahkan adalah ...", ["4 g", "2 g", "1 g", "0,5 g"], 0, ["Mol HA = 20 mmol. Rasio garam/asam = 2, mol garam = 40 mmol = 0,04 mol. Massa = 0,04 x 100 = 4 g."]),
    qSingle("Kisi 5", "200 mL HCOOH 0,1 M butuh rasio HCOO-/HCOOH = 1/2. Mr HCOONa = 68. Massa HCOONa adalah ...", ["0,68 g", "1,36 g", "2,72 g", "6,8 g"], 0, ["Mol asam = 20 mmol, mol garam = 10 mmol = 0,01 mol. Massa = 0,01 x 68 = 0,68 g."])
  ],
  6: () => [
    qMulti("Kisi 6", "Sistem buffer utama pada darah manusia melibatkan ...", ["Karbonat", "Hemoglobin", "Oksihemoglobin", "NaCl kuat"], [0, 1, 2], ["Materi menyebut buffer karbonat, hemoglobin, dan oksihemoglobin."]),
    qSingle("Kisi 6", "Buffer utama di dalam sel adalah ...", ["Fosfat", "Klorida", "Nitrat", "Sulfat kuat"], 0, ["Di dalam sel terdapat buffer fosfat."])
  ],
  7: () => [
    qSingle("Kisi 7", "Buffer CH3COOH/CH3COO- dengan pH sekitar 5 akan membuat lakmus ...", ["Biru menjadi merah", "Merah menjadi biru", "Keduanya tetap kuat basa", "Tidak dapat diprediksi"], 0, ["pH sekitar 5 bersifat asam."]),
    qSingle("Kisi 7", "Buffer NH3/NH4+ dengan pH sekitar 9 akan membuat lakmus ...", ["Merah menjadi biru", "Biru menjadi merah", "Keduanya merah", "Tidak berubah karena buffer"], 0, ["Buffer basa tetap bersifat basa."])
  ],
  8: () => [
    qSingle("Kisi 8", "50 mL NH3 0,2 M dicampur 50 mL NH4Cl 0,1 M. pKb = 5. pH = ...", ["9 + log 2", "9 - log 2", "5 + log 2", "5 - log 2"], 0, ["NH3 = 10 mmol, NH4+ = 5 mmol. pOH = 5 + log(5/10) = 5 - log 2, pH = 9 + log 2."]),
    qMulti("Kisi 8", "Dalam buffer basa NH3/NH4+, komponen yang benar adalah ...", ["NH3 sebagai basa lemah", "NH4+ sebagai asam konjugasi", "Cl- sebagai basa utama", "pOH dihitung dari Kb"], [0, 1, 3], ["Gunakan pasangan basa lemah dan asam konjugasi."])
  ],
  9: () => [
    qSingle("Kisi 9", "Pada buffer CH3COOH/CH3COO-, penambahan sedikit HCl menyebabkan ...", ["CH3COO- berkurang dan CH3COOH bertambah", "CH3COOH habis total pasti", "Ksp berubah", "CH3COO- bertambah"], 0, ["H+ ditangkap oleh basa konjugasi: CH3COO- + H+ -> CH3COOH."]),
    qSingle("Kisi 9", "Buffer NH3/NH4+ diberi sedikit HNO3. Reaksi penyangga utamanya ...", ["NH3 + H+ -> NH4+", "NH4+ + H+ -> NH5^2+", "Cl- + H+ -> HCl", "OH- + H+ tidak ada kaitan"], 0, ["Asam kuat diserap oleh basa lemah NH3."])
  ],
  10: () => [
    qSingle("Kisi 10", "Berapa mol H+ dari 50 mL H2SO4 0,1 M?", ["10 mmol", "5 mmol", "2,5 mmol", "1 mmol"], 0, ["Mol H2SO4 = 5 mmol, valensi H+ = 2, jadi H+ = 10 mmol."]),
    qSingle("Kisi 10", "100 mL NH3 0,2 M ingin direaksikan dengan H2SO4 agar tersisa NH3 10 mmol dan terbentuk NH4+ 10 mmol. Volume H2SO4 0,1 M adalah ...", ["50 mL", "100 mL", "25 mL", "10 mL"], 0, ["Butuh H+ 10 mmol. H2SO4 0,1 M memberi 0,2 mmol H+ per mL, jadi volume = 50 mL."])
  ],
  11: () => [
    qSingle("Kisi 11", "Dalam buffer fosfat, ion yang mengikat H+ adalah ...", ["HPO4^2-", "H2PO4-", "Na+", "Cl-"], 0, ["HPO4^2- + H+ -> H2PO4-."]),
    qSingle("Kisi 11", "Dalam buffer fosfat, H2PO4- membantu menetralkan basa melalui reaksi ...", ["H2PO4- + OH- -> HPO4^2- + H2O", "H2PO4- + H+ -> H3PO4", "Na+ + OH- -> NaOH", "HPO4^2- + OH- -> H2O"], 0, ["Komponen asam lemah menyerap OH-."])
  ],
  12: () => [
    qSingle("Kisi 12", "Saat metabolisme menghasilkan banyak asam, buffer darah bekerja dengan cara ...", ["H+ diikat oleh komponen basa konjugasi", "pH dibiarkan turun tajam", "Ksp darah berubah", "semua H+ menjadi endapan"], 0, ["Buffer menahan kenaikan H+ bebas."]),
    qSingle("Kisi 12", "Pernapasan cepat dapat membantu buffer karbonat karena ...", ["membantu pelepasan CO2", "menambah NaCl", "mengubah Ksp", "membuat darah selalu pH 14"], 0, ["Keseimbangan karbonat terkait CO2 terlarut dan paru-paru."])
  ],
  13: () => [
    qSingle("Kisi 13", "Buffer paling efektif menahan tambahan basa adalah ...", ["HA 0,2 M + A- 0,2 M", "HA 0,01 M + A- 0,01 M", "HA 0,2 M saja", "A- 0,2 M saja"], 0, ["Rasio seimbang dan konsentrasi lebih besar memberi kapasitas lebih baik."]),
    qSingle("Kisi 13", "Jika dua buffer punya rasio sama, buffer dengan konsentrasi total lebih besar biasanya ...", ["kapasitas lebih besar", "pH pasti lebih rendah", "Ksp lebih besar", "bukan buffer"], 0, ["Kapasitas terkait jumlah komponen yang tersedia."])
  ],
  14: () => [
    qSingle("Kisi 14", "Produk kosmetik target pH 5,5 paling cocok memakai asam dengan pKa ...", ["5,4", "2,0", "9,8", "14,0"], 0, ["Buffer efektif saat pH dekat pKa."]),
    qSingle("Kisi 14", "Asam dengan pKa terlalu jauh dari pH target akan ...", ["kurang efektif sebagai buffer", "selalu menjadi basa kuat", "membuat Ksp nol", "menghilangkan semua garam"], 0, ["Rasio komponen menjadi terlalu timpang."])
  ],
  15: () => [
    qSingle("Kisi 15", "Fungsi buffer sitrat pada pangan adalah ...", ["menjaga pH stabil", "membuat semua zat mengendap", "mengubah garam menjadi logam", "meniadakan air"], 0, ["Buffer pangan mengontrol pH untuk mutu dan keamanan."]),
    qSingle("Kisi 15", "Jika pangan butuh pH asam stabil, campuran yang masuk akal adalah ...", ["asam sitrat/natrium sitrat", "HCl/NaOH berlebih", "NaOH/KOH", "NaCl/KCl"], 0, ["Asam lemah dan garam konjugasinya membentuk buffer."])
  ],
  16: () => [
    qSingle("Kisi 16", "Buffer HA/A- berisi HA 10 mmol dan A- 10 mmol diberi H+ 2 mmol. Rasio A-/HA baru adalah ...", ["8/12", "12/8", "10/10", "2/20"], 0, ["H+ memakan A-: A- menjadi 8, HA menjadi 12."]),
    qSingle("Kisi 16", "Dampak penambahan sedikit asam kuat pada pH buffer asam adalah ...", ["pH turun sedikit", "pH selalu menjadi 1", "pH naik tajam", "Ksp berubah"], 0, ["Asam kuat ditahan oleh A-, tetapi rasio berubah sedikit."])
  ],
  17: () => [
    qSingle("Kisi 17", "HCOOH 0,1 M 100 mL, pKa = 4, ingin pH = 4 + log 2. Mr HCOONa = 68. Massa HCOONa ...", ["1,36 g", "0,68 g", "2,72 g", "0,34 g"], 0, ["Mol HCOOH = 10 mmol, perlu HCOO- = 20 mmol. Massa = 0,02 x 68 = 1,36 g."]),
    qSingle("Kisi 17", "Jika pH = pKa pada buffer asam format, perbandingan HCOO-/HCOOH adalah ...", ["1 : 1", "2 : 1", "1 : 2", "10 : 1"], 0, ["log rasio = 0, maka rasio = 1."])
  ],
  18: () => [
    qMulti("Kisi 18", "Faktor yang memengaruhi kapasitas buffer adalah ...", ["jumlah mol komponen", "konsentrasi total", "rasio asam dan basa konjugasi", "warna gelas kimia"], [0, 1, 2], ["Kapasitas bergantung pada komponen yang benar-benar bisa bereaksi."]),
    qSingle("Kisi 18", "Buffer dengan rasio 1:1 dan konsentrasi besar biasanya ...", ["kapasitas tinggi", "bukan buffer", "selalu pH 7", "tidak punya pKa"], 0, ["Rasio seimbang dekat pKa dan stok partikel banyak."])
  ],
  19: () => [
    qSingle("Kisi 19", "Pengenceran buffer ideal menyebabkan ...", ["pH relatif tetap tetapi kapasitas turun", "pH selalu 0", "Ksp meningkat", "komponen hilang"], 0, ["Rasio tetap, tetapi konsentrasi total turun."]),
    qSingle("Kisi 19", "Penambahan asam kuat berlebih pada buffer akan ...", ["merusak kemampuan buffer", "tidak mungkin mengubah pH", "membuat Ksp tetap sama lalu pH 7", "selalu membentuk endapan"], 0, ["Komponen penyangga punya batas."])
  ],
  20: () => [
    qSingle("Kisi 20", "Buffer HA/A- memiliki pH 5,6 dan rasio A-/HA = 4. Jika log 4 = 0,6, pKa = ...", ["5,0", "6,2", "4,6", "0,6"], 0, ["pKa = pH - log rasio = 5,6 - 0,6 = 5,0."]),
    qSingle("Kisi 20", "pH buffer = 4,7 dan A-/HA = 1. pKa = ...", ["4,7", "5,7", "3,7", "1"], 0, ["Jika rasio 1, log 1 = 0, maka pH = pKa."])
  ],
  21: () => [
    qSingle("Kisi 21", "Ksp adalah ...", ["hasil kali konsentrasi ion dalam larutan jenuh", "massa maksimum garam saja", "pH larutan kuat", "jumlah semua koefisien"], 0, ["Ksp memakai konsentrasi ion-ion pada keadaan jenuh."]),
    qSingle("Kisi 21", "Ksp berubah terutama jika ...", ["suhu berubah", "larutan diencerkan sedikit", "ditambah ion senama pada suhu tetap", "volume gelas berubah"], 0, ["Pada level ini, Ksp dianggap tetap selama suhu tetap."])
  ],
  22: () => [
    qSingle("Kisi 22", "Jika garam MA memiliki kelarutan s, Ksp = ...", ["s^2", "4s^3", "27s^4", "108s^5"], 0, ["MA <=> M+ + A-, jadi Ksp = s x s = s^2."]),
    qSingle("Kisi 22", "Jika garam MA2 memiliki kelarutan s, Ksp = ...", ["4s^3", "s^2", "2s^2", "108s^5"], 0, ["MA2 <=> M2+ + 2A-, Ksp = s(2s)^2 = 4s^3."])
  ],
  23: () => [
    qSingle("Kisi 23", "Ksp AgCl = 1 x 10^-10. Massa AgCl dalam 1 L larutan jenuh, Mr 143,5, adalah ...", ["1,435 mg", "14,35 mg", "0,1435 mg", "143,5 mg"], 0, ["s = 10^-5 M. Massa = 10^-5 x 143,5 g = 0,001435 g = 1,435 mg."]),
    qSingle("Kisi 23", "Kelarutan PbSO4 = 40 mg/L. Dalam 250 mL air, massa maksimum yang larut adalah ...", ["10 mg", "40 mg", "160 mg", "2,5 mg"], 0, ["40 mg/L x 0,25 L = 10 mg."])
  ],
  24: () => [
    qSingle("Kisi 24", "Jika kelarutan Ba3(PO4)2 = s, maka Ksp = ...", ["108s^5", "27s^5", "4s^3", "s^2"], 0, ["Ba3(PO4)2 <=> 3Ba2+ + 2PO4^3-, Ksp = (3s)^3(2s)^2 = 108s^5."]),
    qSingle("Kisi 24", "Jika kelarutan Al(OH)3 = s, maka Ksp = ...", ["27s^4", "4s^3", "3s^2", "108s^5"], 0, ["Al(OH)3 <=> Al3+ + 3OH-, Ksp = s(3s)^3 = 27s^4."])
  ],
  25: () => [
    qSingle("Kisi 25", "Ksp Ca(OH)2 = 4 x 10^-12. Kelarutan molarnya adalah ...", ["10^-4 M", "2 x 10^-4 M", "10^-6 M", "4 x 10^-4 M"], 0, ["Ksp = 4s^3. 4s^3 = 4 x 10^-12, s = 10^-4 M."]),
    qSingle("Kisi 25", "Untuk M(OH)3 dengan pH larutan jenuh 9, [OH-] = ...", ["10^-5 M", "10^-9 M", "10^-4 M", "10^-3 M"], 0, ["pOH = 14 - 9 = 5, maka [OH-] = 10^-5 M."])
  ],
  26: () => [
    qSingle("Kisi 26", "Kelarutan AgCl dalam NaCl 0,1 M, Ksp = 10^-10, adalah ...", ["10^-9 M", "10^-5 M", "10^-10 M", "10^-1 M"], 0, ["Ksp = [Ag+][Cl-]. Dengan [Cl-] = 0,1, [Ag+] = 10^-10/10^-1 = 10^-9 M."]),
    qSingle("Kisi 26", "Kelarutan CaF2 paling kecil terdapat dalam ...", ["NaF 0,2 M", "NaF 0,1 M", "air murni", "akuades panas tanpa data"], 0, ["Lebih banyak ion F- senama membuat kelarutan makin kecil."])
  ],
  27: () => [
    qSingle("Kisi 27", "Mg(OH)2 lebih mudah larut jika larutan dibuat ...", ["lebih asam", "lebih basa", "lebih banyak OH-", "ditambah MgCl2"], 0, ["H+ mengikat OH-, kesetimbangan pelarutan bergeser ke kanan."]),
    qSingle("Kisi 27", "Penambahan basa pada larutan jenuh Fe(OH)3 cenderung ...", ["menambah endapan", "melarutkan semua endapan", "mengubah Ksp menjadi nol", "membuat Fe3+ bertambah bebas"], 0, ["OH- adalah ion senama untuk hidroksida."])
  ],
  28: () => [
    qSingle("Kisi 28", "Untuk garam 1:1, Ksp lebih besar berarti ...", ["kelarutan lebih besar", "kelarutan selalu lebih kecil", "tidak bisa dibandingkan sama sekali", "pH selalu lebih kecil"], 0, ["Untuk stoikiometri sama, s = akar Ksp."]),
    qSingle("Kisi 28", "Dua garam berbeda rumus, AgCl dan Ag2CrO4, sebaiknya dibandingkan dengan ...", ["menghitung s masing-masing", "melihat Ksp mentah saja", "melihat warna", "melihat Mr saja"], 0, ["Rumus ionisasi berbeda membuat hubungan Ksp-s berbeda."])
  ],
  29: () => [
    qSingle("Kisi 29", "[Ca2+] = 10^-3 M dan [CO3^2-] = 10^-3 M. Ksp CaCO3 = 5 x 10^-9. Kondisi ...", ["mengendap", "belum jenuh", "tepat jenuh", "tidak bisa dihitung"], 0, ["Qsp = 10^-6, lebih besar dari 5 x 10^-9."]),
    qSingle("Kisi 29", "Jika Qsp < Ksp maka ...", ["belum terbentuk endapan", "endapan pasti banyak", "Ksp berubah", "larutan lewat jenuh"], 0, ["Qsp masih di bawah batas jenuh."])
  ],
  30: () => [
    qSingle("Kisi 30", "[Ag+] = 2 x 10^-4 M, Ksp AgCl = 1 x 10^-10. [Cl-] minimum = ...", ["5 x 10^-7 M", "2 x 10^-6 M", "1 x 10^-10 M", "5 x 10^-4 M"], 0, ["[Cl-] = Ksp/[Ag+] = 10^-10/(2 x 10^-4) = 5 x 10^-7 M."]),
    qSingle("Kisi 30", "[Mg2+] = 2 x 10^-4 M, Ksp Mg(OH)2 = 8 x 10^-12. [OH-] minimum = ...", ["2 x 10^-4 M", "4 x 10^-8 M", "8 x 10^-12 M", "10^-3 M"], 0, ["[OH-] = akar(Ksp/[Mg2+]) = akar(8 x 10^-12 / 2 x 10^-4) = akar(4 x 10^-8) = 2 x 10^-4 M."])
  ],
  31: () => [
    qSingle("Kisi 31", "Dalam cairan tubuh, [Ca2+][C2O4^2-] melebihi Ksp CaC2O4. Artinya ...", ["risiko endapan meningkat", "larutan pasti belum jenuh", "Ksp menjadi negatif", "ion hilang"], 0, ["Qsp > Ksp memicu pengendapan."]),
    qSingle("Kisi 31", "Jika Qsp garam biologis masih di bawah Ksp, kondisi cairan ...", ["belum jenuh terhadap garam itu", "pasti banyak kristal", "nilai Ksp berubah", "tidak punya ion"], 0, ["Belum mencapai batas jenuh."])
  ],
  32: () => [
    qSingle("Kisi 32", "Ion A2+ dan B2+ masing-masing 0,01 M. Ksp ASO4 = 10^-8, Ksp BSO4 = 10^-10. Yang mengendap dahulu saat SO4^2- ditambah adalah ...", ["BSO4", "ASO4", "keduanya bersamaan pasti", "tidak ada"], 0, ["[SO4] minimum = Ksp/[M2+]. BSO4 butuh 10^-8 M, lebih kecil."]),
    qSingle("Kisi 32", "Pengendapan selektif efektif jika ...", ["Ksp dua garam berbeda jauh", "Ksp sama persis", "semua ion punya warna sama", "tidak ada pereaksi"], 0, ["Perbedaan Ksp memberi rentang pemisahan."])
  ],
  33: () => [
    qSingle("Kisi 33", "Pada Mg(OH)2 jenuh, penambahan NaOH menyebabkan ...", ["kelarutan Mg(OH)2 turun", "Ksp naik", "Mg(OH)2 pasti lebih larut", "Qsp tidak berubah"], 0, ["OH- adalah ion senama."]),
    qSingle("Kisi 33", "Pada Mg(OH)2 jenuh, penambahan HCl sedikit dapat ...", ["melarutkan sebagian endapan", "menambah OH-", "menurunkan kelarutan", "mengubah Mg menjadi gas"], 0, ["H+ mengikat OH-, kesetimbangan bergeser melarut."])
  ],
  34: () => [
    qSingle("Kisi 34", "50 mL Ba(NO3)2 0,1 M dicampur 50 mL Na2SO4 0,1 M. [Ba2+] setelah campur sebelum reaksi adalah ...", ["0,05 M", "0,1 M", "0,2 M", "0,01 M"], 0, ["Volume total dua kali, konsentrasi menjadi setengah."]),
    qSingle("Kisi 34", "100 mL CaCl2 0,002 M dicampur 100 mL Na2CO3 0,002 M. Qsp awal CaCO3 adalah ...", ["10^-6", "10^-3", "4 x 10^-6", "10^-12"], 0, ["Masing-masing terdilusi menjadi 0,001 M. Q = 10^-3 x 10^-3 = 10^-6."])
  ],
  35: () => [
    qMulti("Kisi 35", "Agar endapan PbBr2 mulai terbentuk, tindakan yang benar adalah ...", ["menambah Pb2+", "menaikkan Br-", "mengencerkan agar ion turun", "membuat Qsp melebihi Ksp"], [0, 1, 3], ["Endapan mulai saat konsentrasi ion membuat Qsp > Ksp."]),
    qSingle("Kisi 35", "Mengencerkan larutan yang hampir mengendap biasanya membuat Qsp ...", ["menurun", "naik", "tetap selalu", "menjadi Ksp"], 0, ["Konsentrasi ion turun sehingga Qsp turun."])
  ],
  36: () => [
    qSingle("Kisi 36", "Jika endapan AgCl berada dalam kesetimbangan lalu larutan diencerkan, Qsp larutan sesaat ...", ["menurun", "naik tajam", "Ksp berubah", "menjadi nol permanen"], 0, ["Konsentrasi ion turun karena pengenceran."]),
    qSingle("Kisi 36", "Pengenceran dapat melarutkan sebagian endapan karena ...", ["larutan perlu kembali mencapai Ksp", "Ksp menjadi lebih besar", "garam berubah menjadi gas", "ion senama bertambah"], 0, ["Endapan melarut sampai hasil kali ion kembali sesuai Ksp."])
  ],
  37: () => [
    qSingle("Kisi 37", "Dua sulfida punya Ksp 10^-25 dan 10^-21 dengan [M2+] sama. Yang lebih dulu mengendap adalah ...", ["Ksp 10^-25", "Ksp 10^-21", "keduanya tidak bisa", "yang Mr lebih besar"], 0, ["Butuh ion sulfida lebih kecil untuk Ksp yang lebih kecil."]),
    qSingle("Kisi 37", "Syarat pemisahan bertingkat yang baik adalah ...", ["endapan pertama terbentuk jauh sebelum kedua", "semua endapan larut bersamaan", "Qsp tidak pernah dihitung", "Ksp sama"], 0, ["Harus ada jendela konsentrasi pereaksi."])
  ],
  38: () => [
    qSingle("Kisi 38", "Pada suhu tetap, penambahan padatan AgCl ke larutan jenuh AgCl membuat Ksp ...", ["tetap", "naik", "turun", "nol"], 0, ["Ksp tidak bergantung pada jumlah padatan."]),
    qSingle("Kisi 38", "Mengurangi volume pelarut lewat penguapan membuat Qsp cenderung ...", ["naik", "turun", "tetap selalu", "hilang"], 0, ["Konsentrasi ion naik sehingga Qsp naik."])
  ],
  39: () => [
    qSingle("Kisi 39", "Endapan Fe(OH)3 lebih mudah larut ketika pH ...", ["diturunkan", "dinaikkan kuat", "dibuat sangat basa", "tidak terkait"], 0, ["pH turun berarti H+ naik dan OH- berkurang."]),
    qSingle("Kisi 39", "Menaikkan pH pada larutan ion logam biasanya ...", ["mempermudah endapan hidroksida", "melarutkan semua hidroksida", "menghilangkan Ksp", "menurunkan Qsp OH"], 0, ["OH- bertambah sehingga Qsp hidroksida naik."])
  ],
  40: () => [
    qSingle("Kisi 40", "AgCl dalam NaCl 0,01 M, Ksp 10^-10. Kelarutan AgCl adalah ...", ["10^-8 M", "10^-5 M", "10^-12 M", "10^-2 M"], 0, ["s = [Ag+] = Ksp/[Cl-] = 10^-10/10^-2 = 10^-8 M."]),
    qSingle("Kisi 40", "Agar tidak terbentuk AgCl dari [Ag+] = 10^-5 M, [Cl-] harus ...", ["kurang dari 10^-5 M jika Ksp 10^-10", "lebih dari 10^-2 M", "selalu 1 M", "tidak ada batas"], 0, ["Qsp = [Ag+][Cl-] harus < Ksp, jadi [Cl-] < 10^-10/10^-5 = 10^-5 M."])
  ]
};

function qSingle(topic, prompt, options, answer, solution) {
  return { kind: "single", topic, prompt, options, answer, solution };
}

function qMulti(topic, prompt, options, answer, solution) {
  return { kind: "multi", topic, prompt, options, answer, solution };
}

const examQuestions = blueprint.flatMap((bp) =>
  examTemplates[bp.id]().map((q, i) => ({
    ...q,
    id: `${bp.id}-${i + 1}`,
    blueprintId: bp.id,
    blueprintPoint: bp.point,
    topic: `${q.topic} | ${i === 0 ? "Dasar" : "Variasi"}`
  }))
);

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => [...document.querySelectorAll(selector)];

function fmt(n) {
  if (!Number.isFinite(n)) return "-";
  if (n === 0) return "0";
  const abs = Math.abs(n);
  if (abs < 0.001 || abs >= 10000) return n.toExponential(2).replace("e", " x 10^");
  return Number(n.toFixed(4)).toString().replace(".", ",");
}

function signSymbol(sign) {
  return sign === "-" ? "−" : sign;
}

function formatFormulaToken(token) {
  let rest = token;
  let prefix = "";
  const lead = rest.match(/^\d+(?=[A-Z(])/);
  if (lead) {
    prefix = lead[0];
    rest = rest.slice(prefix.length);
  }

  let state = "";
  const stateMatch = rest.match(/\((s|aq|g|l)\)$/);
  if (stateMatch) {
    state = `<span class="state">(${stateMatch[1]})</span>`;
    rest = rest.slice(0, -stateMatch[0].length);
  }

  let output = "";
  for (let i = 0; i < rest.length; i += 1) {
    const char = rest[i];
    if (char === "^") {
      let sup = "";
      i += 1;
      while (i < rest.length && /[\d+-]/.test(rest[i])) {
        sup += signSymbol(rest[i]);
        i += 1;
      }
      i -= 1;
      output += `<sup>${sup}</sup>`;
      continue;
    }
    if ((char === "+" || char === "-") && i === rest.length - 1) {
      output += `<sup>${signSymbol(char)}</sup>`;
      continue;
    }
    if (/\d/.test(char)) {
      let digits = char;
      while (i + 1 < rest.length && /\d/.test(rest[i + 1])) {
        digits += rest[i + 1];
        i += 1;
      }
      output += `<sub>${digits}</sub>`;
      continue;
    }
    output += char;
  }

  return `<span class="chem">${prefix}${output}${state}</span>`;
}

function formatPlainChem(text) {
  return text
    .replace(/<=>/g, "⇌")
    .replace(/->/g, "→")
    .replace(/\s+x\s+/g, " × ")
    .replace(/(?<![A-Za-z])(?:\d*)?(?:\([A-Z][A-Za-z0-9]*\)\d*|[A-Z][a-z]?\d*)+(?:\^\d?[+-]|[+-])?(?:\((?:s|aq|g|l)\))?(?![A-Za-z])/g, (token) => {
      if (/^[A-Z]{3,}$/.test(token) && !/\d|[+-]|\^|\(/.test(token)) return token;
      if (/^(MBS|MRS|PAS|LKPD|CBT)$/.test(token)) return token;
      if (/^[A-Z]$/.test(token)) return token;
      return formatFormulaToken(token);
    })
    .replace(/\]\^(\d+)/g, "]<sup>$1</sup>")
    .replace(/([a-z])\^(\d+)/g, "$1<sup>$2</sup>")
    .replace(/10\^(-?\d+)/g, (_, power) => `10<sup>${power.replace("-", "−")}</sup>`)
    .replace(/\bKsp\b/g, "K<sub>sp</sub>")
    .replace(/\bQsp\b/g, "Q<sub>sp</sub>")
    .replace(/\bpKa\b/g, "pK<sub>a</sub>")
    .replace(/\bpKb\b/g, "pK<sub>b</sub>")
    .replace(/\bKa\b/g, "K<sub>a</sub>")
    .replace(/\bKb\b/g, "K<sub>b</sub>");
}

function chemText(value) {
  return String(value)
    .replace(/<=>/g, "⇌")
    .replace(/->/g, "→")
    .split(/(<[^>]+>)/g)
    .map((part) => part.startsWith("<") ? part : formatPlainChem(part))
    .join("");
}

function mmol(m, vMl, valence = 1) {
  return Number(m) * Number(vMl) * Number(valence);
}

function log10(x) {
  return Math.log(x) / Math.LN10;
}

function tableHtml(rows) {
  return `<table>${rows.map((row, index) => `<tr>${row.map((cell) => index === 0 ? `<th>${chemText(cell)}</th>` : `<td>${chemText(cell)}</td>`).join("")}</tr>`).join("")}</table>`;
}

function setPage(pageId) {
  $$(".page").forEach((page) => page.classList.toggle("active", page.id === pageId));
  $$(".nav-btn").forEach((btn) => btn.classList.toggle("active", btn.dataset.page === pageId));
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderTheory() {
  $("#theoryGrid").innerHTML = theorySections.map((section) => `
    <article class="theory-card">
      <p class="eyebrow">${section.tag}</p>
      <h3>${chemText(section.title)}</h3>
      ${section.body.map((p) => `<p>${chemText(p)}</p>`).join("")}
    </article>
  `).join("");
}

function runBuffer() {
  const mode = $("#bufferMode").value;
  const pk = Number($("#bufferPk").value);
  const weak = mmol($("#weakM").value, $("#weakV").value);
  const partner = mmol($("#strongM").value, $("#strongV").value, $("#strongValence").value);
  const add = $("#bufferAdd").value;
  const addMol = Number($("#bufferAddMol").value) * 1000;
  let acid = 0;
  let base = 0;
  let conjugate = 0;
  let ph = NaN;
  let rows;
  let status = "";

  if (mode === "acid" || mode === "acidSalt") {
    if (mode === "acid") {
      const react = Math.min(weak, partner);
      acid = weak - react;
      conjugate = react;
      rows = [["Zat", "Mula-mula", "Bereaksi", "Sisa"], ["HA", `${fmt(weak)} mmol`, `${fmt(react)} mmol`, `${fmt(acid)} mmol`], ["OH-", `${fmt(partner)} mmol`, `${fmt(react)} mmol`, `${fmt(partner - react)} mmol`], ["A-", "0", `+${fmt(react)} mmol`, `${fmt(conjugate)} mmol`]];
    } else {
      acid = weak;
      conjugate = partner;
      rows = [["Komponen", "Mol"], ["HA", `${fmt(acid)} mmol`], ["A-", `${fmt(conjugate)} mmol`]];
    }
    if (add === "acid") {
      conjugate -= addMol;
      acid += addMol;
    }
    if (add === "base") {
      acid -= addMol;
      conjugate += addMol;
    }
    if (acid > 0 && conjugate > 0) {
      ph = pk + log10(conjugate / acid);
      status = `Buffer asam aktif. pH = pKa + log(A-/HA) = ${fmt(ph)}.`;
    } else {
      status = "Bukan buffer stabil: salah satu komponen penyangga habis atau belum terbentuk.";
    }
  } else {
    if (mode === "base") {
      const react = Math.min(weak, partner);
      base = weak - react;
      conjugate = react;
      rows = [["Zat", "Mula-mula", "Bereaksi", "Sisa"], ["B", `${fmt(weak)} mmol`, `${fmt(react)} mmol`, `${fmt(base)} mmol`], ["H+", `${fmt(partner)} mmol`, `${fmt(react)} mmol`, `${fmt(partner - react)} mmol`], ["BH+", "0", `+${fmt(react)} mmol`, `${fmt(conjugate)} mmol`]];
    } else {
      base = weak;
      conjugate = partner;
      rows = [["Komponen", "Mol"], ["B", `${fmt(base)} mmol`], ["BH+", `${fmt(conjugate)} mmol`]];
    }
    if (add === "acid") {
      base -= addMol;
      conjugate += addMol;
    }
    if (add === "base") {
      conjugate -= addMol;
      base += addMol;
    }
    if (base > 0 && conjugate > 0) {
      const poh = pk + log10(conjugate / base);
      ph = 14 - poh;
      status = `Buffer basa aktif. pOH = pKb + log(BH+/B), pH = ${fmt(ph)}.`;
    } else {
      status = "Bukan buffer stabil: salah satu komponen penyangga habis atau belum terbentuk.";
    }
  }

  $("#bufferPh").textContent = Number.isFinite(ph) ? fmt(ph) : "-";
  $("#bufferLiquid").style.height = Number.isFinite(ph) ? `${Math.max(24, Math.min(88, ph * 6))}%` : "35%";
  $("#bufferLiquid").style.background = Number.isFinite(ph) && ph < 7
    ? "linear-gradient(180deg, rgba(255,117,184,.9), rgba(139,46,214,.72))"
    : "linear-gradient(180deg, rgba(68,215,235,.9), rgba(35,103,201,.72))";
  $("#bufferResult").innerHTML = `${tableHtml(rows)}<p><strong>${chemText(status)}</strong></p><p>${chemText("Intervensi kecil dihitung dengan mengurangi komponen yang menangkap H+ atau OH-. Jika nilainya sampai nol, kapasitas buffer sudah terlampaui.")}</p>`;
}

function setupKspPreset() {
  $("#saltPreset").innerHTML = saltPresets.map((salt, index) => `<option value="${index}">${salt.name}</option>`).join("");
  $("#saltPreset").addEventListener("change", () => {
    const salt = saltPresets[Number($("#saltPreset").value)];
    $("#kspValue").value = salt.ksp;
  });
}

function runKsp() {
  const salt = saltPresets[Number($("#saltPreset").value)];
  const c = Number($("#cationC").value);
  const a = Number($("#anionC").value);
  const ksp = Number($("#kspValue").value);
  const q = c ** salt.m * a ** salt.n;
  const ratio = q / ksp;
  let status = "Jenuh";
  let detail = "Qsp sama dengan Ksp, larutan tepat jenuh.";
  if (ratio > 1.0001) {
    status = "Endapan";
    detail = "Qsp lebih besar dari Ksp, ion berlebih membentuk padatan sampai kembali setimbang.";
  } else if (ratio < 0.9999) {
    status = "Belum jenuh";
    detail = "Qsp lebih kecil dari Ksp, belum terbentuk endapan.";
  }
  $("#kspStatus").textContent = status;
  $("#precipitate").style.height = ratio > 1 ? `${Math.min(45, 10 + Math.log10(ratio + 1) * 12)}%` : "0";
  $("#kspLiquid").style.background = ratio > 1
    ? "linear-gradient(180deg, rgba(255,212,71,.9), rgba(255,117,184,.7))"
    : "linear-gradient(180deg, rgba(68,215,235,.9), rgba(35,103,201,.7))";
  $("#kspResult").innerHTML = `
    <p><strong>${chemText(salt.name)}</strong>: Q<sub>sp</sub> = [${chemText(salt.cation)}]<sup>${salt.m}</sup>[${chemText(salt.anion)}]<sup>${salt.n}</sup></p>
    <p>${chemText(`Qsp = ${fmt(q)} dan Ksp = ${fmt(ksp)}. ${detail}`)}</p>
    <p>${chemText("Catatan konsep: Ksp tidak berubah oleh pengenceran atau ion senama selama suhu tetap; yang berubah adalah Qsp dan kelarutan.")}</p>
  `;
}

let cardIndex = 0;

function renderCard() {
  const [tag, front, back] = flashcards[cardIndex];
  $("#flashcard").classList.remove("flipped");
  $("#flashTag").textContent = tag;
  $("#flashFront").innerHTML = chemText(front);
  $("#flashBack").innerHTML = chemText(back);
  $("#cardCounter").textContent = `${cardIndex + 1}/${flashcards.length}`;
  renderQuickQuiz();
}

function renderQuickQuiz() {
  const q = practiceQuestions[cardIndex % practiceQuestions.length];
  $("#quickQuiz").innerHTML = `<p><strong>${q.title}</strong></p>`;
  renderQuestion(q, $("#quickQuiz"), `quick-${cardIndex}`);
}

function renderBlueprint() {
  $("#blueprintList").innerHTML = blueprint.map((bp) => `
    <article class="blueprint-item">
      <div class="blueprint-no">${bp.id}</div>
      <div>
        <p class="eyebrow">${bp.topic}</p>
        <h3>${chemText(bp.point)}</h3>
        <p>${chemText(bp.focus)}</p>
      </div>
    </article>
  `).join("");
}

function isCorrect(q, selected) {
  if (q.kind === "multi") {
    const a = [...q.answer].sort((x, y) => x - y).join(",");
    const s = [...selected].sort((x, y) => x - y).join(",");
    return a === s;
  }
  return Number(selected[0]) === q.answer;
}

function renderQuestion(q, container, prefix) {
  const optionsName = `${prefix}-opt`;
  const html = `
    <div class="options">
      ${q.options.map((option, index) => `
        <label class="option">
          <input type="${q.kind === "multi" ? "checkbox" : "radio"}" name="${optionsName}" value="${index}">
          <span>${chemText(option)}</span>
        </label>
      `).join("")}
    </div>
    <button class="primary submit-answer" data-prefix="${prefix}">Submit</button>
    <div class="feedback" id="${prefix}-feedback"></div>
    <div class="solution" id="${prefix}-solution">
      ${q.table ? tableHtml(q.table) : ""}
      ${q.solution.map((step, index) => `<p><strong>${index + 1}.</strong> ${chemText(step)}</p>`).join("")}
    </div>
  `;
  container.insertAdjacentHTML("beforeend", html);
  container.querySelector(`[data-prefix="${prefix}"]`).addEventListener("click", () => {
    const selected = [...container.querySelectorAll(`input[name="${optionsName}"]:checked`)].map((input) => Number(input.value));
    const feedback = container.querySelector(`#${CSS.escape(prefix)}-feedback`);
    const solution = container.querySelector(`#${CSS.escape(prefix)}-solution`);
    if (!selected.length) {
      feedback.className = "feedback bad";
      feedback.textContent = "Pilih jawaban dulu.";
      return;
    }
    const ok = isCorrect(q, selected);
    feedback.className = `feedback ${ok ? "good" : "bad"}`;
    feedback.textContent = ok ? "Benar. Pembahasan terbuka." : "Belum tepat. Pembahasan terbuka supaya bisa dilacak langkahnya.";
    solution.classList.add("visible");
  });
}

function renderPractice(index = 0) {
  $("#practiceMenu").innerHTML = practiceQuestions.map((q, i) => `<button class="${i === index ? "active" : ""}" data-practice="${i}">${i + 1}. ${chemText(q.title)}</button>`).join("");
  const q = practiceQuestions[index];
  $("#practiceQuestion").innerHTML = `<span class="source-tag">${chemText(q.source)}</span><h3>${chemText(q.title)}</h3><p>${chemText(q.prompt)}</p>`;
  renderQuestion(q, $("#practiceQuestion"), `practice-${index}`);
  $$("#practiceMenu button").forEach((btn) => btn.addEventListener("click", () => renderPractice(Number(btn.dataset.practice))));
}

function renderExam() {
  $("#examFilter").innerHTML = `<option value="all">Semua butir</option>` + blueprint.map((bp) => `<option value="${bp.id}">${bp.id}. ${bp.point}</option>`).join("");
  drawExam();
}

function drawExam() {
  const filter = $("#examFilter").value;
  const list = filter === "all" ? examQuestions : examQuestions.filter((q) => String(q.blueprintId) === filter);
  $("#examList").innerHTML = list.map((q, i) => `
    <article class="panel exam-card" id="exam-card-${q.id}">
      <div class="exam-meta">
        <span class="pill">Kisi ${q.blueprintId}</span>
        <span class="pill cyan">${q.topic.split("|")[1].trim()}</span>
      </div>
      <h3>${i + 1}. ${chemText(q.blueprintPoint)}</h3>
      <p>${chemText(q.prompt)}</p>
      <div class="exam-question-target"></div>
    </article>
  `).join("");
  list.forEach((q) => renderQuestion(q, document.getElementById(`exam-card-${q.id}`).querySelector(".exam-question-target"), `exam-${q.id}`));
}

function renderAcidBase() {
  $("#acidBaseTables").innerHTML = acidBaseData.map((group) => `
    <article class="panel acid-card">
      <h3>${chemText(group.title)}</h3>
      <p>${chemText(group.note)}</p>
      <div class="acid-list">${group.items.map((item) => `<span class="chip">${chemText(item)}</span>`).join("")}</div>
    </article>
  `).join("");
  renderAcidQuiz();
}

let acidScore = 0;
let acidRound = 0;

function renderAcidQuiz() {
  const all = [
    ...acidBaseData[0].items.map((item) => ({ item, type: "Asam kuat" })),
    ...acidBaseData[1].items.map((item) => ({ item, type: "Basa kuat" })),
    ...acidBaseData[2].items.map((item) => ({ item, type: "Asam lemah" })),
    ...acidBaseData[3].items.map((item) => ({ item, type: "Basa lemah" }))
  ];
  const current = all[acidRound % all.length];
  const q = qSingle("Asam/Basa", `${current.item} termasuk ...`, ["Asam kuat", "Basa kuat", "Asam lemah", "Basa lemah"], ["Asam kuat", "Basa kuat", "Asam lemah", "Basa lemah"].indexOf(current.type), [`${current.item} dikategorikan sebagai ${current.type}.`]);
  $("#acidQuiz").innerHTML = `<p><strong>${chemText(q.prompt)}</strong></p>`;
  renderQuestion(q, $("#acidQuiz"), `acid-${acidRound}`);
  $("#acidQuiz .submit-answer").addEventListener("click", () => {
    const selected = [...$("#acidQuiz").querySelectorAll(`input[name="acid-${acidRound}-opt"]:checked`)].map((input) => Number(input.value));
    if (selected.length && isCorrect(q, selected)) acidScore += 1;
    $("#acidScore").textContent = `${acidScore} benar`;
    setTimeout(() => {
      acidRound += 1;
      renderAcidQuiz();
    }, 1100);
  }, { once: true });
}

function bindEvents() {
  $$("[data-page]").forEach((el) => el.addEventListener("click", () => setPage(el.dataset.page)));
  $("#runBuffer").addEventListener("click", runBuffer);
  $("#runKsp").addEventListener("click", runKsp);
  $("#flipCard").addEventListener("click", () => $("#flashcard").classList.toggle("flipped"));
  $("#flashcard").addEventListener("click", () => $("#flashcard").classList.toggle("flipped"));
  $("#nextCard").addEventListener("click", () => {
    cardIndex = (cardIndex + 1) % flashcards.length;
    renderCard();
  });
  $("#prevCard").addEventListener("click", () => {
    cardIndex = (cardIndex - 1 + flashcards.length) % flashcards.length;
    renderCard();
  });
  $("#examFilter").addEventListener("change", drawExam);
  $("#resetExam").addEventListener("click", drawExam);
}

function init() {
  renderTheory();
  setupKspPreset();
  renderCard();
  renderBlueprint();
  renderPractice();
  renderExam();
  renderAcidBase();
  bindEvents();
  runBuffer();
  runKsp();
}

init();
