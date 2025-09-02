function toggleMenu() {
  var menu = document.getElementById('menu');
  if (menu.style.display === "flex") {
    menu.style.display = "none";
  } else {
    menu.style.display = "flex";
  }
}

function handleSubmit() {
  alert("Thank you! Your message has been sent.");
  return false; // prevent reload
}


}
