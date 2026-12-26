// actually producers, renamed from upgrades after upgrade (upgrade2 in code) implementation! and im lazy
const upgrades = [
    {
        id: "basket", name: "Picking basket", plural: "baskets", basePrice: 10, perSecond: 0.4,
        lore: "You just really like strawberries...",
        note: "One basket has requested a little blanket so the strawberries can nap."
    },
    {
        id: "farm", name: "Strawberry farm", plural: "farms", basePrice: 100, perSecond: 8,
        lore: "Your neighbours are concerned about your strawberry consumption.",
        note: "The scarecrow has been promoted to middle management. The crows still sit on him."
    },
    {
        id: "Bee", name: "Bee", plural: "bees", basePrice: 1200, perSecond: 60,
        requires: { id: "farm", count: 6 }, lore: "The bees no longer require sleep.",
        note: "Bob has been on mute for the entire swarm meeting."
    },
    {
        id: "greenhouse", name: "Greenhouse", plural: "greenhouses", basePrice: 16000, perSecond: 500,
        requires: { id: "Bee", count: 6 },
        lore: "Strawberries are growing outside their natural season.",
        note: "Someone drew a tiny face in the condensation. It keeps coming back."
    },
    {
        id: "verticalfarm", name: "Vertical Farm", plural: "vertical farms", basePrice: 180000, perSecond: 3500,
        requires: { id: "greenhouse", count: 6 },
        lore: "When you run out of land, simply invent more land above it.",
        note: "The top floor berries have started charging the others for sunlight."
    },
    {
        id: "berrylaboratory", name: "Berry Laboratory", plural: "berry laboratories", basePrice: 2500000, perSecond: 28000,
        requires: { id: "verticalfarm", count: 6 },
        lore: "Scientists have successfully removed the waiting part of growing strawberries.",
        note: "The control group was delicious. We will need another control group."
    },
    {
        id: "factory", name: "Strawberry Factory", plural: "strawberry factories", basePrice: 30000000, perSecond: 210000,
        requires: { id: "berrylaboratory", count: 6 },
        lore: "The strawberries are now manufactured rather than grown.",
        note: "Days since the last jam incident: 0."
    },
    {
        id: "massembler", name: "Molecular Assembler", plural: "molecular assemblers", basePrice: 450000000, perSecond: 1800000,
        requires: { id: "factory", count: 6 },
        lore: "The ME system is exclusively used for strawberries.",
        note: "9 strawberries gives strawberry? What a scam."
    },

]

// Reach the milestone and own one of each producer used by the upgrade.
// scaling adds "by" per source owned to each click or each target producer.
// Example: scaling: { target: "farm", source: "Bee", by: 0.5 }
// Multipliers -> whole percentages applied after boosts (150 means ×1.5).
const upgrade2 = [
    {
        id: "sprinkler1", name: "Sprinkler", basePrice: 2500, boost: "farm", boostBy: 6,
        icon: "sprinkler1",
        scaling: { target: "basket", source: "farm", by: 0.5 },
        milestone: 1250, lore: "Turns out watering your own crops helps!"
    },
    {
        id: "widerBasket", name: "Basket²", basePrice: 100, boost: "basket", boostBy: 0.4,
        milestone: 50,
        lore: "After extensive research, we've discovered that wider baskets can hold more strawberries."
    },
    {
        id: "clickupgrade", name: "Clicker", basePrice: 400, perClick: 1,
        milestone: 200,
        lore: "Technical advances allow double clicks!"
    },
    {
        id: "basketClicker", name: "Helping Handles", basePrice: 1200, icon: "clickupgrade",
        scaling: { target: "clicks", source: "basket", by: 0.2 },
        milestone: 600,
        lore: "Somehow, you've learned to carry all the baskets at once."
    },
    {
        id: "beeUpgrade1", name: "Specialised Pollination", basePrice: 35000, icon: "Bee",
        boosts: { farm: 1, Bee: 8 },
        scaling: { target: "farm", source: "Bee", by: 0.8 },
        milestone: 17500,
        lore: "Bees can pollinate other flowers too, you know?"
    },
    {
        id: "beeUpgrade2", name: "Hive Mind", basePrice: 100000, icon: "hivem",
        boosts: { Bee: 30 },
        scaling: { target: "Bee", source: "verticalfarm", by: 15 },
        milestone: 50000,
        lore: "Does bob know she's incharge?"
    },
    {
        id: "rooftopgardens", name: "Rooftop Gardens", basePrice: 3000000,
        multipliers: { farm: 200, verticalfarm: 125 },
        milestone: 1500000,
        lore: "A farm on a farm."
    },
    {
        id: "greenvert", name: "Vertical Greenhouses", basePrice: 250000,
        scaling: { target: "greenhouse", source: "verticalfarm", by: 100 },
        milestone: 125000,
        lore: "Greenhouses make for great skyscrapers."
    },
    {
        id: "artificialsunlight",
        name: "Artificial Sunlight",
        icon: "farm",
        basePrice: 80000,
        multipliers: { greenhouse: 150 },
        milestone: 40000,
        lore: "The sun has been made redundant."
    },
    {
        id: "pollenexpress",
        name: "Pollen Express",
        icon: "Bee",
        basePrice: 450000,
        scaling: { target: "Bee", source: "greenhouse", by: 10 },
        milestone: 225000,
        lore: "Bob has requested a dedicated railway network."
    },
    {
        id: "peerreview",
        name: "Peer Review",
        icon: "Strawberry",
        basePrice: 8000000,
        multipliers: { berrylaboratory: 200 },
        milestone: 4000000,
        lore: "Scientists confirm that strawberries are indeed strawberries."
    },
    {
        id: "geneticoptimisation",
        name: "Genetic Optimisation",
        icon: "geneticimp",
        basePrice: 18000000,
        scaling: {
            target: "verticalfarm",
            source: "berrylaboratory",
            by: 400
        },
        milestone: 9000000,
        lore: "The strawberries are beginning to optimise themselves."
    },
    {
        id: "industrialfunding",
        name: "Industrial Funding",
        basePrice: 180000000,
        scaling: {
            target: "berrylaboratory",
            source: "factory",
            by: 4000
        },
        milestone: 90000000,
        lore: "The scientists can finally afford another control group."
    },
]

