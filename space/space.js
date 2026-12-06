//create star
let stars = [];
const queryString = window.location.search;
const urlParams = new URLSearchParams(queryString);
let starRate = urlParams.get('starRate');
let yourSpeed = urlParams.get('yourSpeed');

if (!starRate) {
  starRate = 50;
}
if (!yourSpeed) {
  yourSpeed = 30;
}

setInterval(moveStars,parseInt(starRate));
function moveStars() {
  let VW = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
  let newStarLoc = Math.floor(Math.random() * VW);
  let newStarSize = Math.floor(Math.random() * 6) + 1;
  let newStarName = generate();
  stars.push(newStarName);
  
  const newStar = document.createElement("div");
  newStar.id = newStarName;
  newStar.className = "stars";
  newStar.style = `background-color: white; width: ${newStarSize}px; height: ${newStarSize}px; position: absolute; top: 0px; left: ${newStarLoc}px; border-radius: 50%`;
  document.body.appendChild(newStar);
  //move and kill stars
  stars.forEach(moveStar);
}
  
function moveStar(star) {
  var starInQuestion = document.getElementById(star);
  let style = window.getComputedStyle(starInQuestion);
  let top = style.getPropertyValue('top');
  const location = parseInt(top);
  let VH = Math.max(document.documentElement.clientHeight || 0, window.innerHeight || 0);
  if (location > VH) {
    starInQuestion.remove();
    stars = stars.filter(e => e !== star);
  }
  const speed = parseInt(yourSpeed) - parseInt(style.getPropertyValue('width'));
  const newLocation = location + speed;
  starInQuestion.style.top=newLocation + "px";
}
  
function generate() {
  let length = 10;
  const characters = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  const charactersLength = characters.length;
  for (let i = 0; i < length; i++) {
    result += characters.charAt(Math.floor(Math.random() * charactersLength));
  }
  return result;
}
