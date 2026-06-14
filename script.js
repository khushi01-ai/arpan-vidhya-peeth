function scrollToForm() {
    document.getElementById("admission").scrollIntoView({
        behavior: "smooth"
    });
}

function submitForm(e) {
    e.preventDefault();
    document.getElementById("msg").innerText = "✅ Admission Request Submitted!";
}