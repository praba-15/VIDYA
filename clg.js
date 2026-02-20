function showMessage() {
    alert("Admissions Open for 2026-2027! Apply Now.");
}

function validateForm() {
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var phone = document.getElementById("phone").value;

    if (name == "" || email == "" || phone == "") {
        alert("All fields must be filled out");
        return false;
    }

    if (phone.length != 10 || isNaN(phone)) {
        alert("Enter valid 10-digit phone number");
        return false;
    }

    alert("Form submitted successfully!");
    return true;
}