for (const item of upgrade2) {
    item.boosts ??= item.boost ? { [item.boost]: item.boostBy } : {}
    const producers = new Set([...Object.keys(item.boosts), ...Object.keys(item.multipliers ?? {})])
    if (item.scaling) {
        producers.add(item.scaling.source)
        if (item.scaling.target !== "clicks") producers.add(item.scaling.target)
    }
    item.requires = Array.from(producers, id => ({ id, count: 1 }))
}

const priceGrowthPercent = 15n
const basketSpots = [
    { x: 13, y: 64, tilt: -9 },
    { x: 70, y: 73, tilt: 6 },
    { x: 42, y: 86, tilt: -3 },
    { x: 27, y: 56, tilt: 10 },
    { x: 88, y: 86, tilt: -6 }
]
const beeNames = ["Bob", "Lyra", "Jack", "Arcaeste", "Jason"]
const maxLaneIcons = 24
const maxPicksPerSecond = 24
const pickIntervalMs = 1000 / maxPicksPerSecond

const game = {
    version: "1.1.0",
    datesaved: Date.now(),
    berries: 0n,
    peakBerries: 0n,
    owned: Object.fromEntries([...upgrades, ...upgrade2].map(item => [item.id, 0])),
    produced: Object.fromEntries(upgrades.map(item => [item.id, 0n])),
    trackedSince: {},
    toJSON() {
        const produced = Object.fromEntries(upgrades.map(({ id }) => [id, this.produced[id].toString()]))
        return { ...this, berries: this.berries.toString(), peakBerries: this.peakBerries.toString(), produced }
    }
}

const SCALE = 100n
function toUnits(amount) {
    return BigInt(Math.round(amount * Number(SCALE)))
}

const strawberry = document.querySelector(".strawberry")
const fruit = strawberry.querySelector("img")
const berryCounter = document.querySelector(".counter")
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
//bigg scary number becomes small cute numbers!
const suffixes = ["",  "", "M", "B", "T", "Qa", "Qi", "Sx", "Sp", "Oc", "No", "Dc"]

function formatNumber(n) {
    const value = typeof n === "number" ? BigInt(Math.floor(n)) : BigInt(n)
    if (value < 0n) return "-" + formatNumber(-value)
    const digits = value.toString()
    if (digits.length <= 6) return value.toLocaleString("en-US")

    const tier = Math.floor((digits.length - 1) / 3)
    const scientific = tier >= suffixes.length
    const wholeDigits = scientific ? 1 : digits.length - 3 * tier

    const leading = Number(digits.slice(0, wholeDigits + 3))
    const scaled = Math.round(leading / 10) / 100
    if (scientific) {
        if (scaled === 10) return `1.00e+${digits.length}`
        return `${scaled.toFixed(2)}e+${digits.length - 1}`
    }
    if (scaled === 1000) return suffixes[tier + 1] ? "1" + suffixes[tier + 1] : `1.00e+${digits.length}`
    return scaled + suffixes[tier]
}

