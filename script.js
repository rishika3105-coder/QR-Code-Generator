function generateQR() {
    let qrText = document.getElementById("qrText");
    let qrImage = document.getElementById("qrImage");

    if (qrText.value.trim() === "") {
        alert("Please enter text or a URL");
        return;
    }

    qrImage.src =
        "https://api.qrserver.com/v1/create-qr-code/?size=200x200&data="
        + encodeURIComponent(qrText.value);

    qrImage.style.display = "block";
}