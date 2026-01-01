const input = document.getElementsByTagName("input")[0];
const button = document.getElementById("btn");
const img = document.getElementsByTagName("img")[0];
const slider = document.getElementsByClassName("slider-container")[0];
const container = document.getElementsByClassName("container")[0];
const view = document.getElementsByClassName("view")[0];
const download = document.getElementsByClassName("download")[0]

let mode = "qr";

slider.addEventListener('click', (e) => {
    const clicked = e.target.closest(".slider-btn");
    if (!clicked) return;

    slider.querySelectorAll(".slider-btn")
        .forEach(item => item.classList.remove("active"));

    clicked.classList.add("active");

    if (clicked.innerHTML == "QR Code") {
        mode = "qr";
    };

    if (clicked.innerHTML == "Barcode") {
        mode = "barcode";
    };
});

async function downloadImage() {

    const response = await fetch(img.src);
    const blob = await response.blob();

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "image.jpg";
    link.click();

    URL.revokeObjectURL(url);
}

button.addEventListener('click', () => {
    if (input.value.length == 0) {
        input.placeholder = "Enter Something Valid!";
        return;
    };
    try {
        if (mode == "qr") {
            img.src = `${`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=`}${(input.value)}`;
            view.style.display = "block";
            view.innerHTML = "View QR Code";
            download.style.display = "block";
        };
        if (mode == "barcode") {
            img.src =
                "https://bwipjs-api.metafloor.com/?bcid=code128&text=" + encodeURIComponent(input.value);
            view.style.display = "block";
            view.innerHTML = "View Barcode";
            download.style.display = "block";
        };
        view.addEventListener('click', (e) => {
            e.preventDefault();

            window.open(img.src, "_blank");
        });
        download.addEventListener('click', (e) => {
            e.preventDefault();

            downloadImage();
        });
    }
    catch (err) {
        input.placeholder = "Enter Something Valid!";
    };

});
