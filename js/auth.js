document.addEventListener("DOMContentLoaded", () => {
    const userSession = JSON.parse(localStorage.getItem("userSession"));

    // 1. Update tombol Login di Navbar jika user sudah login
    const navLoginBtn = document.querySelector('.navbar a[href="login.html"]');
    if (navLoginBtn && userSession) {
        const wrapper = document.createElement("div");
        wrapper.style.display = "flex";
        wrapper.style.alignItems = "center";
        wrapper.style.gap = "10px";
        wrapper.style.flexWrap = "wrap";

        const badge = document.createElement("span");
        badge.textContent = `Halo, ${userSession.nama}`;
        badge.style.fontSize = "13px";
        badge.style.fontWeight = "600";

        const logoutBtn = document.createElement("button");
        logoutBtn.textContent = "Logout";
        logoutBtn.className = "btn btn-outline";
        logoutBtn.style.padding = "6px 14px";
        logoutBtn.style.fontSize = "12px";
        logoutBtn.addEventListener("click", () => {
            localStorage.removeItem("userSession");
            window.location.href = "index.html";
        });

        wrapper.appendChild(badge);
        if (userSession.role === "admin") {
            const adminLink = document.createElement("a");
            adminLink.href = "admin.html";
            adminLink.textContent = "Dashboard";
            adminLink.className = "btn btn-primary";
            adminLink.style.padding = "6px 14px";
            adminLink.style.fontSize = "12px";
            wrapper.appendChild(adminLink);
        }
        wrapper.appendChild(logoutBtn);

        navLoginBtn.replaceWith(wrapper);
    }

    // 2. Logika Form Login + Validasi Form (DOM & Event)
    const loginForm = document.querySelector(".login-form");
    if (loginForm) {
        loginForm.setAttribute("novalidate", true);

        const feedbackBox = document.createElement("div");
        feedbackBox.className = "form-feedback";
        loginForm.prepend(feedbackBox);

        const userInput = loginForm.querySelector('input[type="text"]');
        const passInput = loginForm.querySelector('input[type="password"]');

        const userErr = document.createElement("small");
        userErr.className = "error-msg";
        userInput.parentElement.appendChild(userErr);

        const passErr = document.createElement("small");
        passErr.className = "error-msg";
        passInput.parentElement.appendChild(passErr);

        loginForm.addEventListener("submit", (e) => {
            e.preventDefault();
            let valid = true;

            userErr.textContent = "";
            passErr.textContent = "";
            userInput.classList.remove("input-error");
            passInput.classList.remove("input-error");
            feedbackBox.className = "form-feedback";
            feedbackBox.textContent = "";

            const username = userInput.value.trim().toLowerCase();
            const password = passInput.value.trim();

            if (username.length < 3) {
                userErr.textContent = "Username atau email minimal 3 karakter.";
                userInput.classList.add("input-error");
                valid = false;
            }
            if (password.length < 5) {
                passErr.textContent = "Password minimal 5 karakter.";
                passInput.classList.add("input-error");
                valid = false;
            }
            if (!valid) return;

            if ((username === "mahasiswa" && password === "mahasiswa123") || (username === "mhs@uin.ac.id" && password === "12345")) {
                localStorage.setItem("userSession", JSON.stringify({
                    nama: "Mahasiswa",
                    username: username,
                    role: "mahasiswa"
                }));
                window.location.href = "index.html";
            } else if ((username === "admin" && password === "admin123") || (username === "admin@infokos.id" && password === "admin123")) {
                localStorage.setItem("userSession", JSON.stringify({
                    nama: "Admin Samata",
                    username: username,
                    role: "admin"
                }));
                window.location.href = "admin.html";
            } else {
                feedbackBox.textContent = "Email/Username atau Password salah! Cek kotak akun demo di bawah.";
                feedbackBox.classList.add("show-error");
                userInput.classList.add("input-error");
                passInput.classList.add("input-error");
            }
        });
    }
});
