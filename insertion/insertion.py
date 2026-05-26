from js import document
from pyscript import display
import asyncio

sorting_steps = []
current_step = 0
manual_mode = False

def get_speed():
    speed = document.getElementById("speed-control").value
    return {"fast": 0.1, "normal": 0.5, "slow": 1.0}[speed]

def create_array_display(arr):
    container = document.getElementById("array-container")
    container.innerHTML = ""
    for value in arr:
        bar = document.createElement("div")
        bar.classList.add("array-box")
        bar.innerText = str(value)
        container.appendChild(bar)

async def update_visualization(arr, highlight=[]):
    bars = document.getElementById("array-container").children
    for i in range(len(arr)):
        bar = bars[i]
        bar.innerText = str(arr[i])
        bar.className = "array-box"
        if i in highlight:
            bar.classList.add("swapping")
        await asyncio.sleep(0.01)
    await asyncio.sleep(get_speed())

async def insertion_sort(arr):
    global sorting_steps
    n = len(arr)
    for i in range(1, n):
        key = arr[i]
        j = i - 1

        while j >= 0 and arr[j] > key:
            arr[j + 1] = arr[j]
            j -= 1
            sorting_steps.append(arr[:])
            if not manual_mode:
                await update_visualization(arr, [j+1])

        arr[j + 1] = key
        sorting_steps.append(arr[:])
        if not manual_mode:
            await update_visualization(arr, [j+1])

async def run_insertion_sort(event=None):
    global sorting_steps, current_step, manual_mode
    manual_mode = False
    sorting_steps = []
    current_step = 0

    user_input = document.getElementById("user-input").value
    if not user_input.strip():
        display("Please enter numbers!", target="array-container")
        return

    try:
        arr = list(map(int, user_input.split()))
        create_array_display(arr)
        await insertion_sort(arr)
        display("Sorted Array: " + " ".join(map(str, arr)), target="array-container")
    except ValueError:
        display("Invalid input! Please enter numbers separated by spaces.", target="array-container")

async def next_step_sort(event=None):
    global current_step, sorting_steps, manual_mode
    manual_mode = True

    if current_step < len(sorting_steps):
        arr = sorting_steps[current_step]
        current_step += 1
        await update_visualization(arr)

globals()["run_insertion_sort"] = run_insertion_sort
globals()["next_step_sort"] = next_step_sort
