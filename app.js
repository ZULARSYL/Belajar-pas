const questions = window.questions || [];
const learningProfiles = window.learningStyleProfiles || {};
const totalSoal = questions.length;
const STORAGE_KEY = 'belajarpas_hasil_tes';
const ENROLLED_KEY = 'belajarpas_enrolled_classes';

let userAnswers = { ...(window.initialUserAnswers || {}) };
const unansweredQuestionNumbers = [];

let currentIndex = 0; // 0-indexed (0 = soal 1)
let examDeadline = Date.now() + (45 * 60 * 1000);
let timerInterval = null;
let isSubmitting = false;
let isTimeOutMode = false;
let currentResultData = null;

// Inisialisasi Tampilan
document.addEventListener('DOMContentLoaded', function () {
    updateTotalLabels();
    renderSidebar();
    renderQuestion(currentIndex);
    updateProgress();
    startTimer();
    initLockdown();
    syncSavedResultButton();

    if (unansweredQuestionNumbers.length > 0) {
        Swal.fire({
            icon: 'warning',
            title: 'Masih Ada Soal Kosong',
            text: `Silakan jawab soal nomor ${unansweredQuestionNumbers.join(', ')} terlebih dahulu sebelum mengakhiri ujian.`,
            confirmButtonColor: '#ea580c',
        }).then(() => goToQuestion(unansweredQuestionNumbers[0]));
    }
});

function updateTotalLabels() {
    const topTotal = document.getElementById('top-total');
    const headerTotal = document.getElementById('header-total');
    if (topTotal) topTotal.textContent = `${totalSoal} Soal`;
    if (headerTotal) headerTotal.textContent = totalSoal;
}

