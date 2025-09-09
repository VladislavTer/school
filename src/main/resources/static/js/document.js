const downloadBtnArray = document.querySelectorAll(".download-btn");

function updateDocumentButton(activeButton) {
    window.location.href = activeButton.dataset.href;
}

downloadBtnArray.forEach((btn) => {
    btn.addEventListener('click', function() {
        updateDocumentButton(btn);
    });
});