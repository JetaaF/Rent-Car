/* Olsa's work starts here */
function switchCars() {
	var featured = document.getElementById("featuredCars");
	var deals = document.getElementById("deals");
	var title = document.getElementById("showcaseTitle");
	var button = document.getElementById("showcaseButton");

	if (deals.style.display == "block") {
		deals.style.display = "none";
		featured.style.display = "block";
		title.innerHTML = "Featured Cars";
		button.innerHTML = "Show This Week's Deals";
	} else {
		deals.style.display = "block";
		featured.style.display = "none";
		title.innerHTML = "This Week's Deals";
		button.innerHTML = "Show Featured Cars";
	}
}
/* Olsa's work ends here */