function formatUnits(amount) {
    const whole = amount / SCALE
    const fraction = amount % SCALE

    if (fraction === 0n || whole >= 1000000n)
        return formatNumber(whole)

    return `${formatNumber(whole)}.${fraction
        .toString()
        .padStart(2, "0")
        .replace(/0+$/, "")}`
}

let nextPickAt = 0
let harvestTimer
let bounce
let heldBy = null

const squish = "1.12 0.8"


function saveGame() {
    if (isWiping) return
    game.datesaved = Date.now()
    localStorage.setItem("save", JSON.stringify(game))
}

function loadGame() {
    const save = localStorage.getItem("save")

    if (!save) return

    try {
        const data = JSON.parse(save)

        game.datesaved = data.datesaved
        game.berries = BigInt(data.berries)
        game.peakBerries = BigInt(data.peakBerries ?? data.berries)

        Object.assign(game.owned, data.owned)
        Object.assign(game.trackedSince, data.trackedSince)
        for (const { id } of upgrades) {
            if (data.produced?.[id] != null) game.produced[id] = BigInt(data.produced[id])
            else if (game.owned[id]) game.trackedSince[id] = Date.now()
        }

    } catch (error) {
        console.error("Failed to load save:", error)
    }
}

loadGame()
window.addEventListener("pagehide", saveGame)
document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") {
        saveGame()
    }
})
setInterval(saveGame, 10000)

let isWiping = false
function wipeSave() {
    isWiping = true
    localStorage.removeItem("save")
    window.location.reload()
}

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

const shop = document.querySelector(".shop")
const tiles = document.querySelector(".tiles")
const baskets = document.querySelector(".baskets")
const swarm = document.querySelector(".swarm")
const inventory = document.querySelector(".inventory")
const owned = document.querySelector(".owned")
const rowTemplate = document.querySelector("#producer-row")
const report = document.querySelector(".report")
const producedCounter = report.querySelector(".produced")
const upgradeTemplate = document.querySelector("#upgrade")

const buttons = {}
const prices = {}
let perSecond = 0n

function isUnlocked(item) {
    if (item.milestone != null && game.peakBerries < toUnits(item.milestone)) return false
    if (!item.requires) return true
    const requirements = Array.isArray(item.requires) ? item.requires : [item.requires]
    return requirements.every(({ id, count }) => game.owned[id] >= count)
}

function price(item) {
    // Apply growth as exact, then round once to nearest berry.
    const count = BigInt(game.owned[item.id])
    const numerator = BigInt(item.basePrice) * (100n + priceGrowthPercent) ** count
    const denominator = 100n ** count
    return (numerator + denominator / 2n) / denominator
}

function scaledBonus({ source, by }) {
    return toUnits(by) * BigInt(game.owned[source])
}

function rate(item) {
    let amount = toUnits(item.perSecond)
    for (const upgrade of upgrade2) {
        if (!game.owned[upgrade.id]) continue
        const bonus = upgrade.boosts[item.id]
        if (bonus) amount += toUnits(bonus)
        if (upgrade.scaling?.target === item.id) amount += scaledBonus(upgrade.scaling)
    }
    for (const upgrade of upgrade2) {
        if (!game.owned[upgrade.id]) continue
        const percent = upgrade.multipliers?.[item.id]
        if (percent) amount = amount * BigInt(percent) / 100n
    }
    return amount
}

function production(item) {
    return BigInt(game.owned[item.id]) * rate(item)
}

function berriesPerSecond() {
    return upgrades.reduce((total, item) => total + production(item), 0n)
}

function berriesPerClick() {
    let amount = SCALE
    for (const item of upgrade2) {
        if (!game.owned[item.id]) continue
        if (item.perClick) amount += toUnits(item.perClick)
        if (item.scaling?.target === "clicks") amount += scaledBonus(item.scaling)
    }
    return amount
}

function updateBerries(amount) {
    game.berries = BigInt(game.berries) + BigInt(amount)
    if (game.berries > game.peakBerries) game.peakBerries = game.berries
    berryCounter.textContent = formatNumber((game.berries / SCALE).toString())
    berryCounter.title = formatUnits(game.berries)
    for (const item of upgrades) {
        const button = buttons[item.id]
        button.disabled = button.hidden || game.berries < prices[item.id]
    }
    for (const item of upgrade2) {
        const button = buttons[item.id]
        const hidden = Boolean(game.owned[item.id]) || !isUnlocked(item)
        if (button.hidden !== hidden) button.hidden = hidden
        const available = !button.hidden && game.berries >= prices[item.id]
        if (button.ariaDisabled !== String(!available)) {
            button.ariaDisabled = String(!available)
            if (touchPreview === button) showDetails(button)
        }
    }
    if (inspected) updateAffordability(inspected)
}

