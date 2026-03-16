

const colors = [
  "#f0f4f8",  // default light blue
  "#fff3e0",  // warm orange
  "#e8f5e9",  // light green
  "#fce4ec",  // light pink
  "#e3f2fd",  // light blue
  "#f3e5f5",  // light purple
];

let colorIndex = 0;

function changeBackground() {
  colorIndex = (colorIndex + 1) % colors.length;
  document.getElementById("mainBody").style.backgroundColor = colors[colorIndex];
}

function resetBackground() {
  colorIndex = 0;
  document.getElementById("mainBody").style.backgroundColor = "#f0f4f8";
}