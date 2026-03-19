const cl = console.log;

const postForm = document.getElementById('postForm')
const title = document.getElementById('title')
const body = document.getElementById('body')
const userId = document.getElementById('userId')
const postContainer = document.getElementById('postContainer')
const spinner = document.getElementById('spinner')
const addpostBtn = document.getElementById('addpostBtn')
const updatepostBtn = document.getElementById('updatepostBtn')

function snakBar(msg, icon){
Swal.fire({
text: msg,
icon: icon,
timer:1500
})
}

let Base_URL="https://edit-86647-default-rtdb.firebaseio.com/"
let POST_URL=`${Base_URL}/post.json`   



let editId = null;

const onEdit = (ele) => {

    let parent = ele.closest(".col-md-4");
    editId = parent.id;

    let EDIT_URL = `${Base_URL}/post/${editId}.json`;

    let xhr = new XMLHttpRequest();

    xhr.open("GET", EDIT_URL);

    xhr.send();

    xhr.onload = function () {

        if (xhr.status >= 200 && xhr.status < 300) {

            let data = JSON.parse(xhr.response);

            title.value = data.title;
            body.value = data.body;
            userId.value = data.userId;


        }

    updatepostBtn.classList.remove("d-none");
    addpostBtn.classList.add("d-none");
    }
}


//      update post  ///



const onUpdate = () => {

    let UPDATE_OBJ = {
        title: title.value,
        body: body.value,
        userId: userId.value
    }

    let UPDATE_URL = `${Base_URL}/post/${editId}.json`

    let xhr = new XMLHttpRequest()

    xhr.open("PATCH", UPDATE_URL, true)

    xhr.send(JSON.stringify(UPDATE_OBJ))

    xhr.onload = function () {

        if (xhr.status >= 200 && xhr.status < 300) {

            // 🔹 Update UI
            let col = document.getElementById(editId)

            let h3 = col.querySelector(".card-header h3")
            let p = col.querySelector(".card-body p")

            h3.innerText = UPDATE_OBJ.title
            p.innerText = UPDATE_OBJ.body

            // 🔹 Reset form
            postForm.reset()

            // 🔹 Button toggle
            updatepostBtn.classList.add("d-none")
            addpostBtn.classList.remove("d-none")

            snakBar("Post Updated Successfully", "success")
        }
    }
}

updatepostBtn.addEventListener("click", onUpdate)
