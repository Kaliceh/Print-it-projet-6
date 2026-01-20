const slides = [
	{
		"image": "slide1.jpg",
		"tagLine": "Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image": "slide2.jpg",
		"tagLine": "Tirages haute définition grand format <span>pour vos bureaux et events</span>"
	},
	{
		"image": "slide3.jpg",
		"tagLine": "Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image": "slide4.png",
		"tagLine": "Autocollants <span>avec découpe laser sur mesure</span>"
	}
]


const arrowLeft = document.querySelector(".arrow_left");
const arrowRight = document.querySelector(".arrow_right");
const bannerImg = document.querySelector(".banner-img");
const bannerText = document.querySelector("#banner p");
const dotsContainer = document.querySelector(".dots");

let currentIndex = 0;

for (let k = 0; k < slides.length; k++) {
	const dot = document.createElement("div");
	dot.classList.add("dot");
	if (k === currentIndex) {
		dot.classList.add("dot_selected");
	}
	dotsContainer.appendChild(dot);
}

function updateSlide() {
	console.log("index actuel :", currentIndex)

	bannerImg.src = `./assets/images/slideshow/${slides[currentIndex].image}`;
	bannerText.innerHTML = slides[currentIndex].tagLine;

	const allDots = document.querySelectorAll(".dot");
	for (let k = 0; k < allDots.length; k++) {
		allDots[k].classList.remove("dot_selected");
		if (k === currentIndex) {
			allDots[k].classList.add("dot_selected");
		}
	}

}

arrowLeft.addEventListener("click", () => {
	currentIndex--;
	console.log(arrowLeft)
	if (currentIndex < 0) {
		currentIndex = slides.length - 1;
	}
	updateSlide();
})

arrowRight.addEventListener("click", () => {
	currentIndex++;
	console.log(arrowRight)
	if (currentIndex >= slides.length) {
		currentIndex = 0;
	}
	updateSlide();
})

