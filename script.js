let jokes = ["What do you call it when a snowman has a temper tantrum? A meltdown.",
"Why are elevator jokes so good? Because they work on so many levels.",
"What do you call advice from a cow? Beef Tips.",
"Why are pediatricians always so grumpy? They have little patients.",
"Why did the scarecrow win an award? Because he was outstanding in his field.",
"Why did the melon jump into the lake? It wanted to be a water-melon.",
"What did the duck say when it bought lipstick? “Put it on my bill.”",
"What do you call a pig that does karate? A pork chop."];   

function generateJoke() {
  let joke = jokes[Math.floor(Math.random() * jokes.length)];
  document.getElementById("joke").innerText = joke;
}