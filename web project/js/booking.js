/* BEGIN JETA FAZLIU */

var carPrices = {
	"Volkswagen Polo": 25,
	"Toyota Yaris": 28,
	"Skoda Octavia": 40,
	"Volkswagen Passat Variant": 50,
	"Toyota RAV4": 45,
	"Mercedes-Benz Vito": 55,
	"Mercedes-Benz E-Class": 70,
	"BMW 2 Series Convertible": 80
};

var extras = [
	{ id: "airport", name: "Airport pick-up & drop-off", price: 0, perDay: false },
	{ id: "gps", name: "GPS", price: 3, perDay: true },
	{ id: "childSeat", name: "Child seat", price: 4, perDay: true },
	{ id: "insurance", name: "Full coverage insurance", price: 10, perDay: true },
	{ id: "delivery", name: "Delivery to your address", price: 10, perDay: false },
	{ id: "extraDriver", name: "Additional driver", price: 5, perDay: true }
];

function getValue(id) {
	return document.getElementById(id).value.trim();
}

function setHTML(id, html) {
	document.getElementById(id).innerHTML = html;
}

function getDateTime(dateId, timeId) {
	if (getValue(dateId) == "" || getValue(timeId) == "") {
		return null;
	}
	return new Date(getValue(dateId) + "T" + getValue(timeId));
}

function countDays() {
	var pickup = getDateTime("pickupDate", "pickupTime");
	var dropoff = getDateTime("returnDate", "returnTime");

	if (pickup == null || dropoff == null || dropoff <= pickup) {
		return 0;
	}
	return Math.ceil((dropoff - pickup) / (1000 * 60 * 60 * 24));
}

function getExtrasTotal(days) {
	var total = 0;
	for (var i = 0; i < extras.length; i++) {
		if (document.getElementById(extras[i].id).checked) {
			if (extras[i].perDay) {
				total = total + extras[i].price * days;
			} else {
				total = total + extras[i].price;
			}
		}
	}
	return total;
}

function getExtrasList() {
	var list = [];
	for (var i = 0; i < extras.length; i++) {
		if (document.getElementById(extras[i].id).checked) {
			list.push(extras[i].name);
		}
	}
	if (list.length == 0) {
		return "None";
	}
	return list.join(", ");
}

function updateSummary() {
	var car = getValue("carType");
	var days = countDays();
	var dayPrice = 0;

	if (car == "") {
		setHTML("sumCar", "&ndash;");
		setHTML("sumDayPrice", "&ndash;");
	} else {
		dayPrice = carPrices[car];
		setHTML("sumCar", car);
		setHTML("sumDayPrice", "&euro;" + dayPrice);
	}

	var perDay = "";
	if (days == 0) {
		days = 1;
		perDay = " / day";
		setHTML("sumDays", "&ndash;");
	} else {
		setHTML("sumDays", days);
	}

	var carTotal = dayPrice * days;
	var extrasTotal = getExtrasTotal(days);

	setHTML("sumCarTotal", "&euro;" + carTotal + perDay);
	setHTML("sumExtras", "&euro;" + extrasTotal + perDay);
	setHTML("sumTotal", "&euro;" + (carTotal + extrasTotal) + perDay);
}

function showError(fieldId, errorId, message) {
	setHTML(errorId, message);
	if (fieldId != "") {
		document.getElementById(fieldId).className = "invalid";
	}
}

function clearErrors() {
	var errors = document.querySelectorAll(".error");
	for (var i = 0; i < errors.length; i++) {
		errors[i].innerHTML = "";
	}

	var fields = document.querySelectorAll(".invalid");
	for (var j = 0; j < fields.length; j++) {
		fields[j].className = "";
	}
}

function submitBooking() {
	clearErrors();
	var isValid = true;

	var car = getValue("carType");
	var pickup = getDateTime("pickupDate", "pickupTime");
	var dropoff = getDateTime("returnDate", "returnTime");
	var name = getValue("renterName");
	var email = getValue("renterEmail");
	var phone = getValue("renterPhone");

	if (car == "") {
		showError("carType", "carTypeError", "Please choose a vehicle type.");
		isValid = false;
	}

	if (pickup == null) {
		showError("pickupDate", "pickupError", "Please enter the pick-up date and time.");
		isValid = false;
	} else if (pickup < new Date()) {
		showError("pickupDate", "pickupError", "The pick-up date and time cannot be in the past.");
		isValid = false;
	}

	if (dropoff == null) {
		showError("returnDate", "returnError", "Please enter the return date and time.");
		isValid = false;
	} else if (pickup != null && dropoff <= pickup) {
		showError("returnDate", "returnError", "The return must be after the pick-up date and time.");
		isValid = false;
	}

	if (name.length < 3) {
		showError("renterName", "nameError", "Please enter your full name (at least 3 letters).");
		isValid = false;
	}

	if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
		showError("renterEmail", "emailError", "Please enter a valid email (example: name@example.com).");
		isValid = false;
	}

	if (!/^\+?[0-9]{8,15}$/.test(phone.split(" ").join(""))) {
		showError("renterPhone", "phoneError", "Please enter a valid phone number (8 to 15 digits).");
		isValid = false;
	}

	if (!document.getElementById("ageCheck").checked || !document.getElementById("licenseCheck").checked) {
		showError("", "checksError", "Please confirm your age and driving licence.");
		isValid = false;
	}

	if (isValid) {
		showConfirmation(name, email, phone, car, pickup, dropoff);
	} else {
		setHTML("formError", "Please fix the errors above and try again.");
	}
}

function formatDate(date) {
	return date.toLocaleDateString("en-GB") + " at " +
		date.toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
}

function safeText(text) {
	var div = document.createElement("div");
	div.textContent = text;
	return div.innerHTML;
}

function row(label, value) {
	return "<tr><td>" + label + "</td><td>" + value + "</td></tr>";
}

function showConfirmation(name, email, phone, car, pickup, dropoff) {
	var days = countDays();
	var total = carPrices[car] * days + getExtrasTotal(days);

	setHTML("confirmIntro", "Thank you, <strong>" + safeText(name) + "</strong>! Here is a summary of your booking:");
	setHTML("confirmTable",
		row("Car", car) +
		row("Extras", getExtrasList()) +
		row("Pick-up", formatDate(pickup)) +
		row("Return", formatDate(dropoff)) +
		row("Days", days) +
		row("Email", safeText(email)) +
		row("Phone", safeText(phone)) +
		row("Total price", "&euro;" + total));

	document.getElementById("bookingArea").style.display = "none";
	document.getElementById("bookingConfirmation").style.display = "block";
	window.scrollTo(0, document.getElementById("bookingConfirmation").offsetTop - 20);
}

function newBooking() {
	document.getElementById("carBooking").reset();
	clearErrors();
	updateSummary();

	document.getElementById("bookingConfirmation").style.display = "none";
	document.getElementById("bookingArea").style.display = "block";
}

/* END JETA FAZLIU */
