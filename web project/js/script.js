/* BEGIN Olsa Salihu. */
// Assignment C (Assignments > WM1 - Assignment C.pdf, page 2): required author marker comment
function showGreeting() {
// Lectures > W&M I - 09, slide 24: functions and events + Labs > JS Lab 1, page 1: function called by onclick
	var text = "";
	// Lectures > W&M I - 10, slide 31: declaring a variable with var + Labs > JS Lab 3, page 1: var x = "";
	var hour = new Date().getHours();
	// Labs > JS Lab 3, page 1: var time = new Date().getHours();
	if (hour < 12) {
	// Labs > JS Lab 3, page 1: if statement
		text = "Good morning! Welcome to Ulpiana Cars";
		// Lectures > W&M I - 10, slide 31: assigning a value to a variable + Labs > JS Lab 3, page 1: x = "Good day";
	} else if (hour < 18) {
	// Labs > JS Lab 3, page 3: else if statement + Labs > JS Lab 3, page 1: < comparison (time<20)
		text = "Good afternoon! Welcome to Ulpiana Cars";
		// Lectures > W&M I - 10, slide 31: assigning a value to a variable + Labs > JS Lab 3, page 1: x = "Good day";
	} else {
	// Labs > JS Lab 3, page 2: if...else statement
		text = "Good evening! Welcome to Ulpiana Cars";
		// Lectures > W&M I - 10, slide 31: assigning a value to a variable + Labs > JS Lab 3, page 1: x = "Good day";
	}
	// end of the code block (Lectures > W&M I - 10, slide 22: JavaScript code blocks { })
	document.getElementById("greeting").innerHTML = text;
	// Lectures > W&M I - 09, slide 11: document.getElementById(...).innerHTML
}
// end of the code block (Lectures > W&M I - 10, slide 22: JavaScript code blocks { })

function showError(text) {
// Lectures > W&M I - 09, slide 24: functions and events (the word in ( ) is a value the function receives)
	var message = document.getElementById("formMessage");
	// Lectures > W&M I - 09, slide 11: document.getElementById(...) + Lectures > W&M I - 10, slide 31: declaring a variable with var
	message.innerHTML = text;
	// Lectures > W&M I - 09, slide 11: .innerHTML changes the text of an element
	message.style.color = "#c0392b";
	// Lectures > W&M I - 09, slide 17: changing CSS from JavaScript with .style
}
// end of the code block (Lectures > W&M I - 10, slide 22: JavaScript code blocks { })

