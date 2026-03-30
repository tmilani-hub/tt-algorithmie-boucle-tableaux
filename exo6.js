const exemplePersonne1 = {
	prenom: "Toto",
	nom: "Tutu",
	age: 26,
};
const exemplePersonne2 = {
	prenom: "pop",
	nom: "lol",
	age: 32,
};
const exemplePersonne3 = {
	prenom: "macron",
	nom: "brigite",
	age: 56,
};

function chercherPersonneParPrenom(tabPersonne, prenom) {
	for (let i = 0; i < tabPersonne.length; i++) {
		if (tabPersonne[i].prenom == prenom) {
			return tabPersonne[i].age;
		}
	}
	return "nobody";
}
console.log(
	chercherPersonneParPrenom(
		[exemplePersonne1, exemplePersonne2, exemplePersonne3],
		"macron",
	),
	chercherPersonneParPrenom(
		[exemplePersonne1, exemplePersonne2, exemplePersonne3],
		"Toto",
	),
	chercherPersonneParPrenom(
		[exemplePersonne1, exemplePersonne2, exemplePersonne3],
		"hulu",
	),
);
