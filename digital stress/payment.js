(function () {
  const form = document.getElementById('checkoutForm');

  const isValidCardNumber = (num) => {
    const s = num.replace(/\s+/g, '');
    return /^\d{16}$/.test(s);
  };

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    const fullName = form.fullName.value.trim();
    const email = form.email.value.trim();
    const address = form.address.value.trim();
    const city = form.city.value.trim();
    const state = form.state.value.trim();
    const zip = form.zip.value.trim();
    const nameOnCard = form.nameOnCard.value.trim();
    const cardNumber = form.cardNumber.value.trim();
    const expMonth = form.expMonth.value.trim();
    const expYear = form.expYear.value.trim();
    const cvv = form.cvv.value.trim();

    let errors = [];

    if (!fullName) errors.push("Full Name is required.");
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) errors.push("Valid Email is required.");
    if (!address) errors.push("Address is required.");
    if (!city) errors.push("City is required.");
    if (!state) errors.push("State is required.");
    if (!zip || !/^\d{3,10}$/.test(zip.replace(/\s/g, ''))) errors.push("Valid Zip Code is required.");
    if (!nameOnCard) errors.push("Name on Card is required.");
    if (!cardNumber || !isValidCardNumber(cardNumber)) errors.push("Valid Credit Card Number is required (16 digits).");
    if (!expMonth) errors.push("Expiration Month is required.");
    if (!expYear || isNaN(expYear) || +expYear < new Date().getFullYear()) errors.push("Valid Expiration Year is required.");
    if (!cvv || !/^\d{3,4}$/.test(cvv)) errors.push("Valid CVV is required.");

    if (errors.length > 0) {
      alert("Please fix these errors before submitting:\n\n- " + errors.join("\n- "));
      return false;
    }

    alert("Form submitted successfully!\nThank you, " + fullName + ". We will send you an email with your subscription details.");

    form.reset();

    // ✅ Success — redirect now
    if (confirm("Successful payment")) {
      window.location.href = 'index.html';
    }
  });
})();
