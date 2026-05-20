const nav = document.querySelector(".floating-nav")
const links = document.querySelectorAll(".floating-nav a")
const pill = document.querySelector(".pill-indicator")
const sections = document.querySelectorAll("section")

let rafId = null
let isProgrammaticScroll = false
let scrollTimeout = null

function movePill(el) {
	if (!el) return

	if (rafId) cancelAnimationFrame(rafId)

	rafId = requestAnimationFrame(() => {
		const rect = el.getBoundingClientRect()
		const parentRect = nav.getBoundingClientRect()

		pill.style.width = `${rect.width}px`
		pill.style.transform = `translate3d(${rect.left - parentRect.left}px, 0, 0)`
	})
}

function setActive(link, { scroll = false } = {}) {
	if (!link) return

	document.querySelector(".floating-nav a.active")?.classList.remove("active")

	link.classList.add("active")
	movePill(link)

	if (scroll) {
		const id = link.getAttribute("href").replace("#", "")
		const section = document.getElementById(id)

		if (!section) return

		isProgrammaticScroll = true

		window.scrollTo({
			top: section.offsetTop - 80,
			behavior: "smooth",
		})

		// reset seguro (evita observer conflicts)
		clearTimeout(scrollTimeout)
		scrollTimeout = setTimeout(() => {
			isProgrammaticScroll = false
		}, 800)
	}
}

links.forEach((link) => {
	link.addEventListener("click", (e) => {
		e.preventDefault()
		setActive(link, { scroll: true })
	})
})

const observer = new IntersectionObserver(
	(entries) => {
		if (isProgrammaticScroll) return

		const visible = entries
			.filter((e) => e.isIntersecting)
			.sort((a, b) => b.intersectionRatio - a.intersectionRatio)

		if (!visible.length) return

		const id = visible[0].target.id

		const activeLink = document.querySelector(`.floating-nav a[href="#${id}"]`)

		setActive(activeLink)
	},
	{
		threshold: [0.35, 0.5, 0.65],
	},
)

sections.forEach((section) => observer.observe(section))

window.addEventListener("resize", () => {
	const active = document.querySelector(".floating-nav a.active")
	movePill(active)
})

window.addEventListener("load", () => {
	const active = document.querySelector(".floating-nav a.active")
	movePill(active)
})
