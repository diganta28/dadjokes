// Array of jokes
const jokes = [
    "Why don't scientists trust atoms? Because they make up everything! 🤣",
    "Why did the scarecrow win an award? Because he was outstanding in his field! 🌾",
    "Why don't skeletons fight each other? They don't have the guts. 💀",
    "What do you call fake spaghetti? An impasta! 🍝",
    "Why was the math book sad? Because it had too many problems. 📚"
  ];
  
  // Function to generate a random joke
  function generateJoke() {
    const randomIndex = Math.floor(Math.random() * jokes.length);
    return jokes[randomIndex];
  }
  
  // Get elements from the DOM
  const jokeElement = document.getElementById('joke');
  const jokeBtn = document.getElementById('jokeBtn');
  
  // Add event listener to the button
  jokeBtn.addEventListener('click', () => {
    const joke = generateJoke();
    jokeElement.textContent = joke;
    
    // Add animation effect
    jokeElement.classList.add('joke-fade');
    
    // Remove animation class after animation ends
    jokeElement.addEventListener('animationend', () => {
      jokeElement.classList.remove('joke-fade');
    });
  
    // Play a funny sound
    playSound();
  });
  
  // Function to play a sound
  function playSound() {
    const audio = new Audio('https://www.myinstants.com/media/sounds/trololo-sound.mp3');
    audio.play();
  }
  