document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("qrForm");
    const preview = document.getElementById("qrPreview");
    const downloadBtn = document.getElementById("downloadBtn");

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const formData = new FormData(form);
        const response = await fetch("/generate", {
            method: "POST",
            body: formData
        });

        if (response.ok) {
            const blob = await response.blob();
            const url = URL.createObjectURL(blob);

            // Show QR
            preview.style.display = "block";
            preview.src = url;

            // Enable download
            downloadBtn.style.display = "inline-block";
            downloadBtn.onclick = () => {
                const link = document.createElement("a");
                link.href = url;
                link.download = "qrcode.png";
                link.click();
            };
        } else {
            alert("Failed to generate QR Code");
        }
    });
});
