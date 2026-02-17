document.getElementById('tripForm').addEventListener('submit', function(e) {
  e.preventDefault();

  // Get user choices
  const participants = document.getElementById('participants').value;
  const month = document.getElementById('date').value;
  const agreed = document.getElementById('agree').checked;

  if (!agreed) {
    alert('You must agree to the terms and conditions before proceeding.');
    return;
  }

  // Cheap price logic in Egyptian Pound (EGP)
  let pricePerPerson = 100; // base price in EGP

  let total = 0;
  if (participants === '5+') {
    total = pricePerPerson * 5;
  } else if (participants) {
    total = pricePerPerson * parseInt(participants);
  }

  // Show price and confirm
  if (total > 0) {
    if (confirm(`Your total price is ${total} EGP. Click OK to proceed to payment.`)) {
      window.location.href = 'payment.html';
    }
  } else {
    alert('Please select number of participants.');
  }
});