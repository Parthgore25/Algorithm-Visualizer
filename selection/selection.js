let animationSpeed = 500;
const container = document.getElementById('array-container');
const pseudocodeLines = document.querySelectorAll('#pseudocode span');

let selectionSteps = [];
let currentStepIndex = 0;
let stepByStepMode = false;

document.getElementById('speed-control').addEventListener('change', function () {
    const speed = this.value;
    if (speed === 'fast') animationSpeed = 200;
    else if (speed === 'normal') animationSpeed = 500;
    else if (speed === 'slow') animationSpeed = 1000;
});

function sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

function createBoxes(arr) {
    container.innerHTML = '';
    arr.forEach((num, i) => {
        const box = document.createElement('div');
        box.className = 'array-box';
        box.innerText = num;
        box.dataset.index = i;
        box.style.transform = `translateX(${i * 70}px)`;
        container.appendChild(box);
    });
    container.style.width = `${arr.length * 70}px`;
}

function highlightBox(index, role) {
    const box = container.querySelector(`[data-index="${index}"]`);
    if (!box) return;
    box.classList.remove('sorted', 'current', 'min', 'swapped');
    if (role) box.classList.add(role);
}

function swapBoxesVisual(i, j) {
    return new Promise(resolve => {
        const box1 = container.querySelector(`[data-index="${i}"]`);
        const box2 = container.querySelector(`[data-index="${j}"]`);
        if (!box1 || !box2) return resolve();

        const tempTransform = box1.style.transform;
        box1.style.transform = box2.style.transform;
        box2.style.transform = tempTransform;

        box1.dataset.index = j;
        box2.dataset.index = i;

        setTimeout(resolve, animationSpeed);
    });
}

function highlightCodeLine(lineNumber) {
    pseudocodeLines.forEach((line, index) => {
        if (index === lineNumber) line.classList.add('highlight-line');
        else line.classList.remove('highlight-line');
    });
}

function highlightSwap(i, j) {
    const elements = document.querySelectorAll('.array-box');
    elements[i].classList.add('dashed-outline');
    elements[j].classList.add('dashed-outline');
    setTimeout(() => {
        elements[i].classList.remove('dashed-outline');
        elements[j].classList.remove('dashed-outline');
    }, animationSpeed);
}

function highlightAllSorted(color = '#15ff00') {
    const boxes = container.querySelectorAll('.array-box');
    boxes.forEach(box => {
        box.classList.remove('swapped', 'current', 'sorted');
        box.style.backgroundColor = color;
        box.style.setProperty('background-color', color, 'important');
    });
}

function showSortedOutput(arr) {
    let output = document.getElementById('sorted-output');
    if (!output) {
        output = document.createElement('div');
        output.id = 'sorted-output';
        output.style.color = '#F7E1D7';
        output.style.fontSize = '30px';
        output.style.textAlign = 'center';
        output.style.marginTop = '40px';
        output.style.width = '100%';
        output.style.display = 'block';
        container.parentElement.appendChild(output);
    }
    output.innerText = `Sorted Array: ${arr.join(' ')}`;
}

// STEP RECORDING
function recordSelectionSortSteps(arr) {
    selectionSteps = [];
    currentStepIndex = 0;

    selectionSteps.push({ type: 'highlightCode', line: 0 });

    for (let i = 0; i < arr.length - 1; i++) {
        selectionSteps.push({ type: 'highlightCode', line: 1 });
        selectionSteps.push({ type: 'highlightBox', index: i, role: 'current' });

        let minIndex = i;

        for (let j = i + 1; j < arr.length; j++) {
            selectionSteps.push({ type: 'highlightCode', line: 3 });
            selectionSteps.push({ type: 'highlightBox', index: j, role: 'swapped' });

            if (arr[j] < arr[minIndex]) {
                minIndex = j;
                selectionSteps.push({ type: 'highlightCode', line: 4 });
                selectionSteps.push({ type: 'highlightBox', index: minIndex, role: 'min' });
            }

            selectionSteps.push({ type: 'highlightBox', index: j, role: null });
        }

        if (minIndex !== i) {
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
            selectionSteps.push({ type: 'swap', i, j: minIndex });
        }

        selectionSteps.push({ type: 'highlightCode', line: 6 });
        selectionSteps.push({ type: 'highlightBox', index: i, role: 'sorted' });
    }

    selectionSteps.push({ type: 'highlightBox', index: arr.length - 1, role: 'sorted' });
    selectionSteps.push({ type: 'done', sorted: [...arr] });
}

async function runNextSelectionStep() {
    if (currentStepIndex >= selectionSteps.length) return;

    const step = selectionSteps[currentStepIndex];
    currentStepIndex++;

    switch (step.type) {
        case 'highlightCode':
            highlightCodeLine(step.line);  // Highlight the correct pseudocode line
            break;
        case 'highlightBox':
            highlightBox(step.index, step.role);  // Highlight the correct array element
            break;
        case 'swap':
            highlightSwap(step.i, step.j);   // Highlight swap action
            await swapBoxesVisual(step.i, step.j);  // Visual swap of boxes
            break;
        case 'done':
            highlightAllSorted();  // Mark sorting complete
            highlightCodeLine(-1);  // Clear the pseudocode highlight
            showSortedOutput(step.sorted);  // Display sorted output
            break;
    }
}



async function selectionSort(arr) {
    highlightCodeLine(0);
    await sleep(animationSpeed);

    for (let i = 0; i < arr.length - 1; i++) {
        highlightCodeLine(1);
        let minIndex = i;
        highlightBox(i, 'current');
        await sleep(animationSpeed);

        for (let j = i + 1; j < arr.length; j++) {
            highlightCodeLine(3);
            highlightBox(j, 'swapped');
            await sleep(animationSpeed);

            if (arr[j] < arr[minIndex]) {
                highlightCodeLine(4);
                minIndex = j;
                highlightBox(minIndex, 'min');
                await sleep(animationSpeed);
            }

            highlightBox(j, null);
        }

        if (minIndex !== i) {
            highlightSwap(i, minIndex);
            [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
            await swapBoxesVisual(i, minIndex);
        }

        highlightBox(i, 'sorted');
        highlightCodeLine(6);
        await sleep(animationSpeed);
    }

    highlightBox(arr.length - 1, 'sorted');
    highlightAllSorted();
    highlightCodeLine(-1);
    showSortedOutput(arr);
}

function run_selection_sort(stepMode = false) {
    const input = document.getElementById('user-input').value.trim();
    if (!input) return;

    const arr = input.split(/\s+/).map(Number);
    createBoxes(arr);
    stepByStepMode = stepMode;

    if (stepByStepMode) {
        recordSelectionSortSteps([...arr]);  // Just record steps — no execution here
        highlightCodeLine(-1);               // Clear any previous highlight
    } else {
        selectionSort([...arr]);             // Normal animation
    }
}


