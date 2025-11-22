let students = JSON.parse(localStorage.getItem("students")) || [];

window.onload = function () {
    students.forEach(data => createCard(data));
};

function addDetail() {
    let name = document.getElementById('name').value;
    let cnic = document.getElementById('cnic').value;
    let batch = document.getElementById('batch').value;
    let rollnumber = document.getElementById('rollnumber').value;

    if (!name || !cnic || !batch || !rollnumber) {
        alert("Please fill all fields!");
        return;
    }

    let studentObj = {
        name,
        cnic,
        batch,
        rollnumber
    };

    students.push(studentObj);
    localStorage.setItem("students", JSON.stringify(students));

    createCard(studentObj);

    document.getElementById('name').value = '';
    document.getElementById('cnic').value = '';
    document.getElementById('batch').value = '';
    document.getElementById('rollnumber').value = '';
}

function createCard(student) {

    let card = document.createElement('div');
    card.classList.add('idcard');

    card.innerHTML = `
        <div class="title">Student ID Card</div>

        <div class="field"><span class="label">Name:</span> 
            <span class="nameValue">${student.name}</span>
        </div>

        <div class="field"><span class="label">CNIC:</span> ${student.cnic}</div>
        <div class="field"><span class="label">Batch:</span> ${student.batch}</div>
        <div class="field"><span class="label">Roll No:</span> ${student.rollnumber}</div>

        <div class="card-buttons">
            <button class="editBtn">EDIT</button>
            <button class="deleteBtn">DELETE</button>
        </div>
    `;

    document.getElementById('printcard').appendChild(card);

    card.querySelector(".editBtn").addEventListener("click", function () {
        let newName = prompt("Enter new name:", student.name);

        if (newName && newName.trim() !== "") {
            student.name = newName.trim();
            card.querySelector(".nameValue").textContent = newName;

            localStorage.setItem("students", JSON.stringify(students));
        }
    });

    card.querySelector(".deleteBtn").addEventListener("click", function () {

        students = students.filter(s => !(s.name === student.name && s.cnic === student.cnic));

        localStorage.setItem("students", JSON.stringify(students));

        card.remove();
    });
}

function deleteAll() {
    students = [];
    localStorage.removeItem("students");
    document.getElementById('printcard').innerHTML = '';
}
