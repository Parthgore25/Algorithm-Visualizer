let animationSpeed = 500;
const container = document.getElementById('array-container');
const pseudocodeLines = document.querySelectorAll('#pseudocode span');

let insertionSteps = [];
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
        box.className = 'array-insert-box';
        box.innerText = num;
        box.dataset.index = i;
        box.style.transform = `translateX(${i * 70}px)`;
        container.appendChild(box);
    });

    const containerWidth = arr.length * 70;
    container.style.width = `${containerWidth}px`;
}

function highlightBox(index, role) {
    const box = container.querySelector(`[data-index="${index}"]`);
    if (!box) return;

    box.classList.remove('pivot', 'active', 'sorted');
    if (role) box.classList.add(role);
}

function swapBoxesVisual(i, j) {
    return new Promise(resolve => {
        const box1 = container.querySelector(`[data-index="${i}"]`);
        const box2 = container.querySelector(`[data-index="${j}"]`);
        if (!box1 || !box2) return resolve();

        box1.classList.add('dashed-outline');
        box2.classList.add('dashed-outline');

        const tempTransform = box1.style.transform;
        box1.style.transform = box2.style.transform;
        box2.style.transform = tempTransform;

        box1.dataset.index = j;
        box2.dataset.index = i;

        setTimeout(() => {
            box1.classList.remove('dashed-outline');
            box2.classList.remove('dashed-outline');
            resolve();
        }, animationSpeed);
    });
}

function highlightCodeLine(lineNumber) {
    pseudocodeLines.forEach((line, index) => {
        if (index === lineNumber) line.classList.add('highlight-line');
        else line.classList.remove('highlight-line');
    });
}

function highlightAllSorted(color = '#15ff00') {
    const boxes = container.querySelectorAll('.array-insert-box');
    boxes.forEach(box => {
        box.classList.remove('pivot', 'active', 'sorted');
        box.style.backgroundColor = color;
    });
}

function showSortedOutput(arr) {
    let output = document.getElementById('sorted-output');
    if (!output) {
        output = document.createElement('div');
        output.id = 'sorted-output';
        output.style.color = '#15ff00';
        output.style.fontSize = '30px';
        output.style.textAlign = 'center';
        output.style.marginTop = '40px';
        output.style.width = '100%';
        output.style.display = 'block';
        container.parentElement.appendChild(output);
    }
    output.innerText = `Sorted Array: ${arr.join(' ')}`;
}

function recordInsertionSortSteps(arr) {
    insertionSteps = [];
    currentStepIndex = 0;

    insertionSteps.push({ type: 'highlightCode', line: 0 });

    for (let i = 1; i < arr.length; i++) {
        let key = arr[i];
        let j = i - 1;

        insertionSteps.push({ type: 'highlightCode', line: 1 });
        insertionSteps.push({ type: 'highlightBox', index: i, role: 'pivot' });
        insertionSteps.push({ type: 'highlightCode', line: 2 });
        insertionSteps.push({ type: 'highlightCode', line: 3 });

        while (j >= 0 && arr[j] > key) {
            insertionSteps.push({ type: 'highlightCode', line: 4 });
            insertionSteps.push({ type: 'highlightBox', index: j, role: 'active' });

            [arr[j + 1], arr[j]] = [arr[j], arr[j + 1]];
            insertionSteps.push({ type: 'swap', i: j, j: j + 1 });
            insertionSteps.push({ type: 'highlightBox', index: j + 1, role: null });

            j--;
        }

        insertionSteps.push({ type: 'highlightCode', line: 7 });
        insertionSteps.push({ type: 'highlightBox', index: i, role: null });
    }

    insertionSteps.push({ type: 'done', sorted: [...arr] });
}

async function runNextInsertionStep() {
    if (currentStepIndex >= insertionSteps.length) return;

    const step = insertionSteps[currentStepIndex];
    currentStepIndex++;

    switch (step.type) {
        case 'highlightCode':
            highlightCodeLine(step.line);
            break;
        case 'highlightBox':
            highlightBox(step.index, step.role);
            break;
        case 'swap':
            await swapBoxesVisual(step.i, step.j);
            break;
        case 'done':
            highlightAllSorted();
            highlightCodeLine(-1);
            showSortedOutput(step.sorted);
            break;
    }
}

async function insertionSort(arr) {
    highlightCodeLine(0);
    await sleep(animationSpeed);

    for (let i = 1; i < arr.length; i++) {
        highlightCodeLine(1);
        let key = arr[i];
        let j = i - 1;

        highlightBox(i, 'pivot');
        await sleep(animationSpeed);

        highlightCodeLine(2);
        highlightCodeLine(3);

        while (j >= 0 && arr[j] > key) {
            highlightCodeLine(4);

            highlightBox(j, 'active');
            await sleep(animationSpeed);

            [arr[j + 1], arr[j]] = [arr[j], arr[j + 1]];
            await swapBoxesVisual(j, j + 1);
            highlightBox(j + 1, null);

            j--;

            await sleep(animationSpeed);
        }

        highlightCodeLine(7);
        highlightBox(i, null);
        await sleep(animationSpeed);
    }

    highlightAllSorted();
    highlightCodeLine(-1);
    showSortedOutput(arr);
}

function run_insertion_sort(stepMode = false) {
    const input = document.getElementById('user-input').value.trim();
    if (!input) return;

    const arr = input.split(/\s+/).map(Number);
    createBoxes(arr);

    stepByStepMode = stepMode;

    if (stepByStepMode) {
        recordInsertionSortSteps([...arr]);
    } else {
        insertionSort([...arr]);
    }
}
