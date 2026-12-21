const strawberry = document.querySelector(".strawberry")
const fruit = strawberry.querySelector("img")
const berryCounter = document.querySelector(".counter")
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")

let berryCount = 0
let bounce
let heldBy = null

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

const buyBasket = document.querySelector("#buy-basket")
const buyFarm = document.querySelector("#buy-farm")
const baskets = document.querySelector("#baskets")
const farms = document.querySelector("#farms")
const basketPrice = 10
const farmPrice = 25
let basketCount = 0
let farmCount = 0

buyBasket.querySelector(".price span").textContent = basketPrice
buyFarm.querySelector(".price span").textContent = farmPrice

function updateBerries(amount) {
    berryCount += amount
    berryCounter.textContent = berryCount
    buyBasket.disabled = berryCount < basketPrice
    buyFarm.disabled = berryCount < farmPrice
}

strawberry.addEventListener("click", () => updateBerries(1 + basketCount))

buyBasket.addEventListener("click", () => {
    if (berryCount < basketPrice) return
    updateBerries(-basketPrice)
    basketCount += 1
    baskets.textContent = basketCount
})

buyFarm.addEventListener("click", () => {
    if (berryCount < farmPrice) return
    updateBerries(-farmPrice)
    farmCount += 1
    farms.textContent = farmCount
    if (farmCount === 1) {
        setInterval(() => updateBerries(farmCount), 1000)
    }
})
