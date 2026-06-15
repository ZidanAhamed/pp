document.getElementById('btn-mc').addEventListener('click', function (e) {
    e.preventDefault()

    const mobileNumber = 1701093711;
    const pinNumber = 1234;

    const mobileNumberValue = document.getElementById('mobile-number').value;
    const mobileNumberValueConverted = parseInt(mobileNumberValue);

    const pinNumberValue = document.getElementById('pin-number').value;
    const pinNumberValueConverted = parseInt(pinNumberValue);

    if (mobileNumberValueConverted === mobileNumber && pinNumberValueConverted === pinNumber) {
        window.location.href = "main.html"
    }
    else {
        alert("Wrong Credentials")
    }

})