function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text == null ? '' : String(text);
    return div.innerHTML;
}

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

    // Render Options (hanya tampilkan opsi yang tersedia)
    const optionsContainer = document.getElementById('display-options');
    optionsContainer.innerHTML = '';

    const selectedOption = userAnswers[q.id] || null;

    let optionsList = [];
    if (Array.isArray(q.options) && q.options.length > 0) {
        optionsList = q.options;
    } else {
        const candidateOptions = [
            { key: 'a', label: 'A', text: q.opsi_a },
            { key: 'b', label: 'B', text: q.opsi_b },
            { key: 'c', label: 'C', text: q.opsi_c },
            { key: 'd', label: 'D', text: q.opsi_d },
            { key: 'e', label: 'E', text: q.opsi_e }
        ];
        optionsList = candidateOptions.filter(opt => opt.text && String(opt.text).trim() !== '');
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
                <div class="option-letter">${escapeHtml(opt.label)}</div>
                <div class="option-desc">${escapeHtml(opt.text || '')}</div>
            </div>
        `;
        optionsContainer.appendChild(card);
    });

    // Update tombol navigasi
    const btnPrev = document.getElementById('btn-prev');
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

// Pilih Opsi
function selectOption(questionId, optionKey) {
    userAnswers[questionId] = optionKey;

    document.querySelectorAll('.option-card').forEach(c => c.classList.remove('selected'));
    const activeCard = document.getElementById(`option-${optionKey}`);
    if (activeCard) {
        activeCard.classList.add('selected');
    }

    updateSidebarNumbers();
    updateProgress();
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
    const percent = totalSoal > 0 ? Math.min(100, Math.round((answeredCount / totalSoal) * 100)) : 0;

    document.getElementById('progress-bar-fill').style.width = `${percent}%`;
    document.getElementById('progress-info-text').textContent = `${answeredCount} / ${totalSoal} soal`;
}

// Timer Countdown
function startTimer() {
    stopTimer();
    const timerDisplay = document.getElementById('timer-display');
    const timerBadge = document.getElementById('timer-badge');
    if (timerBadge) {
        timerBadge.style.borderColor = 'var(--Belajarpas-red)';
        timerBadge.style.color = 'var(--Belajarpas-red)';
    }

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
        timerInterval = setInterval(() => {
            if (!updateDisplay()) {
                stopTimer();
            }
        }, 1000);
    }
}

function stopTimer() {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
}

// Penanganan Ketika Waktu Habis
function handleTimeOut() {
    if (isSubmitting) return;
    isTimeOutMode = true;
    stopTimer();

    Swal.fire({
        icon: 'info',
        title: 'Waktu Ujian Habis!',
        text: 'Waktu pengerjaan telah berakhir. Masukkan nama lengkap dan email untuk melihat hasil tes Anda.',
        allowOutsideClick: false,
        confirmButtonColor: '#ea580c',
        confirmButtonText: 'Lanjutkan ke Data Diri'
    }).then(() => {
        showIdentityModal(true);
    });
}

// Modal Konfirmasi Selesai Ujian
function showFinishModal() {
    document.getElementById('finish-modal-overlay').style.display = 'flex';
}

function hideFinishModal() {
    document.getElementById('finish-modal-overlay').style.display = 'none';
}

function submitExam() {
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

    hideFinishModal();
    showIdentityModal(false);
}

// Modal Input Nama Lengkap & Email
function showIdentityModal(lockCancel = false) {
    const overlay = document.getElementById('identity-modal-overlay');
    const nameInput = document.getElementById('input-fullname');
    const emailInput = document.getElementById('input-email');
    const cancelBtn = document.getElementById('btn-cancel-identity');

    resetIdentityErrors();

    // Isi otomatis jika sebelumnya pernah mengisi di localStorage
    const saved = getSavedResult();
    if (saved) {
        if (!nameInput.value && saved.fullName) nameInput.value = saved.fullName;
        if (!emailInput.value && saved.email) emailInput.value = saved.email;
    }

    if (cancelBtn) {
        cancelBtn.style.display = lockCancel ? 'none' : 'inline-block';
    }

    overlay.style.display = 'flex';
    setTimeout(() => nameInput.focus(), 50);
}

function hideIdentityModal() {
    if (isTimeOutMode) return;
    document.getElementById('identity-modal-overlay').style.display = 'none';
}

function resetIdentityErrors() {
    document.getElementById('input-fullname').classList.remove('is-invalid');
    document.getElementById('input-email').classList.remove('is-invalid');
    document.getElementById('error-fullname').classList.remove('show');
    document.getElementById('error-email').classList.remove('show');
}

function handleIdentitySubmit(event) {
    event.preventDefault();
    resetIdentityErrors();

    const nameInput = document.getElementById('input-fullname');
    const emailInput = document.getElementById('input-email');

    const fullName = nameInput.value.trim().replace(/\s+/g, ' ');
    const email = emailInput.value.trim();

    let isValid = true;
    if (fullName.length < 2) {
        nameInput.classList.add('is-invalid');
        document.getElementById('error-fullname').classList.add('show');
        isValid = false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        emailInput.classList.add('is-invalid');
        document.getElementById('error-email').classList.add('show');
        isValid = false;
    }

    if (!isValid) return;

    const firstName = fullName.split(' ')[0];
    const analysis = calculateLearningStyle(userAnswers);

    const resultPayload = {
        fullName,
        firstName,
        email,
        userAnswers: { ...userAnswers },
        scores: analysis.scores,
        percentages: analysis.percentages,
        dominantKeys: analysis.dominantKeys,
        completedAt: new Date().toISOString()
    };

    saveResultToLocalStorage(resultPayload);

    isSubmitting = true;
    stopTimer();
    document.getElementById('identity-modal-overlay').style.display = 'none';
    renderResultView(resultPayload);
}

// Hitung Dominasi Opsi A (Visual), B (Auditori), C (Kinestetik)
function calculateLearningStyle(answers) {
    const scores = { a: 0, b: 0, c: 0 };

    Object.values(answers || {}).forEach(ans => {
        const key = String(ans || '').toLowerCase();
        if (key === 'a' || key === 'b' || key === 'c') {
            scores[key] += 1;
        }
    });

    const totalAnswered = scores.a + scores.b + scores.c;
    const divisor = totalAnswered > 0 ? totalAnswered : 1;

    const percentages = {
        a: Math.round((scores.a / divisor) * 100),
        b: Math.round((scores.b / divisor) * 100),
        c: Math.round((scores.c / divisor) * 100)
    };

    const maxScore = Math.max(scores.a, scores.b, scores.c);
    const dominantKeys = [];

    if (maxScore === 0) {
        // Fallback jika waktu habis tanpa menjawab satupun
        dominantKeys.push('visual');
    } else {
        if (scores.a === maxScore) dominantKeys.push('visual');
        if (scores.b === maxScore) dominantKeys.push('auditori');
        if (scores.c === maxScore) dominantKeys.push('kinestetik');
    }

    return { scores, percentages, dominantKeys };
}

// Bangun Profil Hasil (Tunggal atau Kombinasi jika skor imbang)
function buildCompositeProfile(dominantKeys) {
    const keys = (Array.isArray(dominantKeys) && dominantKeys.length > 0) ? dominantKeys : ['visual'];

    if (keys.length === 1) {
        const p = learningProfiles[keys[0]] || learningProfiles.visual;
        return {
            title: p.title,
            shortLabel: p.shortLabel,
            badgeColor: p.badgeColor,
            badgeBg: p.badgeBg,
            icon: p.icon,
            tagline: p.tagline,
            description: p.description,
            actionSteps: p.actionSteps,
            doTips: p.doTips,
            avoidTips: p.avoidTips,
            recommendedClasses: p.recommendedClasses
        };
    }

    // Jika terjadi skor imbang (kombinasi 2 atau 3 gaya belajar)
    const profiles = keys.map(k => learningProfiles[k]).filter(Boolean);
    const labelList = profiles.map(p => p.shortLabel);
    const combinedNames = labelList.length === 2
        ? `${labelList[0]} & ${labelList[1]}`
        : `${labelList[0]}, ${labelList[1]} & ${labelList[2]}`;

    const combinedSteps = [];
    const combinedDo = [];
    const combinedAvoid = [];
    const combinedClasses = [];

    profiles.forEach(p => {
        if (p.actionSteps[0]) combinedSteps.push(p.actionSteps[0]);
        if (p.actionSteps[1] && combinedSteps.length < 4) combinedSteps.push(p.actionSteps[1]);
        if (p.doTips[0]) combinedDo.push(p.doTips[0]);
        if (p.avoidTips[0]) combinedAvoid.push(p.avoidTips[0]);
        // Ambil 2 kelas teratas dari tiap gaya dominan
        combinedClasses.push(...p.recommendedClasses.slice(0, 2));
    });

    return {
        title: `Gaya Belajar Kombinasi (${combinedNames})`,
        shortLabel: `Kombinasi ${combinedNames}`,
        badgeColor: '#ea580c',
        badgeBg: '#fff7ed',
        icon: 'fa-layer-group',
        tagline: `Kamu fleksibel menggabungkan kekuatan gaya belajar ${combinedNames} secara seimbang.`,
        description: `Skor pilihanmu menunjukkan dominasi yang seimbang pada gaya belajar ${combinedNames}. Ini adalah keunggulan besar karena kamu bisa memadukan berbagai metode belajar sekaligus agar pemahaman materi kuliah makin maksimal.`,
        actionSteps: combinedSteps.slice(0, 4),
        doTips: combinedDo,
        avoidTips: combinedAvoid,
        recommendedClasses: combinedClasses
    };
}

// LocalStorage Helpers
function saveResultToLocalStorage(payload) {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
        syncSavedResultButton();
    } catch (err) {
        console.warn('Gagal menyimpan hasil ke localStorage:', err);
    }
}

function getSavedResult() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    } catch (err) {
        return null;
    }
}

function getEnrolledClasses() {
    try {
        const raw = localStorage.getItem(ENROLLED_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (err) {
        return [];
    }
}

function saveEnrolledClass(classId) {
    const enrolled = getEnrolledClasses();
    if (!enrolled.includes(classId)) {
        enrolled.push(classId);
        try {
            localStorage.setItem(ENROLLED_KEY, JSON.stringify(enrolled));
        } catch (err) {
            console.warn('Gagal menyimpan status pendaftaran kelas:', err);
        }
    }
}

function syncSavedResultButton() {
    const btn = document.getElementById('btn-view-last-result');
    const resultView = document.getElementById('result-view');
    if (!btn) return;

    const hasSaved = Boolean(getSavedResult());
    const isResultVisible = resultView && resultView.style.display === 'block';
    btn.style.display = (hasSaved && !isResultVisible) ? 'inline-flex' : 'none';
}

function viewSavedResult() {
    const saved = getSavedResult();
    if (!saved) return;
    isSubmitting = true;
    stopTimer();
    renderResultView(saved);
}

// Render Halaman Hasil Tes
function renderResultView(data) {
    currentResultData = data;
    const profile = buildCompositeProfile(data.dominantKeys);

    // Sembunyikan halaman soal, tampilkan halaman hasil
    document.getElementById('exam-main-content').style.display = 'none';
    document.getElementById('result-view').style.display = 'block';
    syncSavedResultButton();

    // Update badge status di top bar
    const timerDisplay = document.getElementById('timer-display');
    const timerBadge = document.getElementById('timer-badge');
    if (timerDisplay) timerDisplay.textContent = 'Tes Selesai';
    if (timerBadge) {
        timerBadge.style.borderColor = 'var(--Belajarpas-green)';
        timerBadge.style.color = 'var(--Belajarpas-green)';
    }

    // Pill Gaya Belajar
    const pill = document.getElementById('result-style-pill');
    pill.style.backgroundColor = profile.badgeBg;
    pill.style.color = profile.badgeColor;
    pill.style.border = `1px solid ${profile.badgeColor}33`;
    pill.innerHTML = `<i class="fas ${profile.icon}"></i> ${escapeHtml(profile.title)}`;

    //
    const greetingEl = document.getElementById('result-greeting');
    greetingEl.innerHTML =
        `HAI ${escapeHtml(data.firstName)} (${escapeHtml(data.fullName)}), hasil tes kamu adalah ` +
        `<span class="highlight-style">${escapeHtml(profile.title)}</span><br>` +
        `Kamu cocok mengambil tes &amp; kelas berikut ini:`;

    document.getElementById('result-tagline').textContent = profile.tagline;
    document.getElementById('result-meta-name').textContent = data.fullName;
    document.getElementById('result-meta-email').textContent = data.email;

    const timeEl = document.getElementById('result-meta-time');
    if (timeEl && data.completedAt) {
        const dateObj = new Date(data.completedAt);
        timeEl.textContent = dateObj.toLocaleString('id-ID', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    }

    // Deskripsi & Breakdown Skor Opsi A, B, C
    document.getElementById('result-description').textContent = profile.description;

    const scoreRows = [
        {
            label: 'Gaya Belajar Visual',
            count: data.scores.a || 0,
            percent: data.percentages.a || 0,
            color: '#2563eb'
        },
        {
            label: 'Gaya Belajar Auditori',
            count: data.scores.b || 0,
            percent: data.percentages.b || 0,
            color: '#ea580c'
        },
        {
            label: 'Gaya Belajar Kinestetik',
            count: data.scores.c || 0,
            percent: data.percentages.c || 0,
            color: '#10b981'
        }
    ];

    const scoresContainer = document.getElementById('result-scores-container');
    scoresContainer.innerHTML = scoreRows.map(row => `
        <div class="score-row">
            <div class="score-row-header">
                <span>${row.label}</span>
                <span style="color: ${row.color};">${row.count} pilihan (${row.percent}%)</span>
            </div>
            <div class="score-bar-track">
                <div class="score-bar-fill" style="width: ${row.percent}%; background-color: ${row.color};"></div>
            </div>
        </div>
    `).join('');

    // Panduan Apa yang Harus Dilakukan
    const stepsContainer = document.getElementById('result-action-steps');
    stepsContainer.innerHTML = profile.actionSteps.map((step, index) => `
        <div class="action-step-item">
            <div class="action-step-num">${index + 1}</div>
            <div>
                <div class="action-step-title">${escapeHtml(step.title)}</div>
                <p class="action-step-desc">${escapeHtml(step.detail)}</p>
            </div>
        </div>
    `).join('');

    document.getElementById('result-do-tips').innerHTML = profile.doTips
        .map(tip => `<li>${escapeHtml(tip)}</li>`)
        .join('');

    document.getElementById('result-avoid-tips').innerHTML = profile.avoidTips
        .map(tip => `<li>${escapeHtml(tip)}</li>`)
        .join('');

    // Render Rekomendasi Kelas Dummy
    renderRecommendedClasses(profile);

    window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderRecommendedClasses(profile) {
    const classes = profile.recommendedClasses || [];
    const enrolledIds = getEnrolledClasses();

    document.getElementById('result-class-subtitle').textContent =
        `Daftar kelas khusus menyesuaikan metode ${profile.title} agar belajarmu lebih optimal.`;
    document.getElementById('result-class-count').textContent = `${classes.length} Kelas Rekomendasi`;

    const grid = document.getElementById('recommended-classes-grid');
    grid.innerHTML = classes.map(cls => {
        const isEnrolled = enrolledIds.includes(cls.id);
        return `
            <div class="col-md-6">
                <div class="class-card">
                    <div>
                        <div class="class-card-badges">
                            <span class="class-badge" style="background: ${profile.badgeBg}; color: ${profile.badgeColor};">
                                <i class="fas fa-star me-1"></i>${escapeHtml(cls.badge)}
                            </span>
                            <span class="class-badge" style="background: #f1f5f9; color: #334155;">
                                ${escapeHtml(cls.category)}
                            </span>
                            <span class="class-badge" style="background: #f8fafc; color: #64748b; border: 1px solid #e2e8f0;">
                                ${escapeHtml(cls.level)}
                            </span>
                        </div>
                        <h5 class="class-card-title">${escapeHtml(cls.title)}</h5>
                        <p class="class-card-desc">${escapeHtml(cls.description)}</p>
                        <div class="class-meta-list">
                            <div><i class="fas fa-chalkboard-user"></i> <span>Mentor: <strong>${escapeHtml(cls.mentor)}</strong></span></div>
                            <div><i class="fas fa-layer-group"></i> <span>Format: ${escapeHtml(cls.format)}</span></div>
                            <div><i class="fa-regular fa-clock"></i> <span>${escapeHtml(cls.duration)} &bull; ${escapeHtml(cls.rating)} (${escapeHtml(cls.students)})</span></div>
                        </div>
                    </div>
                    <button type="button"
                            class="btn-class-detail ${isEnrolled ? 'enrolled' : ''}"
                            onclick="openClassDetail('${escapeHtml(cls.id)}')">
                        ${isEnrolled
                            ? '<i class="fas fa-check-circle me-1"></i> Terdaftar di Kelas (Lihat Silabus)'
                            : '<i class="fas fa-book-open me-1"></i> Lihat Silabus &amp; Pilih Kelas'}
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

function findClassById(classId) {
    for (const key of Object.keys(learningProfiles)) {
        const found = (learningProfiles[key].recommendedClasses || []).find(c => c.id === classId);
        if (found) return found;
    }
    return null;
}

function openClassDetail(classId) {
    const cls = findClassById(classId);
    if (!cls) return;

    const isEnrolled = getEnrolledClasses().includes(cls.id);
    const syllabusHtml = (cls.syllabus || [])
        .map((item, idx) => `<li style="margin-bottom: 6px;"><strong>Modul ${idx + 1}:</strong> ${escapeHtml(item)}</li>`)
        .join('');

    Swal.fire({
        title: cls.title,
        html: `
            <div style="text-align: left; font-size: 0.92rem; color: #334155;">
                <p style="margin-bottom: 12px;">${escapeHtml(cls.description)}</p>
                <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 10px; padding: 12px 14px; margin-bottom: 14px;">
                    <div><strong>Mentor:</strong> ${escapeHtml(cls.mentor)}</div>
                    <div><strong>Format Belajar:</strong> ${escapeHtml(cls.format)}</div>
                    <div><strong>Durasi &amp; Level:</strong> ${escapeHtml(cls.duration)} (${escapeHtml(cls.level)})</div>
                </div>
                <div style="font-weight: 700; color: #0f172a; margin-bottom: 6px;">Ringkasan Silabus:</div>
                <ul style="padding-left: 18px; margin-bottom: 0;">${syllabusHtml}</ul>
            </div>
        `,
        showCancelButton: true,
        confirmButtonColor: isEnrolled ? '#10b981' : '#ea580c',
        cancelButtonColor: '#64748b',
        confirmButtonText: isEnrolled ? 'Sudah Terdaftar' : 'Daftar Kelas Ini (Demo)',
        cancelButtonText: 'Tutup'
    }).then(result => {
        if (result.isConfirmed && !isEnrolled) {
            saveEnrolledClass(cls.id);
            if (currentResultData) {
                renderRecommendedClasses(buildCompositeProfile(currentResultData.dominantKeys));
            }
            const participantName = currentResultData ? currentResultData.fullName : 'Mahasiswa';
            const participantEmail = currentResultData ? currentResultData.email : '-';
            Swal.fire({
                icon: 'success',
                title: 'Berhasil Memilih Kelas!',
                html: `Halo <strong>${escapeHtml(participantName)}</strong>, pendaftaran demo untuk kelas <strong>${escapeHtml(cls.title)}</strong> berhasil dicatat di browser (<code>localStorage</code>) untuk email <strong>${escapeHtml(participantEmail)}</strong>.`,
                confirmButtonColor: '#ea580c'
            });
        }
    });
}

// Ulangi Tes dari Awal
function retakeExam() {
    userAnswers = {};
    currentIndex = 0;
    isSubmitting = false;
    isTimeOutMode = false;
    examDeadline = Date.now() + (45 * 60 * 1000);

    document.getElementById('result-view').style.display = 'none';
    document.getElementById('exam-main-content').style.display = '';

    renderSidebar();
    renderQuestion(0);
    updateProgress();
    startTimer();
    syncSavedResultButton();
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Hapus Data 
function clearSavedResult() {
    Swal.fire({
        icon: 'question',
        title: 'Hapus Data Hasil Tes?',
        text: 'Nama, email, hasil tes, dan pilihan kelas akan dihapus.',
        showCancelButton: true,
        confirmButtonColor: '#ef4444',
        cancelButtonColor: '#64748b',
        confirmButtonText: 'Ya, Hapus',
        cancelButtonText: 'Batal'
    }).then(res => {
        if (res.isConfirmed) {
            localStorage.removeItem(STORAGE_KEY);
            localStorage.removeItem(ENROLLED_KEY);
            document.getElementById('input-fullname').value = '';
            document.getElementById('input-email').value = '';
            retakeExam();
            Swal.fire({
                icon: 'success',
                title: 'Data Dihapus',
                text: 'Data berhasil dibersihkan. Anda dapat memulai tes baru.',
                confirmButtonColor: '#ea580c',
                timer: 1800,
                showConfirmButton: false
            });
        }
    });
}

// Lock-Down & Anti-Gangguan (Prevent Leaving / Back Navigation)
function initLockdown() {
    history.pushState(null, document.title, location.href);
    window.addEventListener('popstate', function () {
        if (isSubmitting) return;
        history.pushState(null, document.title, location.href);
        Swal.fire({
            icon: 'warning',
            title: 'Ujian Sedang Berlangsung!',
            text: 'Anda tidak dapat kembali ke halaman sebelumnya. Silakan selesaikan ujian atau klik tombol Akhiri Ujian.',
            confirmButtonColor: '#ea580c',
        });
    });

    window.addEventListener('beforeunload', function (e) {
        if (!isSubmitting) {
            e.preventDefault();
            e.returnValue = 'Ujian sedang berlangsung! Apakah Anda yakin ingin meninggalkan halaman?';
            return e.returnValue;
        }
    });
}
