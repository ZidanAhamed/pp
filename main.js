const validPin = 1234;
const transactionData = [];

// funtion to get input value number
function getInputValueNumber(id) {
    const inputValueNumber = parseInt(document.getElementById(id).value);
    return inputValueNumber;
}

// function to get inout value
function getInputValue(id) {
    const inputValue = document.getElementById(id).value;
    return inputValue;
}

// function to get innerText 
function getInnerText(id) {
    const getInnerTextNumber = parseInt(document.getElementById(id).innerText);
    return getInnerTextNumber;
}

// function to set innerText
function setInnerText(value) {
    const availableAmountValue = document.getElementById('available-amount').innerText = value;
    return availableAmountValue;
}

// Function to toggle
function handlingToggle(id) {
    const togs = document.getElementsByClassName("toggle-reuse");

    for (const tog of togs) {
        tog.style.display = "none";
    }

    document.getElementById(id).style.display = "block";
}

// function to toggle buttons
function handlingToggleButtons(id) {
    const btns = document.getElementsByClassName("toggle-btns");

    for (const btn of btns) {
        btn.classList.remove("active-btn");
        btn.classList.add("border-white");
    }

    document.getElementById(id).classList.remove("border-white");
    document.getElementById(id).classList.add("active-btn");
}



// Add money section
document.getElementById('add-money-btn').addEventListener('click', function (event) {
    event.preventDefault();

    // Get the values of the fields
    const bank = getInputValue('bank');
    const accountNumber = getInputValue('account-number');
    const addAmount = getInputValueNumber('add-amount');
    const pinNumber = getInputValueNumber('pin');

    const availableAmount = getInnerText('available-amount');

    if (accountNumber.length < 11) {
        alert("Please provide a valid account number");
        return;
    }

    if (pinNumber !== validPin) {
        alert("Please enter a valid pin number");
        return;
    }
    // add the initial value with the new value
    const totalNewAvailableAmount = availableAmount + addAmount;

    // make the available amount responsive to the adds of the new value
    setInnerText(totalNewAvailableAmount);

    const data = {
        name: "Add Money",
        date: new Date().toLocaleTimeString()
    }

    transactionData.push(data);

})

// Cash out section

document.getElementById('withdraw-money-btn').addEventListener('click', function (event) {
    event.preventDefault();

    // Get the values of the fields
    const agentNumber = getInputValue('agent-number');
    const withdrawAmount = getInputValueNumber('add-withdraw-amount');
    const pinNumber2 = getInputValueNumber('pin-number');

    const availableAmount = getInnerText('available-amount');


    if (agentNumber.length < 11) {
        alert("Please provide a valid account number");
        return;
    }

    if (pinNumber2 !== validPin) {
        alert("Please enter a valid pin number");
        return;
    }
    // add the initial value with the new value
    const totalNewAvailableAmount = availableAmount - withdrawAmount;

    // make the available amount responsive to the adds of the new value
    setInnerText(totalNewAvailableAmount);
    const data = {
        name: "Cash Out",
        date: new Date().toLocaleTimeString()
    }

    transactionData.push(data);

})

// transaction section event listener
document.getElementById("transactions-button").addEventListener('click', function () {

    const transactionContainer = document.getElementById("transaction-container");
    transactionContainer.innerHTML = "";

    for (const data of transactionData) {

        const div = document.createElement("div");

        div.innerHTML = `
        <div class="flex items-center justify-between bg-white p-5 rounded-2xl">

            <div class="flex gap-2">
                <div class="border-2 border-white rounded-full p-2">
                    <img src="./assets/purse1.png" alt="">
                </div>

                <div class="font-bold text-[#080808]/70">
                    <h1>${data.name}</h1>
                    <p class="text-[12px]">${data.date}</p>
                </div>
            </div>

            <img class="h-[40px]"
                src="https://img.icons8.com/?size=100&id=20763&format=png&color=000000"
                alt="">
        </div>
        `;

        transactionContainer.appendChild(div);
    }

});

// Toggling Section

// add money
document.getElementById('add-money-button').addEventListener('click', function (event) {
    handlingToggle("add-money-parent");
    handlingToggleButtons("add-money-button");
})
// cash out
document.getElementById('cash-out-button').addEventListener('click', function (event) {
    handlingToggle("cash-out-parent");
    handlingToggleButtons("cash-out-button");
})
// transfer money
document.getElementById('transfer-money-button').addEventListener('click', function (event) {
    handlingToggle("transfer-money-parent");
    handlingToggleButtons("transfer-money-button");
})
// get bonus
document.getElementById('get-bonus-button').addEventListener('click', function (event) {
    handlingToggle("get-bonus-parent");
    handlingToggleButtons("get-bonus-button");
})
// pay bill
document.getElementById('pay-bill-button').addEventListener('click', function (event) {
    handlingToggle("pay-bill-parent");
    handlingToggleButtons("pay-bill-button");
})
// Transactions
document.getElementById('transactions-button').addEventListener('click', function () {
    handlingToggle("transactions-parent");
    handlingToggleButtons("transactions-button");
})



// Log Out button function
document.getElementById("logout-btn").addEventListener('click', function () {
    window.location.href = "index.html";
})