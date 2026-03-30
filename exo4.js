function afficherToutLesElementsSaufPremier(tab) {
	for (let i = 1; i < tab.length; i++) {
		console.log(tab[i]);
	}
}
afficherToutLesElementsSaufPremier([0, 1, "string", true, 45, false]);
