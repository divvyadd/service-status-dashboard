const services = [
  {
    name: "Employee Portal",
    status: "Operational",
    update: "Sign-in and navigation are working normally."
  },
  {
    name: "Payments API",
    status: "Degraded",
    update: "Payment confirmations may take longer than usual."
  },
  {
    name: "Notification Service",
    status: "Outage",
    update: "Email notifications are temporarily unavailable."
  }
];

const tbody = document.getElementById("serviceTable");
const filter = document.getElementById("statusFilter");
const emptyState = document.getElementById("emptyState");

function renderServices(status = "All") {
  tbody.innerHTML = "";

  const filtered =
    status === "All"
      ? services
      : services.filter(service => service.status === status);

  if (filtered.length === 0) {
    emptyState.textContent = "No services match this status.";
    return;
  }

  emptyState.textContent = "";

  filtered.forEach(service => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${service.name}</td>
      <td>${service.status}</td>
      <td>${service.update}</td>
    `;

    tbody.appendChild(row);
  });
}

renderServices();

filter.addEventListener("change", () => {
  renderServices(filter.value);
});

document
  .getElementById("incident-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const service = document.getElementById("service").value;
    const summary = document.getElementById("summary").value.trim();

    const serviceError = document.getElementById("serviceError");
    const summaryError = document.getElementById("summaryError");
    const message = document.getElementById("message");

    serviceError.textContent = "";
    summaryError.textContent = "";
    message.textContent = "";

    let valid = true;

    if (!service) {
      serviceError.textContent = "Please select a service.";
      valid = false;
    }

    if (summary.length < 10 || summary.length > 120) {
      summaryError.textContent =
        "Summary must contain 10-120 characters.";
      valid = false;
    }

    if (valid) {
      message.textContent =
        `Demo report accepted for ${service}`;

      document.getElementById("service").selectedIndex = 0;
      document.getElementById("summary").value = "";
    }
  });