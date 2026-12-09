async function loadZones(){

    const response =
        await fetch(
            "http://localhost:5000/api/zones"
        );

    const zones =
        await response.json();

    const select =
        document.getElementById(
            "zoneSelect"
        );

    zones.forEach(zone=>{

        select.innerHTML += `
            <option value="${zone.zone_id}">
                ${zone.zone_name}
            </option>
        `;
    });
}

async function loadWorkshops(){

    const response =
        await fetch(
            "http://localhost:5000/api/workshops"
        );

    const workshops =
        await response.json();

    const table =
        document.getElementById(
            "workshopTable"
        );

    table.innerHTML = "";

    workshops.forEach(w=>{

        table.innerHTML += `
            <tr>
                <td>${w.workshop_id}</td>
                <td>${w.workshop_name}</td>
                <td>${w.location}</td>
                <td>${w.zone_name}</td>
            </tr>
        `;
    });
}

async function addWorkshop(){

    await fetch(
        "http://localhost:5000/api/workshops",
        {
            method:"POST",

            headers:{
                "Content-Type":
                "application/json"
            },

            body:JSON.stringify({

                workshop_name:
                document.getElementById(
                    "workshopName"
                ).value,

                location:
                document.getElementById(
                    "location"
                ).value,

                zone_id:
                document.getElementById(
                    "zoneSelect"
                ).value
            })
        }
    );

    loadWorkshops();
}

loadZones();
loadWorkshops();