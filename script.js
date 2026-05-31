let input = document.getElementById("task");
let list  = document.querySelector(".list");

/* Show Saved Data After Refresh */
window.onload = function()
{
    list.innerHTML = localStorage.getItem("data");

    addEvents();
}

function add(event)
{
    event.preventDefault();

    if(input.value == "")
    {
        alert("Please add task !!!");
    }
    else
    {
        /* list created */
        let newElement = document.createElement("ul");

        newElement.innerHTML = `
            <input type="checkbox" class="check">

            <span>${input.value}</span>

            <i class="fa-solid fa-trash"></i>
        `;

        list.appendChild(newElement);

        input.value = "";

        /* remove task */
        newElement.querySelector("i").addEventListener("click", remove);

        function remove()
        {
            newElement.remove();

            saveData();
        }

        let checkbox = newElement.querySelector(".check");
        let taskText = newElement.querySelector("span");

        checkbox.addEventListener("change", function()
        {
            if(checkbox.checked)
            {
                taskText.classList.add("completed");
            }
            else
            {
                taskText.classList.remove("completed");
            }

            saveData();
        });

        saveData();
    }
}

/* Save Data */
function saveData()
{
    localStorage.setItem("data", list.innerHTML);
}

/* Re-add Events After Refresh */
function addEvents()
{
    let tasks = document.querySelectorAll(".list ul");

    tasks.forEach(function(task)
    {
        let deleteBtn = task.querySelector("i");
        let checkbox = task.querySelector(".check");
        let taskText = task.querySelector("span");

        deleteBtn.addEventListener("click", function()
        {
            task.remove();

            saveData();
        });

        checkbox.addEventListener("change", function()
        {
            if(checkbox.checked)
            {
                taskText.classList.add("completed");
            }
            else
            {
                taskText.classList.remove("completed");
            }

            saveData();
        });
    });
}