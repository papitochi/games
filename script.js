const gameList = document.getElementById("list");

class GameCard {
	constructor(title, imageUrl, year, addClass = "") {
		this.title = title;
		this.imageUrl = imageUrl;
		this.year = year;
		this.addClass = addClass;
	}

	render() {
		const card = document.createElement("div");
		card.className = `game-card hover:*:first:h-full hover:*:last:opacity-0 text-white relative ${this.addClass}`.trim();
		card.innerHTML = `
				<div class="w-full overflow-hidden rounded-xl h-1/2 transition-all duration-300">
					<img src="${this.imageUrl}" alt="${this.title}" />
				</div>
				<div class="text-center text-balance text-xl font-bold my-5"> ${this.title} </div>
				<div class="text-center absolute bottom-2 mb-2 delay-75"> ${this.year} </div>
	
	`;
		return card;
	}
}

async function loadGames() {
	try {
		const response = await fetch("./gameData.json");
		const games = await response.json();

		// extra animation for first and last element
		// games[0].addClass = "xl:hover:-rotate-4 xl:hover:mr-4";
		// games[games.length - 1].addClass = "xl:hover:rotate-4 xl:hover:ml-4";

		games.forEach((game) => {
			const card = new GameCard(game.title, game.imageUrl, game.year, game.addClass);
			gameList.append(card.render());
		});
	} catch (error) {
		console.error("Error loading JSON:", error);
	}
}

loadGames();

gameList.addEventListener("click", (e) => {
	const card = e.target.closest(".game-card");
	if (card) {
		card.classList.toggle("active");
	}
});
