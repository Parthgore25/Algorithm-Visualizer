let steps = [];
let isSorting = false;
let currentStep = 0;

function getSpeed() {
    const speed = document.getElementById("speed-control").value;
    if (speed === "fast") return 300;
    if (speed === "normal") return 800;
    return 1500;
}

function resetVisualization() {
    steps = [];
    currentStep = 0;
    document.getElementById("array-container").innerHTML = "";
    document.getElementById("sorted-output").innerText = "";
}

function run_merge_sort() {
    if (isSorting) return;
    resetVisualization();

    const input = document.getElementById("user-input").value;
    let arr = input.split(" ").map(Number).filter(n => !isNaN(n));
    if (arr.length === 0) return;

    generateFlatMergeSteps(arr.slice());
    isSorting = true;
    playSteps(getSpeed());
}

function generateFlatMergeSteps(arr) {
    steps.push({ array: arr.slice(), chunks: [{ start: 0, end: arr.length }] });

    let width = 1;
    while (width < arr.length) {
        let temp = [];
        let chunks = [];
        for (let i = 0; i < arr.length; i += 2 * width) {
            const left = arr.slice(i, i + width);
            const right = arr.slice(i + width, i + 2 * width);
            const merged = merge(left, right);
            chunks.push({ start: temp.length, end: temp.length + merged.length });
            temp.push(...merged);
        }
        arr = temp;
        steps.push({ array: arr.slice(), chunks: chunks });
        width *= 2;
    }
}

function merge(left, right) {
    let result = [];
    let i = 0, j = 0;
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            result.push(left[i++]);
        } else {
            result.push(right[j++]);
        }
    }
    return result.concat(left.slice(i)).concat(right.slice(j));
}

function playSteps(speed) {
    if (currentStep >= steps.length) {
        isSorting = false;
        // Get the final sorted array from the last step and display it
        const finalSortedArray = steps[steps.length - 1].array;
        document.getElementById("sorted-output").innerText = `Sorted Array: [${finalSortedArray.join(", ")}]`; // Display the sorted array
        return;
    }

    renderRowAnimated(steps[currentStep], currentStep > 0 ? steps[currentStep - 1] : null);
    currentStep++;
    setTimeout(() => playSteps(speed), speed + 100);
}


function renderRowAnimated(currentStepData, previousStepData) {
    const container = document.getElementById("array-container");
    const row = document.createElement("div");
    row.className = "merge-array-row";

    currentStepData.chunks.forEach((chunk, index) => {
        for (let i = chunk.start; i < chunk.end; i++) {
            const box = document.createElement("div");
            box.className = "merge-array-box";
            box.innerText = currentStepData.array[i];
            box.classList.add(`color-${index % 7}`);

            if (previousStepData) {
                const prevIndex = previousStepData.array.indexOf(currentStepData.array[i]);
                if (prevIndex !== -1) {
                    const shift = (prevIndex - i) * 50;
                    box.style.transform = `translateX(${shift}px)`;
                    setTimeout(() => {
                        box.style.transform = "translateX(0px)";
                    }, 50);
                }
            }

            row.appendChild(box);
        }
    });

    const chunkSize = currentStepData.chunks.length;
    if (chunkSize === 1 && currentStepData.array.length === 1) {
        highlightLine(1); // base case
    } else if (chunkSize === 1) {
        highlightLine(6); // return merged
    } else {
        highlightLine(4); // left + right recursive call
    }

    container.appendChild(row);
}

function highlightLine(lineNumber) {
    const allLines = document.querySelectorAll("#merge-algo span");
    allLines.forEach(line => line.classList.remove("highlight-line"));

    const line = document.getElementById(`line-${lineNumber}`);
    if (line) {
        line.classList.add("highlight-line");
    }
}

function next_step_sort() {
    if (isSorting || currentStep >= steps.length) return;
    renderRowAnimated(steps[currentStep], currentStep > 0 ? steps[currentStep - 1] : null);
    currentStep++;
}
