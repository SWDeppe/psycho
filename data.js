const DATA_KEY = "psychoData"

function loadData() {
    try {
        return JSON.parse(localStorage.getItem(DATA_KEY)) || {}
    } catch {
        return {}
    }
}

function saveData(patch) {
    const data = loadData()
    Object.assign(data, patch)
    localStorage.setItem(DATA_KEY, JSON.stringify(data))
    console.log("psychoData", data)
    return data
}

function resetData() {
    localStorage.removeItem(DATA_KEY)
}

const CHOICE_LABELS = {
    phase2: { true: "a prefere l'image du defile", false: "a prefere l'autre image" },
    phase3: { true: "pense avoir vu l'image du defile", false: "pense avoir vu l'autre image" }
}

function buildReportText(data) {
    const lines = ["Resultats de l'experience", "=========================="]

    if (data.name) {
        lines.push("", `Participant : ${data.name}`)
    }

    if (data.phase1) {
        lines.push("", "Phase 1 - Amorcage subliminal")
        lines.push(`  Images cachees apercues (0 a 3) : ${data.phase1.awareness}`)
        lines.push(`  Temps de flash moyen : ${data.phase1.avgFlashMs.toFixed(2)} ms`)
    }

    for (const phase of ["phase2", "phase3"]) {
        if (!data[phase]) continue
        const { choices } = data[phase]
        lines.push("", phase === "phase2" ? "Phase 2 - Preference" : "Phase 3 - Reconnaissance forcee")
        choices.forEach((chose, i) => lines.push(`  Essai ${i + 1} : ${CHOICE_LABELS[phase][chose]}`))
        lines.push(`  Score : ${choices.filter(Boolean).length} / ${choices.length} en faveur de l'image du defile`)
    }

    return lines.join("\n")
}

function renderReport(container) {
    const data = loadData()
    container.innerHTML = `
        <pre id="report">${buildReportText(data)}</pre>
        <div class="scale">
            <button id="printBtn">Imprimer</button>
            <button id="emailBtn">Envoyer par email</button>
        </div>
        <p id="emailStatus"></p>
    `
    const btn = document.getElementById("emailBtn")
    const status = document.getElementById("emailStatus")
    document.getElementById("printBtn").addEventListener("click", () => window.print())
    btn.addEventListener("click", () => {
        btn.disabled = true
        status.textContent = "Envoi en cours..."
        sendReport(data)
            .then(() => { status.textContent = "Resultats envoyes." })
            .catch(err => {
                console.error(err)
                status.textContent = "Echec de l'envoi."
                btn.disabled = false
            })
    })
}

function sendReport(data) {
    return emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
        message: buildReportText(data)
    }, EMAILJS_CONFIG.publicKey)
}
