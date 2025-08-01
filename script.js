//POST DELETE PUT GET 

const API_URL = "https://688aef1d2a52cabb9f4f61bb.mockapi.io/api/v1/users"
const div = document.getElementById("users")
const addBtn = document.getElementById("add")
const box = document.querySelector(".box")
const inputs = document.querySelectorAll("input")
const add2Btn = document.getElementById("add2")

addBtn.onclick = function () {
    box.classList.toggle("hidden")
}

add2Btn.onclick = createUser
async function createUser() {
    const newUser = {
        name: inputs[0].value,
        avatar: inputs[1].value
    }

    await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newUser)
    })

    getUsers()
    inputs[0].value = ""
    inputs[1].value = ""
}

async function getUsers() {
    const res = await fetch(API_URL)
    const users = await res.json()
    showUsers(users)
}
getUsers()

function showUsers(list) {
    div.innerHTML = ""

    const deleteAllBtn = document.createElement("button")
    deleteAllBtn.textContent = "Удалить всех"
    deleteAllBtn.className = "bg-red-700 text-white px-4 py-2 rounded hover:bg-red-800 transition mb-6"
    deleteAllBtn.onclick = async () => {
        for (const user of list) {
            await fetch(`${API_URL}/${user.id}`, {
                method: "DELETE"
            })
        }
        getUsers()
    }

    div.appendChild(deleteAllBtn)

    const wrapper = document.createElement("div")
    wrapper.className = "flex flex-wrap gap-4"

    for (const u of list) {
        const card = document.createElement("div")
        card.className = "bg-white rounded-xl shadow-md p-4 w-48 text-center border"

        const img = document.createElement("img")
        img.src = u.avatar
        img.alt = u.name
        img.className = "w-24 h-24 object-cover rounded-full mx-auto"

        const name = document.createElement("h2")
        name.textContent = u.name
        name.className = "text-lg font-semibold mt-2"

        const delBtn = document.createElement("button")
        delBtn.textContent = "Удалить"
        delBtn.className = "mt-3 bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition"
        delBtn.onclick = async () => {
            await fetch(`${API_URL}/${u.id}`, {
                method: "DELETE"
            })
            getUsers()
        }

        card.appendChild(img)
        card.appendChild(name)
        card.appendChild(delBtn)
        wrapper.appendChild(card)
    }

    div.appendChild(wrapper)
}