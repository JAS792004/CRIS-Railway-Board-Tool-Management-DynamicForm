async function loadForms() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/forms"
        );

        const forms = await response.json();

        const tbody = document.querySelector("#formsTable tbody");

        tbody.innerHTML = "";

        forms.forEach(form => {
            tbody.innerHTML += `
                <tr>
                    <td>${form.template_id}</td>
                    <td>${form.title}</td>
                    <td>${form.zone_id}</td>
                    <td>${form.is_active ? "Active" : "Inactive"}</td>
                    <td>${new Date(form.created_at).toLocaleString()}</td>
                </tr>
            `;
        });

    } catch (err) {
        console.error(err);
        alert("Failed to load forms");
    }
}

loadForms();