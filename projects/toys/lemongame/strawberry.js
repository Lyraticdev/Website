const strawberry = document.querySelector(".strawberry")
const fruit = strawberry.querySelector("img")
const berryCounter = document.querySelector(".counter")
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

let berryCount = 0
let bounce
let heldBy = null
berryCounter.textContent = berryCount

const squish = "1.12 0.8"

function press(input) {
    if (heldBy !== null || reducedMotion.matches) return
    heldBy = input
    bounce?.cancel()
    bounce = fruit.animate([
        { scale: "1" },
        { scale: squish }
    ], { duration: 65, easing: "ease-out", fill: "forwards" })
}

function release(input) {
    if (heldBy !== input) return
    heldBy = null
    bounce.cancel()
    if (reducedMotion.matches) return

    bounce = fruit.animate([
        { scale: squish },
        { scale: "0.94 1.1", offset: 0.38 },
        { scale: "1.03 0.97", offset: 0.7 },
        { scale: "1" }
    ], { duration: 275, easing: "ease-out" })
}

strawberry.addEventListener("pointerdown", event => {
    if (event.button === 0) press(event.pointerId)
})

window.addEventListener("pointerup", event => release(event.pointerId))
window.addEventListener("pointercancel", event => release(event.pointerId))
window.addEventListener("blur", () => {
    if (heldBy !== null) release(heldBy)
})

strawberry.addEventListener("keydown", event => {
    if (event.key === " " || event.key === "Enter") press(event.key)
})
strawberry.addEventListener("keyup", event => release(event.key))
strawberry.addEventListener("blur", () => {
    if (typeof heldBy === "string") release(heldBy)
})

strawberry.addEventListener("click", () => {
    berryCount += 1
    berryCounter.textContent = berryCount


})
