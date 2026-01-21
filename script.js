const textElement = document.getElementById('text');
const options = document.getElementById('options');
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const mainBox = document.getElementById('mainBox');

const message = "Life is often a collection of blurred frames and unfinished prose, yet you remain the most vivid chapter I have ever read. I find myself admiring the art you represent from afar. If you would allow me the grace of courting you, simply tell me so. And if my words find no home in your heart, feel free to leave this letter to the wind. I only wished for you to know that somewhere in this world, someone views you as their favorite masterpiece.";

let i = 0;
function typeWriter() {
    if (i < message.length) {
        textElement.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 45); 
    } else {
        options.style.display = 'block';
    }
}

// Fade out if she chooses 'Ignore'
noBtn.addEventListener('click', () => {
    mainBox.style.opacity = '0';
    setTimeout(() => {
        mainBox.innerHTML = "<p style='color: white; font-style: italic;'>Then let this be a quiet secret between the pages. Have a lovely day.</p>";
        mainBox.style.opacity = '1';
    }, 1000);
});

yesBtn.addEventListener('click', () => {
    mainBox.innerHTML = `
        <h1 style="color: #d4af37; font-family: 'Special Elite';">The First Page.</h1>
        <p style="color: white; font-style: italic;">I look forward to every word we write together.</p>
        <div style="font-size: 1.5rem; margin-top: 20px;">📖✨</div>
    `;
});

window.onload = typeWriter;