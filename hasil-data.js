// Data dummy profil gaya belajar, panduan tindakan, dan rekomendasi kelas mahasiswa
window.learningStyleProfiles = {
    visual: {
        key: 'visual',
        optionKey: 'a',
        title: 'Gaya Belajar Visual',
        shortLabel: 'Visual',
        badgeColor: '#2563eb',
        badgeBg: '#eff6ff',
        icon: 'fa-eye',
        tagline: 'Belajar paling optimal melalui gambar, diagram, warna, dan struktur tata letak yang rapi.',
        description:
            'Kamu lebih cepat memahami dan mengingat informasi ketika materi disajikan secara visual. Bagan, mind map, warna stabilo, grafik, serta slide presentasi yang terstruktur membantumu melihat gambaran besar sekaligus detail materi kuliah.',
        actionSteps: [
            {
                title: 'Ubah Catatan Menjadi Mind Map & Diagram',
                detail: 'Ringkas materi kuliah menggunakan bagan alur, tabel perbandingan, dan kode warna stabilo agar pola konsep langsung terekam di ingatan.'
            },
            {
                title: 'Gunakan Flashcard & Media Visual',
                detail: 'Manfaatkan video tutorial beranimasi, infografis, dan flashcard bergambar saat menghafal rumus atau istilah penting menjelang ujian.'
            },
            {
                title: 'Rapikan Ruang & Layar Belajar',
                detail: 'Pastikan meja belajar bersih dan tutup tab browser yang tidak relevan agar fokus visualmu tidak terpecah saat mengerjakan tugas atau skripsi.'
            },
            {
                title: 'Ikuti Kelas Berbasis Visual & Infografis',
                detail: 'Pilih kelas rekomendasi di bawah yang mengutamakan demonstrasi visual, slide terstruktur, dan studi kasus desain/grafik.'
            }
        ],
        doTips: [
            'Gunakan 3-4 warna pulpen/stabilo berbeda untuk tiap kategori materi.',
            'Duduk di barisan depan agar dapat melihat papan tulis dan slide dengan jelas.',
            'Buat ringkasan satu halaman (cheat sheet) visual sebelum ujian.'
        ],
        avoidTips: [
            'Belajar di meja yang berantakan atau penuh gangguan visual.',
            'Hanya mendengarkan rekaman panjang tanpa membuat catatan visual.'
        ],
        recommendedClasses: [
            {
                id: 'vis-1',
                title: 'UI/UX Design & Visual Thinking untuk Mahasiswa',
                category: 'Desain & Produk',
                level: 'Pemula - Menengah',
                duration: '6 Minggu (18 Modul)',
                format: 'Video Animasi HD & Studi Kasus Wireframe',
                mentor: 'Rina Kartika, M.Ds.',
                rating: '4.9',
                students: '1.240 Mahasiswa',
                badge: 'Cocok untuk Visual',
                description: 'Pelajari cara menerjemahkan ide menjadi tampilan antarmuka yang menarik menggunakan Figma, sistem warna, dan hierarki visual.',
                syllabus: [
                    'Dasar Visual Hierarchy & Psikologi Warna',
                    'Wireframing & Prototyping Interaktif dengan Figma',
                    'Membuat Design System & Portofolio Mahasiswa'
                ]
            },
            {
                id: 'vis-2',
                title: 'Data Visualization & Storytelling dengan Tableau & Power BI',
                category: 'Data & Analitik',
                level: 'Menengah',
                duration: '5 Minggu (15 Modul)',
                format: 'Modul Grafik Interaktif & Blueprint Dashboard',
                mentor: 'Dimas Pratama, M.Kom.',
                rating: '4.8',
                students: '980 Mahasiswa',
                badge: 'Cocok untuk Visual',
                description: 'Ubah data mentah tugas kuliah maupun riset skripsi menjadi dashboard visual dan grafik yang tajam serta mudah dipahami.',
                syllabus: [
                    'Memilih Jenis Grafik yang Tepat untuk Data Riset',
                    'Membangun Dashboard Interaktif di Power BI & Tableau',
                    'Teknik Visual Storytelling untuk Presentasi Sidang'
                ]
            },
            {
                id: 'vis-3',
                title: 'Teknik Mind Mapping & Speed Reading untuk Ujian & Skripsi',
                category: 'Produktivitas Akademik',
                level: 'Semua Level',
                duration: '3 Minggu (10 Modul)',
                format: 'E-Book Infografis, Flashcard & Template Notion',
                mentor: 'Nadia Putri, M.Psi.',
                rating: '4.9',
                students: '2.150 Mahasiswa',
                badge: 'Cocok untuk Visual',
                description: 'Kuasai metode merangkum buku teks tebal menjadi peta pikiran berwarna yang mempercepat pemahaman dan daya ingat.',
                syllabus: [
                    'Struktur Mind Mapping untuk Materi Teori & Rumus',
                    'Sistem Flashcard Visual & Spaced Repetition',
                    'Manajemen Referensi Jurnal dengan Template Visual'
                ]
            },
            {
                id: 'vis-4',
                title: 'Desain Presentasi & Infografis Akademik Profesional',
                category: 'Komunikasi Visual',
                level: 'Pemula',
                duration: '4 Minggu (12 Modul)',
                format: 'Video Step-by-Step & 30+ Template Slide',
                mentor: 'Bagus Nugroho, S.Ds.',
                rating: '4.8',
                students: '1.620 Mahasiswa',
                badge: 'Cocok untuk Visual',
                description: 'Tingkatkan kualitas slide presentasi kelompok, poster ilmiah, dan infografis agar tampil profesional di depan dosen.',
                syllabus: [
                    'Prinsip Layout, Tipografi & Kontras Slide',
                    'Mengubah Teks Panjang Menjadi Infografis Ringkas',
                    'Desain Poster Ilmiah & Slide Sidang Skripsi'
                ]
            }
        ]
    },

    auditori: {
        key: 'auditori',
        optionKey: 'b',
        title: 'Gaya Belajar Auditori',
        shortLabel: 'Auditori',
        badgeColor: '#ea580c',
        badgeBg: '#fff7ed',
        icon: 'fa-headphones',
        tagline: 'Belajar paling efektif lewat mendengar penjelasan lisan, diskusi aktif, dan mengulang materi dengan suara.',
        description:
            'Kamu memiliki kepekaan tinggi terhadap suara, intonasi, dan penjelasan verbal. Informasi akan lebih mudah melekat saat kamu mendengarkan kuliah secara aktif, berdiskusi dengan teman, atau menjelaskan ulang materi dengan suaramu sendiri.',
        actionSteps: [
            {
                title: 'Rekam & Dengarkan Ulang Ringkasan Materi',
                detail: 'Buat catatan suara (voice note) berisi poin inti materi dengan bahasamu sendiri, lalu dengarkan kembali saat perjalanan atau sebelum tidur.'
            },
            {
                title: 'Aktif dalam Diskusi Kelompok & Tanya Jawab',
                detail: 'Bentuk kelompok belajar kecil dan praktikkan teknik saling menjelaskan (teach-back) agar konsep semakin kuat di memori.'
            },
            {
                title: 'Gunakan Metode Baca Lantang & Mnemonik Ritmis',
                detail: 'Saat menghafal konsep atau rumus, ucapkan secara perlahan dengan suara terdengar atau buat singkatan berirama agar mudah diingat.'
            },
            {
                title: 'Pilih Kelas dengan Mentoring Live & Diskusi Suara',
                detail: 'Ikuti kelas rekomendasi di bawah yang menyediakan sesi diskusi interaktif, podcast materi, dan tanya jawab langsung bersama mentor.'
            }
        ],
        doTips: [
            'Cari tempat belajar yang tenang atau gunakan instrumental lembut tanpa lirik.',
            'Ikuti sesi Q&A di kelas dan ajukan pertanyaan secara lisan.',
            'Gunakan fitur text-to-speech atau podcast edukasi saat belajar mandiri.'
        ],
        avoidTips: [
            'Belajar di tempat bising dengan banyak suara obrolan yang mengganggu.',
            'Membaca materi dalam hati terus-menerus tanpa mendiskusikan atau mengucapkannya.'
        ],
        recommendedClasses: [
            {
                id: 'aud-1',
                title: 'Public Speaking, Debat Akademik & Presentasi Lisan',
                category: 'Komunikasi & Karir',
                level: 'Semua Level',
                duration: '5 Minggu (14 Sesi)',
                format: 'Live Mentoring Interaktif & Feedback Suara',
                mentor: 'Dr. Hendra Wijaya',
                rating: '4.9',
                students: '1.480 Mahasiswa',
                badge: 'Cocok untuk Auditori',
                description: 'Asah kemampuan berbicara di depan kelas, memandu diskusi, dan menyampaikan argumen secara runtut dan meyakinkan.',
                syllabus: [
                    'Teknik Intonasi, Artikulasi & Struktur Bicara',
                    'Strategi Moderator & Debat Ilmiah di Kampus',
                    'Simulasi Presentasi & Sesi Tanya Jawab Dosen'
                ]
            },
            {
                id: 'aud-2',
                title: 'Podcast Learning: Analisis Bisnis & Studi Kasus Manajemen',
                category: 'Bisnis & Ekonomi',
                level: 'Pemula - Menengah',
                duration: '4 Minggu (16 Episode)',
                format: 'Serial Audio Podcast & Forum Diskusi Suara',
                mentor: 'Larasati Dewi, MBA',
                rating: '4.8',
                students: '1.120 Mahasiswa',
                badge: 'Cocok untuk Auditori',
                description: 'Pahami strategi bisnis, pemasaran, dan studi kasus perusahaan nyata melalui pembelajaran berbasis audio dan bedah kasus lisan.',
                syllabus: [
                    'Bedah Kasus Model Bisnis Startup & Korporasi',
                    'Diskusi Strategi Pemasaran Digital Kontemporer',
                    'Live Audio Clinic: Analisis Kasus Pilihan Mahasiswa'
                ]
            },
            {
                id: 'aud-3',
                title: 'English Speaking & Academic Listening Intensive (IELTS/TOEFL)',
                category: 'Bahasa Asing',
                level: 'Menengah',
                duration: '6 Minggu (18 Sesi)',
                format: 'Audio Drill, Speaking Club & Peer Feedback',
                mentor: 'Kevin Santoso, M.Ed.',
                rating: '4.9',
                students: '1.890 Mahasiswa',
                badge: 'Cocok untuk Auditori',
                description: 'Maksimalkan kekuatan auditorimu untuk meningkatkan skor listening dan kelancaran speaking sebagai persiapan beasiswa atau kerja.',
                syllabus: [
                    'Strategi Menangkap Ide Utama di Academic Listening',
                    'Latihan Pronunciation & Shadowing Audio Native',
                    'Mock Speaking Test & Diskusi Kelompok Mingguan'
                ]
            },
            {
                id: 'aud-4',
                title: 'Teknik Memori Auditori & Diskusi Efektif untuk Ujian',
                category: 'Produktivitas Akademik',
                level: 'Pemula',
                duration: '3 Minggu (9 Sesi)',
                format: 'Audio Summary, Mnemonik & Sesi Live Q&A',
                mentor: 'Siti Rahmawati, M.Psi.',
                rating: '4.8',
                students: '940 Mahasiswa',
                badge: 'Cocok untuk Auditori',
                description: 'Pelajari teknik mengingat materi kuliah dengan metode asosiasi suara, voice note terstruktur, dan diskusi kelompok terarah.',
                syllabus: [
                    'Merancang Audio Summary 5 Menit untuk Review Cepat',
                    'Teknik Mnemonik & Pengulangan Verbal Terjadwal',
                    'Framework Diskusi Kelompok Anti-Melebar'
                ]
            }
        ]
    },

    kinestetik: {
        key: 'kinestetik',
        optionKey: 'c',
        title: 'Gaya Belajar Kinestetik',
        shortLabel: 'Kinestetik',
        badgeColor: '#10b981',
        badgeBg: '#ecfdf5',
        icon: 'fa-hands-holding-circle',
        tagline: 'Belajar paling cepat melalui praktik langsung, eksperimen, simulasi, dan pengerjaan proyek nyata.',
        description:
            'Kamu memahami konsep jauh lebih dalam saat langsung terlibat secara aktif—baik lewat praktikum, mencoba contoh soal, membuat prototipe, maupun studi kasus lapangan. Duduk pasif terlalu lama membuat fokusmu cepat menurun.',
        actionSteps: [
            {
                title: 'Belajar dengan Metode Learning by Doing',
                detail: 'Jangan hanya membaca teori; langsung kerjakan latihan soal, praktikkan tutorial langkah demi langkah, atau buat proyek mini.'
            },
            {
                title: 'Terapkan Teknik Pomodoro dengan Jeda Gerak',
                detail: 'Belajar fokus 25 menit lalu istirahat 5 menit untuk peregangan atau berjalan sebentar agar tubuh tidak kaku dan konsentrasi tetap tajam.'
            },
            {
                title: 'Tulis Ulang & Gunakan Studi Kasus Nyata',
                detail: 'Catat ulang materi dengan tangan menggunakan bahasamu sendiri, lalu hubungkan konsep kuliah dengan contoh nyata atau simulasi.'
            },
            {
                title: 'Ikuti Kelas Berbasis Praktikum & Project Nyata',
                detail: 'Pilih kelas rekomendasi di bawah yang memprioritaskan live lab, simulasi interaktif, dan pembangunan portofolio langsung.'
            }
        ],
        doTips: [
            'Gunakan kursi ergonomis dan jadwalkan jeda peregangan rutin.',
            'Pelajari konsep baru dengan langsung mencoba demo/sandbox interaktif.',
            'Gunakan kertas coretan untuk mengerjakan soal sambil berpikir.'
        ],
        avoidTips: [
            'Duduk diam membaca teori berjam-jam tanpa latihan atau jeda gerak.',
            'Menunda praktik sampai semua teori selesai dibaca.'
        ],
        recommendedClasses: [
            {
                id: 'kin-1',
                title: 'Full-Stack Web Development Bootcamp: Bangun 3 Project Nyata',
                category: 'Teknologi & Coding',
                level: 'Pemula - Menengah',
                duration: '8 Minggu (24 Lab)',
                format: '80% Hands-On Coding, Live Lab & Code Review',
                mentor: 'Fajar Ramadhan, S.Kom.',
                rating: '4.9',
                students: '2.310 Mahasiswa',
                badge: 'Cocok untuk Kinestetik',
                description: 'Langsung praktik membangun aplikasi web dari nol hingga deploy dengan tantangan coding mingguan dan proyek portofolio nyata.',
                syllabus: [
                    'Hands-on HTML, CSS Modern & JavaScript Interaktif',
                    'Membangun REST API & Manajemen Database Praktis',
                    'Final Project: Deploy Aplikasi Web Portofolio'
                ]
            },
            {
                id: 'kin-2',
                title: 'Product Prototyping & Design Sprint Workshop',
                category: 'Inovasi & Produk',
                level: 'Menengah',
                duration: '5 Minggu (12 Workshop)',
                format: 'Simulasi Design Sprint & Uji Coba Pengguna',
                mentor: 'Aditya Mahendra, M.T.',
                rating: '4.8',
                students: '870 Mahasiswa',
                badge: 'Cocok untuk Kinestetik',
                description: 'Alami langsung proses riset lapangan, pembuatan prototipe cepat, dan pengujian solusi produk nyata bersama tim.',
                syllabus: [
                    'Riset Lapangan & Pemetaan Masalah Pengguna',
                    'Rapid Prototyping: Dari Sketsa ke Model Uji Coba',
                    'Usability Testing & Iterasi Produk Nyata'
                ]
            },
            {
                id: 'kin-3',
                title: 'Praktikum Data Science Python & Mini Capstone Project',
                category: 'Data & AI',
                level: 'Menengah',
                duration: '6 Minggu (18 Lab)',
                format: 'Interactive Sandbox, Kuis Simulasi & Studi Kasus',
                mentor: 'Aulia Hakim, M.Sc.',
                rating: '4.9',
                students: '1.540 Mahasiswa',
                badge: 'Cocok untuk Kinestetik',
                description: 'Belajar mengolah dataset nyata dengan Python melalui notebook interaktif, eksperimen model, dan studi kasus industri.',
                syllabus: [
                    'Eksplorasi & Pembersihan Dataset Nyata dengan Pandas',
                    'Simulasi Model Prediksi & Evaluasi Akurasi',
                    'Mini Capstone: Presentasi Solusi Berbasis Data'
                ]
            },
            {
                id: 'kin-4',
                title: 'Kewirausahaan Mahasiswa: Validasi Ide & Simulasi Bisnis',
                category: 'Bisnis & Praktik',
                level: 'Semua Level',
                duration: '4 Minggu (10 Challenge)',
                format: 'Tantangan Mingguan, Praktik Lapangan & Pitching',
                mentor: 'Reza Gunawan, M.M.',
                rating: '4.8',
                students: '1.310 Mahasiswa',
                badge: 'Cocok untuk Kinestetik',
                description: 'Ubah ide bisnis kampus menjadi aksi nyata lewat tantangan penjualan perdana, validasi pelanggan langsung, dan simulasi pitching.',
                syllabus: [
                    'Validasi Masalah & Wawancara Calon Pelanggan',
                    'Eksperimen MVP & Tantangan Transaksi Pertama',
                    'Simulasi Pitching Bisnis di Hadapan Mentor'
                ]
            }
        ]
    }
};
