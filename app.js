function fillFields() {
    const full = document.getElementById("fullname").value.trim();

    if (!full) return;

    const parts = full.split(" ");

    document.getElementById("out-name").textContent = parts[0] || "—";
    document.getElementById("out-lastname").textContent = parts[1] || "—";
    document.getElementById("out-father").textContent = parts[2] || "—";
}