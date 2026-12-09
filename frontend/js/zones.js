async function loadZones(){

    const response =
        await fetch(
            "http://localhost:5000/api/zones"
        );

    const zones =
        await response.json();

    const table =
        document.getElementById(
            "zoneTable"
        );

    table.innerHTML = "";

    zones.forEach(zone=>{

        table.innerHTML += `
        <tr>
            <td>${zone.zone_id}</td>
            <td>${zone.zone_name}</td>
        </tr>
        `;
    });
}

async function addZone(){

    const zone_name =
        document.getElementById(
            "zoneName"
        ).value;

    await fetch(
        "http://localhost:5000/api/zones",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({
                zone_name
            })
        }
    );

    document.getElementById(
        "zoneName"
    ).value = "";

    loadZones();
}

loadZones();