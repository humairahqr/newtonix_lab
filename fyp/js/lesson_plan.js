/* ========================================
   NEWTONIX LAB — LESSON PLAN INTERACTIONS
   ======================================== */

document.addEventListener("DOMContentLoaded", () => {
    const phases = [
        {
            title: "Set Induksi: Meramal dan meneroka",
            minutes: 5,
            description:
                "Pelajar memerhati demonstrasi dua kotak, satu kosong dan satu berisi buku, untuk meramalkan hubungan antara daya, jisim dan pecutan.",
            teacher:
                "Memberi salam, mengambil kehadiran, menunjukkan demonstrasi dua kotak dan mengemukakan soalan rangsangan tentang perbezaan gerakan kedua-dua kotak.",
            student:
                "Memerhati demonstrasi, memberikan ramalan dan menjelaskan mengapa objek yang lebih berat lebih sukar memecut apabila ditolak dengan daya yang hampir sama.",
            method: "Demonstrasi dan soal jawab",
            material: "Dua kotak dan buku",
            highlight: {
                label: "Soalan rangsangan",
                html:
                    '<p class="prompt">“Mengapakah kotak yang berisi buku lebih sukar memecut berbanding kotak kosong?”</p>'
            }
        },
        {
            title: "Pengenalan konsep: Memahami F = ma",
            minutes: 10,
            description:
                "Pelajar menghubungkan pengetahuan tentang momentum dengan konsep daya sebagai kadar perubahan momentum dan penerbitan rumus F = ma.",
            teacher:
                "Menggunakan slaid Canva untuk mengingatkan pelajar tentang p = mv, menerangkan F = (mv − mu)/t dan menunjukkan penerbitan F = ma apabila jisim malar. Guru turut memperkenalkan simulasi Newtonix Lab.",
            student:
                "Mendengar penerangan, mengenal pasti daya, jisim dan pecutan sebagai pemboleh ubah serta memerhatikan cara mengubah nilai daya dan jisim dalam simulasi.",
            method: "Penerangan berpandu",
            material: "Slaid Canva dan simulasi web",
            highlight: {
                label: "Penerbitan rumus",
                html:
                    '<div class="derive">' +
                    "<code>F = (mv − mu) / t</code><i>→</i>" +
                    "<code>F = m(v − u) / t</code><i>→</i>" +
                    "<code>F = ma</code></div>" +
                    '<p class="hint">Apabila jisim m malar dan a = (v − u) / t.</p>'
            },
            cta: { text: "Cuba simulasi →", href: "simulation.html" }
        },
        {
            title: "Misi P.O.E: Siasat Daya, Jejak Pecutan",
            minutes: 20,
            description:
                "Predict – Observe – Explain. Setiap kumpulan membuat ramalan, meneroka simulasi dan menerangkan hubungan antara daya, jisim dan pecutan berdasarkan data.",
            teacher:
                "Menerangkan tugasan kumpulan, mengedarkan peranti dan lembaran kerja P.O.E, memantau penerokaan simulasi serta membimbing pelajar apabila diperlukan.",
            student:
                "Membahagikan peranan dalam kumpulan, meramalkan perubahan pecutan, mengubah nilai daya dan jisim, merekod sekurang-kurangnya tiga set data serta membandingkan ramalan dengan hasil pemerhatian.",
            method: "Inkuiri dan P.O.E",
            material: "Simulasi Newtonix Lab dan lembaran kerja",
            highlight: {
                label: "Kitaran P.O.E",
                html:
                    '<ol class="poe">' +
                    "<li><b>Predict</b>Ramal perubahan pecutan</li>" +
                    "<li><b>Observe</b>Ubah daya dan jisim, rekod data</li>" +
                    "<li><b>Explain</b>Terangkan hubungan berdasarkan data</li>" +
                    "</ol>"
            },
            cta: { text: "Buka Makmal Simulasi →", href: "simulation.html" }
        },
        {
            title: "Cabaran Pecutan: Uji kefahaman",
            minutes: 15,
            description:
                "Pelajar membentangkan hasil penyiasatan dan menyelesaikan tiga soalan yang melibatkan pengiraan daya, jisim atau pecutan.",
            teacher:
                "Membimbing pembentangan kumpulan, mengedarkan Kad Cabaran Pecutan, membincangkan jawapan dan merekod pencapaian objektif pembelajaran.",
            student:
                "Membentangkan hasil analisis, memberikan maklum balas, menyelesaikan tiga soalan menggunakan rumus yang sesuai dan menyemak jawapan dengan skema.",
            method: "Pembentangan dan penyelesaian masalah",
            material: "Kad Cabaran Pecutan dan skema jawapan",
            highlight: {
                label: "Pilih rumus yang sesuai",
                html:
                    '<ul class="chips">' +
                    "<li><b>Cari daya</b>F = ma</li>" +
                    "<li><b>Cari jisim</b>m = F / a</li>" +
                    "<li><b>Cari pecutan</b>a = F / m</li>" +
                    "</ul>"
            }
        },
        {
            title: "Penutup: Rumusan dan refleksi",
            minutes: 10,
            description:
                "Pelajar merumuskan hubungan antara daya, jisim dan pecutan serta menghubungkan pembelajaran dengan situasi kehidupan sebenar.",
            teacher:
                "Merumuskan isi pelajaran, mengaitkan konsep dengan situasi kereta kosong dan kereta yang membawa muatan, membetulkan salah faham, meminta refleksi lisan dan memberikan latihan rumah.",
            student:
                "Menyatakan kesimpulan menggunakan F = ma, berkongsi refleksi tentang pembelajaran dan menerima lembaran kerja rumah untuk latihan pengukuhan.",
            method: "Rumusan dan refleksi",
            material: "Buku teks dan lembaran kerja rumah",
            highlight: {
                label: "Untuk difikirkan",
                html:
                    '<div class="compare">' +
                    "<div><b>Kereta kosong</b>Jisim kecil, pecutan lebih besar</div>" +
                    "<div><b>Kereta bermuatan</b>Jisim besar, pecutan lebih kecil</div>" +
                    "</div>" +
                    '<p class="hint">Dengan andaian daya enjin yang sama.</p>'
            }
        }
    ];

    const tabs = [...document.querySelectorAll(".phase-tab")];
    const segments = [...document.querySelectorAll(".timeline-seg")];

    const panel = document.getElementById("phase-panel");
    const badge = document.getElementById("phase-badge");
    const duration = document.getElementById("phase-duration");
    const title = document.getElementById("phase-title");
    const description = document.getElementById("phase-description");
    const teacher = document.getElementById("teacher-activity");
    const student = document.getElementById("student-activity");
    const method = document.getElementById("phase-method");
    const material = document.getElementById("phase-material");
    const position = document.getElementById("phase-position");
    const previousButton = document.getElementById("previous-phase");
    const nextButton = document.getElementById("next-phase");

    const highlightBox = document.getElementById("phase-highlight");
    const highlightLabel = document.getElementById("highlight-label");
    const highlightBody = document.getElementById("highlight-body");
    const ctaBox = document.getElementById("phase-cta");
    const ctaLink = document.getElementById("phase-cta-link");

    const timerBox = document.getElementById("phase-timer");
    const timerDisplay = document.getElementById("timer-display");
    const timerCaption = document.getElementById("timer-caption");
    const timerToggle = document.getElementById("timer-toggle");
    const timerReset = document.getElementById("timer-reset");

    let currentPhase = 0;

    /* ---------------------------------------------
       PEMASA FASA
       --------------------------------------------- */
    let remaining = 0;      // saat berbaki
    let endTime = 0;        // masa tamat (ms) semasa pemasa berjalan
    let timerId = null;

    function formatTime(totalSeconds) {
        const m = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
        const s = String(totalSeconds % 60).padStart(2, "0");
        return `${m}:${s}`;
    }

    function renderTimer() {
        timerDisplay.textContent = formatTime(remaining);
        timerBox.classList.toggle("timer-done", remaining === 0);
        timerCaption.textContent = remaining === 0 ? "Masa tamat" : "Pemasa fasa";
    }

    function stopTicking() {
        if (timerId !== null) {
            clearInterval(timerId);
            timerId = null;
        }
        timerToggle.textContent = "Mula";
    }

    function resetTimer() {
        stopTicking();
        remaining = phases[currentPhase].minutes * 60;
        renderTimer();
    }

    function startTimer() {
        if (remaining === 0) {
            remaining = phases[currentPhase].minutes * 60;
        }

        endTime = Date.now() + remaining * 1000;
        timerToggle.textContent = "Jeda";
        renderTimer();

        timerId = setInterval(() => {
            remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
            renderTimer();

            if (remaining === 0) {
                stopTicking();
            }
        }, 250);
    }

    timerToggle.addEventListener("click", () => {
        if (timerId !== null) {
            // Jeda: simpan baki masa
            remaining = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
            stopTicking();
            renderTimer();
        } else {
            startTimer();
        }
    });

    timerReset.addEventListener("click", resetTimer);

    /* ---------------------------------------------
       PAPARAN FASA
       --------------------------------------------- */
    function showPhase(index) {
        if (index < 0 || index >= phases.length) {
            return;
        }

        currentPhase = index;

        const phase = phases[currentPhase];

        badge.textContent = `Fasa ${String(index + 1).padStart(2, "0")}`;
        duration.textContent = `${phase.minutes} minit`;
        title.textContent = phase.title;
        description.textContent = phase.description;
        teacher.textContent = phase.teacher;
        student.textContent = phase.student;
        method.textContent = phase.method;
        material.textContent = phase.material;

        // Kotak sorotan (data statik dalam fail ini, selamat untuk innerHTML)
        if (phase.highlight) {
            highlightLabel.textContent = phase.highlight.label;
            highlightBody.innerHTML = phase.highlight.html;
            highlightBox.hidden = false;
        } else {
            highlightBox.hidden = true;
        }

        // Pautan ke simulasi (jika ada)
        if (phase.cta) {
            ctaLink.textContent = phase.cta.text;
            ctaLink.href = phase.cta.href;
            ctaBox.hidden = false;
        } else {
            ctaBox.hidden = true;
        }

        // Tab dan jalur masa
        tabs.forEach((tab, tabIndex) => {
            const isActive = tabIndex === currentPhase;

            tab.classList.toggle("active", isActive);
            tab.setAttribute("aria-selected", String(isActive));
            tab.setAttribute("tabindex", isActive ? "0" : "-1");
        });

        segments.forEach((seg, segIndex) => {
            const isActive = segIndex === currentPhase;

            seg.classList.toggle("active", isActive);
            seg.setAttribute("aria-pressed", String(isActive));
        });

        panel.setAttribute("aria-labelledby", `tab-${currentPhase}`);

        // Navigasi
        position.textContent =
            `${currentPhase + 1} daripada ${phases.length}`;

        previousButton.disabled = currentPhase === 0;
        nextButton.disabled = currentPhase === phases.length - 1;

        nextButton.textContent =
            currentPhase === phases.length - 1
                ? "Selesai ✓"
                : "Seterusnya →";

        // Pemasa ditetapkan semula untuk fasa baharu
        resetTimer();

        panel.animate(
            [
                { opacity: 0.65, transform: "translateY(5px)" },
                { opacity: 1, transform: "translateY(0)" }
            ],
            {
                duration: 220,
                easing: "ease-out"
            }
        );
    }

    // Klik pada tab fasa
    tabs.forEach((tab, index) => {
        tab.addEventListener("click", () => {
            showPhase(index);
        });

        tab.addEventListener("keydown", (event) => {
            let targetIndex = currentPhase;

            if (event.key === "ArrowDown" || event.key === "ArrowRight") {
                targetIndex = (currentPhase + 1) % phases.length;
            } else if (
                event.key === "ArrowUp" ||
                event.key === "ArrowLeft"
            ) {
                targetIndex =
                    (currentPhase - 1 + phases.length) % phases.length;
            } else if (event.key === "Home") {
                targetIndex = 0;
            } else if (event.key === "End") {
                targetIndex = phases.length - 1;
            } else {
                return;
            }

            event.preventDefault();
            showPhase(targetIndex);
            tabs[targetIndex].focus();
        });
    });

    // Klik pada jalur masa
    segments.forEach((seg, index) => {
        seg.addEventListener("click", () => {
            showPhase(index);
        });
    });

    previousButton.addEventListener("click", () => {
        showPhase(currentPhase - 1);
    });

    nextButton.addEventListener("click", () => {
        if (currentPhase < phases.length - 1) {
            showPhase(currentPhase + 1);
        }
    });

    // Kembali ke bahagian atas
    const backToTop = document.getElementById("back-to-top");

    if (backToTop) {
        backToTop.addEventListener("click", (event) => {
            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // Paparkan fasa pertama ketika halaman dibuka
    if (tabs.length && panel && previousButton && nextButton) {
        showPhase(0);
    }
});