function bookCar() {
// Lectures > W&M I - 09, slide 24: functions and events + Labs > JS Lab 1, page 1: function called by onclick
	var fullName = document.getElementById("fullName").value;
	// Labs > JS Lab 1, page 4: document.getElementById(...).value reads what the user typed
	var email = document.getElementById("email").value;
	// Labs > JS Lab 1, page 4: document.getElementById(...).value reads what the user typed
	var phone = document.getElementById("phone").value;
	// Labs > JS Lab 1, page 4: document.getElementById(...).value reads what the user typed
	var car = document.getElementById("car").value;
	// Labs > JS Lab 1, page 4: document.getElementById(...).value reads what the user typed
	var extras = document.getElementById("extras").value;
	// Labs > JS Lab 1, page 4: document.getElementById(...).value reads what the user typed
	var place = document.getElementById("location").value;
	// Labs > JS Lab 1, page 4: document.getElementById(...).value reads what the user typed
	var pickupDate = document.getElementById("pickupDate").value;
	// Labs > JS Lab 1, page 4: document.getElementById(...).value reads what the user typed
	var pickupTime = document.getElementById("pickupTime").value;
	// Labs > JS Lab 1, page 4: document.getElementById(...).value reads what the user typed
	var returnDate = document.getElementById("returnDate").value;
	// Labs > JS Lab 1, page 4: document.getElementById(...).value reads what the user typed
	var returnTime = document.getElementById("returnTime").value;
	// Labs > JS Lab 1, page 4: document.getElementById(...).value reads what the user typed
	var carPrice = 0;
	// Lectures > W&M I - 10, slide 31: declaring a variable with var and giving it a value
	var extraPrice = 0;
	// Lectures > W&M I - 10, slide 31: declaring a variable with var and giving it a value

	if (fullName == "") {
	// Labs > JS Lab 3, page 3: if / else if + Labs > JS Lab 1, page 4: if (x == "" || ...) checks for an empty field
		showError("Please enter your full name.");
		// calls the showError function written above (Lectures > W&M I - 09, slide 24: functions)
	} else if (email == "") {
	// Labs > JS Lab 3, page 3: if / else if + Labs > JS Lab 1, page 4: if (x == "" || ...) checks for an empty field
		showError("Please enter your email address.");
		// calls the showError function written above (Lectures > W&M I - 09, slide 24: functions)
	} else if (phone == "" || isNaN(phone)) {
	// Labs > JS Lab 1, page 4: if (x == "" || isNaN(x)) checks that the input is a number
		showError("Please enter your phone number using numbers only.");
		// calls the showError function written above (Lectures > W&M I - 09, slide 24: functions)
	} else if (car == "") {
	// Labs > JS Lab 3, page 3: if / else if + Labs > JS Lab 1, page 4: if (x == "" || ...) checks for an empty field
		showError("Please choose a car.");
		// calls the showError function written above (Lectures > W&M I - 09, slide 24: functions)
	} else if (pickupDate == "" || pickupTime == "" || returnDate == "" || returnTime == "") {
	// Labs > JS Lab 3, page 3: if / else if + Labs > JS Lab 1, page 4: if (x == "" || ...) checks for an empty field
		showError("Please choose the pick-up and return dates and times.");
		// calls the showError function written above (Lectures > W&M I - 09, slide 24: functions)
	} else if (returnDate + " " + returnTime < pickupDate + " " + pickupTime || returnDate + " " + returnTime == pickupDate + " " + pickupTime) {
	// Lectures > W&M I - 10, slide 47: + joins strings + Labs > JS Lab 3, page 1: < comparison + Labs > JS Lab 1, page 4: || and ==
		showError("The return date and time must be after the pick-up date and time.");
		// calls the showError function written above (Lectures > W&M I - 09, slide 24: functions)
	} else {
	// Labs > JS Lab 3, page 2: if...else statement
		if (car == "Volkswagen Polo" || car == "Toyota Yaris") {
		// Labs > JS Lab 3, page 3: if / else if + Labs > JS Lab 1, page 4: || (or) and == comparisons
			carPrice = 25;
			// Lectures > W&M I - 10, slide 46: assignment operator =
		} else if (car == "Ford Explorer" || car == "Toyota RAV4") {
		// Labs > JS Lab 3, page 3: if / else if + Labs > JS Lab 1, page 4: || (or) and == comparisons
			carPrice = 45;
			// Lectures > W&M I - 10, slide 46: assignment operator =
		} else if (car == "Mercedes C-Class" || car == "BMW 5 Series") {
		// Labs > JS Lab 3, page 3: if / else if + Labs > JS Lab 1, page 4: || (or) and == comparisons
			carPrice = 70;
			// Lectures > W&M I - 10, slide 46: assignment operator =
		} else {
		// Labs > JS Lab 3, page 2: if...else statement
			carPrice = 55;
			// Lectures > W&M I - 10, slide 46: assignment operator =
		}
		// end of the code block (Lectures > W&M I - 10, slide 22: JavaScript code blocks { })

		if (extras == "GPS") {
		// Labs > JS Lab 3, page 3: if / else if + Labs > JS Lab 1, page 4: == comparison
			extraPrice = 3;
			// Lectures > W&M I - 10, slide 46: assignment operator =
		} else if (extras == "Child seat") {
		// Labs > JS Lab 3, page 3: if / else if + Labs > JS Lab 1, page 4: == comparison
			extraPrice = 5;
			// Lectures > W&M I - 10, slide 46: assignment operator =
		} else if (extras == "GPS and child seat") {
		// Labs > JS Lab 3, page 3: if / else if + Labs > JS Lab 1, page 4: == comparison
			extraPrice = 8;
			// Lectures > W&M I - 10, slide 46: assignment operator =
		}
		// end of the code block (Lectures > W&M I - 10, slide 22: JavaScript code blocks { })

		var days = (new Date(returnDate) - new Date(pickupDate)) / (1000 * 60 * 60 * 24);
		// Labs > JS Lab 3, page 1: new Date() object + Lectures > W&M I - 10, slide 45: arithmetic operators - * /
		if (days == 0) {
		// Labs > JS Lab 3, page 3: if / else if + Labs > JS Lab 1, page 4: == comparison
			days = 1;
			// Lectures > W&M I - 10, slide 46: assignment operator =
		}
		// end of the code block (Lectures > W&M I - 10, slide 22: JavaScript code blocks { })
		var total = days * (carPrice + extraPrice);
		// Lectures > W&M I - 10, slide 31: var + Lectures > W&M I - 10, slide 45: arithmetic operators * and +

		document.getElementById("confirmationText").innerHTML = "Thank you, <strong>" + fullName + "</strong>! Your <strong>" + car + "</strong> is booked from " + pickupDate + " at " + pickupTime + " until " + returnDate + " at " + returnTime + ".<br>Pick-up place: " + place + ". Extras: " + extras + ".<br>Total for " + days + " day(s): <strong>&euro;" + total + "</strong>, paid at pick-up. A confirmation will be sent to " + email + ".";
		// Lectures > W&M I - 10, slide 48: joining text and variables with the + sign + Lectures > W&M I - 09, slide 11: innerHTML (can also contain HTML tags like <strong> and <br>)
		document.getElementById("formMessage").innerHTML = "";
		// Lectures > W&M I - 09, slide 11: .innerHTML changes the text of an element
		document.getElementById("bookingForm").style.display = "none";
		// Lectures > W&M I - 09, slide 17: changing CSS from JavaScript with .style
		document.getElementById("confirmation").style.display = "block";
		// Lectures > W&M I - 09, slide 17: changing CSS from JavaScript with .style
	}
	// end of the code block (Lectures > W&M I - 10, slide 22: JavaScript code blocks { })
}
// end of the code block (Lectures > W&M I - 10, slide 22: JavaScript code blocks { })

