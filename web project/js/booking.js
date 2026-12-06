/* BEGIN JETA FAZLIU */

// Price of each car per day (in euro)
var carPrices = {
	"Economy": 25,
	"SUV": 45,
	"Van": 55,
	"Luxury": 70
};

// Prices of the extra services
var gpsPrice = 3;          // per day
var childSeatPrice = 5;    // per day
var extraDriverPrice = 7;  // per day
var airportPrice = 15;     // one time


// Builds a Date from a date input and a time input.
// Returns null if one of them is empty.
function getDateTime(dateId, timeId) {
	var date = document.getElementById(dateId).value;
	var time = document.getElementById(timeId).value;

	if (date == "" || time == "") {
		return null;
	}
	return new Date(date + "T" + time);
}


// Counts the rental days. Every started 24 hours is one day.
// Returns 0 if the dates are missing or wrong.
function countDays() {
	var pickup = getDateTime("pickupDate", "pickupTime");
	var dropoff = getDateTime("returnDate", "returnTime");

	if (pickup == null || dropoff == null) {
		return 0;
	}

	var difference = dropoff - pickup;  // in milliseconds
	if (difference <= 0) {
		return 0;
	}

	var oneDay = 1000 * 60 * 60 * 24;
	return Math.ceil(difference / oneDay);
}


// Adds up the price of all checked extras
function getExtrasTotal(days) {
	var total = 0;

	if (document.getElementById("gps").checked) {
		total = total + gpsPrice * days;
	}
	if (document.getElementById("childSeat").checked) {
		total = total + childSeatPrice * days;
	}
	if (document.getElementById("extraDriver").checked) {
		total = total + extraDriverPrice * days;
	}
	if (document.getElementById("airport").checked) {
		total = total + airportPrice;
	}
	return total;
}


// Returns a list (text) of the chosen extras
function getExtrasList() {
	var list = [];

	if (document.getElementById("gps").checked) {
		list.push("GPS");
	}
	if (document.getElementById("childSeat").checked) {
		list.push("Child seat");
	}
	if (document.getElementById("extraDriver").checked) {
		list.push("Additional driver");
	}
	if (document.getElementById("airport").checked) {
		list.push("Airport pick-up");
	}

	if (list.length == 0) {
		return "None";
	}
	return list.join(", ");
}


// Live summary: runs every time the car, dates or extras change
function updateSummary() {
	var car = document.getElementById("carType").value;
	var days = countDays();

	var dayPrice = 0;
	if (car != "") {
		dayPrice = carPrices[car];
	}

	var carTotal = dayPrice * days;
	var extrasTotal = getExtrasTotal(days);
	var total = carTotal + extrasTotal;

	if (car == "") {
		document.getElementById("sumCar").innerHTML = "&ndash;";
		document.getElementById("sumDayPrice").innerHTML = "&ndash;";
	} else {
		document.getElementById("sumCar").innerHTML = car;
		document.getElementById("sumDayPrice").innerHTML = "&euro;" + dayPrice;
	}

	if (days == 0) {
		document.getElementById("sumDays").innerHTML = "&ndash;";
	} else {
		document.getElementById("sumDays").innerHTML = days;
	}

	document.getElementById("sumCarTotal").innerHTML = "&euro;" + carTotal;
	document.getElementById("sumExtras").innerHTML = "&euro;" + extrasTotal;
	document.getElementById("sumTotal").innerHTML = "&euro;" + total;
}


// Shows an error under a field and makes the field border red
function showError(fieldId, errorId, message) {
	document.getElementById(errorId).innerHTML = message;
	if (fieldId != "") {
		document.getElementById(fieldId).className = "invalid";
	}
}


// Removes all old error messages before checking again
function clearErrors() {
	var errors = document.getElementsByClassName("error");
	for (var i = 0; i < errors.length; i++) {
		errors[i].innerHTML = "";
	}

	var fields = ["carType", "pickupDate", "pickupTime", "returnDate", "returnTime",
		"renterName", "renterEmail", "renterPhone"];
	for (var j = 0; j < fields.length; j++) {
		document.getElementById(fields[j]).className = "";
	}
}


// Simple email check: something@something.something
function isValidEmail(email) {
	var pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
	return pattern.test(email);
}


// Simple phone check: optional + and 8 to 15 digits (spaces allowed)
function isValidPhone(phone) {
	var digits = phone.split(" ").join("");
	var pattern = /^\+?[0-9]{8,15}$/;
	return pattern.test(digits);
}


