function estDansPlage(num, min, max) {
	if (num <= max && num >= min) {
		return true;
	}
	return false;
}
console.log(estDansPlage(4, 4, 9), estDansPlage(2, 3, 6));
