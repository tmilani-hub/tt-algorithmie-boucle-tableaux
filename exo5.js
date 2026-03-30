function afficherUniquementPair(tabNum) {
	for (let i = 0; i < tabNum.length; i++) {
		if (tabNum[i] % 2 == 0) {
			console.log(tabNum[i]);
		}
	}
}
afficherUniquementPair([
	0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 18, 17, 19, 20,
]);
