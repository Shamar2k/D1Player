// SELECTING ELEMENTS
let input1 = document.querySelector(".questionOne");
let input2 = document.querySelector(".questionTwo");
let button = document.querySelector("button");
let result = document.querySelector(".result-text");
let resultImage = document.querySelector(".result-image");

button.onclick = function() {
  // Capture values from the boxes
  let player = input1.value;
  let team = input2.value;

  // Make image visible
  resultImage.style.display = "block";

  // Use the logic from your slides (image_10d55a.png)
  if (player === "Curry" && team === "Warriors") {
      result.innerHTML = "Best team in the league";
      resultImage.src = "https://cdn.nba.com/headshots/nba/latest/1040x760/201939.png";
  } else if (player === "Butler" || team === "Heat") {
      result.innerHTML = "Team been mid since butler left";
      resultImage.src = "https://legacymedia.sportsplatform.io/image/upload/x_0,y_105,w_1800,h_1195,c_crop/v1725117966/nfcx69ajybsmn76tfekr.jpg";
  } else if (player === "Lebron") {
      result.innerHTML = "Can't go wrong with the goat";
      resultImage.src = "https://m.media-amazon.com/images/I/81MoV7qLkrL._AC_UF1000,1000_QL80_.jpg";
  } else {
      result.innerHTML = "You know ball!";
      resultImage.src = "https://images.unsplash.com/photo-1546519638-68e109498ffc?q=80&w=1000&auto=format&fit=crop";
  }
};