const popup = document.getElementById("welcomePopup");

  function closePopup() {
    popup.classList.add("hidden");
  }

  function toggleMenu() {
    document.getElementById("nav").classList.toggle("active");
  }

  // Minimum booking date = today
  const dateInput = document.getElementById("bookingDate");

  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");

  dateInput.min = `${yyyy}-${mm}-${dd}`;

  // Mobile validation
  const mobileInput = document.getElementById("mobile");

  mobileInput.addEventListener("input", function() {
    this.value = this.value.replace(/\D/g, "").slice(0, 10);
  });

  // Price calculation
  const checkboxes =
    document.querySelectorAll(".checkbox input");

  const totalElement =
    document.getElementById("total");

  const billItems =
    document.getElementById("billItems");

  const otherName =
    document.getElementById("otherName");

  const otherPrice =
    document.getElementById("otherPrice");

  function calculateBill() {

    let total = 0;
    let services = [];

    checkboxes.forEach(function(box) {

      if (box.checked) {

        const price =
          Number(box.dataset.price);

        total += price;

        services.push({
          name: box.value,
          price: price
        });

      }

    });

    if (otherName.value.trim() !== "") {

      const price =
        Number(otherPrice.value) || 0;

      total += price;

      services.push({
        name: otherName.value.trim(),
        price: price
      });

    }

    if (services.length === 0) {

      billItems.innerHTML =
        "No services selected.";

    } else {

      billItems.innerHTML =
        services.map(function(service) {

          return `
            <div class="bill-row">
              <span>${service.name}</span>
              <b>₹${service.price}</b>
            </div>
          `;

        }).join("");

    }

    totalElement.textContent =
      "₹" + total;

    return {
      services: services,
      total: total
    };
  }

  checkboxes.forEach(function(box) {
    box.addEventListener("change", calculateBill);
  });

  otherName.addEventListener(
    "input",
    calculateBill
  );

  otherPrice.addEventListener(
    "input",
    calculateBill
  );

  // Service buttons
  function selectService(name, price) {

    checkboxes.forEach(function(box) {

      if (box.value === name) {
        box.checked = true;
      }

    });

    calculateBill();

    document
      .getElementById("booking")
      .scrollIntoView({
        behavior: "smooth"
      });
  }

  // Booking submit
  document
    .getElementById("bookingForm")
    .addEventListener("submit", function(e) {

      e.preventDefault();

      const error =
        document.getElementById("error");

      error.style.display = "none";

      const customerName =
        document.getElementById("customerName")
          .value.trim();

      const mobile =
        mobileInput.value.trim();

      const date =
        dateInput.value;

      const time =
        document.getElementById("bookingTime")
          .value;

      const note =
        document.getElementById("specialNote")
          .value.trim();

      const bill =
        calculateBill();

      if (!customerName) {
        showError("Please enter customer name.");
        return;
      }

      if (!/^[6-9]\d{9}$/.test(mobile)) {
        showError(
          "Please enter a valid Indian 10-digit mobile number."
        );
        return;
      }

      if (!date) {
        showError("Please select booking date.");
        return;
      }

      if (!time) {
        showError("Please select booking time.");
        return;
      }

      if (date < dateInput.min) {
        showError("Past dates are not allowed.");
        return;
      }

      if (bill.services.length === 0) {
        showError(
          "Please select at least one service."
        );
        return;
      }

      const serviceText =
        bill.services.map(function(service) {
          return "• " +
            service.name +
            " — ₹" +
            service.price;
        }).join("\n");

      const message =
`*LUKKY HAIR SALOON — BOOKING BILL*

━━━━━━━━━━━━━━━━

*Customer Name:* ${customerName}

*Mobile Number:* ${mobile}

*Booking Date:* ${date}

*Booking Time:* ${time}

━━━━━━━━━━━━━━━━

*SELECTED SERVICES*

${serviceText}

━━━━━━━━━━━━━━━━

*TOTAL ESTIMATED BILL: ₹${bill.total}*

━━━━━━━━━━━━━━━━

*Special Note:* ${note || "None"}

📍 Wadala, Mumbai

Thank you for booking with
*LUKKY HAIR SALOON!*`;

      const whatsappURL =
        "https://wa.me/918128177882?text=" +
        encodeURIComponent(message);

      window.open(
        whatsappURL,
        "_blank"
      );

    });

  function showError(message) {

    const error =
      document.getElementById("error");

    error.textContent = message;
    error.style.display = "block";

    error.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }

  calculateBill();
