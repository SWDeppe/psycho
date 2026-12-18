const nameInput = document.getElementById("participantName")
const startBtn = document.getElementById("startBtn")

startBtn.addEventListener("click", () => {
    const name = nameInput.value.trim()
    if (!name) {
        nameInput.focus()
        return
    }
    resetData()
    saveData({ name })
    window.location.href = "phase1.html"
})
