
/* Form Validation */
function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;
  let message = document.getElementById("message").value;

  if (name === "" || email === "" || message === "") {
    alert("All fields are required!");
    return false;
  }

  let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (!email.match(emailPattern)) {
    alert("Please enter a valid email!");
    return false;
  }

  alert("Form submitted successfully!");
  return true;
}

/* To-Do List */
function addTask() {
  let taskInput = document.getElementById("taskInput");
  let taskText = taskInput.value;

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  let li = document.createElement("li");
  li.innerText = taskText;

  li.onclick = function () {
    this.remove();
  };

  document.getElementById("taskList").appendChild(li);
  taskInput.value = "";
}

