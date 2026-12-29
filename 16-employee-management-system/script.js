
// Select Elements
let form = document.querySelector("form");

let name = document.querySelector("#name");
let department = document.querySelector("#department");
let salary = document.querySelector("#salary");

let employeeList = document.querySelector("#employeeList");
let search = document.querySelector("#search");
let addBtn = document.querySelector("#btn");

let editEmployeeName = null;


// Display Employees
function displayEmployees() {

    let employees = JSON.parse(localStorage.getItem("employees")) || [];

    employeeList.innerHTML = "";

    let searchValue = search.value.toLowerCase();

    let filteredEmployees = employees.filter(function (emp) {
        return emp.name.toLowerCase().includes(searchValue);
    });

    // No Employees Message
    if (filteredEmployees.length === 0) {
        let message = document.createElement("li");

        message.textContent = employees.length === 0
            ? "No employees added yet."
            : "No employees found.";
            message.classList.add("empty-message")

        employeeList.append(message);
        return;
    }

    filteredEmployees.forEach(function (employee) {

        let li = document.createElement("li");
        li.classList.add("employee-item");

        // Employee Information
        let employeeInfo = document.createElement("span");

        employeeInfo.textContent =
            `${employee.name} | ${employee.department} | ₹${employee.salary}`;

        employeeInfo.classList.add("employee-info");
        li.append(employeeInfo);


        // Delete Button
        let deleteBtn = document.createElement("button");

        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("delete-btn");

        li.append(deleteBtn);

        deleteBtn.addEventListener("click", function () {

            let updateData = employees.filter(function (emp) {
                return emp.name !== employee.name;
            });

            localStorage.setItem("employees", JSON.stringify(updateData));

            displayEmployees();
        });


        // Edit Button
        let editBtn = document.createElement("button");

        editBtn.textContent = "Edit";
        editBtn.classList.add("edit-btn");

        li.append(editBtn);

        editBtn.addEventListener("click", function () {

            name.value = employee.name;
            department.value = employee.department;
            salary.value = employee.salary;

            editEmployeeName = employee.name;

            addBtn.textContent = "Update Employee";
        });


        employeeList.append(li);
    });
}


// Form Submit
form.addEventListener("submit", function (event) {

    event.preventDefault();

    let employees = JSON.parse(localStorage.getItem("employees")) || [];

    let employee = {
        name: name.value.trim(),
        department: department.value.trim(),
        salary: Number(salary.value)
    };


    // Update Existing Employee
    if (editEmployeeName !== null) {

        let index = employees.findIndex(function (emp) {
            return emp.name === editEmployeeName;
        });

        if (index !== -1) {
            employees[index] = employee;
        }

        editEmployeeName = null;

    } else {

        // Add New Employee
        employees.push(employee);
    }


    localStorage.setItem("employees", JSON.stringify(employees));

    form.reset();

    addBtn.textContent = "Add Employee";

    displayEmployees();
});


// Live Search
search.addEventListener("input", function () {
    displayEmployees();
});


// Initial Display
displayEmployees();
