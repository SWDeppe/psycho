const img = document.getElementById("base")
const di = document.getElementById("Question")
const start = document.getElementById("start")

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

let times = 0
for (let y = 0; y < 20; y++)
{

    let which = Math.round(4 * Math.random())
    console.log(which)
}
start.addEventListener('click', async () => {
    start.remove()
    count = 1
    for (let y = 0; y < 20; y++)
    {
        for (let i = 1; i < 4; i++) {
            count++;
            if (count >= 50)
                break
            if (count == 4 || count == 8 || count == 11 || count == 14)
                continue
            img.src = `web/image` + count + ".webp"       
            await sleep(500)
        }
        let which = Math.round(3 * Math.random())
        img.src = `web/subli/image` + (51 + which) + ".webp"
        const start = new Date();
        await sleep(7)
        const fin = new Date();
        console.log(fin.getTime() - start.getTime())
        times += fin.getTime() - start.getTime()
    }
    img.src = `web/image50.webp`
    avg = times / 4
    img.remove()
    di.innerHTML = `
    <p>Avez-vous apercu des images cachees/flashees pendant le defile ?"
    (echelle de 0 a 3)</p>
    <div class="scale">
        <button>0</button>
        <button>1</button>
        <button>2</button>
        <button>3</button>
    </div>
    `
    di.querySelectorAll("button").forEach(btn => {
        btn.addEventListener("click", () => {
            saveData({ phase1: { awareness: Number(btn.textContent), avgFlashMs: avg } })
            di.innerHTML = `<p>Merci. <a href="phase2.html">Continuer vers la phase 2</a></p>`
        })
    })
})

// img.src = 'gourde.avif';

