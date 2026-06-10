const button = document.getElementById('flowerBtn');
const bouquet = document.getElementById('bouquet-container');

button.addEventListener('click', () => {
    bouquet.classList.add('show');
            
    button.textContent = "Regarde comme c'est joli ! ✨";
    button.style.backgroundColor = "#4caf50";
    button.style.boxShadow = "0 4px 15px rgba(76, 175, 80, 0.4)";
});