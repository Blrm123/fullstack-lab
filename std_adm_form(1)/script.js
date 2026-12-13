const form = document.getElementById("admissionForm");
const success = document.getElementById("success");

form.addEventListener('submit', function (e) {
    e.preventDefault();

    let valid = true;

    let name = document.getElementById("fullName");
    let email = document.getElementById("Email");
    let course = document.getElementById("course");
    let terms = document.getElementById("terms");

    if (name.value.trim() == "") {
        document.getElementById("nameError").innerHTML = "enter name";
        valid = false;
    }
    if (email.value.trim() == "") {
        document.getElementById("emailError").innerHTML = "enter email";
        valid = false;
    }
    if (course.value == "") {
        document.getElementById("courseError").innerHTML = "select a course";
        valid = false;
    }
    if (!terms.checked) {
        document.getElementById("termsError").innerHTML = "accept the terms";
        valid = false;
    }

    if (valid) {
        document.getElementById("success").innerHTML = "form accepted";
        form.reset();
    }

})