const store = [];

function validName(inputName) {
    return inputName.value.length >= 3;
}

function validJob(inputJob) {
    return inputJob.value.length > 0;
}

function validNumber(inputNum) {
    const value = inputNum.value.replace(/\s+/g, '');
    return value !== "" && !isNaN(value);
}

function addUser(name, job, num) {
    const newUser = {
        name: name,
        job: job,
        number: num
    };
    store.push(newUser);
    return store;
}

const inputName = document.getElementById('inputName');
const inputJob = document.getElementById('inputJob');
const inputNum = document.getElementById('inputNum');
const addButton = document.getElementById('add');
const tableBody = document.getElementById('tableBody');

document.getElementById('delete').onclick = () => {
    tableBody.innerHTML = '';
    store.length = 0;
};
function deleteRow(buttonElement) {
    const row = buttonElement.closest('tr'); 
    
    const rowIndex = Array.from(tableBody.children).indexOf(row); 
    

    store.splice(rowIndex, 1); 
    
    row.remove();
}

addButton.addEventListener('click', () => {
    inputName.style.borderColor = '';
    inputJob.style.borderColor = '';
    inputNum.style.borderColor = '';

    if (!validName(inputName)) {
        inputName.style.borderColor = 'red';
        return;
    }

    if (!validJob(inputJob)) {
        inputJob.style.borderColor = 'red';
        return;
    }

    if (!validNumber(inputNum)) {
        inputNum.style.borderColor = 'red';
        return;
    }

    addUser(inputName.value, inputJob.value, inputNum.value);
    tableBody.innerHTML += `
      <tr>
        <td>${inputName.value}</td>
        <td>${inputJob.value}</td>
        <td>${inputNum.value}</td>
        <td>
          <button onclick="deleteRow(this)" style="color:red; cursor:pointer; background:none; border:none; font-weight:bold; font-size:16px;">&times;</button>
        </td>
      </tr>
    `;
});