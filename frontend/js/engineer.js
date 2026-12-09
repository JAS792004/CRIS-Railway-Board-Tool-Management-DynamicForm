let TEMPLATE_ID = null;

async function loadZones() {
    try {
        const response = await fetch(
            "http://localhost:5000/api/zones"
        );

        const zones = await response.json();

        const zoneSelect = document.getElementById("zoneSelect");

        zoneSelect.innerHTML = "";

        zones.forEach(zone => {
            zoneSelect.innerHTML += `
                <option value="${zone.zone_id}">
                    ${zone.zone_name}
                </option>
            `;
        });

        await loadWorkshops();

    } catch (err) {
        console.error(err);
        alert("Failed to load zones");
    }
}

async function loadWorkshops() {
    try {
        const zoneId =
            document.getElementById("zoneSelect").value;

        const response = await fetch(
            `http://localhost:5000/api/workshops/${zoneId}`
        );

        const workshops = await response.json();

        const workshopSelect =
            document.getElementById("workshopSelect");

        workshopSelect.innerHTML = "";

        workshops.forEach(workshop => {
            workshopSelect.innerHTML += `
                <option value="${workshop.workshop_id}">
                    ${workshop.workshop_name}
                </option>
            `;
        });

    } catch (err) {
        console.error(err);
        alert("Failed to load workshops");
    }
}

async function loadForm() {
    try {
        const formsResponse = await fetch(
            "http://localhost:5000/api/forms"
        );

        const forms = await formsResponse.json();

        if (forms.length === 0) {
            alert("No form templates found");
            return;
        }

        TEMPLATE_ID = forms[0].template_id;

        const response = await fetch(
            `http://localhost:5000/api/forms/${TEMPLATE_ID}`
        );

        const form = await response.json();

        document.getElementById("formTitle").innerText =
            form.title;

        document.getElementById("formDescription").innerText =
            form.description || "Railway workshop tool requirement form";

        const container =
            document.getElementById("dynamicForm");

        container.innerHTML = "";

        form.fields.forEach(field => {
            const fieldDiv = document.createElement("div");
            fieldDiv.className = "field-group";

            const label = document.createElement("label");
            label.textContent = field.label;

            const input = document.createElement("input");
            input.type = field.type || "number";
            input.name = field.label;
            input.required = field.required;
            input.placeholder = `Enter quantity for ${field.label}`;
            input.min = "0";

            fieldDiv.appendChild(label);
            fieldDiv.appendChild(input);

            container.appendChild(fieldDiv);
        });

    } catch (err) {
        console.error(err);
        alert("Failed to load form");
    }
}

async function submitForm() {
    try {
        if (!TEMPLATE_ID) {
            alert("Form not loaded yet");
            return;
        }

        const workshopId =
            document.getElementById("workshopSelect").value;

        if (!workshopId) {
            alert("Please select a workshop");
            return;
        }

        const inputs =
            document.querySelectorAll("#dynamicForm input");

        const responseData = {};

        inputs.forEach(input => {
            responseData[input.name] =
                Number(input.value || 0);
        });

        const submitButton =
            document.querySelector(".btn");

        submitButton.disabled = true;
        submitButton.innerText = "Submitting...";

        const response = await fetch(
            `http://localhost:5000/api/forms/${TEMPLATE_ID}/submit`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    workshop_id: Number(workshopId),
                    submitted_by: 1,
                    response_data: responseData
                })
            }
        );

        const result = await response.json();

        console.log(result);

        if (!response.ok) {
            alert("Submission failed: " + (result.error || "Unknown error"));
            return;
        }

        submitButton.innerText = "Submitted ✓";

        alert("Requirements Submitted Successfully");

        document.getElementById("dynamicForm").reset();

    } catch (err) {
        console.error(err);
        alert("Submission Failed");

    } finally {
        const submitButton =
            document.querySelector(".btn");

        if (submitButton) {
            submitButton.disabled = false;
            submitButton.innerText = "Submit Requirements";
        }
    }
}

document.addEventListener("DOMContentLoaded", async () => {
    await loadZones();
    await loadForm();

    document
        .getElementById("zoneSelect")
        .addEventListener("change", loadWorkshops);
});