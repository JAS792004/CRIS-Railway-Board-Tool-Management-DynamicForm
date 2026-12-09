async function loadTools() {

    try {

        const response =
            await fetch(
                "http://localhost:5000/api/tools"
            );

        const tools =
            await response.json();

        const tbody =
            document.querySelector(
                "#toolTable tbody"
            );

        tbody.innerHTML = "";

        tools.forEach(tool => {

            tbody.innerHTML += `
                <tr>
                    <td>${tool.tool_id}</td>
                    <td>${tool.tool_name}</td>
                    <td>${tool.category_name}</td>
                </tr>
            `;
        });

    } catch (err) {

        console.error(err);

        alert("Failed to load tools");
    }
}

async function addTool() {

    try {

        const tool_name =
            document.getElementById(
                "toolName"
            ).value;

        const category_id =
            document.getElementById(
                "toolCategory"
            ).value;

        if (!tool_name) {

            alert("Enter Tool Name");
            return;
        }

        await fetch(
            "http://localhost:5000/api/tools",
            {
                method: "POST",

                headers: {
                    "Content-Type":
                        "application/json"
                },

                body: JSON.stringify({
                    tool_name,
                    category_id
                })
            }
        );

        document.getElementById(
            "toolName"
        ).value = "";

        loadTools();

    } catch (err) {

        console.error(err);

        alert("Failed to add tool");
    }
}

loadTools();