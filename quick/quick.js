let animationSpeed = 500;
let steps = [];
let currentStep = 0;
let arrSnapshot = [];
let sortingInProgress = false;

const container = document.getElementById('array-container');
const pseudocodeLines = document.querySelectorAll('#pseudocode span');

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

    const containerWidth = arr.length * 70;
    container.style.width = `${containerWidth}px`;
}

function highlightBox(index, role) {
    const box = container.querySelector(`[data-index="${index}"]`);
    if (!box) return;
    box.classList.remove('pivot', 'active', 'sorted');
    if (role) box.classList.add(role);
}

function highlightSwap(i, j) {
    const box1 = container.querySelector(`[data-index="${i}"]`);
    const box2 = container.querySelector(`[data-index="${j}"]`);
    if (!box1 || !box2) return;

    box1.classList.add('dashed-outline');
    box2.classList.add('dashed-outline');

    setTimeout(() => {
        box1.classList.remove('dashed-outline');
        box2.classList.remove('dashed-outline');
    }, animationSpeed);
}

function swapBoxesVisual(i, j) {
    return new Promise(resolve => {
        const box1 = container.querySelector(`[data-index="${i}"]`);
        const box2 = container.querySelector(`[data-index="${j}"]`);

        if (!box1 || !box2) return resolve();

        highlightSwap(i, j);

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
        line.classList.toggle('highlight-line', index === lineNumber);
    });
}

async function quickSort(arr, left, right) {
    highlightCodeLine(1);
    if (left >= right) return;

    highlightCodeLine(2);
    await sleep(animationSpeed);

    let pivotIndex = right;
    highlightCodeLine(3);
    let pivotValue = arr[pivotIndex];
    highlightBox(pivotIndex, 'pivot');
    let i = left;

    for (let j = left; j < right; j++) {
        highlightCodeLine(8);
        highlightBox(j, 'active');
        await sleep(animationSpeed);

        highlightCodeLine(9);
        if (arr[j] < pivotValue) {
            highlightCodeLine(10);
            [arr[i], arr[j]] = [arr[j], arr[i]];
            await swapBoxesVisual(i, j);
            highlightBox(i, null);
            i++;
        }

        highlightBox(j, null);
    }

    highlightCodeLine(12);
    [arr[i], arr[pivotIndex]] = [arr[pivotIndex], arr[i]];
    await swapBoxesVisual(i, pivotIndex);
    highlightBox(i, 'sorted');

    await sleep(animationSpeed);
    highlightCodeLine(4);
    await quickSort(arr, left, i - 1);
    highlightCodeLine(5);
    await quickSort(arr, i + 1, right);
}

function run_quick_sort() {
    const input = document.getElementById('user-input').value.trim();
    if (!input) return;

    const arr = input.split(/\s+/).map(Number);
    createBoxes(arr);
    let sortingArray = [...arr];

    quickSort(sortingArray, 0, sortingArray.length - 1).then(() => {
        highlightAllSorted(); 
        showSortedOutput(sortingArray);
        highlightCodeLine(-1);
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

function highlightAllSorted(color = '#15ff00') {
    const boxes = container.querySelectorAll('.array-box');
    boxes.forEach(box => {
        box.style.backgroundColor = color;
    });
}

function next_step_sort() {
    alert("Step-by-step sorting not implemented in this version.");
}
