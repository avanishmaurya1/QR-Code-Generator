 function generateQR() {
    const input = document.getElementById("qrText").value;
    const imgBox = document.getElementById("imgBox");
    const downloadBtn = document.getElementById('downloadBtn');

    if (input.trim() === "") {
        alert("Please enter some text or URL");
        if (downloadBtn) downloadBtn.style.display = 'none';  
        return;
    }

    // QR Code library initialization
    const qr = qrcode(0, "L");
    qr.addData(input);
    qr.make();

    
    imgBox.innerHTML = qr.createImgTag(5, 2); // Perfect density ratio

     
    const qrImg = imgBox.querySelector('img');
    
    if (qrImg && downloadBtn) {
        
        downloadBtn.style.display = 'block'; 
        
        // Download handler function
        downloadBtn.onclick = function () {
            const downloadLink = document.createElement('a');
            downloadLink.href = qrImg.src; //  
            downloadLink.download = 'qr-code.png'; // Downloader filename
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink); // Clean up link element
        };
    }
}