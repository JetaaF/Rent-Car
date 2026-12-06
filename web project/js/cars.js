/* Eda's page starts here */
function filterCars(category, clickedButton) {
	var cars = document.getElementsByClassName("car-card");
	var buttons = document.getElementsByClassName("filter-btn");
	var count = document.getElementById("carCount");
	var shown = 0;

	for (var i = 0; i < cars.length; i++) {
		var types = cars[i].getAttribute("data-category").split(" ");

		if (category == "all" || types.indexOf(category) != -1) {
			cars[i].style.display = "block";
			shown++;
		} else {
			cars[i].style.display = "none";
		}
	}

	for (var j = 0; j < buttons.length; j++) {
		buttons[j].classList.remove("active");
	}
	clickedButton.classList.add("active");

	if (category == "all") {
		count.innerHTML = "Showing all " + shown + " cars";
	} else if (shown == 1) {
		count.innerHTML = "Showing 1 car";
	} else {
		count.innerHTML = "Showing " + shown + " cars";
	}
}
/* Fleet & Services page ends here */
