async function loadResponses() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/responses"
        );

        const data = await response.json();

        const tbody = document.querySelector(
            "#responseTable tbody"
        );

        tbody.innerHTML = "";

        if (data.length === 0) {

            tbody.innerHTML = `
                <tr>
                    <td colspan="6">
                        No responses submitted yet.
                    </td>
                </tr>
            `;

            return;
        }

        data.forEach(row => {

            let formattedData = "";

            if (row.response_data) {

                for (const key in row.response_data) {

                    formattedData += `
                        <div style="margin-bottom:6px;">
                            <strong>${key}</strong> :
                            ${row.response_data[key]}
                        </div>
                    `;
                }
            }

            tbody.innerHTML += `
                <tr>

                    <td>
                        ${row.response_id}
                    </td>

                    <td>
                        ${row.form_title || "-"}
                    </td>

                    <td>
                        ${row.workshop_name || "-"}
                    </td>

                    <td>
                        ${row.submitted_by_name || "-"}
                    </td>

                    <td>
                        ${
                            row.submitted_at
                            ? new Date(
                                row.submitted_at
                              ).toLocaleString()
                            : "-"
                        }
                    </td>

                    <td>
                        ${formattedData}
                    </td>

                </tr>
            `;
        });

    } catch (err) {

        console.error(err);

        alert(
            "Failed to load responses"
        );
    }
}

loadResponses();