document.addEventListener("DOMContentLoaded", () => {

    let members = JSON.parse(localStorage.getItem("members")) || [];
    let editIndex = null;

    const form = document.getElementById("passportForm");
    const tableBody = document.getElementById("tableBody");
    const searchInput = document.getElementById("search");
    const totalElement = document.getElementById("total");
    const clockElement = document.getElementById("clock");

    /* =====================
       JAM REALTIME
    ===================== */
    function updateClock() {
        const now = new Date();
        clockElement.innerText = now.toLocaleTimeString();
    }
    setInterval(updateClock, 1000);
    updateClock();

    /* =====================
       RENDER TABLE
    ===================== */
    function renderTable(data) {
        tableBody.innerHTML = "";

        if (data.length === 0) {
            tableBody.innerHTML = `
                <tr>
                    <td colspan="5">Data tidak ditemukan</td>
                </tr>`;
            totalElement.innerText = 0;
            return;
        }

        data.forEach((member, index) => {
            const row = document.createElement("tr");
            row.classList.add("fade-in");

            row.innerHTML = `
                <td>${member.noDaftar}</td>
                <td>${member.nama}</td>
                <td>${member.tanggal}</td>
                <td>${member.alamat}</td>
                <td>
                    <button class="btn-edit" data-index="${index}">Edit</button>
                    <button class="btn-delete" data-index="${index}">Hapus</button>
                </td>
            `;

            // Mouseover highlight
            row.addEventListener("mouseenter", () => {
                row.style.boxShadow = "0 5px 15px rgba(0,0,0,0.2)";
            });

            row.addEventListener("mouseleave", () => {
                row.style.boxShadow = "none";
            });

            tableBody.appendChild(row);
        });

        totalElement.innerText = data.length;
    }

    /* =====================
       SUBMIT FORM
    ===================== */
    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const data = {
            noDaftar: noDaftar.value.trim(),
            nama: nama.value.trim(),
            tanggal: tanggal.value,
            alamat: alamat.value.trim()
        };

        if (Object.values(data).some(v => v === "")) {
            alert("Semua field wajib diisi!");
            return;
        }

        if (editIndex === null) {
            members.push(data);
        } else {
            members[editIndex] = data;
            editIndex = null;
        }

        localStorage.setItem("members", JSON.stringify(members));
        form.reset();
        renderTable(members);
    });

    /* =====================
       EVENT TABLE
    ===================== */
    tableBody.addEventListener("click", (e) => {
        const index = e.target.dataset.index;

        if (e.target.classList.contains("btn-edit")) {
            const m = members[index];
            noDaftar.value = m.noDaftar;
            nama.value = m.nama;
            tanggal.value = m.tanggal;
            alamat.value = m.alamat;
            editIndex = index;
            window.scrollTo({ top: 0, behavior: "smooth" });
        }

        if (e.target.classList.contains("btn-delete")) {
            if (confirm("Yakin ingin menghapus data ini?")) {
                members.splice(index, 1);
                localStorage.setItem("members", JSON.stringify(members));
                renderTable(members);
            }
        }
    });

    /* =====================
       SEARCH LIVE
    ===================== */
    searchInput.addEventListener("input", () => {
        const keyword = searchInput.value.toLowerCase();
        const filtered = members.filter(m =>
            m.nama.toLowerCase().includes(keyword) ||
            m.noDaftar.toLowerCase().includes(keyword)
        );
        renderTable(filtered);
    });

    renderTable(members);
});
