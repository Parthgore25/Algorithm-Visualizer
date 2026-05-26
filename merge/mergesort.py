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

async def merge(arr, left, right):
    i = j = k = 0
    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            arr[k] = left[i]
            i += 1
        else:
            arr[k] = right[j]
            j += 1
        k += 1
        sorting_steps.append(arr[:])
        if not manual_mode:
            await update_visualization(arr, [k - 1])

    while i < len(left):
        arr[k] = left[i]
        i += 1
        k += 1
        sorting_steps.append(arr[:])
        if not manual_mode:
            await update_visualization(arr, [k - 1])

    while j < len(right):
        arr[k] = right[j]
        j += 1
        k += 1
        sorting_steps.append(arr[:])
        if not manual_mode:
            await update_visualization(arr, [k - 1])

async def merge_sort(arr):
    if len(arr) > 1:
        mid = len(arr) // 2
        left = arr[:mid]
        right = arr[mid:]

        await merge_sort(left)
        await merge_sort(right)

        await merge(arr, left, right)

async def run_merge_sort(event=None):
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
        await merge_sort(arr)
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

globals()["run_merge_sort"] = run_merge_sort
globals()["next_step_sort"] = next_step_sort

