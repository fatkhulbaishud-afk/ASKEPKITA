(function () {
  const USER_STORAGE_KEY = "askepkita_user_profile";
  const data = window.ASKEPKITA_DATA || {
    dsTags: [],
    doTags: [],
    diagnoses: [],
    slkiOutcomes: [],
    sikiInterventions: []
  };

  const state = {
    currentStep: 1,
    selectedDiagnosisCode: data.diagnoses[0] ? data.diagnoses[0].code : null,
    selectedSlkiTitle: null,
    selectedSikiTitle: null
  };

  const onboardingPage = document.getElementById("onboardingPage");
  const mainApp = document.getElementById("mainApp");
  const onboardingForm = document.getElementById("onboardingForm");
  const greetingText = document.getElementById("greetingText");
  const userMetaText = document.getElementById("userMetaText");

  function getUserProfile() {
    try {
      return JSON.parse(localStorage.getItem(USER_STORAGE_KEY) || "null");
    } catch {
      return null;
    }
  }

  function renderProfile(profile) {
    if (!profile || !profile.nama) {
      onboardingPage.classList.remove("hidden");
      mainApp.classList.add("hidden");
      return;
    }

    onboardingPage.classList.add("hidden");
    mainApp.classList.remove("hidden");

    greetingText.textContent = `HAY ${profile.nama.toUpperCase()} YUK KERJAIN BARENG MASUKIN DATA PASIEN KAMU YAA!!!`;
    userMetaText.textContent = `Kelas: ${profile.kelas} • Kampus Asal: ${profile.kampus}`;
  }

  onboardingForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const profile = {
      nama: document.getElementById("inputNama").value.trim(),
      kelas: document.getElementById("inputKelas").value.trim(),
      kampus: document.getElementById("inputKampus").value.trim()
    };
    localStorage.setItem(USER_STORAGE_KEY, JSON.stringify(profile));
    renderProfile(profile);
  });

  document.getElementById("btnResetUser").addEventListener("click", function () {
    localStorage.removeItem(USER_STORAGE_KEY);
    renderProfile(null);
  });

  function appendTagToTextarea(textareaId, tagText) {
    const el = document.getElementById(textareaId);
    const current = el.value.trim();
    if (!current) {
      el.value = tagText;
    } else if (!current.toLowerCase().includes(tagText.toLowerCase())) {
      el.value = `${current}, ${tagText}`;
    }
  }

  function renderQuickTags() {
    const dsBox = document.getElementById("dsTagsContainer");
    const doBox = document.getElementById("doTagsContainer");

    dsBox.innerHTML = "";
    data.dsTags.forEach((tag) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = `+ ${tag}`;
      btn.className = "px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-700 border border-slate-200 text-xs cursor-pointer";
      btn.addEventListener("click", () => appendTagToTextarea("dsInput", tag));
      dsBox.appendChild(btn);
    });

    doBox.innerHTML = "";
    data.doTags.forEach((tag) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = `+ ${tag}`;
      btn.className = "px-2.5 py-1 rounded-lg bg-slate-100 hover:bg-teal-50 text-slate-700 hover:text-teal-700 border border-slate-200 text-xs cursor-pointer";
      btn.addEventListener("click", () => appendTagToTextarea("doInput", tag));
      doBox.appendChild(btn);
    });
  }

  function goToStep(stepNumber) {
    state.currentStep = stepNumber;

    document.querySelectorAll(".step-panel").forEach((panel) => {
      panel.classList.toggle("hidden", Number(panel.id.replace("step-", "")) !== stepNumber);
    });

    document.querySelectorAll(".step-btn").forEach((btn) => {
      const active = Number(btn.dataset.step) === stepNumber;
      btn.classList.toggle("border-teal-600", active);
      btn.classList.toggle("bg-teal-50", active);
      btn.classList.toggle("border-slate-200", !active);
      btn.classList.toggle("bg-white", !active);
    });

    if (stepNumber === 2) renderDiagnoses();
    if (stepNumber === 3) renderSlki();
    if (stepNumber === 4) renderSiki();
    if (stepNumber === 5) renderDocument();
  }

  function getMatchedDiagnoses() {
    const combinedText = `${document.getElementById("dsInput").value} ${document.getElementById("doInput").value}`.toLowerCase();

    return data.diagnoses
      .map((diag) => {
        const matchedKeywords = (diag.keywords || []).filter((kw) => combinedText.includes(kw.toLowerCase()));
        return {
          ...diag,
          score: matchedKeywords.length,
          matchedKeywords
        };
      })
      .sort((a, b) => b.score - a.score);
  }

  function renderDiagnoses() {
    const container = document.getElementById("diagnosisList");
    const ranked = getMatchedDiagnoses();

    if (!ranked.length) {
      container.innerHTML = `<div class="p-4 rounded-xl bg-slate-50 border text-sm text-slate-600">Belum ada data diagnosa di <code>data-sdki-slki-siki.js</code>.</div>`;
      return;
    }

    if (!state.selectedDiagnosisCode) {
      state.selectedDiagnosisCode = ranked[0].code;
    }

    container.innerHTML = ranked
      .map((item) => {
        const checked = state.selectedDiagnosisCode === item.code;
        return `
          <label class="block p-4 rounded-xl border ${checked ? "border-teal-600 bg-teal-50/50" : "border-slate-200 bg-white"} cursor-pointer">
            <div class="flex items-start gap-3">
              <input type="radio" name="selectedDiag" value="${item.code}" ${checked ? "checked" : ""} class="mt-1" />
              <div class="flex-1">
                <div class="font-bold text-slate-900">${item.code} — ${item.name}</div>
                <div class="text-xs text-teal-700 mt-1">Kecocokan kata kunci: ${item.score} (${item.matchedKeywords.join(", ") || "belum ada kecocokan langsung"})</div>
              </div>
            </div>
          </label>
        `;
      })
      .join("");

    container.querySelectorAll('input[name="selectedDiag"]').forEach((radio) => {
      radio.addEventListener("change", (e) => {
        state.selectedDiagnosisCode = e.target.value;
        state.selectedSlkiTitle = null;
        state.selectedSikiTitle = null;
        renderDiagnoses();
      });
    });
  }

  function renderSlki() {
    const container = document.getElementById("slkiList");
    const outcomes = data.slkiOutcomes.filter((o) => o.diagnosisCode === state.selectedDiagnosisCode);

    if (!outcomes.length) {
      container.innerHTML = `<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-800">Data SLKI untuk diagnosa <strong>${state.selectedDiagnosisCode || "-"}</strong> belum ditambahkan.</div>`;
      return;
    }

    if (!state.selectedSlkiTitle || !outcomes.some((o) => o.title === state.selectedSlkiTitle)) {
      state.selectedSlkiTitle = outcomes[0].title;
    }

    container.innerHTML = outcomes
      .map((item) => {
        const checked = state.selectedSlkiTitle === item.title;
        return `
          <label class="block p-4 rounded-xl border ${checked ? "border-teal-600 bg-teal-50/50" : "border-slate-200 bg-white"} cursor-pointer">
            <div class="flex items-start gap-3">
              <input type="radio" name="selectedSlki" value="${item.title}" ${checked ? "checked" : ""} class="mt-1" />
              <div>
                <div class="font-bold text-slate-900">${item.title}</div>
                <ul class="list-disc list-inside text-xs text-slate-600 mt-1 space-y-0.5">
                  ${(item.criteria || []).map((c) => `<li>${c}</li>`).join("")}
                </ul>
              </div>
            </div>
          </label>
        `;
      })
      .join("");

    container.querySelectorAll('input[name="selectedSlki"]').forEach((radio) => {
      radio.addEventListener("change", (e) => {
        state.selectedSlkiTitle = e.target.value;
        renderSlki();
      });
    });
  }

  function renderSiki() {
    const container = document.getElementById("sikiList");
    const interventions = data.sikiInterventions.filter((i) => i.diagnosisCode === state.selectedDiagnosisCode);

    if (!interventions.length) {
      container.innerHTML = `<div class="p-4 rounded-xl bg-amber-50 border border-amber-200 text-sm text-amber-800">Data SIKI untuk diagnosa <strong>${state.selectedDiagnosisCode || "-"}</strong> belum ditambahkan.</div>`;
      return;
    }

    if (!state.selectedSikiTitle || !interventions.some((i) => i.title === state.selectedSikiTitle)) {
      state.selectedSikiTitle = interventions[0].title;
    }

    container.innerHTML = interventions
      .map((item) => {
        const checked = state.selectedSikiTitle === item.title;
        return `
          <label class="block p-4 rounded-xl border ${checked ? "border-teal-600 bg-teal-50/50" : "border-slate-200 bg-white"} cursor-pointer">
            <div class="flex items-start gap-3">
              <input type="radio" name="selectedSiki" value="${item.title}" ${checked ? "checked" : ""} class="mt-1" />
              <div>
                <div class="font-bold text-slate-900">${item.title}</div>
                <ul class="list-disc list-inside text-xs text-slate-600 mt-1 space-y-0.5">
                  ${(item.actions || []).map((a) => `<li>${a}</li>`).join("")}
                </ul>
              </div>
            </div>
          </label>
        `;
      })
      .join("");

    container.querySelectorAll('input[name="selectedSiki"]').forEach((radio) => {
      radio.addEventListener("change", (e) => {
        state.selectedSikiTitle = e.target.value;
        renderSiki();
      });
    });
  }

  function renderDocument() {
    const profile = getUserProfile() || {};
    const diagObj = data.diagnoses.find((d) => d.code === state.selectedDiagnosisCode);
    const slkiObj = data.slkiOutcomes.find((o) => o.diagnosisCode === state.selectedDiagnosisCode && o.title === state.selectedSlkiTitle);
    const sikiObj = data.sikiInterventions.find((i) => i.diagnosisCode === state.selectedDiagnosisCode && i.title === state.selectedSikiTitle);

    const pName = document.getElementById("patientName").value.trim() || "-";
    const pRoom = document.getElementById("patientRoom").value.trim() || "-";
    const pDate = document.getElementById("assessmentDate").value || "-";
    const dsVal = document.getElementById("dsInput").value.trim() || "-";
    const doVal = document.getElementById("doInput").value.trim() || "-";

    document.getElementById("documentPreview").innerHTML = `
      <div class="border-b border-slate-200 pb-3">
        <div class="font-bold text-base text-slate-900">DOKUMEN ASUHAN KEPERAWATAN — ASKEPKITA</div>
        <div class="text-xs text-slate-600 mt-1">Penyusun: ${profile.nama || "-"} (${profile.kelas || "-"} • ${profile.kampus || "-"})</div>
      </div>

      <div class="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
        <div><strong>Pasien:</strong> ${pName}</div>
        <div><strong>Ruang:</strong> ${pRoom}</div>
        <div><strong>Tanggal:</strong> ${pDate}</div>
      </div>

      <div class="space-y-1 text-sm">
        <div><strong>Data Subjektif (DS):</strong> ${dsVal}</div>
        <div><strong>Data Objektif (DO):</strong> ${doVal}</div>
      </div>

      <div class="space-y-1 text-sm">
        <div><strong>Diagnosa SDKI:</strong> ${diagObj ? `${diagObj.code} — ${diagObj.name}` : "-"}</div>
        <div><strong>Luaran SLKI:</strong> ${slkiObj ? slkiObj.title : "-"}</div>
        <div><strong>Intervensi SIKI:</strong> ${sikiObj ? sikiObj.title : "-"}</div>
      </div>
    `;
  }

  document.getElementById("btnSampleDiare").addEventListener("click", function () {
    document.getElementById("patientName").value = "Tn. R (30 th)";
    document.getElementById("patientRoom").value = "Ruang Penyakit Dalam";
    document.getElementById("dsInput").value = "BAB cair lebih dari 4 kali sejak pagi, perut mules dan lemas";
    document.getElementById("doInput").value = "Feses cair, bising usus hiperaktif, turgor kulit menurun";
  });

  document.getElementById("btnGoStep2").addEventListener("click", () => goToStep(2));

  document.querySelectorAll(".step-btn").forEach((btn) => {
    btn.addEventListener("click", () => goToStep(Number(btn.dataset.step)));
  });

  document.querySelectorAll(".nav-link-btn").forEach((btn) => {
    btn.addEventListener("click", () => goToStep(Number(btn.dataset.goto)));
  });

  document.getElementById("btnPrintDoc").addEventListener("click", () => window.print());

  renderQuickTags();
  renderProfile(getUserProfile());
  goToStep(1);
})();
