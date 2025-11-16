let studentCount = 0;

function validateForm() {
  const name = document.getElementById('name').value.trim();
  const gender = document.querySelector('input[name="gender"]:checked');
  const age = parseInt(document.getElementById('age').value.trim());
  const birthday = document.getElementById('birthday').value.trim();
  const address = document.getElementById('address').value.trim();
  const email = document.getElementById('email').value.trim();
  const contact = document.getElementById('contact').value.trim();
  const course = document.getElementById('course').value;

  const nameError = document.getElementById('nameError');
  const genderError = document.getElementById('genderError');
  const ageError = document.getElementById('ageError');
  const birthdayError = document.getElementById('birthdayError');
  const addressError = document.getElementById('addressError');
  const emailError = document.getElementById('emailError');
  const contactError = document.getElementById('contactError');
  const courseError = document.getElementById('courseError');
  const successMsg = document.getElementById('successMsg');

  nameError.textContent = '';
  genderError.textContent = '';
  ageError.textContent = '';
  birthdayError.textContent = '';
  addressError.textContent = '';
  emailError.textContent = '';
  contactError.textContent = '';
  courseError.textContent = '';
  successMsg.textContent = '';

  let isValid = true;
  const namePattern = /^[a-zA-Z\s.'-]+$/;

  if (name === '') {
    nameError.textContent = 'Name is required.';
    isValid = false;
  } else if (!name.match(namePattern)) {
    nameError.textContent = 'Name must only contain letters.';
    isValid = false;
  }

  if (!gender) {
    genderError.textContent = 'Please select your gender.';
    isValid = false;
  }

  if (isNaN(age) || age < 1 || age > 100) {
    ageError.textContent = 'Enter a valid age between 1 and 100.';
    isValid = false;
  }

  if (birthday === '') {
    birthdayError.textContent = 'Birthday is required.';
    isValid = false;
  }

  if (address === '') {
    addressError.textContent = 'Address is required.';
    isValid = false;
  }

  const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
  if (email === '') {
    emailError.textContent = 'Email is required.';
    isValid = false;
  } else if (!email.match(emailPattern)) {
    emailError.textContent = 'Enter a valid email.';
    isValid = false;
  }

  const contactPattern = /^[0-9]{11}$/;
  if (!contact.match(contactPattern)) {
    contactError.textContent = 'Enter a valid 11-digit number.';
    isValid = false;
  }

  if (course === '') {
    courseError.textContent = 'Please select a course.';
    isValid = false;
  }

  if (isValid) {
    studentCount++;
    const tableBody = document.querySelector('#studentTable tbody');
    const newRow = document.createElement('tr');
    newRow.innerHTML = `
      <td>${studentCount}</td>
      <td>${name}</td>
      <td>${gender.value}</td>
      <td>${age}</td>
      <td>${birthday}</td>
      <td>${address}</td>
      <td>${email}</td>
      <td>${contact}</td>
      <td>${course}</td>
      <td><button class="delete-btn" onclick="deleteRow(this)">Delete</button></td>
    `;
    tableBody.appendChild(newRow);

    document.getElementById('studentTable').style.display = 'table';
    successMsg.textContent = 'Student added successfully!';
    document.getElementById('studentForm').reset();
  }
}

function deleteRow(button) {
  button.closest('tr').remove();
}