const sunSpin = document.querySelector(".sunburst").animate([
    { transform: "rotate(0deg)" },
    { transform: "rotate(360deg)" }
], { duration: 60000, iterations: Infinity })
if (reducedMotion.matches) sunSpin.pause()

let spinFrame
function boostSunburst(now) {
    if (reducedMotion.matches) return
    const boost = Math.min(11, sunSpin.playbackRate - 1 + 2.5)
    cancelAnimationFrame(spinFrame)
    function slowDown(time) {
        const remaining = Math.max(0, 1 - (time - now) / 1600)
        sunSpin.playbackRate = 1 + boost * remaining ** 2
        if (remaining > 0) spinFrame = requestAnimationFrame(slowDown)
    }
    slowDown(now)
}

function bounceBasket() {
    if (reducedMotion.matches || !baskets.childElementCount) return
    const basket = baskets.children[Math.floor(Math.random() * baskets.childElementCount)]
    basket.getAnimations().forEach(animation => animation.cancel())
    basket.animate([
        { transform: "translateY(0)", scale: "1" },
        { transform: "translateY(4%)", scale: "1.08 0.9", offset: 0.12, easing: "ease-out" },
        { transform: "translateY(-26%)", scale: "0.97 1.04", offset: 0.48, easing: "ease-in" },
        { transform: "translateY(3%)", scale: "1.06 0.92", offset: 0.84 },
        { transform: "translateY(0)", scale: "1" }
    ], { duration: 380 })
}

strawberry.addEventListener("click", () => {
    const now = performance.now()
    if (now < nextPickAt) return
    nextPickAt = now + pickIntervalMs

    updateBerries(berriesPerClick())
    boostSunburst(now)
    bounceBasket()
})

function flyBee(bee) {
    const radiusX = 30 + Math.random() * 10
    const radiusY = 26 + Math.random() * 14
    const direction = Math.random() < 0.5 ? 1 : -1
    const dips = 2 + Math.floor(Math.random() * 4)
    const phase = Math.random() * 2 * Math.PI
    const start = swarm.childElementCount * Math.PI * (3 - Math.sqrt(5))

    const path = Array.from({ length: 65 }, (_, step) => {
        const time = direction * step * 2 * Math.PI / 64
        const angle = start + time + 0.28 * Math.sin(2 * time) * Math.cos(phase)
        const x = radiusX * Math.cos(angle)
        const y = radiusY * Math.sin(angle) + 6 * Math.sin(dips * angle + phase)
        const tilt = direction * 24 * Math.cos(angle) + 10 * Math.cos(dips * angle + phase)
        const facing = direction * Math.sin(angle) > 0 ? -1 : 1
        return { transform: `translate(${x}cqw, ${y}cqh) scaleX(${facing}) rotate(${tilt}deg)` }
    })
    const duration = 6500 + Math.random() * 5000
    bee.flight = bee.animate(path, { duration, iterations: Infinity })
    if (reducedMotion.matches) bee.flight.pause()
}

let orbit = null

reducedMotion.addEventListener("change", () => {
    if (reducedMotion.matches) sunSpin.pause()
    else sunSpin.play()
    orbit?.cancel()
    for (const bee of swarm.children) {
        if (reducedMotion.matches) bee.flight.pause()
        else bee.flight.play()
    }
})

function circleCursor(bee, x, y) {
    if (reducedMotion.matches || orbit || Math.random() >= 0.35) return

    const bounds = swarm.getBoundingClientRect()
    const centerX = x - bounds.left - bounds.width / 2
    const centerY = y - bounds.top - bounds.height / 2
    const radius = Math.min(60, bounds.width * 0.12, bounds.height * 0.18)
    const direction = Math.random() < 0.5 ? 1 : -1

    const loop = Array.from({ length: 33 }, (_, step) => {
        const t = step / 32
        const angle = direction * t * 2 * Math.PI
        const dx = centerX + radius * Math.cos(angle)
        const dy = centerY + radius * Math.sin(angle)
        const facing = t < 0.5 ? -1 : 1
        const tilt = direction * 25 * Math.cos(angle)
        return {
            offset: 0.12 + 0.65 * t,
            transform: `translate(${dx}px, ${dy}px) scaleX(${facing}) rotate(${tilt}deg)`
        }
    })
    orbit = bee.animate(loop, { duration: 2400 })
    orbit.onfinish = orbit.oncancel = () => { orbit = null }
}

