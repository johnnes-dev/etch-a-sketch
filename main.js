// Create a default 16x16 grid when the page loads
addEventListener('load', () => {createGrid()});

// Change grid size when the button is clicked
btn.addEventListener('click', () => {
    let getUserValue;

    do {
        userInput = window.prompt('Enter new grid size (max 100):');
        if (userInput === null) return;
        getUserValue = Math.trunc(userInput);
    } while (isNaN(getUserValue) || getUserValue < 1 || getUserValue > 100);

    gridReset();
    createGrid(getUserValue);
})

// Remove all child nodes from the container
function gridReset() {
    const container = document.querySelector('#container');
    while (container.firstChild) {
        container.removeChild(container.firstChild);
    }
}

// Random a base color in HSL
function randomColor() {
    const h = Math.round(Math.random() * 360);
    const s = Math.round(Math.random() * 60) + 40; // avoid too pale colors or grayish
    const l = Math.round(Math.random() * 60) + 20; // avoid total black or white colors
    return {h, s, l};
}

// Set the base color for the grid and the complementary color for hover effect
function setGridColors() {
    const base = randomColor();
    const hover = { h: (base.h + 180) % 360, s: base.s, l: base.l };

    const baseColor = `hsl(${base.h}, ${base.s}%, ${base.l}%)`;
    const hoverColor = `hsl(${hover.h}, ${hover.s}%, ${hover.l}%)`;

    document.documentElement.style.setProperty('--gridBaseColor', baseColor);
    document.documentElement.style.setProperty('--gridHoverColor', hoverColor);
}

// Create a grid of square divs inside the container
function createGrid (gridSize = 16) {
    document.documentElement.style.setProperty('--gridSize', gridSize);
    
    const container = document.querySelector('#container');
    let squareDiv;
    
    for (let i = 0; i < gridSize; i++) {
        for (let j = 0; j < gridSize; j++) {
            squareDiv = document.createElement('div');
            squareDiv.className = 'squareInitial';
            container.appendChild(squareDiv);
        }
    }
    setGridColors();
    const hover = document.querySelectorAll('.squareInitial');
    return hoverEffect(hover);
}

// Change the color of the square div when hovered
function hoverEffect(hover) {
    hover.forEach( (squareDiv) => {
        squareDiv.addEventListener('mouseover', () => {
            if (squareDiv.className === 'squareInitial') {
                squareDiv.className = 'squareHovered';
                console.log('hovered');
            } else {
                squareDiv.className = 'squareInitial';
            }
        })
    })
}
