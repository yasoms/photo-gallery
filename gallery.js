function upDate(previewPic) {
  console.log("Hovered:", previewPic.alt);
  console.log("Image source:", previewPic.src);

  const zoneApercu = document.getElementById("image");
  
  // Update text content with alt text
  zoneApercu.innerHTML = previewPic.alt;
  
  // Update background image with preview image source
  zoneApercu.style.backgroundImage = "url('" + previewPic.src + "')";
}

function unDo() {
  console.log("Mouse left the preview image");
  
  const zoneApercu = document.getElementById("image");
  
  // Reset background image and text to default
  zoneApercu.style.backgroundImage = "url('')";
  zoneApercu.innerHTML = "Hover over an image below to display here.";
}
