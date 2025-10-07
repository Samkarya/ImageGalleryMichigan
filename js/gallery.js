// Function to update the main image display
function upDate(previewPic) {
    let galDiv = document.getElementById('image');
    galDiv.style.backgroundImage = "url('" + previewPic.src + "')";
    galDiv.innerHTML = previewPic.alt;
}

// Function to reset the main image display
function unDo() {
    let galDiv = document.getElementById('image');
    galDiv.style.backgroundImage = "url('')";
    galDiv.innerHTML = 'Hover over an image below to display here.';
}

// Function to add tabindex to all preview images
function addTabIndex() {
    console.log('Page loaded - adding tabindex attributes');
    
    let previewImages = document.querySelectorAll('.preview');
    
    for (let i = 0; i < previewImages.length; i++) {
        previewImages[i].setAttribute('tabindex', '0');
        console.log('Added tabindex to image ' + (i + 1));
    }
}