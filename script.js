// Select elements
const leadForm = document.getElementById("leadForm");
const leadTableBody = document.getElementById("leadTableBody");

// Load leads when page loads
document.addEventListener("DOMContentLoaded", loadLeads);

// Add new lead
leadForm.addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const source = document.getElementById("source").value;
    const message = document.getElementById("message").value.trim();
    const status = document.getElementById("status").value;

    // Validation
    if (!name || !email || !phone) {
        alert("Please fill all required fields!");
        return;
    }

    // Create lead object
    const lead = {
        name,
        email,
        phone,
        source,
        message,
        status
    };

    console.log(lead);

    // Send data to backend
    fetch("http://localhost:5000/api/leads", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(lead)
    })
    .then(response => response.json())
    .then(data => {
        alert(data.message);

        leadForm.reset();

        // Reload leads
        loadLeads();
    })
    .catch(error => {
        console.log(error);
        alert("Error saving lead");
    });
});

// Load all leads from backend
function loadLeads() {

    fetch("http://localhost:5000/api/leads")
        .then(response => response.json())
        .then(data => {

            leadTableBody.innerHTML = "";

            data.data.forEach(lead => {
                displayLead(lead);
            });
        })
        .catch(error => {
            console.log(error);
        });
}

// Display lead in table
function displayLead(lead) {

    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${lead.name}</td>
        <td>${lead.email}</td>
        <td>${lead.phone}</td>
        <td>${lead.source}</td>
        <td>${lead.message}</td>
        <td>${lead.status}</td>
    `;

    leadTableBody.appendChild(row);
}