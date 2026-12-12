const questions = window.questions;
    const totalSoal = questions.length;
    const userAnswers = { ...window.initialUserAnswers };
    const unansweredQuestionNumbers = [];
    const csrfToken = 'dummy-token';
    const saveUrl = '';

    let currentIndex = 0; // 0-indexed (0 = soal 1)
    const examDeadline = Date.now() + (45 * 60 * 1000);
    let isSubmitting = false;
    const pendingSaves = new Map();

    // Inisialisasi Tampilan
    document.addEventListener('DOMContentLoaded', function () {
        renderSidebar();
        renderQuestion(currentIndex);
        updateProgress();
        startTimer();
        initLockdown();

        if (unansweredQuestionNumbers.length > 0) {
            Swal.fire({
                icon: 'warning',
                title: 'Masih Ada Soal Kosong',
                text: `Silakan jawab soal nomor ${unansweredQuestionNumbers.join(', ')} terlebih dahulu sebelum mengakhiri ujian.`,
                confirmButtonColor: '#ea580c',
            }).then(() => goToQuestion(unansweredQuestionNumbers[0]));
        }
    });

    function renderSidebar() {
        const grid = document.getElementById('numbers-grid');
        grid.innerHTML = '';
        questions.forEach(q => {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'btn-number state-unanswered';
            button.id = `btn-num-${q.number}`;
            button.onclick = () => goToQuestion(q.number);
            button.textContent = q.number;
            grid.appendChild(button);
        });
        updateSidebarNumbers();
    }

    // Render Soal Saat Ini
    function renderQuestion(index) {
        if (index < 0 || index >= questions.length) return;

        currentIndex = index;
        const q = questions[currentIndex];

        // Update Text
        document.getElementById('display-number').textContent = q.number;
        document.getElementById('display-question').textContent = q.pertanyaan;

        // Render Gambar Soal jika tersedia
        const imgContainer = document.getElementById('display-image-container');
        const imgElement = document.getElementById('display-image');
        if (q.gambar) {
            imgElement.src = q.gambar;
            imgContainer.classList.remove('d-none');
        } else {
            imgElement.src = '';
            imgContainer.classList.add('d-none');
        }

        // Render Options (menggunakan options yang diacak dari server dengan label ABC)
        const optionsContainer = document.getElementById('display-options');
        optionsContainer.innerHTML = '';

        const selectedOption = userAnswers[q.id] || null;

        let optionsList = [];
        if (Array.isArray(q.options) && q.options.length > 0) {
            optionsList = q.options;
        } else {
            optionsList = [
                { key: 'a', label: 'A', text: q.opsi_a },
                { key: 'b', label: 'B', text: q.opsi_b },
                { key: 'c', label: 'C', text: q.opsi_c },
                { key: 'd', label: 'D', text: q.opsi_d },
            ];
            if (q.opsi_e && q.opsi_e.trim() !== '') {
                optionsList.push({ key: 'e', label: 'E', text: q.opsi_e });
            }
        }

        optionsList.forEach(opt => {
            const isSelected = (selectedOption && selectedOption.toLowerCase() === opt.key.toLowerCase());

            const card = document.createElement('div');
            card.className = 'option-card' + (isSelected ? ' selected' : '');
            card.id = `option-${opt.key}`;
            card.onclick = () => selectOption(q.id, opt.key);

            card.innerHTML = `
                <div class="option-radio">
                    <div class="option-radio-dot"></div>
                </div>
                <div class="option-content">
                    <div class="option-letter">${opt.label}</div>
                    <div class="option-desc">${opt.text || ''}</div>
                </div>
            `;
            optionsContainer.appendChild(card);
        });

        // Update tombol navigasi
        const btnPrev = document.getElementById('btn-prev');
        const btnNext = document.getElementById('btn-next');
        const btnNextText = document.getElementById('btn-next-text');
        const btnNextIcon = document.getElementById('btn-next-icon');

        btnPrev.disabled = (currentIndex === 0);

        if (currentIndex === questions.length - 1) {
            btnNextText.textContent = 'Akhiri Ujian';
            btnNextIcon.className = 'fas fa-flag-checkered ms-1';
        } else {
            btnNextText.textContent = 'Selanjutnya';
            btnNextIcon.className = 'fas fa-arrow-right';
        }

        // Update Navigasi Grid Angka
        updateSidebarNumbers();
    }

    // Pilih Opsi & Autosave via AJAX
    function selectOption(questionId, optionKey) {
        // Simpan lokal
        userAnswers[questionId] = optionKey;

        // Update visual card options
        document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
        const activeCard = document.getElementById(`option-${optionKey}`);
        if (activeCard) {
            activeCard.classList.add('selected');
        }

        // Update Grid Sidebar & Progress Bar
        updateSidebarNumbers();
        updateProgress();

        // Jawaban disimpan di memori browser untuk demo data dummy
    }

    // Navigasi ke nomor tertentu
    function goToQuestion(number) {
        const targetIndex = number - 1;
        if (targetIndex >= 0 && targetIndex < questions.length) {
            renderQuestion(targetIndex);
        }
    }

    // Navigasi Soal Sebelumnya
    function prevQuestion() {
        if (currentIndex > 0) {
            renderQuestion(currentIndex - 1);
        }
    }

    // Navigasi Soal Selanjutnya atau Akhiri Ujian
    function nextQuestion() {
        if (currentIndex < questions.length - 1) {
            renderQuestion(currentIndex + 1);
        } else {
            showFinishModal();
        }
    }

    // Update status angka di sidebar
    function updateSidebarNumbers() {
        questions.forEach((q, idx) => {
            const btn = document.getElementById(`btn-num-${q.number}`);
            if (!btn) return;

            btn.className = 'btn-number';

            if (idx === currentIndex) {
                btn.classList.add('state-current');
            } else if (userAnswers[q.id]) {
                btn.classList.add('state-answered');
            } else {
                btn.classList.add('state-unanswered');
            }
        });
    }

    // Update Progress Bar
    function updateProgress() {
        const answeredCount = Object.keys(userAnswers).length;
        const percent = Math.min(100, Math.round((answeredCount / totalSoal) * 100));

        document.getElementById('progress-bar-fill').style.width = `${percent}%`;
        document.getElementById('progress-info-text').textContent = `${answeredCount} / ${totalSoal} soal`;
    }

    // Timer Countdown
    function startTimer() {
        const timerDisplay = document.getElementById('timer-display');

        function updateDisplay() {
            const remainingTime = Math.max(0, Math.ceil((examDeadline - Date.now()) / 1000));
            if (remainingTime <= 0) {
                timerDisplay.textContent = '00:00';
                handleTimeOut();
                return false;
            }

            const minutes = Math.floor(remainingTime / 60);
            const seconds = remainingTime % 60;
            timerDisplay.textContent = `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
            return true;
        }

        if (updateDisplay()) {
            const timerInterval = setInterval(() => {
                if (!updateDisplay()) {
                    clearInterval(timerInterval);
                }
            }, 1000);
        }
    }

    // Penanganan Ketika Waktu Habis
    function handleTimeOut() {
        if (isSubmitting) return;
        isSubmitting = true;

        Swal.fire({
            icon: 'info',
            title: 'Waktu Ujian Habis!',
            text: 'Waktu pengerjaan telah berakhir. Ujian Anda akan disimpan dan dinilai secara otomatis.',
            allowOutsideClick: false,
            confirmButtonColor: '#ea580c',
            confirmButtonText: 'Lihat Hasil'
        }).then(() => {
            Swal.fire({
                icon: 'success',
                title: 'Ujian Telah Selesai',
                text: 'Jawaban dummy Anda berhasil diproses.',
                confirmButtonColor: '#ea580c'
            });
        });
    }

    // Modal Konfirmasi Selesai Ujian (Matching dashboard-ujian TPA-1.png)
    function showFinishModal() {
        document.getElementById('finish-modal-overlay').style.display = 'flex';
    }

    function hideFinishModal() {
        document.getElementById('finish-modal-overlay').style.display = 'none';
    }

    async function submitExam() {
        const unanswered = questions
            .filter(question => !userAnswers[question.id])
            .map(question => question.number);

        if (unanswered.length > 0) {
            hideFinishModal();
            Swal.fire({
                icon: 'warning',
                title: 'Masih Ada Soal Kosong',
                text: `Silakan jawab soal nomor ${unanswered.join(', ')} terlebih dahulu sebelum mengakhiri ujian.`,
                confirmButtonColor: '#ea580c',
            }).then(() => goToQuestion(unanswered[0]));
            return;
        }

        isSubmitting = true;
        await Promise.all(pendingSaves.values());
        hideFinishModal();

        Swal.fire({
            icon: 'success',
            title: 'Ujian Berhasil Diselesaikan',
            text: 'Demo ujian menggunakan data dummy telah selesai.',
            confirmButtonColor: '#ea580c'
        }).then(() => {
            hideFinishModal();
        });
    }

    // Lock-Down & Anti-Gangguan (Prevent Leaving / Back Navigation)
    function initLockdown() {
        // Prevent back button
        history.pushState(null, document.title, location.href);
        window.addEventListener('popstate', function (event) {
            history.pushState(null, document.title, location.href);
            Swal.fire({
                icon: 'warning',
                title: 'Ujian Sedang Berlangsung!',
                text: 'Anda tidak dapat kembali ke halaman sebelumnya. Silakan selesaikan ujian atau klik tombol Akhiri Ujian.',
                confirmButtonColor: '#ea580c',
            });
        });

        // Warn on tab closing or page refresh
        window.addEventListener('beforeunload', function (e) {
            if (!isSubmitting) {
                e.preventDefault();
                e.returnValue = 'Ujian TPA sedang berlangsung! Apakah Anda yakin ingin meninggalkan halaman?';
                return e.returnValue;
            }
        });
    }
