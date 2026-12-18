const txt = document.getElementById("text")
const imL = document.getElementById("imLeft")
const imR = document.getElementById("imRight")

const images = [[4, 51], [8, 52], [11, 53], [14, 54]]

let res = []
let wait = 1
let i = 0
invert = false
imL.addEventListener("click", () => {
    res.push(!invert)
    wait = 0
    start()
})
imR.addEventListener("click", () => {
    res.push(invert)
    wait = 0
    start()
})
function start() {
    if (i == 0)
    {
        txt.remove()
        document.getElementById("imgsHolder").style.visibility = "visible"
    }
    if (i == 4)
    {
        end()
        return
    }

    if (Boolean(Math.round(Math.random())))
    {
        console.log(i[0])
        console.log(images)
        imL.src = "web/subli/image" + images[i][1] + ".webp"
        imR.src = "web/compar/image" + images[i][0] + ".webp"
        invert = false
    }
    else
    {
        imR.src = "web/subli/image" + images[i][1] + ".webp"
        imL.src = "web/compar/image" + images[i][0] + ".webp"
        invert = true
    }
    i += 1
}

function end()
{
    saveData({ phase2: { pairs: images, choices: res } })
    document.getElementById("imgsHolder").remove()
    document.getElementById("end").innerHTML = "<a href='phase3.html'>Allez a la phase 3 !</a>"
}