function createIcon(item, alt = item.name) {
    const icon = buttons[item.id].querySelector("img").cloneNode()
    icon.alt = alt
    return icon
}

function addBasket(item) {
    const spot = basketSpots[baskets.childElementCount]
    const basket = createIcon(item)
    basket.style.left = `${spot.x}%`
    basket.style.top = `${spot.y}%`
    basket.style.rotate = `${spot.tilt}deg`
    baskets.append(basket)
}

function addBee(item) {
    const bee = createIcon(item, beeNames[swarm.childElementCount])
    swarm.append(bee)
    flyBee(bee)
}

function addPlot(item, lane) {
    const plot = document.createElement("span")
    plot.className = item.id
    plot.style.setProperty("--size", 0.72 + Math.random() * 0.28)
    plot.style.setProperty("--offset", `${Math.random() * 32 - 16}%`)
    plot.style.setProperty("--gap", Math.random() * 0.25 - 0.1)
    if (item.id === "greenhouse") {
        plot.style.setProperty("--fog-cycle", `${12 + Math.random() * 10}s`)
        plot.style.setProperty("--fog-delay", `${Math.random() * 8}s`)
    }
    plot.append(createIcon(item))
    lane.append(plot)
}

function createRow(item) {
    const row = rowTemplate.content.firstElementChild.cloneNode(true)
    row.id = `row-${item.id}`
    row.querySelector(".name").textContent = item.name
    const lane = row.querySelector(".lane")
    // Baskets and bees already have a home around the big strawberry.
    if (item.id === "basket" || item.id === "Bee") {
        lane.replaceWith(createIcon(item, ""))
    } else {
        lane.id = `lane-${item.id}`
        lane.setAttribute("aria-hidden", "true")
        row.addEventListener("keydown", event => {
            if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return
            event.preventDefault()
            lane.scrollLeft += (event.key === "ArrowLeft" ? -1 : 1) * lane.clientWidth / 2
        })
    }
    row.addEventListener("click", () => showReport(item))
    owned.append(row)
    return row
}

function renderObjects(item) {
    const count = game.owned[item.id]
    let row = owned.querySelector(`#row-${item.id}`)
    if (!count) {
        row?.remove()
        return
    }
    row ??= createRow(item)
    row.querySelector(".quantity").textContent = formatNumber(count)
    let target, limit, add
    if (item.id === "basket") {
        target = baskets
        limit = basketSpots.length
        add = addBasket
    } else if (item.id === "Bee") {
        target = swarm
        limit = beeNames.length
        add = addBee
    } else {
        target = row.querySelector(".lane")
        target.classList.toggle("grouped", count >= 6)
        limit = maxLaneIcons
        add = addPlot
    }
    const visible = Math.min(limit, count)
    while (target.childElementCount > visible) target.lastElementChild.remove()
    while (target.childElementCount < visible) add(item, target)
}

const ticksPerSecond = 10n
let remainder = 0n

function harvest() {
    // Keep tally in tenths of unit.
    for (const item of upgrades) {
        if (!game.owned[item.id]) continue
        const amount = production(item)
        game.produced[item.id] += amount
        remainder += amount
    }
    updateBerries(remainder / ticksPerSecond)
    remainder %= ticksPerSecond
    if (report.open) updateProduced()
}

function updateProduced() {
    producedCounter.textContent = formatUnits(game.produced[report.dataset.producer] / ticksPerSecond)
}

