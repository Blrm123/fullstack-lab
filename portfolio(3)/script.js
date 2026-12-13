showMessages();

function saveMessage() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let message = document.getElementById("message").value;

    if (name == "" || email == "" || message == "") {
        alert("Please fill the details");
        return;
    }

    let messages = JSON.parse(localStorage.getItem("messages")) || [];
    messages.push({ name, email, message });

    localStorage.setItem("messages", JSON.stringify(messages));

    document.getElementById("status").innerHTML = "Message sent successfully";

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("message").value = "";

    showMessages();

}

function showMessages() {
    let messages = JSON.parse(localStorage.getItem("messages")) || [];
    let table = document.getElementById("table");

    table.innerHTML = "<tr><th>Name</th><th>Email</th><th>Message</th></tr>";

    messages.forEach(item => {
        table.innerHTML += `
        <tr>
        <td>${item.name}</td>
        <td>${item.email}</td>
        <td>${item.message}</td>
        </tr>`;
    });


}