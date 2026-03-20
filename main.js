document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const numbersContainer = document.querySelector('.lotto-numbers');
    const body = document.body;

    function generateNumbers() {
        numbersContainer.innerHTML = ''; // Clear previous numbers
        const numbers = new Set();
        while (numbers.size < 6) {
            const randomNumber = Math.floor(Math.random() * 45) + 1;
            numbers.add(randomNumber);
        }

        const sortedNumbers = Array.from(numbers).sort((a, b) => a - b);

        sortedNumbers.forEach(number => {
            const numberDiv = document.createElement('div');
            numberDiv.className = 'lotto-number';
            numberDiv.textContent = number;
            numbersContainer.appendChild(numberDiv);
        });
    }

    function toggleTheme() {
        body.classList.toggle('dark-mode');
    }

    generateBtn.addEventListener('click', generateNumbers);
    themeToggleBtn.addEventListener('click', toggleTheme);

    // Generate numbers on initial load
    generateNumbers();
});