function showReport(item) {
    hideDetails()
    const { id } = item
    const count = BigInt(game.owned[id])
    const base = toUnits(item.perSecond)
    const boosted = rate(item)
    const total = boosted * count
    const all = berriesPerSecond()
    const share = (total * 1000n + all / 2n) / all
    report.dataset.producer = id
    report.querySelector(".report-heading img").src = buttons[id].querySelector("img").src
    report.querySelector("h2").textContent = item.name
    report.querySelector(".report-count").textContent = `${formatNumber(count)} owned`
    updateProduced()
    report.querySelector(".tracking").textContent = game.trackedSince[id]
        ? `Strawberries since ${new Date(game.trackedSince[id]).toLocaleDateString()}`
        : "Lifetime strawberries"
    report.querySelector(".base").textContent = formatUnits(base)
    report.querySelector(".boosted").textContent = formatUnits(boosted)
    report.querySelector(".base-total").textContent = formatUnits(base * count)
    report.querySelector(".boosted-total").textContent = formatUnits(total)
    report.querySelector(".share").textContent =
        `${share === 0n ? "<0.1" : Number(share) / 10}% of automatic production`

    const list = report.querySelector("ul")
    list.replaceChildren()
    for (const upgrade of upgrade2) {
        if (!game.owned[upgrade.id]) continue
        const effects = []
        const bonus = upgrade.boosts[id]
        if (bonus) effects.push(`+${formatUnits(toUnits(bonus) * count)}/s`)
        const { scaling } = upgrade
        if (scaling?.target === id) effects.push(`+${formatUnits(scaledBonus(scaling) * count)}/s`)
        if (scaling?.target === "clicks" && scaling.source === id) {
            effects.push(`+${formatUnits(scaledBonus(scaling))}/click`)
        }
        const percent = upgrade.multipliers?.[id]
        if (percent) effects.push(`×${percent / 100}`)
        if (!effects.length) continue
        const entry = document.createElement("li")
        const effect = document.createElement("strong")
        effect.textContent = effects.join(", ")
        entry.append(createIcon(upgrade, ""), upgrade.name, effect)
        list.append(entry)
    }
    if (!list.childElementCount) {
        const empty = document.createElement("li")
        empty.textContent = "None yet"
        list.append(empty)
    }
    report.querySelector(".field-note").textContent = item.note
    report.showModal()
    report.scrollTop = 0
}

const changelogDialog = document.querySelector(".changelog")
const changelogButton = document.querySelector(".show-changelog")
changelogButton.textContent = `What's new · v${GAME_VERSION}`
changelogButton.addEventListener("click", showChangelog)

for (const dialog of [report, changelogDialog]) {
    dialog.querySelector("button").addEventListener("click", () => dialog.close())
    dialog.addEventListener("click", event => {
        if (event.target === dialog) dialog.close()
    })
}

function showChangelog() {
    hideDetails()
    const body = changelogDialog.querySelector(".report-body")
    body.replaceChildren()
    for (const { version, title, changes } of changelog) {
        const heading = document.createElement("h3")
        heading.textContent = `v${version} · ${title}`
        const list = document.createElement("ul")
        for (const change of changes) {
            const entry = document.createElement("li")
            entry.textContent = change
            list.append(entry)
        }
        body.append(heading, list)
    }
    changelogDialog.showModal()
    changelogDialog.scrollTop = 0
    localStorage.setItem("lastSeenVersion", GAME_VERSION)
}

function upgradeDetails(item) {
    const title = `${item.name} · ${formatNumber(item.basePrice)} Strawberries`
    const effects = []
    const descriptions = []
    for (const [id, amount] of Object.entries(item.boosts)) {
        const producer = upgrades.find(entry => entry.id === id)
        const bonus = formatUnits(toUnits(amount))
        const boost = `Boosts ${producer.plural ?? producer.name} by ${bonus}`
        effects.push(`${boost} SPS`)
        descriptions.push(`${boost} ${amount === 1 ? "strawberry" : "strawberries"} per second.`)
    }
    for (const [id, percent] of Object.entries(item.multipliers ?? {})) {
        const producer = upgrades.find(entry => entry.id === id)
        const name = producer.plural ?? producer.name
        effects.push(`×${percent / 100} SPS for ${name}`)
        descriptions.push(`Multiplies production from ${name} by ${percent / 100}.`)
    }
    if (item.perClick) {
        const effect = `Increase clicks by ${formatUnits(toUnits(item.perClick))}`
        effects.push(effect)
        descriptions.push(effect)
    }
    if (item.scaling) {
        const { source, target, by } = item.scaling
        const sourceName = upgrades.find(entry => entry.id === source).name.toLowerCase()
        const targetName = target === "clicks" ? "click" : upgrades.find(entry => entry.id === target).name.toLowerCase()
        const unit = target === "clicks" ? "" : " SPS"
        const current = formatUnits(scaledBonus(item.scaling))
        const effect = `Each ${targetName} gains ${formatUnits(toUnits(by))}${unit} per ${sourceName} (currently +${current}${unit}).`
        effects.push(effect)
        descriptions.push(effect)
    }
    return { title, effect: effects.join("\n"), description: descriptions.join(" ") }
}

