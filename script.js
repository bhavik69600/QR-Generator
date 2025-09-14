const generateBtn = document.getElementById('generate-btn');
const downloadBtn = document.getElementById('download-btn');
const qrCodeContainer = document.getElementById('qrcode');

let qrCodeInstance = null;

generateBtn.addEventListener('click', function() {
    const url = document.getElementById('url-input').value.trim();

    // Clear previous QR code if any
    qrCodeContainer.innerHTML = '';
    downloadBtn.disabled = true;

    if (!url) {
        alert('Please enter a URL');
        return;
    }

    // Generate QR code
    qrCodeInstance = new QRCode(qrCodeContainer, {
        text: url,
        width: 200,
        height: 200,
        colorDark : "#000000",
        colorLight : "#ffffff",
        correctLevel : QRCode.CorrectLevel.H
    });

    // Enable download button after QR code is generated
    setTimeout(() => {
        downloadBtn.disabled = false;
    }, 300);
});

downloadBtn.addEventListener('click', function() {
    if (!qrCodeInstance) return;

    // The QRCode library creates a div with a canvas or img inside
    const qrImg = qrCodeContainer.querySelector('img') || qrCodeContainer.querySelector('canvas');
    if (!qrImg) {
        alert('QR code image not found for download.');
        return;
    }

    let imgDataUrl = '';
    if (qrImg.tagName.toLowerCase() === 'img') {
        imgDataUrl = qrImg.src;
    } else if (qrImg.tagName.toLowerCase() === 'canvas') {
        imgDataUrl = qrImg.toDataURL("image/png");
    }

    // Create a temporary link to trigger download
    const downloadLink = document.createElement('a');
    downloadLink.href = imgDataUrl;
    downloadLink.download = 'qrcode.png';
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
});

// Popup modal logic
const popupModal = document.getElementById('popup-modal');
const closePopupBtn = document.getElementById('close-popup');

// Show modal on page load
window.onload = function() {
    popupModal.style.display = 'block';
};

// Close modal on clicking close button
closePopupBtn.onclick = function() {
    popupModal.style.display = 'none';
};

// Close modal on clicking outside the modal content
window.onclick = function(event) {
    if (event.target === popupModal) {
        popupModal.style.display = 'none';
    }
};