function newBooking() {
// Lectures > W&M I - 09, slide 24: functions and events + Labs > JS Lab 1, page 1: function called by onclick
	document.getElementById("bookingForm").style.display = "block";
	// Lectures > W&M I - 09, slide 17: changing CSS from JavaScript with .style
	document.getElementById("confirmation").style.display = "none";
	// Lectures > W&M I - 09, slide 17: changing CSS from JavaScript with .style
}
// end of the code block (Lectures > W&M I - 10, slide 22: JavaScript code blocks { })

function togglePrices() {
// Lectures > W&M I - 09, slide 24: functions and events + Labs > JS Lab 1, page 1: function called by onclick
	var table = document.getElementById("priceTable");
	// Lectures > W&M I - 09, slide 11: document.getElementById(...) + Lectures > W&M I - 10, slide 31: declaring a variable with var
	var button = document.getElementById("priceButton");
	// Lectures > W&M I - 09, slide 11: document.getElementById(...) + Lectures > W&M I - 10, slide 31: declaring a variable with var
	if (table.style.display == "table") {
	// Labs > JS Lab 3, page 1: if statement
		table.style.display = "none";
		// Lectures > W&M I - 09, slide 17: changing CSS from JavaScript with .style
		button.innerHTML = "Show Price Table";
		// Lectures > W&M I - 09, slide 11: .innerHTML changes the text of an element
	} else {
	// Labs > JS Lab 3, page 2: if...else statement
		table.style.display = "table";
		// Lectures > W&M I - 09, slide 17: changing CSS from JavaScript with .style
		button.innerHTML = "Hide Price Table";
		// Lectures > W&M I - 09, slide 11: .innerHTML changes the text of an element
	}
	// end of the code block (Lectures > W&M I - 10, slide 22: JavaScript code blocks { })
}
// end of the code block (Lectures > W&M I - 10, slide 22: JavaScript code blocks { })

showGreeting();
// Lectures > W&M I - 09, slide 26: script placed in the <body> runs when the page loads + Lectures > W&M I - 09, slide 8: calling a function
/* END Olsa Salihu. */
// Assignment C (Assignments > WM1 - Assignment C.pdf, page 2): required author marker comment