function renderGame() {
    for (const item of upgrades) {
        const button = buttons[item.id]
        button.hidden = !isUnlocked(item)
        prices[item.id] = price(item) * SCALE
        button.querySelector(".price span").textContent = formatUnits(prices[item.id])
        button.querySelector(".quantity").textContent = formatNumber(game.owned[item.id])
        button.querySelector("small").textContent = `+${formatUnits(rate(item))} per second`
        renderObjects(item)
    }
    for (const item of upgrade2) {
        if (game.owned[item.id]) continue
        const { title, description } = upgradeDetails(item)
        buttons[item.id].setAttribute("aria-label", `${title}. ${description}`)
    }
    perSecond = berriesPerSecond()
    document.querySelector(".persec").textContent = `${formatUnits(perSecond)} Strawberries per second`
    inventory.hidden = !owned.childElementCount
    updateBerries(0n)
    if (inspected?.hidden) hideDetails()
    else if (inspected) showDetails(inspected)
    if (!harvestTimer && perSecond) {
        harvestTimer = setInterval(harvest, 1000 / Number(ticksPerSecond))
    }
}

function buyUpgrade(item) {
    const oneTime = upgrade2.includes(item)
    if (oneTime && game.owned[item.id]) return
    const cost = prices[item.id]
    if (!isUnlocked(item) || game.berries < cost) return
    game.berries = BigInt(game.berries) - cost
    game.owned[item.id] += 1
    renderGame()
}

for (const item of upgrades) {
    const button = upgradeTemplate.content.querySelector(".buy").cloneNode(true)
    button.id = `buy-${item.id}`
    button.dataset.upgrade = item.id
    button.querySelector("img").src = `assets/${item.icon ?? item.id}.svg`
    button.querySelector(".name").textContent = item.name
    buttons[item.id] = button
    button.addEventListener("click", () => buyUpgrade(item))
    shop.append(button)
}

let touchPreview = null
for (const item of [...upgrade2].sort((a, b) => a.milestone - b.milestone)) {
    prices[item.id] = toUnits(item.basePrice)
    const button = document.createElement("button")
    button.type = "button"
    button.className = "tile"
    button.id = `buy-${item.id}`
    button.dataset.upgrade = item.id
    const icon = new Image()
    icon.src = `assets/${item.icon ?? item.id}.svg`
    icon.alt = ""
    button.append(icon)
    buttons[item.id] = button
    button.addEventListener("click", event => {
        // A first tap provides the same preview as hovering with mouse.
        if (event.pointerType === "touch" && touchPreview !== button) {
            touchPreview = button
            showDetails(button)
            return
        }
        buyUpgrade(item)
    })
    tiles.append(button)
}

const tooltip = document.querySelector(".tooltip")
const affordability = tooltip.querySelector(".affordability")
let inspected = null
let namePosition = null

function updateAffordability(target) {
    const remaining = prices[target.dataset.upgrade] - game.berries
    let text = ""
    if (remaining <= 0n) {
        text = "Affordable now"
    } else if (perSecond > 0n) {
        // Round up so the timer never shows 0s before the player can buy.
        const seconds = (remaining + perSecond - 1n) / perSecond
        const parts = []
        if (seconds >= 3600n) parts.push(`${seconds / 3600n}h`)
        if (seconds >= 60n) parts.push(`${seconds / 60n % 60n}m`)
        parts.push(`${seconds % 60n}s`)
        text = `Affordable in: ${parts.join(" ")}`
    }
    if (affordability.textContent !== text) affordability.textContent = text
}

function hideDetails() {
    touchPreview = null
    inspected?.removeAttribute("aria-describedby")
    inspected = null
    namePosition = null
    tooltip.hidden = true
}

function showDetails(target) {
    const id = target.dataset.upgrade
    const tile = upgrade2.find(upgrade => upgrade.id === id)
    const item = tile ?? upgrades.find(producer => producer.id === id)
    tooltip.classList.remove("bee-name")
    const upgrade = tile ? upgradeDetails(tile) : null
    tooltip.querySelector("strong").textContent = upgrade?.title ?? `${item.name} · ${game.owned[item.id]} owned`
    tooltip.querySelector(".effect").textContent = upgrade?.effect ?? ""
    tooltip.querySelector(".lore").textContent = item.lore ?? ""
    updateAffordability(target)
    tooltip.querySelector(".hint").textContent =
        touchPreview === target && target.ariaDisabled === "false" ? "Tap again to buy." : ""
    tooltip.hidden = false
    inspected = target
    target.setAttribute("aria-describedby", tooltip.id)
    const rect = (tile ? tiles : target).getBoundingClientRect()
    const width = tooltip.offsetWidth
    const height = tooltip.offsetHeight
    const x = rect.right + width + 12 <= innerWidth ? rect.right + 8 : rect.left - width - 8
    const y = x < 0 ? (rect.top > height + 8 ? rect.top - height - 8 : rect.bottom + 8) : rect.top
    tooltip.style.left = `${Math.max(8, Math.min(x, innerWidth - width - 8))}px`
    tooltip.style.top = `${Math.max(8, Math.min(y, innerHeight - height - 8))}px`
}

