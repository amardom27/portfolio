const nav = document.querySelector(".floating-nav")
const links = document.querySelectorAll(".floating-nav a")
const pill = document.querySelector(".pill-indicator")
const sections = document.querySelectorAll("section")

function movePill(el) {
	if (!el) return

	const rect = el.getBoundingClientRect()
	const parentRect = nav.getBoundingClientRect()

	pill.style.width = `${rect.width}px`
	pill.style.transform = `translateX(${rect.left - parentRect.left}px)`
}

function setActive(link) {
	if (!link) return

	document.querySelector(".floating-nav a.active")?.classList.remove("active")
	link.classList.add("active")

	movePill(link)
}

links.forEach((link) => {
	link.addEventListener("click", (e) => {
		e.preventDefault()

		const id = link.getAttribute("href").replace("#", "")
		const section = document.getElementById(id)

		if (!section) return

		setActive(link)

		window.scrollTo({
			top: section.offsetTop - 80,
			behavior: "smooth",
		})
	})
})

const observer = new IntersectionObserver(
	(entries) => {
		entries.forEach((entry) => {
			if (!entry.isIntersecting) return

			const id = entry.target.id

			const activeLink = document.querySelector(
				`.floating-nav a[href="#${id}"]`,
			)

			setActive(activeLink)
		})
	},
	{
		threshold: 0.6,
	},
)

sections.forEach((section) => observer.observe(section))

window.addEventListener("load", () => {
	const active = document.querySelector(".floating-nav a.active")
	movePill(active)
})
