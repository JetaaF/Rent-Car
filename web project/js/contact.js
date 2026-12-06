/* BEGIN DEA GJEVUKAJ */
function showError(id, message) {
	document.getElementById(id + "Error").innerHTML = message;
	if (message == "") {
		document.getElementById(id).className = "";
	} else {
		document.getElementById(id).className = "invalid";
	}
}

function sendMessage() {
	var name = document.getElementById("fullName").value.trim();
	var email = document.getElementById("email").value.trim();
	var phone = document.getElementById("phone").value.trim();
	var subject = document.getElementById("subject").value;
	var message = document.getElementById("messageText").value.trim();
	var isValid = true;

	if (name.length < 3) {
		showError("fullName", "Please enter your full name (at least 3 letters).");
		isValid = false;
	} else {
		showError("fullName", "");
	}

	if (email.indexOf("@") < 1 || email.lastIndexOf(".") < email.indexOf("@") + 2) {
		showError("email", "Please enter a valid email address.");
		isValid = false;
	} else {
		showError("email", "");
	}

	if (phone != "" && !/^\+?[0-9]{8,15}$/.test(phone.split(" ").join(""))) {
		showError("phone", "Please enter a valid phone number (8 to 15 digits).");
		isValid = false;
	} else {
		showError("phone", "");
	}

	if (subject == "") {
		showError("subject", "Please choose a subject.");
		isValid = false;
	} else {
		showError("subject", "");
	}

	if (message.length < 10) {
		showError("messageText", "Please write a message of at least 10 characters.");
		isValid = false;
	} else {
		showError("messageText", "");
	}

	if (!isValid) {
		document.getElementById("formMessage").innerHTML = "Please fix the errors above.";
		return;
	}

	document.getElementById("formMessage").innerHTML = "";
	document.getElementById("confirmationText").textContent =
		"Thank you, " + name + "! We received your message about " + subject +
		" and will reply to " + email + " within one working day.";
	document.getElementById("contactForm").style.display = "none";
	document.getElementById("confirmation").style.display = "block";
}

function newMessage() {
	document.getElementById("contactForm").reset();
	document.getElementById("confirmation").style.display = "none";
	document.getElementById("contactForm").style.display = "block";
}

function showOpenBadge() {
	var now = new Date();
	var day = now.getDay();
	var hour = now.getHours();
	var badge = document.getElementById("openBadge");
	var isOpen = false;

	if (day == 0) {
		isOpen = hour >= 10 && hour < 16;
	} else {
		isOpen = hour >= 8 && hour < 20;
	}

	if (isOpen) {
		badge.innerHTML = "&#9679; Open now";
		badge.className = "open-badge open";
	} else {
		badge.innerHTML = "&#9679; Closed now";
		badge.className = "open-badge closed";
	}
}

showOpenBadge();
/* END DEA GJEVUKAJ */
