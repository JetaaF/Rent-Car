/* Dea Gjevukaj's work starts here */
function sendMessage() {
	var name = document.getElementById("fullName").value.trim();
	var email = document.getElementById("email").value.trim();
	var subject = document.getElementById("subject").value;
	var message = document.getElementById("messageText").value.trim();
	var formMessage = document.getElementById("formMessage");

	if (name == "") {
		formMessage.innerHTML = "Please enter your full name.";
		return;
	}
	if (email.indexOf("@") < 1 || email.lastIndexOf(".") < email.indexOf("@") + 2) {
		formMessage.innerHTML = "Please enter a valid email address.";
		return;
	}
	if (subject == "") {
		formMessage.innerHTML = "Please choose a subject.";
		return;
	}
	if (message.length < 10) {
		formMessage.innerHTML = "Please write a message of at least 10 characters.";
		return;
	}

	formMessage.innerHTML = "";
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
/* Dea Gjevukaj's work ends here */
