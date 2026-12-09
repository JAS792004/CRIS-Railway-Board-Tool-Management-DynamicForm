function login() {

    const username =
        document.getElementById(
            "username"
        ).value;

    const password =
        document.getElementById(
            "password"
        ).value;

    if (
        username === "admin" &&
        password === "admin123"
    ) {

        localStorage.setItem(
            "role",
            "admin"
        );

        window.location.href =
            "dashboard.html";

        return;
    }

    if (
        username === "engineer" &&
        password === "engineer123"
    ) {

        localStorage.setItem(
            "role",
            "engineer"
        );

        window.location.href =
            "engineer.html";

        return;
    }

    alert(
        "Invalid Credentials"
    );
}