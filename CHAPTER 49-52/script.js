// ANSWER1

// const form = document.getElementById('signupForm');
// const output = document.getElementById('output');

// form.addEventListener('submit', function(e) {
//   e.preventDefault(); // prevent page reload

//   const name = document.getElementById('name').value;
//   const email = document.getElementById('email').value;
//   const password = document.getElementById('password').value;

//   output.style.display = 'block';
//   output.innerHTML = `
//     <h3>Form Data</h3>
//     <p><strong>Name:</strong> ${name}</p>
//     <p><strong>Email:</strong> ${email}</p>
//     <p><strong>Password:</strong> ${password}</p>
//   `;

//   form.reset(); // clear form
// });

// ANSWER2
// document.getElementById("myBtn").addEventListener("click", function () {
//   let dots = document.querySelector(".dots");
//   let moreText = document.querySelector(".more-text");
//   let btnText = document.getElementById("myBtn");

//   if (dots.style.display === "none") {
//     dots.style.display = "inline";
//     btnText.innerHTML = "Read more";
//     moreText.style.display = "none";
//   } else {
//     dots.style.display = "none";
//     btnText.innerHTML = "Read less";
//     moreText.style.display = "inline";
//   }
// });

// ANSWER3
let students = []; // Array to store student objects

// 1. Function to RENDER/UPDATE the table
function renderTable() {
    const tbody = document.querySelector('#studentTable tbody');
    tbody.innerHTML = ''; // Clear existing table rows

    students.forEach((student, index) => {
        const row = tbody.insertRow();
        row.insertCell().textContent = student.name;
        row.insertCell().textContent = student.id;

        // Create the Actions cell with Edit and Delete buttons
        const actionCell = row.insertCell();
        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        // Assign index to button for easy identification
        editBtn.onclick = () => showEditForm(index); 

        const deleteBtn = document.createElement('button');
        deleteBtn.textContent = 'Delete';
        deleteBtn.onclick = () => deleteStudent(index);

        actionCell.appendChild(editBtn);
        actionCell.appendChild(deleteBtn);
    });
}

// 2. Function to ADD a student (Create)
document.getElementById('addStudentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const newStudent = {
        name: document.getElementById('name').value,
        id: document.getElementById('id').value
    };
    students.push(newStudent);
    this.reset(); // Clear the form
    renderTable();
});

// 3. Function to DELETE a student
function deleteStudent(index) {
    // Remove one element starting at the specified index
    students.splice(index, 1); 
    renderTable();
}

// 4. Functions for EDIT functionality (Update)
function showEditForm(index) {
    const student = students[index];

    // Populate the hidden form with the current student's data
    document.getElementById('editIndex').value = index; // Store the array index
    document.getElementById('editName').value = student.name;
    document.getElementById('editId').value = student.id;

    // Show the hidden form
    document.getElementById('editFormContainer').style.display = 'block';
}

function cancelEdit() {
    document.getElementById('editFormContainer').style.display = 'none';
}

document.getElementById('editStudentForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const index = document.getElementById('editIndex').value;
    
    // Update the student object in the array
    students[index].name = document.getElementById('editName').value;
    students[index].id = document.getElementById('editId').value;
    
    // Hide the form and re-render the table
    document.getElementById('editFormContainer').style.display = 'none';
    renderTable();
});

// Initial call to display an empty table or pre-existing data
renderTable();