// Runs when the user clicks "Confirm Booking"
function submitBooking() {
	clearErrors();
	var isValid = true;

	// 1. Car
	var car = document.getElementById("carType").value;
	if (car == "") {
		showError("carType", "carTypeError", "Please choose a vehicle type.");
		isValid = false;
	}

	// 2. Dates and times
	var pickup = getDateTime("pickupDate", "pickupTime");
	var dropoff = getDateTime("returnDate", "returnTime");
	var now = new Date();

	if (pickup == null) {
		showError("pickupDate", "pickupError", "Please enter the pick-up date and time.");
		isValid = false;
	} else if (pickup < now) {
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

	// 3. Renter details
	var name = document.getElementById("renterName").value.trim();
	var email = document.getElementById("renterEmail").value.trim();
	var phone = document.getElementById("renterPhone").value.trim();

	if (name == "") {
		showError("renterName", "nameError", "Please enter your full name.");
		isValid = false;
	} else if (name.length < 3) {
		showError("renterName", "nameError", "Your name must have at least 3 letters.");
		isValid = false;
	}

	if (email == "") {
		showError("renterEmail", "emailError", "Please enter your email.");
		isValid = false;
	} else if (!isValidEmail(email)) {
		showError("renterEmail", "emailError", "This email does not look right (example: name@example.com).");
		isValid = false;
	}

	if (phone == "") {
		showError("renterPhone", "phoneError", "Please enter your phone number.");
		isValid = false;
	} else if (!isValidPhone(phone)) {
		showError("renterPhone", "phoneError", "Please enter a valid phone number (8 to 15 digits).");
		isValid = false;
	}

	var ageOk = document.getElementById("ageCheck").checked;
	var licenseOk = document.getElementById("licenseCheck").checked;
	if (!ageOk || !licenseOk) {
		showError("", "checksError", "Please confirm your age and driving licence.");
		isValid = false;
	}

	// Stop here if something is wrong
	if (!isValid) {
		document.getElementById("formError").innerHTML = "Please fix the errors above and try again.";
		return;
	}

	showConfirmation(name, email, phone, car, pickup, dropoff);
}


// Turns a Date into easy-to-read text, e.g. 12/06/2026 at 10:30
function formatDate(date) {
	var day = date.getDate();
	var month = date.getMonth() + 1;
	var year = date.getFullYear();
	var hours = date.getHours();
	var minutes = date.getMinutes();

	if (day < 10) { day = "0" + day; }
	if (month < 10) { month = "0" + month; }
	if (hours < 10) { hours = "0" + hours; }
	if (minutes < 10) { minutes = "0" + minutes; }

	return day + "/" + month + "/" + year + " at " + hours + ":" + minutes;
}


// Hides the form and shows the confirmation box with all the details
function showConfirmation(name, email, phone, car, pickup, dropoff) {
	var days = countDays();
	var total = carPrices[car] * days + getExtrasTotal(days);

	document.getElementById("confirmIntro").innerHTML =
		"Thank you, <strong>" + name + "</strong>! Here is a summary of your booking:";

	var rows = "";
	rows = rows + "<tr><td>Car</td><td>" + car + "</td></tr>";
	rows = rows + "<tr><td>Extras</td><td>" + getExtrasList() + "</td></tr>";
	rows = rows + "<tr><td>Pick-up</td><td>" + formatDate(pickup) + "</td></tr>";
	rows = rows + "<tr><td>Return</td><td>" + formatDate(dropoff) + "</td></tr>";
	rows = rows + "<tr><td>Days</td><td>" + days + "</td></tr>";
	rows = rows + "<tr><td>Email</td><td>" + email + "</td></tr>";
	rows = rows + "<tr><td>Phone</td><td>" + phone + "</td></tr>";
	rows = rows + "<tr><td>Total price</td><td>&euro;" + total + "</td></tr>";
	document.getElementById("confirmTable").innerHTML = rows;

	document.getElementById("bookingArea").style.display = "none";
	document.getElementById("bookingConfirmation").style.display = "block";
	window.scrollTo(0, document.getElementById("bookingConfirmation").offsetTop - 20);
}


// Clears everything so the user can book again
function newBooking() {
	document.getElementById("carBooking").reset();
	clearErrors();
	updateSummary();

	document.getElementById("bookingConfirmation").style.display = "none";
	document.getElementById("bookingArea").style.display = "block";
}

/* END JETA FAZLIU */
