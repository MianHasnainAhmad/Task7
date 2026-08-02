// ==============================
// Select Elements
// ==============================

const studentForm = document.getElementById("studentForm");

const fullName = document.getElementById("fullName");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const course = document.getElementById("course");


const nameError = document.getElementById("nameError");
const emailError = document.getElementById("emailError");
const phoneError = document.getElementById("phoneError");
const courseError = document.getElementById("courseError");


const studentTableBody = document.getElementById("studentTableBody");

const studentCount = document.getElementById("studentCount");


// ==============================
// Variables
// ==============================

let count = 0;

let editRow = null;


// ==============================
// Submit Form
// ==============================

studentForm.addEventListener("submit", function(event){

    event.preventDefault();


    let nameValue = fullName.value.trim();
    let emailValue = email.value.trim();
    let phoneValue = phone.value.trim();
    let courseValue = course.value.trim();



    // Clear Errors

    nameError.textContent = "";
    emailError.textContent = "";
    phoneError.textContent = "";
    courseError.textContent = "";


    let isValid = true;


    const namePattern = /^[A-Za-z\s]+$/;

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const phonePattern = /^03\d{9}$/;



    // Name Validation

    if(nameValue === ""){

        nameError.textContent = "Full Name is required";
        isValid = false;

    }

    else if(!namePattern.test(nameValue)){

        nameError.textContent = "Only letters allowed";
        isValid = false;

    }



    // Email Validation

    if(emailValue === ""){

        emailError.textContent = "Email is required";
        isValid = false;

    }

    else if(!emailPattern.test(emailValue)){

        emailError.textContent = "Invalid email";
        isValid = false;

    }



    // Phone Validation

    if(phoneValue === ""){

        phoneError.textContent = "Phone is required";
        isValid = false;

    }

    else if(!phonePattern.test(phoneValue)){

        phoneError.textContent = "Invalid phone number";
        isValid = false;

    }



    // Course Validation

    if(courseValue === ""){

        courseError.textContent = "Course is required";
        isValid = false;

    }



    if(!isValid){

        return;

    }



    // ==========================
    // Update Existing Student
    // ==========================

    if(editRow !== null){


        editRow.cells[1].textContent = nameValue;

        editRow.cells[2].textContent = emailValue;

        editRow.cells[3].textContent = phoneValue;

        editRow.cells[4].textContent = courseValue;



        editRow = null;


        document.querySelector(".btn-primary").textContent = "Save Student";


        studentForm.reset();


        return;

    }



    // Remove Default Message

    if(studentTableBody.children.length === 1 &&
       studentTableBody.children[0].cells.length === 1){

        studentTableBody.innerHTML = "";

    }



    count++;


    const newRow = document.createElement("tr");



    newRow.innerHTML = `

    <td>${count}</td>

    <td>${nameValue}</td>

    <td>${emailValue}</td>

    <td>${phoneValue}</td>

    <td>${courseValue}</td>

    <td>

    <button class="btn btn-warning btn-sm editBtn">
    Edit
    </button>


    <button class="btn btn-danger btn-sm deleteBtn">
    Delete
    </button>

    </td>

    `;



    studentTableBody.appendChild(newRow);



    studentCount.textContent = count;



    // ==========================
    // Delete Button
    // ==========================

    const deleteBtn = newRow.querySelector(".deleteBtn");


    deleteBtn.addEventListener("click", function(){


        newRow.remove();


        count--;


        studentCount.textContent = count;


        if(count === 0){

            studentTableBody.innerHTML = `

            <tr>

            <td colspan="6" class="text-muted">

            No Students Registered Yet

            </td>

            </tr>

            `;

        }

    });



    // ==========================
    // Edit Button
    // ==========================

    const editBtn = newRow.querySelector(".editBtn");


    editBtn.addEventListener("click", function(){


        fullName.value = newRow.cells[1].textContent;

        email.value = newRow.cells[2].textContent;

        phone.value = newRow.cells[3].textContent;

        course.value = newRow.cells[4].textContent;



        editRow = newRow;


        document.querySelector(".btn-primary").textContent = "Update Student";


    });



    studentForm.reset();


});