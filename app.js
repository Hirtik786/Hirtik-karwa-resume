var name1 = document.getElementById("name1")
var email = document.getElementById("email")
var message = document.getElementById("message")
var alertmessage = document.getElementById("alertmessage")
alertmessage.style.display = "none"

function contact() {
    if (!name1.value.trim() || !email.value.trim() || !message.value.trim()) {
        alertmessage.textContent = "Please complete all fields."
        alertmessage.style.color = "red"
        alertmessage.style.display = "block"
        return
    }

    const subject = encodeURIComponent("Portfolio contact form enquiry")
    const body = encodeURIComponent(
        "Name: " + name1.value.trim() + "\n" +
        "Email: " + email.value.trim() + "\n\n" +
        "Message:\n" + message.value.trim()
    )

    alertmessage.textContent = "Opening your email application..."
    alertmessage.style.color = "green"
    alertmessage.style.display = "block"
    window.location.href = "mailto:karwahirtik@gmail.com?subject=" + subject + "&body=" + body
}

// Slider

let slideIndex = 1;
showSlides(slideIndex);

// Next/previous controls
function plusSlides(n) {
  showSlides(slideIndex += n);
}

// Thumbnail image controls
function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  let i;
  let slides = document.getElementsByClassName("mySlides");
  let dots = document.getElementsByClassName("dot1");
  if (n > slides.length) {slideIndex = 1}
  if (n < 1) {slideIndex = slides.length}
  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }
  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(" active", "");
  }
  slides[slideIndex-1].style.display = "block";
  dots[slideIndex-1].className += " active";
}