function showBeeName(bee, x, y) {
    tooltip.classList.add("bee-name")
    tooltip.querySelector("strong").textContent = bee.alt
    tooltip.hidden = false
    positionBeeName(x, y)
    circleCursor(bee, x, y)
}

function positionBeeName(x, y) {
    namePosition = { x, y }
    tooltip.style.left = `${Math.min(x + 12, innerWidth - tooltip.offsetWidth - 8)}px`
    tooltip.style.top = `${y > tooltip.offsetHeight + 16 ? y - tooltip.offsetHeight - 8 : y + 12}px`
}

function inspect(event) {
    if (event.pointerType === "touch" || event.buttons) return
    const { clientX, clientY } = event
    if (namePosition && clientX === namePosition.x && clientY === namePosition.y) return
    const target = event.target.closest(".buy, .tile")
    if (inspected && inspected === target) return
    hideDetails()
    if (target) showDetails(target)
    else if (event.target.matches(".swarm img")) showBeeName(event.target, clientX, clientY)
}

document.addEventListener("pointermove", event => {
    if (!namePosition) return
    const { clientX, clientY } = event
    if (clientX === namePosition.x && clientY === namePosition.y) return
    if (event.target.matches(".swarm img")) positionBeeName(clientX, clientY)
    else hideDetails()
})
document.addEventListener("pointerover", inspect)
document.addEventListener("pointerdown", event => {
    if (touchPreview && event.target !== touchPreview) hideDetails()
})
document.addEventListener("focusin", inspect)
document.addEventListener("focusout", hideDetails)
document.addEventListener("pointerout", event => {
    if (event.pointerType !== "touch" && !event.relatedTarget) hideDetails()
})
document.addEventListener("scroll", hideDetails, true)
document.addEventListener("keydown", event => {
    if (event.key === "Escape") hideDetails()
})
window.addEventListener("resize", hideDetails)
document.addEventListener("dragstart", event => event.preventDefault())

owned.addEventListener("wheel", event => {
    const lane = event.target.closest(".lane")
    if (!lane || event.ctrlKey || event.shiftKey || Math.abs(event.deltaX) >= Math.abs(event.deltaY)) return
    const before = lane.scrollLeft
    const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? lane.clientWidth : 1
    lane.scrollLeft += event.deltaY * unit
    if (lane.scrollLeft !== before) event.preventDefault()
}, { passive: false })

for (const panel of [document.querySelector(".store-items"), owned]) {
    let drag = null
    panel.addEventListener("pointerdown", event => {
        if (event.button !== 0 || !event.isPrimary) return
        const lane = event.target.closest(".lane")
        if (!lane && event.pointerType !== "mouse") return
        drag = {
            id: event.pointerId, x: event.clientX, y: event.clientY, lane,
            left: lane?.scrollLeft, top: panel.scrollTop
        }
    })
    panel.addEventListener("pointermove", event => {
        if (drag?.id !== event.pointerId || !(event.buttons & 1)) return
        const dx = event.clientX - drag.x
        const dy = event.clientY - drag.y
        if (!drag.active) {
            if (Math.max(Math.abs(dx), Math.abs(dy)) < 5) return
            if (event.pointerType !== "mouse" && Math.abs(dy) > Math.abs(dx)) return
            drag.active = true
            panel.setPointerCapture(event.pointerId)
            panel.classList.add("dragging")
            hideDetails()
        }
        if (drag.lane) drag.lane.scrollLeft = drag.left - dx
        if (event.pointerType === "mouse") panel.scrollTop = drag.top - dy
    })
    function endDrag(event) {
        if (drag?.id !== event.pointerId) return
        if (event.type === "lostpointercapture" && event.target !== panel) return
        panel.classList.remove("dragging")
        drag = null
    }
    panel.addEventListener("lostpointercapture", endDrag)
    panel.addEventListener("pointerup", endDrag)
    panel.addEventListener("pointercancel", endDrag)
}

renderGame()
if (localStorage.getItem("lastSeenVersion") !== GAME_VERSION) showChangelog()
