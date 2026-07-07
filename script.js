document.addEventListener("DOMContentLoaded", function() {
    
    // URL de búsqueda en Google para la Cultura Chincha
    const googleSearchURL = "https://www.google.com/search?q=Cultura+Chincha";

    // Contenedor donde se renderizará el QR
    const qrContainer = document.getElementById("qrcode");

    // Generar el código QR
    new QRCode(qrContainer, {
        text: googleSearchURL,
        width: 180,
        height: 180,
        colorDark : "#522810", // Mismo color oscuro del diseño de la web
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });
});