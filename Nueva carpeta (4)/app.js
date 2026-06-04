// ----------------------------------------------------
// PetCare+ Application Logic
// ----------------------------------------------------

// 1. STATE & STORAGE INITIALIZATION
let pets = [];
let posts = [];
let reels = [];
let lostPets = [];
let activePetId = "";
let currentView = "dashboard";
let weightChartInstance = null;
let reelsMuted = true;

// Load data from LocalStorage or mockData
function initData() {
    if (localStorage.getItem("petcare_pets")) {
        pets = JSON.parse(localStorage.getItem("petcare_pets"));
    } else {
        pets = window.MOCK_PETS;
        localStorage.setItem("petcare_pets", JSON.stringify(pets));
    }

    if (localStorage.getItem("petcare_posts")) {
        posts = JSON.parse(localStorage.getItem("petcare_posts"));
    } else {
        posts = window.MOCK_POSTS;
        localStorage.setItem("petcare_posts", JSON.stringify(posts));
    }

    if (localStorage.getItem("petcare_reels")) {
        reels = JSON.parse(localStorage.getItem("petcare_reels"));
    } else {
        reels = window.MOCK_REELS;
        localStorage.setItem("petcare_reels", JSON.stringify(reels));
    }

    if (localStorage.getItem("petcare_lost")) {
        lostPets = JSON.parse(localStorage.getItem("petcare_lost"));
    } else {
        lostPets = window.MOCK_LOST_PETS;
        localStorage.setItem("petcare_lost", JSON.stringify(lostPets));
    }

    // Set default active pet
    if (pets.length > 0) {
        activePetId = pets[0].id;
    }
}

function saveData(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// 2. APP INITIATION ON LOAD
document.addEventListener("DOMContentLoaded", () => {
    initData();
    setupNavigation();
    setupEventListeners();
    renderPetTabs();
    updateActivePetWidgets();
    switchView("dashboard");
    
    // Check if URL hash or external parameters exist (default dashboard)
    setTimeout(() => {
        simulateNotification("¡Bienvenido a PetCare+!", "Gestiona la salud, comidas y paseos de tus compañeros en un solo lugar.");
    }, 1000);
});

// 3. NAVIGATION MANAGEMENT
const views = {
    dashboard: document.getElementById("view-dashboard"),
    health: document.getElementById("view-health"),
    petgram: document.getElementById("view-petgram"),
    reels: document.getElementById("view-reels"),
    lostfound: document.getElementById("view-lostfound"),
    tips: document.getElementById("view-tips")
};

const viewMeta = {
    dashboard: { title: "Panel General", subtitle: "Administra el cuidado diario de tus compañeros." },
    health: { title: "Salud e Historial", subtitle: "Gráficas de peso, vacunas y desparasitaciones." },
    petgram: { title: "Comunidad PetGram", subtitle: "Momentos especiales de tus mascotas y amigos." },
    reels: { title: "PetReels AI", subtitle: "Videos cortos de perritos y gatitos recomendados por IA." },
    lostfound: { title: "Patitas Perdidas", subtitle: "Reporta o ayuda a encontrar mascotas perdidas." },
    tips: { title: "Consejos y Asistente IA", subtitle: "Consulta guías y habla con nuestro experto PetGPT." }
};

function setupNavigation() {
    const navButtons = [
        { id: "nav-dashboard", view: "dashboard" },
        { id: "nav-health", view: "health" },
        { id: "nav-petgram", view: "petgram" },
        { id: "nav-reels", view: "reels" },
        { id: "nav-lostfound", view: "lostfound" },
        { id: "nav-tips", view: "tips" }
    ];

    const mobileButtons = [
        { id: "mobile-nav-dashboard", view: "dashboard" },
        { id: "mobile-nav-health", view: "health" },
        { id: "mobile-nav-petgram", view: "petgram" },
        { id: "mobile-nav-reels", view: "reels" },
        { id: "mobile-nav-lostfound", view: "lostfound" },
        { id: "mobile-nav-tips", view: "tips" }
    ];

    function activateLink(targetView) {
        navButtons.forEach(btn => {
            const el = document.getElementById(btn.id);
            if (btn.view === targetView) {
                el.classList.add("active");
            } else {
                el.classList.remove("active");
            }
        });

        mobileButtons.forEach(btn => {
            const el = document.getElementById(btn.id);
            if (btn.view === targetView) {
                el.classList.add("active");
                el.classList.remove("text-gray-400");
                el.classList.add("text-brandPrimary");
            } else {
                el.classList.remove("active");
                el.classList.remove("text-brandPrimary");
                el.classList.add("text-gray-400");
            }
        });
    }

    [...navButtons, ...mobileButtons].forEach(btn => {
        const el = document.getElementById(btn.id);
        if (el) {
            el.addEventListener("click", () => switchView(btn.view));
        }
    });

    // Links inside cards
    document.getElementById("go-to-ai-link").addEventListener("click", () => switchView("tips"));
}

function switchView(viewName) {
    currentView = viewName;
    
    // Hide all views, show active one
    Object.keys(views).forEach(key => {
        if (key === viewName) {
            views[key].classList.remove("hidden");
        } else {
            views[key].classList.add("hidden");
        }
    });

    // Set titles
    document.getElementById("view-title").textContent = viewMeta[viewName].title;
    document.getElementById("view-subtitle").textContent = viewMeta[viewName].subtitle;

    // Highlight menu
    const navButtons = ["nav-dashboard", "nav-health", "nav-petgram", "nav-reels", "nav-lostfound", "nav-tips"];
    navButtons.forEach(id => {
        const btn = document.getElementById(id);
        if (id === `nav-${viewName}`) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    const mobileButtons = ["mobile-nav-dashboard", "mobile-nav-health", "mobile-nav-petgram", "mobile-nav-reels", "mobile-nav-lostfound", "mobile-nav-tips"];
    mobileButtons.forEach(id => {
        const btn = document.getElementById(id);
        if (id === `mobile-nav-${viewName}`) {
            btn.classList.add("active");
            btn.classList.remove("text-gray-400");
            btn.classList.add("text-brandPrimary");
        } else {
            btn.classList.remove("active");
            btn.classList.add("text-gray-400");
            btn.classList.remove("text-brandPrimary");
        }
    });

    // Render contents specific to views
    if (viewName === "dashboard") {
        renderDashboard();
    } else if (viewName === "health") {
        renderHealthView();
        // Init chart
        setTimeout(initWeightChart, 100);
    } else if (viewName === "petgram") {
        renderPetGram();
    } else if (viewName === "reels") {
        renderReels();
    } else if (viewName === "lostfound") {
        renderLostFound();
    } else if (viewName === "tips") {
        renderTipsView();
    }

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });

    // Pause all reels videos if exiting reels view
    if (viewName !== "reels") {
        pauseAllReels();
    }
}

// 4. ACTIVE MASCOTA & PROFILE SELECTION
function getActivePet() {
    return pets.find(p => p.id === activePetId) || pets[0];
}

function updateActivePetWidgets() {
    const activePet = getActivePet();
    if (!activePet) return;

    // Sidebar Widget
    document.getElementById("sidebar-pet-name").textContent = activePet.name;
    document.getElementById("sidebar-pet-type").textContent = activePet.breed;
    document.getElementById("sidebar-pet-avatar").src = activePet.photo || "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=150";

    // Mobile Header Widget
    document.getElementById("mobile-pet-name").textContent = activePet.name;
    document.getElementById("mobile-pet-avatar").src = activePet.photo || "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=150";
}

function renderPetTabs() {
    const container = document.getElementById("pet-tabs-container");
    container.innerHTML = "";

    pets.forEach(pet => {
        const tab = document.createElement("div");
        tab.className = `pet-tab flex items-center space-x-2 px-3 py-1.5 rounded-full border border-glassBorder text-xs font-semibold text-gray-300 hover:text-white ${pet.id === activePetId ? 'active' : ''}`;
        tab.innerHTML = `
            <img src="${pet.photo}" alt="${pet.name}" class="w-5 h-5 rounded-full object-cover">
            <span>${pet.name}</span>
        `;
        tab.addEventListener("click", () => {
            activePetId = pet.id;
            updateActivePetWidgets();
            renderPetTabs();
            // Refresh views
            switchView(currentView);
        });
        container.appendChild(tab);
    });
}

// 5. EVENT LISTENERS SETUP
function setupEventListeners() {
    // Add Pet Modal file upload preview
    const petPhotoInput = document.getElementById("input-pet-photo");
    petPhotoInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const imgPreview = document.getElementById("pet-form-img-preview");
                imgPreview.src = event.target.result;
                imgPreview.classList.remove("hidden");
                document.getElementById("pet-form-upload-placeholder").classList.add("hidden");
            };
            reader.readAsDataURL(file);
        }
    });

    // Add Pet Modal Submit
    document.getElementById("form-add-pet").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("input-pet-name").value;
        const type = document.getElementById("input-pet-type").value;
        const breed = document.getElementById("input-pet-breed").value;
        const age = parseFloat(document.getElementById("input-pet-age").value);
        const weight = parseFloat(document.getElementById("input-pet-weight").value);
        const photoPreview = document.getElementById("pet-form-img-preview").src;
        
        const defaultPhoto = type === "cat" 
            ? "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&q=80&w=400"
            : "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400";

        const newPet = {
            id: "pet-" + Date.now(),
            name,
            type,
            breed,
            age,
            weight,
            photo: photoPreview || defaultPhoto,
            weightHistory: [{ date: new Date().toISOString().split('T')[0], weight }],
            vaccines: [],
            deworming: [],
            consultations: [],
            appointments: [],
            reminders: [
                { id: "rem-" + Date.now() + "-1", title: "Dar de comer", time: "08:00", completed: false, category: "feeding" },
                { id: "rem-" + Date.now() + "-2", title: "Paseo diario", time: "18:00", completed: false, category: "walking" }
            ],
            notes: []
        };

        pets.push(newPet);
        saveData("petcare_pets", pets);
        activePetId = newPet.id;

        // Reset form & close modal
        e.target.reset();
        document.getElementById("pet-form-img-preview").classList.add("hidden");
        document.getElementById("pet-form-img-preview").src = "";
        document.getElementById("pet-form-upload-placeholder").classList.remove("hidden");
        closeModal("modal-add-pet");

        // UI Refresh
        renderPetTabs();
        updateActivePetWidgets();
        switchView("dashboard");
        simulateNotification("Nueva Mascota!", `¡Has registrado exitosamente a ${name}!`);
    });

    // Add Pet Trigger Button
    document.getElementById("btn-add-pet-trigger").addEventListener("click", () => {
        openModal("modal-add-pet");
    });

    // Dashboard quick Add Reminder
    document.getElementById("btn-add-reminder").addEventListener("click", () => {
        const activePet = getActivePet();
        if (!activePet) return;

        const input = document.getElementById("input-new-reminder");
        const category = document.getElementById("select-reminder-category").value;
        const text = input.value.trim();

        if (text) {
            const timeNow = new Date().toTimeString().slice(0,5);
            activePet.reminders.push({
                id: "rem-" + Date.now(),
                title: text,
                time: timeNow,
                completed: false,
                category
            });
            saveData("petcare_pets", pets);
            input.value = "";
            renderDashboard();
            simulateNotification("Actividad Añadida", `Nueva tarea "${text}" agendada.`);
        }
    });

    // Dashboard agenda trigger
    document.getElementById("btn-quick-appointment").addEventListener("click", () => {
        openModal("modal-add-appointment");
    });

    // Health Add Weight
    document.getElementById("btn-add-weight").addEventListener("click", () => {
        const activePet = getActivePet();
        if (!activePet) return;

        const valInput = document.getElementById("input-weight-value");
        const dateInput = document.getElementById("input-weight-date");
        const val = parseFloat(valInput.value);
        const date = dateInput.value;

        if (val && date) {
            activePet.weightHistory.push({ date, weight: val });
            // Sort history by date
            activePet.weightHistory.sort((a,b) => new Date(a.date) - new Date(b.date));
            // Update active weight
            activePet.weight = val;
            saveData("petcare_pets", pets);

            valInput.value = "";
            dateInput.value = "";

            renderHealthView();
            initWeightChart();
            simulateNotification("Registro de peso", `Nuevo peso de ${activePet.name}: ${val} kg.`);
        }
    });

    // Health Log Modal submit
    document.getElementById("form-add-health").addEventListener("submit", (e) => {
        e.preventDefault();
        const activePet = getActivePet();
        if (!activePet) return;

        const type = document.getElementById("health-modal-type").value;
        const name = document.getElementById("input-health-name").value;
        const date = document.getElementById("input-health-date").value;
        const status = document.getElementById("input-health-status").value;
        const vet = document.getElementById("input-health-vet").value;
        const notes = document.getElementById("input-health-notes").value;

        const record = {
            id: "rec-" + Date.now(),
            name,
            date,
            status,
            vet,
            notes
        };

        if (type === "vaccines") {
            activePet.vaccines.push(record);
        } else if (type === "deworming") {
            activePet.deworming.push(record);
        } else if (type === "consultations") {
            activePet.consultations.push({
                id: record.id,
                date,
                vet,
                reason: name,
                notes
            });
        }

        saveData("petcare_pets", pets);
        e.target.reset();
        closeModal("modal-add-health");
        renderHealthView();
        
        const label = type === "vaccines" ? "Vacuna" : type === "deworming" ? "Desparasitación" : "Consulta";
        simulateNotification("Registro de Salud", `${label} "${name}" registrada.`);
    });

    // Vet Appointment Submit
    document.getElementById("form-add-appointment").addEventListener("submit", (e) => {
        e.preventDefault();
        const activePet = getActivePet();
        if (!activePet) return;

        const title = document.getElementById("input-app-title").value;
        const date = document.getElementById("input-app-date").value;
        const time = document.getElementById("input-app-time").value;
        const vet = document.getElementById("input-app-vet").value;

        const newApp = {
            id: "app-" + Date.now(),
            title,
            date,
            time,
            vet
        };

        if (!activePet.appointments) activePet.appointments = [];
        activePet.appointments.push(newApp);
        saveData("petcare_pets", pets);

        e.target.reset();
        closeModal("modal-add-appointment");
        renderDashboard();

        simulateNotification("Cita Agendada", `Cita para ${title} el ${date} a las ${time}.`);

        // Simulate push alert in 5 seconds
        setTimeout(() => {
            simulateNotification("Recordatorio de Cita 📅", `Próxima cita de ${activePet.name}: ${title} con ${vet}.`);
        }, 5000);
    });

    // Notes Modal Submit
    document.getElementById("btn-add-note").addEventListener("click", () => {
        openModal("modal-add-note");
    });

    document.getElementById("form-add-note").addEventListener("submit", (e) => {
        e.preventDefault();
        const activePet = getActivePet();
        if (!activePet) return;

        const text = document.getElementById("input-note-text").value;
        const note = {
            id: "note-" + Date.now(),
            date: new Date().toISOString().split('T')[0],
            text
        };

        if (!activePet.notes) activePet.notes = [];
        activePet.notes.unshift(note);
        saveData("petcare_pets", pets);

        e.target.reset();
        closeModal("modal-add-note");
        renderDashboard();
        simulateNotification("Nota Guardada", "Se ha agregado la observación al historial diario.");
    });

    // PetGram upload modal preview
    const postPhotoInput = document.getElementById("input-post-photo");
    postPhotoInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const imgPreview = document.getElementById("post-form-img-preview");
                imgPreview.src = event.target.result;
                imgPreview.classList.remove("hidden");
                document.getElementById("post-form-upload-placeholder").classList.add("hidden");
            };
            reader.readAsDataURL(file);
        }
    });

    // PetGram Submit Post
    document.getElementById("btn-add-post-trigger").addEventListener("click", () => {
        openModal("modal-add-post");
    });

    document.getElementById("form-add-post").addEventListener("submit", (e) => {
        e.preventDefault();
        const activePet = getActivePet();
        const caption = document.getElementById("input-post-caption").value;
        const photoPreview = document.getElementById("post-form-img-preview").src;

        const newPost = {
            id: "post-" + Date.now(),
            petName: activePet ? activePet.name : "Invitado",
            breed: activePet ? activePet.breed : "Mascota",
            avatar: activePet ? activePet.photo : "https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=150",
            photoUrl: photoPreview,
            caption,
            likes: 0,
            likedByUser: false,
            comments: [],
            timestamp: "Hace unos instantes"
        };

        posts.unshift(newPost);
        saveData("petcare_posts", posts);

        e.target.reset();
        document.getElementById("post-form-img-preview").classList.add("hidden");
        document.getElementById("post-form-img-preview").src = "";
        document.getElementById("post-form-upload-placeholder").classList.remove("hidden");
        closeModal("modal-add-post");

        renderPetGram();
        simulateNotification("¡Post Publicado!", "Tu post ha sido subido con éxito a PetGram.");
    });

    // Reels Mood Curators click
    const moodBtns = document.querySelectorAll(".reels-mood-btn");
    moodBtns.forEach(btn => {
        btn.addEventListener("click", (e) => {
            moodBtns.forEach(b => {
                b.classList.remove("active");
                b.classList.add("bg-darkBg/50", "text-gray-400");
                b.classList.remove("bg-brandSecondary", "text-white");
            });
            const btnEl = e.currentTarget;
            btnEl.classList.add("active");
            btnEl.classList.remove("bg-darkBg/50", "text-gray-400");
            btnEl.classList.add("bg-brandSecondary", "text-white");

            const mood = btnEl.getAttribute("data-mood");
            filterReelsByMood(mood);
        });
    });

    // Reels global mute toggle
    document.getElementById("btn-reels-mute-toggle").addEventListener("click", () => {
        reelsMuted = !reelsMuted;
        const icon = document.getElementById("btn-reels-mute-toggle").querySelector("i");
        const videos = document.querySelectorAll("#reels-vertical-scroll video");
        
        videos.forEach(v => {
            v.muted = reelsMuted;
        });

        if (reelsMuted) {
            icon.className = "fa-solid fa-volume-xmark";
        } else {
            icon.className = "fa-solid fa-volume-high";
        }
    });

    // Lost Pet File Upload Preview
    const lostPhotoInput = document.getElementById("input-lost-photo");
    lostPhotoInput.addEventListener("change", (e) => {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (event) => {
                const imgPreview = document.getElementById("lost-form-img-preview");
                imgPreview.src = event.target.result;
                imgPreview.classList.remove("hidden");
                document.getElementById("lost-form-upload-placeholder").classList.add("hidden");
            };
            reader.readAsDataURL(file);
        }
    });

    // Lost Pet Trigger Button
    document.getElementById("btn-add-lost-trigger").addEventListener("click", () => {
        openModal("modal-add-lost");
    });

    // Lost Pet Form Submit
    document.getElementById("form-add-lost").addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("input-lost-name").value;
        const type = document.getElementById("input-lost-type").value;
        const breed = document.getElementById("input-lost-breed").value;
        const reward = document.getElementById("input-lost-reward").value || "Sin recompensa";
        const location = document.getElementById("input-lost-location").value;
        const date = document.getElementById("input-lost-date").value;
        const contact = document.getElementById("input-lost-contact").value;
        const description = document.getElementById("input-lost-description").value;
        const photoPreview = document.getElementById("lost-form-img-preview").src;

        const newLost = {
            id: "lost-" + Date.now(),
            petName: name,
            type,
            breed,
            photoUrl: photoPreview,
            lastSeen: location,
            date,
            reward,
            contact,
            description,
            status: "lost"
        };

        lostPets.unshift(newLost);
        saveData("petcare_lost", lostPets);

        e.target.reset();
        document.getElementById("lost-form-img-preview").classList.add("hidden");
        document.getElementById("lost-form-img-preview").src = "";
        document.getElementById("lost-form-upload-placeholder").classList.remove("hidden");
        closeModal("modal-add-lost");

        renderLostFound();
        simulateNotification("Reporte Publicado", "El reporte de pérdida ha sido publicado en el tablero principal.");
    });

    // Search and Filter Lost Pets
    document.getElementById("input-search-lost").addEventListener("input", filterLostPets);
    document.getElementById("select-filter-lost-status").addEventListener("change", filterLostPets);
}

// 6. VIEW RENDERERS

// A. DASHBOARD VIEW RENDER
function renderDashboard() {
    const activePet = getActivePet();
    if (!activePet) return;

    // Fill main statistics card
    document.getElementById("dash-pet-img").src = activePet.photo;
    document.getElementById("dash-pet-name").textContent = activePet.name;
    document.getElementById("dash-pet-breed").textContent = activePet.breed;
    document.getElementById("dash-pet-age").textContent = activePet.age + (activePet.age === 1 ? " año" : " años");
    document.getElementById("dash-pet-weight").textContent = activePet.weight + " kg";
    
    const typeBadge = document.getElementById("dash-pet-type-badge");
    typeBadge.textContent = activePet.type === "dog" ? "Perro 🐶" : activePet.type === "cat" ? "Gato 🐱" : activePet.type === "bird" ? "Ave 🦜" : activePet.type === "rabbit" ? "Conejo 🐰" : "Otro 🐾";

    // Reminders Checklist
    const remindersList = document.getElementById("reminders-list");
    remindersList.innerHTML = "";

    if (!activePet.reminders || activePet.reminders.length === 0) {
        remindersList.innerHTML = `
            <div class="text-center py-6 text-gray-500 text-xs">
                <i class="fa-solid fa-clipboard-list text-2xl mb-2 block"></i>
                No hay actividades diarias programadas. ¡Agrega una abajo!
            </div>
        `;
        updateProgress(0);
    } else {
        let completedCount = 0;
        activePet.reminders.forEach(rem => {
            if (rem.completed) completedCount++;

            const item = document.createElement("div");
            item.className = `flex items-center justify-between p-3.5 rounded-xl border transition-all duration-300 ${rem.completed ? 'bg-brandPrimary/10 border-brandPrimary/30 text-gray-400' : 'bg-darkBg/40 border-glassBorder text-white hover:border-glassBorder/80'}`;
            
            let iconClass = "fa-solid fa-bell text-gray-400";
            if (rem.category === "feeding") iconClass = "fa-solid fa-bowl-food text-brandAccent";
            else if (rem.category === "walking") iconClass = "fa-solid fa-route text-brandPrimary";
            else if (rem.category === "medication") iconClass = "fa-solid fa-pills text-red-400";
            else if (rem.category === "bath") iconClass = "fa-solid fa-soap text-blue-400";

            item.innerHTML = `
                <div class="flex items-center space-x-3">
                    <button class="w-5 h-5 rounded-md border flex items-center justify-center transition-all ${rem.completed ? 'bg-brandPrimary border-brandPrimary text-white' : 'border-glassBorder hover:border-brandPrimary'}" onclick="toggleReminder('${rem.id}')">
                        ${rem.completed ? '<i class="fa-solid fa-check text-[10px]"></i>' : ''}
                    </button>
                    <div class="flex items-center space-x-2">
                        <i class="${iconClass} text-sm"></i>
                        <span class="text-sm font-medium ${rem.completed ? 'line-through text-gray-500' : ''}">${rem.title}</span>
                    </div>
                </div>
                <div class="flex items-center space-x-3">
                    <span class="text-[10px] text-gray-500 font-semibold">${rem.time}</span>
                    <button onclick="deleteReminder('${rem.id}')" class="text-gray-500 hover:text-red-400 transition-colors">
                        <i class="fa-solid fa-trash-can text-xs"></i>
                    </button>
                </div>
            `;
            remindersList.appendChild(item);
        });

        const progressPercent = Math.round((completedCount / activePet.reminders.length) * 100);
        updateProgress(progressPercent);
    }

    // Vet Appointments
    const appointmentsList = document.getElementById("dashboard-appointments-list");
    appointmentsList.innerHTML = "";

    const futureAppointments = (activePet.appointments || []).filter(app => new Date(app.date) >= new Date(new Date().toDateString()));

    if (futureAppointments.length === 0) {
        appointmentsList.innerHTML = `
            <div class="text-center py-8 text-gray-500 text-xs">
                <i class="fa-solid fa-calendar-times text-2xl mb-2 block"></i>
                No tienes citas próximas agendadas.
            </div>
        `;
    } else {
        futureAppointments.forEach(app => {
            const card = document.createElement("div");
            card.className = "p-3.5 rounded-xl bg-glassBg border border-glassBorder flex items-start space-x-3 hover:border-brandSecondary/40 transition-all";
            card.innerHTML = `
                <div class="w-10 h-10 rounded-lg bg-brandSecondary/20 flex flex-col items-center justify-center text-brandSecondary shrink-0">
                    <span class="text-[10px] font-bold uppercase">${new Date(app.date).toLocaleString('es-ES', { month: 'short' })}</span>
                    <span class="text-sm font-extrabold leading-none">${new Date(app.date).getDate() + 1}</span>
                </div>
                <div class="flex-1 min-w-0">
                    <h4 class="text-sm font-bold text-white truncate">${app.title}</h4>
                    <p class="text-[11px] text-gray-400 flex items-center space-x-1 mt-0.5">
                        <i class="fa-solid fa-user-doctor text-[9px] text-brandSecondary"></i>
                        <span class="truncate">${app.vet}</span>
                    </p>
                    <p class="text-[10px] text-gray-500 flex items-center space-x-1 mt-0.5">
                        <i class="fa-solid fa-clock text-[9px]"></i>
                        <span>${app.time} hs</span>
                    </p>
                </div>
                <button onclick="deleteAppointment('${app.id}')" class="text-gray-500 hover:text-red-400 transition-colors p-1 self-center">
                    <i class="fa-solid fa-trash-can text-xs"></i>
                </button>
            `;
            appointmentsList.appendChild(card);
        });
    }

    // Daily Notes
    const notesGrid = document.getElementById("notes-grid");
    notesGrid.innerHTML = "";

    const petNotes = activePet.notes || [];
    if (petNotes.length === 0) {
        notesGrid.innerHTML = `
            <div class="col-span-full text-center py-6 text-gray-500 text-xs">
                No hay notas de salud registradas para ${activePet.name}.
            </div>
        `;
    } else {
        petNotes.slice(0, 3).forEach(note => {
            const card = document.createElement("div");
            card.className = "p-4 rounded-xl bg-darkBg/50 border border-glassBorder flex flex-col justify-between space-y-2 hover:border-brandAccent/40 transition-all";
            card.innerHTML = `
                <p class="text-xs text-gray-300 italic">"${note.text}"</p>
                <div class="flex justify-between items-center pt-2 border-t border-glassBorder/40">
                    <span class="text-[10px] text-gray-500 font-semibold">${note.date}</span>
                    <button onclick="deleteNote('${note.id}')" class="text-gray-500 hover:text-red-400 transition-colors text-[10px]">
                        Eliminar
                    </button>
                </div>
            `;
            notesGrid.appendChild(card);
        });
    }
}

function updateProgress(percent) {
    document.getElementById("progress-percent").textContent = percent + "%";
    document.getElementById("progress-bar-fill").style.width = percent + "%";
}

function toggleReminder(remId) {
    const activePet = getActivePet();
    const rem = activePet.reminders.find(r => r.id === remId);
    if (rem) {
        rem.completed = !rem.completed;
        saveData("petcare_pets", pets);
        renderDashboard();
        if (rem.completed) {
            simulateNotification("¡Tarea Completada! 🎉", `Has completado: "${rem.title}". ¡Buen trabajo!`);
        }
    }
}

function deleteReminder(remId) {
    const activePet = getActivePet();
    activePet.reminders = activePet.reminders.filter(r => r.id !== remId);
    saveData("petcare_pets", pets);
    renderDashboard();
}

function deleteAppointment(appId) {
    const activePet = getActivePet();
    activePet.appointments = activePet.appointments.filter(a => a.id !== appId);
    saveData("petcare_pets", pets);
    renderDashboard();
    simulateNotification("Cita Cancelada", "Se ha removido la cita del calendario.");
}

function deleteNote(noteId) {
    const activePet = getActivePet();
    activePet.notes = activePet.notes.filter(n => n.id !== noteId);
    saveData("petcare_pets", pets);
    renderDashboard();
}

// B. HEALTH & VET VIEW RENDER
function renderHealthView() {
    const activePet = getActivePet();
    if (!activePet) return;

    // Set dates default
    document.getElementById("input-weight-date").value = new Date().toISOString().split('T')[0];

    // Vaccines List
    const vaccinesList = document.getElementById("vaccines-list");
    vaccinesList.innerHTML = "";
    const vacs = activePet.vaccines || [];
    if (vacs.length === 0) {
        vaccinesList.innerHTML = `<p class="text-center text-xs text-gray-500 py-6">Sin registros de vacunas.</p>`;
    } else {
        vacs.forEach(v => {
            const isComp = v.status === "completed";
            const badge = isComp ? "bg-emerald-500/20 text-emerald-400" : "bg-brandAccent/20 text-brandAccent";
            const statusText = isComp ? "Aplicada" : "Pendiente";
            const checkBtn = !isComp ? `<button onclick="completeHealthItem('vaccines', '${v.id}')" class="text-xs text-brandPrimary hover:underline mr-2">Marcar Aplicada</button>` : "";
            
            const card = document.createElement("div");
            card.className = "p-3 rounded-xl bg-darkBg/50 border border-glassBorder flex justify-between items-center";
            card.innerHTML = `
                <div>
                    <h4 class="text-sm font-bold text-white">${v.name}</h4>
                    <p class="text-[10px] text-gray-400">Fecha: ${v.date} ${v.vet ? '• ' + v.vet : ''}</p>
                    ${v.notes ? `<p class="text-[10px] text-gray-500 italic mt-1">"${v.notes}"</p>` : ''}
                </div>
                <div class="text-right">
                    <span class="text-[10px] px-2 py-0.5 rounded-full font-semibold ${badge}">${statusText}</span>
                    <div class="mt-1 flex items-center justify-end">
                        ${checkBtn}
                        <button onclick="deleteHealthItem('vaccines', '${v.id}')" class="text-gray-500 hover:text-red-400 text-xs">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </div>
            `;
            vaccinesList.appendChild(card);
        });
    }

    // Deworming List
    const dewormingList = document.getElementById("deworming-list");
    dewormingList.innerHTML = "";
    const dews = activePet.deworming || [];
    if (dews.length === 0) {
        dewormingList.innerHTML = `<p class="text-center text-xs text-gray-500 py-6">Sin registros de desparasitación.</p>`;
    } else {
        dews.forEach(d => {
            const isComp = d.status === "completed";
            const badge = isComp ? "bg-emerald-500/20 text-emerald-400" : "bg-brandAccent/20 text-brandAccent";
            const statusText = isComp ? "Completado" : "Pendiente";
            const checkBtn = !isComp ? `<button onclick="completeHealthItem('deworming', '${d.id}')" class="text-xs text-brandPrimary hover:underline mr-2">Completar</button>` : "";

            const card = document.createElement("div");
            card.className = "p-3 rounded-xl bg-darkBg/50 border border-glassBorder flex justify-between items-center";
            card.innerHTML = `
                <div>
                    <h4 class="text-sm font-bold text-white">${d.name}</h4>
                    <p class="text-[10px] text-gray-400">Fecha: ${d.date} ${d.vet ? '• ' + d.vet : ''}</p>
                    ${d.notes ? `<p class="text-[10px] text-gray-500 italic mt-1">"${d.notes}"</p>` : ''}
                </div>
                <div class="text-right">
                    <span class="text-[10px] px-2 py-0.5 rounded-full font-semibold ${badge}">${statusText}</span>
                    <div class="mt-1 flex items-center justify-end">
                        ${checkBtn}
                        <button onclick="deleteHealthItem('deworming', '${d.id}')" class="text-gray-500 hover:text-red-400 text-xs">
                            <i class="fa-solid fa-trash-can"></i>
                        </button>
                    </div>
                </div>
            `;
            dewormingList.appendChild(card);
        });
    }

    // Consultations List
    const consultationsList = document.getElementById("consultations-list");
    consultationsList.innerHTML = "";
    const cons = activePet.consultations || [];
    if (cons.length === 0) {
        consultationsList.innerHTML = `<p class="text-center text-xs text-gray-500 py-6">Sin consultas médicas registradas.</p>`;
    } else {
        cons.forEach(c => {
            const card = document.createElement("div");
            card.className = "p-3 rounded-xl bg-darkBg/50 border border-glassBorder flex flex-col justify-between space-y-1";
            card.innerHTML = `
                <div class="flex justify-between items-start">
                    <h4 class="text-sm font-bold text-white">${c.reason}</h4>
                    <button onclick="deleteHealthItem('consultations', '${c.id}')" class="text-gray-500 hover:text-red-400 text-xs">
                        <i class="fa-solid fa-trash-can"></i>
                    </button>
                </div>
                <p class="text-[10px] text-gray-400">Fecha: ${c.date} • Vet: ${c.vet}</p>
                <p class="text-[10px] text-gray-300 italic mt-1">Obs: "${c.notes}"</p>
            `;
            consultationsList.appendChild(card);
        });
    }
}

// Complete Health Item action
function completeHealthItem(category, itemId) {
    const activePet = getActivePet();
    const list = activePet[category];
    const item = list.find(x => x.id === itemId);
    if (item) {
        item.status = "completed";
        saveData("petcare_pets", pets);
        renderHealthView();
        simulateNotification("Registro Completado", `Se ha marcado como completado: ${item.name}`);
    }
}

// Delete Health Item action
function deleteHealthItem(category, itemId) {
    const activePet = getActivePet();
    activePet[category] = activePet[category].filter(x => x.id !== itemId);
    saveData("petcare_pets", pets);
    renderHealthView();
    simulateNotification("Registro Eliminado", "El registro médico ha sido borrado.");
}

// Health modals helpers
function openHealthModal(type) {
    document.getElementById("health-modal-type").value = type;
    const title = document.getElementById("health-modal-title");
    const nameLabel = document.getElementById("health-label-name");
    const nameInput = document.getElementById("input-health-name");
    const extraFields = document.getElementById("health-extra-fields");

    if (type === "vaccines") {
        title.textContent = "Registrar Vacuna";
        nameLabel.textContent = "Nombre de la Vacuna *";
        nameInput.placeholder = "Ej: Rabia, Polivalente...";
        extraFields.classList.remove("hidden");
    } else if (type === "deworming") {
        title.textContent = "Registrar Desparasitación";
        nameLabel.textContent = "Nombre del Antiparasitario *";
        nameInput.placeholder = "Ej: Bravecto, Pipeta antipulgas...";
        extraFields.classList.remove("hidden");
    } else if (type === "consultations") {
        title.textContent = "Registrar Consulta Médica";
        nameLabel.textContent = "Motivo de la Consulta *";
        nameInput.placeholder = "Ej: Dolor de estómago, Revisión general...";
        extraFields.classList.remove("hidden");
    }

    document.getElementById("input-health-date").value = new Date().toISOString().split('T')[0];
    openModal("modal-add-health");
}

// CHART.JS INITIALIZER
function initWeightChart() {
    const activePet = getActivePet();
    if (!activePet) return;

    const ctx = document.getElementById("weightChart").getContext("2d");
    
    // Destroy existing instance to redraw
    if (weightChartInstance) {
        weightChartInstance.destroy();
    }

    const history = activePet.weightHistory || [];
    const labels = history.map(h => h.date);
    const dataPoints = history.map(h => h.weight);

    // Create gradient fill for chart area
    const gradient = ctx.createLinearGradient(0, 0, 0, 250);
    gradient.addColorStop(0, 'rgba(16, 185, 129, 0.3)');
    gradient.addColorStop(1, 'rgba(16, 185, 129, 0)');

    weightChartInstance = new Chart(ctx, {
        type: 'line',
        data: {
            labels: labels,
            datasets: [{
                label: 'Peso (Kg)',
                data: dataPoints,
                borderColor: '#10b981',
                borderWidth: 3,
                backgroundColor: gradient,
                fill: true,
                tension: 0.4,
                pointBackgroundColor: '#ffffff',
                pointBorderColor: '#10b981',
                pointBorderWidth: 2,
                pointRadius: 5,
                pointHoverRadius: 7
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: '#0f172a',
                    titleColor: '#ffffff',
                    bodyColor: '#e2e8f0',
                    borderColor: 'rgba(255,255,255,0.08)',
                    borderWidth: 1,
                    padding: 10,
                    cornerRadius: 8
                }
            },
            scales: {
                x: {
                    grid: {
                        color: 'rgba(255,255,255,0.04)'
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: {
                            family: 'Inter',
                            size: 10
                        }
                    }
                },
                y: {
                    grid: {
                        color: 'rgba(255,255,255,0.04)'
                    },
                    ticks: {
                        color: '#94a3b8',
                        font: {
                            family: 'Inter',
                            size: 10
                        }
                    }
                }
            }
        }
    });
}

// C. PETGRAM VIEW RENDER (INSTAGRAM STYLE)
function renderPetGram() {
    const feed = document.getElementById("petgram-feed");
    feed.innerHTML = "";

    if (posts.length === 0) {
        feed.innerHTML = `
            <div class="text-center py-12 text-gray-500 text-sm">
                No hay posts publicados en PetGram. ¡Sé el primero en subir uno!
            </div>
        `;
        return;
    }

    posts.forEach(post => {
        const card = document.createElement("div");
        card.className = "post-card glass-card rounded-3xl overflow-hidden border border-glassBorder flex flex-col";
        
        // Render comments
        let commentsHtml = "";
        post.comments.forEach(c => {
            commentsHtml += `
                <div class="text-xs">
                    <strong class="text-white mr-1">@${c.user}:</strong>
                    <span class="text-gray-300">${c.text}</span>
                </div>
            `;
        });

        card.innerHTML = `
            <!-- Header -->
            <div class="p-4 flex items-center justify-between border-b border-glassBorder/40">
                <div class="flex items-center space-x-3">
                    <img src="${post.avatar}" alt="${post.petName}" class="w-10 h-10 rounded-xl object-cover border border-glassBorder">
                    <div>
                        <h4 class="text-sm font-bold text-white">@${post.petName}</h4>
                        <p class="text-[10px] text-gray-400">${post.breed}</p>
                    </div>
                </div>
                <span class="text-[10px] text-gray-500 font-medium">${post.timestamp}</span>
            </div>

            <!-- Photo / Body (with double-click like trigger) -->
            <div class="relative aspect-square w-full bg-black overflow-hidden cursor-pointer" id="post-img-container-${post.id}">
                <img src="${post.photoUrl}" alt="Post" class="w-full h-full object-cover select-none">
                <!-- Floating heart overlay for doubleclick -->
                <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 transition-opacity" id="heart-overlay-${post.id}">
                    <i class="fa-solid fa-heart text-white text-7xl drop-shadow-lg"></i>
                </div>
            </div>

            <!-- Interactions -->
            <div class="p-4 space-y-3">
                <div class="flex items-center justify-between">
                    <div class="flex items-center space-x-4">
                        <button onclick="toggleLikePost('${post.id}')" class="text-xl focus:outline-none transition-transform active:scale-125">
                            <i class="${post.likedByUser ? 'fa-solid fa-heart text-brandPink' : 'fa-regular fa-heart text-white hover:text-brandPink'}"></i>
                        </button>
                        <span class="text-xs font-bold text-white">${post.likes} Me gusta</span>
                    </div>
                    <button onclick="sharePost('${post.petName}')" class="text-gray-400 hover:text-white transition-colors">
                        <i class="fa-solid fa-paper-plane text-base"></i>
                    </button>
                </div>

                <!-- Caption -->
                <p class="text-xs text-gray-200 leading-relaxed">
                    <strong class="text-white font-semibold mr-1">@${post.petName}</strong>${post.caption}
                </p>

                <!-- Comments Board -->
                <div class="space-y-1.5 pt-2 border-t border-glassBorder/20 max-h-[120px] overflow-y-auto scrollbar-thin">
                    ${commentsHtml || '<p class="text-[10px] text-gray-500 italic">No hay comentarios aún.</p>'}
                </div>

                <!-- Add comment form -->
                <div class="pt-2 border-t border-glassBorder/20 flex space-x-2">
                    <input type="text" id="input-comment-${post.id}" placeholder="Añadir un comentario..." class="flex-1 bg-darkBg/60 border border-glassBorder rounded-xl px-3 py-1.5 text-[11px] focus:outline-none focus:border-brandPink text-white">
                    <button onclick="addCommentToPost('${post.id}')" class="text-brandPink hover:text-pink-400 font-bold text-xs px-2">Publicar</button>
                </div>
            </div>
        `;

        feed.appendChild(card);

        // Setup double click to like
        const imgContainer = document.getElementById(`post-img-container-${post.id}`);
        imgContainer.addEventListener("dblclick", () => {
            const heartOverlay = document.getElementById(`heart-overlay-${post.id}`);
            heartOverlay.querySelector("i").className = "fa-solid fa-heart text-brandPink text-7xl";
            heartOverlay.classList.remove("opacity-0");
            heartOverlay.classList.add("heart-pop-active");

            if (!post.likedByUser) {
                toggleLikePost(post.id);
            }

            setTimeout(() => {
                heartOverlay.classList.remove("heart-pop-active");
                heartOverlay.classList.add("opacity-0");
            }, 800);
        });
    });
}

function toggleLikePost(postId) {
    const post = posts.find(p => p.id === postId);
    if (post) {
        post.likedByUser = !post.likedByUser;
        if (post.likedByUser) {
            post.likes++;
        } else {
            post.likes--;
        }
        saveData("petcare_posts", posts);
        renderPetGram();
    }
}

function addCommentToPost(postId) {
    const input = document.getElementById(`input-comment-${postId}`);
    const text = input.value.trim();
    if (!text) return;

    const activePet = getActivePet();
    const commentUser = activePet ? activePet.name + "_Owner" : "AmigoPet";

    const post = posts.find(p => p.id === postId);
    if (post) {
        post.comments.push({
            user: commentUser,
            text: text
        });
        saveData("petcare_posts", posts);
        input.value = "";
        renderPetGram();
    }
}

function sharePost(petName) {
    simulateNotification("Enlace Copiado", `Has compartido la foto de @${petName}. ¡Enlace copiado al portapapeles!`);
}

// D. PETREELS VIEW RENDER (TIKTOK VERTICAL FORMAT WITH IA)
let activeReelsList = [];

function renderReels() {
    activeReelsList = reels;
    filterReelsByMood("all");
}

function filterReelsByMood(mood) {
    if (mood === "all") {
        activeReelsList = reels;
    } else {
        activeReelsList = reels.filter(r => r.category === mood);
    }
    
    const container = document.getElementById("reels-vertical-scroll");
    container.innerHTML = "";

    if (activeReelsList.length === 0) {
        container.innerHTML = `
            <div class="h-full flex flex-col items-center justify-center p-6 text-center text-xs text-gray-500">
                <i class="fa-solid fa-video-slash text-3xl mb-2 text-brandSecondary"></i>
                No hay reels recomendados por la IA para este estado de ánimo.
            </div>
        `;
        return;
    }

    activeReelsList.forEach((reel, index) => {
        const item = document.createElement("div");
        item.className = "reel-item w-full h-full snap-start shrink-0 relative flex flex-col justify-center bg-black";
        
        item.innerHTML = `
            <!-- Video tag -->
            <video class="w-full h-full object-cover" loop playsinline src="${reel.videoUrl}" id="reel-vid-${reel.id}"></video>

            <!-- Video controls / overlay -->
            <div class="reel-overlay absolute inset-0 flex flex-col justify-between p-6 pointer-events-none z-10">
                <!-- Top bar -->
                <div class="flex justify-between items-center w-full pointer-events-auto">
                    <span class="bg-black/60 backdrop-blur text-white text-[10px] font-bold px-2 py-0.5 rounded-full border border-glassBorder">Reels IA</span>
                    <button class="w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white text-xs" onclick="togglePlayPauseReel('${reel.id}')">
                        <i class="fa-solid fa-play" id="play-icon-${reel.id}"></i>
                    </button>
                </div>

                <!-- Bottom overlay details & actions -->
                <div class="flex justify-between items-end w-full mt-auto">
                    <!-- Text Details -->
                    <div class="flex-1 pr-6 pointer-events-auto">
                        <div class="flex items-center space-x-2.5 mb-2.5">
                            <img src="${reel.avatar}" alt="Pet" class="w-8 h-8 rounded-full border border-brandSecondary/50 object-cover">
                            <span class="text-xs font-bold text-white">@${reel.petName}</span>
                        </div>
                        <p class="text-[11px] text-gray-200 font-medium leading-relaxed max-w-[220px] drop-shadow-md">
                            ${reel.caption}
                        </p>
                    </div>

                    <!-- Right sidebar icons (Actions) -->
                    <div class="flex flex-col items-center space-y-4 pointer-events-auto z-20">
                        <!-- Like button -->
                        <button onclick="toggleLikeReel('${reel.id}')" class="flex flex-col items-center group">
                            <div class="w-10 h-10 rounded-full bg-black/40 backdrop-blur flex items-center justify-center text-white border border-glassBorder group-active:scale-125 transition-transform">
                                <i class="${reel.likedByUser ? 'fa-solid fa-heart text-brandPink' : 'fa-solid fa-heart text-white hover:text-brandPink'}"></i>
                            </div>
                            <span class="text-[9px] font-bold text-white mt-1 drop-shadow-lg">${reel.likes}</span>
                        </button>

                        <!-- Comments button -->
                        <div class="flex flex-col items-center">
                            <div class="w-10 h-10 rounded-full bg-black/40 backdrop-blur flex items-center justify-center text-white border border-glassBorder">
                                <i class="fa-solid fa-comment"></i>
                            </div>
                            <span class="text-[9px] font-bold text-white mt-1 drop-shadow-lg">${reel.commentsCount}</span>
                        </div>

                        <!-- Share button -->
                        <button onclick="shareReel('${reel.petName}')" class="flex flex-col items-center">
                            <div class="w-10 h-10 rounded-full bg-black/40 backdrop-blur flex items-center justify-center text-white border border-glassBorder">
                                <i class="fa-solid fa-share-nodes"></i>
                            </div>
                        </button>
                    </div>
                </div>
            </div>

            <!-- Double-tap like center screen pop -->
            <div class="absolute inset-0 flex items-center justify-center pointer-events-none opacity-0 z-30" id="reel-heart-overlay-${reel.id}">
                <i class="fa-solid fa-heart text-brandPink text-8xl drop-shadow-2xl"></i>
            </div>
        `;

        container.appendChild(item);

        // Setup double-click like on the item element itself
        item.addEventListener("dblclick", (e) => {
            // Check if clicking actions
            if (e.target.closest('button')) return;

            const heartOverlay = document.getElementById(`reel-heart-overlay-${reel.id}`);
            heartOverlay.classList.remove("opacity-0");
            heartOverlay.classList.add("heart-pop-active");

            if (!reel.likedByUser) {
                toggleLikeReel(reel.id);
            }

            setTimeout(() => {
                heartOverlay.classList.remove("heart-pop-active");
                heartOverlay.classList.add("opacity-0");
            }, 800);
        });

        // Setup tap to pause/play video
        item.addEventListener("click", (e) => {
            if (e.target.closest('button') || e.target.closest('img')) return;
            togglePlayPauseReel(reel.id);
        });
    });

    // Start video players observers
    setupReelsVideoPlaybackObserver();
}

function setupReelsVideoPlaybackObserver() {
    const container = document.getElementById("reels-vertical-scroll");
    const videoElements = container.querySelectorAll("video");

    const observerOptions = {
        root: container,
        rootMargin: '0px',
        threshold: 0.6 // Video must be 60% visible to play
    };

    const videoObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            const video = entry.target;
            const reelId = video.id.replace("reel-vid-", "");
            const playIcon = document.getElementById(`play-icon-${reelId}`);

            if (entry.isIntersecting) {
                // Play visible video
                video.muted = reelsMuted;
                video.play().then(() => {
                    if (playIcon) playIcon.className = "fa-solid fa-pause text-xs";
                }).catch(() => {
                    // Browser block handle
                    if (playIcon) playIcon.className = "fa-solid fa-play text-xs";
                });
            } else {
                // Pause not visible video
                video.pause();
                if (playIcon) playIcon.className = "fa-solid fa-play text-xs";
            }
        });
    }, observerOptions);

    videoElements.forEach(v => {
        videoObserver.observe(v);
    });
}

function togglePlayPauseReel(reelId) {
    const video = document.getElementById(`reel-vid-${reelId}`);
    const playIcon = document.getElementById(`play-icon-${reelId}`);

    if (video) {
        if (video.paused) {
            video.play().then(() => {
                if (playIcon) playIcon.className = "fa-solid fa-pause text-xs";
            });
        } else {
            video.pause();
            if (playIcon) playIcon.className = "fa-solid fa-play text-xs";
        }
    }
}

function toggleLikeReel(reelId) {
    const reel = reels.find(r => r.id === reelId);
    if (reel) {
        reel.likedByUser = !reel.likedByUser;
        if (reel.likedByUser) {
            reel.likes++;
        } else {
            reel.likes--;
        }
        saveData("petcare_reels", reels);
        
        // Find visible cards and update weight
        const activeView = document.getElementById("view-reels");
        if (!activeView.classList.contains("hidden")) {
            // Keep scroll position while updating count
            const container = document.getElementById("reels-vertical-scroll");
            const scrollPos = container.scrollTop;
            filterReelsByMood(document.querySelector(".reels-mood-btn.active").getAttribute("data-mood"));
            container.scrollTop = scrollPos;
        }
    }
}

function shareReel(petName) {
    simulateNotification("Enlace de Video Copiado 🔗", `¡Enlace de PetReel de @${petName} copiado! Compartiendo diversión.`);
}

function pauseAllReels() {
    const videos = document.querySelectorAll("#reels-vertical-scroll video");
    videos.forEach(v => {
        v.pause();
    });
}

// E. LOST AND FOUND BOARD VIEW RENDER
function renderLostFound() {
    const board = document.getElementById("lost-pets-board");
    board.innerHTML = "";

    if (lostPets.length === 0) {
        board.innerHTML = `
            <div class="col-span-full text-center py-12 text-gray-500 text-sm">
                No hay mascotas reportadas como perdidas en este momento.
            </div>
        `;
        return;
    }

    lostPets.forEach(pet => {
        const isLost = pet.status === "lost";
        const badgeColor = isLost ? "bg-red-500 text-white" : "bg-emerald-500 text-white font-bold";
        const badgeLabel = isLost ? "🔴 PERDIDO" : "🟢 REENCONTRADO";
        
        const card = document.createElement("div");
        card.className = `glass-card rounded-3xl overflow-hidden border flex flex-col ${isLost ? 'border-red-500/20' : 'border-emerald-500/20 bg-emerald-950/5'}`;

        card.innerHTML = `
            <div class="relative h-48 w-full bg-slate-900">
                <img src="${pet.photoUrl || 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80&w=400'}" alt="${pet.petName}" class="w-full h-full object-cover">
                <span class="absolute top-3 left-3 text-[10px] font-extrabold px-3 py-1 rounded-full ${badgeColor} shadow-md">
                    ${badgeLabel}
                </span>
            </div>
            
            <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div class="space-y-2">
                    <div class="flex justify-between items-center">
                        <h4 class="font-outfit font-extrabold text-xl text-white">${pet.petName}</h4>
                        <span class="text-xs text-gray-400 font-semibold bg-darkBg/60 px-2.5 py-1 rounded-lg border border-glassBorder">${pet.breed}</span>
                    </div>

                    <div class="space-y-1.5 pt-1">
                        <p class="text-xs text-gray-300 flex items-start gap-1.5">
                            <i class="fa-solid fa-map-location-dot text-red-400 mt-0.5 shrink-0"></i>
                            <span><strong>Visto en:</strong> ${pet.lastSeen}</span>
                        </p>
                        <p class="text-xs text-gray-400 flex items-center gap-1.5">
                            <i class="fa-solid fa-calendar-day"></i>
                            <span><strong>Fecha:</strong> ${pet.date}</span>
                        </p>
                        <p class="text-xs text-brandAccent flex items-center gap-1.5 font-bold">
                            <i class="fa-solid fa-circle-dollar-to-slot"></i>
                            <span><strong>Recompensa:</strong> ${pet.reward}</span>
                        </p>
                        <p class="text-xs text-gray-300 italic pt-1 leading-relaxed">
                            "${pet.description}"
                        </p>
                    </div>
                </div>

                <div class="pt-4 border-t border-glassBorder/60 flex items-center justify-between gap-3">
                    <div class="min-w-0">
                        <p class="text-[9px] text-gray-500 uppercase tracking-wider block font-bold">Contacto Urgente</p>
                        <a href="tel:${pet.contact.split(' ')[0]}" class="text-xs font-bold text-white hover:text-brandPrimary truncate block">${pet.contact}</a>
                    </div>
                    
                    <!-- Action button -->
                    ${isLost ? `
                        <button onclick="resolveLostPet('${pet.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] px-3 py-2 rounded-xl transition-all duration-200 shrink-0">
                            ¡Lo encontré! 🐾
                        </button>
                    ` : `
                        <span class="text-[10px] text-emerald-400 font-extrabold bg-emerald-500/10 border border-emerald-500/30 px-3 py-2 rounded-xl">
                            ¡Feliz en casa!
                        </span>
                    `}
                </div>
            </div>
        `;
        board.appendChild(card);
    });
}

function resolveLostPet(petId) {
    const pet = lostPets.find(p => p.id === petId);
    if (pet) {
        pet.status = "found";
        saveData("petcare_lost", lostPets);
        renderLostFound();
        simulateNotification("¡Mascota Reencontrada! 🎉", `Nos alegra mucho saber que ${pet.petName} ya está a salvo.`);
    }
}

function filterLostPets() {
    const query = document.getElementById("input-search-lost").value.toLowerCase();
    const statusFilter = document.getElementById("select-filter-lost-status").value;

    const filtered = lostPets.filter(pet => {
        const matchesQuery = 
            pet.petName.toLowerCase().includes(query) ||
            pet.breed.toLowerCase().includes(query) ||
            pet.lastSeen.toLowerCase().includes(query) ||
            pet.description.toLowerCase().includes(query);
            
        const matchesStatus = 
            statusFilter === "all" ||
            (statusFilter === "lost" && pet.status === "lost") ||
            (statusFilter === "found" && pet.status === "found");

        return matchesQuery && matchesStatus;
    });

    // Temp overwrite board view
    const board = document.getElementById("lost-pets-board");
    board.innerHTML = "";

    if (filtered.length === 0) {
        board.innerHTML = `
            <div class="col-span-full text-center py-12 text-gray-500 text-sm">
                No se encontraron reportes que coincidan con la búsqueda.
            </div>
        `;
        return;
    }

    filtered.forEach(pet => {
        const isLost = pet.status === "lost";
        const badgeColor = isLost ? "bg-red-500 text-white" : "bg-emerald-500 text-white font-bold";
        const badgeLabel = isLost ? "🔴 PERDIDO" : "🟢 REENCONTRADO";

        const card = document.createElement("div");
        card.className = `glass-card rounded-3xl overflow-hidden border flex flex-col ${isLost ? 'border-red-500/20' : 'border-emerald-500/20 bg-emerald-950/5'}`;

        card.innerHTML = `
            <div class="relative h-48 w-full bg-slate-900">
                <img src="${pet.photoUrl}" alt="${pet.petName}" class="w-full h-full object-cover">
                <span class="absolute top-3 left-3 text-[10px] font-extrabold px-3 py-1 rounded-full ${badgeColor} shadow-md">
                    ${badgeLabel}
                </span>
            </div>
            
            <div class="p-5 flex-1 flex flex-col justify-between space-y-4">
                <div class="space-y-2">
                    <div class="flex justify-between items-center">
                        <h4 class="font-outfit font-extrabold text-xl text-white">${pet.petName}</h4>
                        <span class="text-xs text-gray-400 font-semibold bg-darkBg/60 px-2.5 py-1 rounded-lg border border-glassBorder">${pet.breed}</span>
                    </div>

                    <div class="space-y-1.5 pt-1">
                        <p class="text-xs text-gray-300 flex items-start gap-1.5">
                            <i class="fa-solid fa-map-location-dot text-red-400 mt-0.5 shrink-0"></i>
                            <span><strong>Visto en:</strong> ${pet.lastSeen}</span>
                        </p>
                        <p class="text-xs text-gray-400 flex items-center gap-1.5">
                            <i class="fa-solid fa-calendar-day"></i>
                            <span><strong>Fecha:</strong> ${pet.date}</span>
                        </p>
                        <p class="text-xs text-brandAccent flex items-center gap-1.5 font-bold">
                            <i class="fa-solid fa-circle-dollar-to-slot"></i>
                            <span><strong>Recompensa:</strong> ${pet.reward}</span>
                        </p>
                        <p class="text-xs text-gray-300 italic pt-1 leading-relaxed">
                            "${pet.description}"
                        </p>
                    </div>
                </div>

                <div class="pt-4 border-t border-glassBorder/60 flex items-center justify-between gap-3">
                    <div class="min-w-0">
                        <p class="text-[9px] text-gray-500 uppercase tracking-wider block font-bold">Contacto Urgente</p>
                        <a href="tel:${pet.contact.split(' ')[0]}" class="text-xs font-bold text-white hover:text-brandPrimary truncate block">${pet.contact}</a>
                    </div>
                    
                    ${isLost ? `
                        <button onclick="resolveLostPet('${pet.id}')" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-[10px] px-3 py-2 rounded-xl transition-all duration-200 shrink-0">
                            ¡Lo encontré! 🐾
                        </button>
                    ` : `
                        <span class="text-[10px] text-emerald-400 font-extrabold bg-emerald-500/10 border border-emerald-500/30 px-3 py-2 rounded-xl">
                            ¡Feliz en casa!
                        </span>
                    `}
                </div>
            </div>
        `;
        board.appendChild(card);
    });
}

// F. TIPS & IA VIEW RENDER (CUSTOM CARE ADVICE & PETGPT)
function renderTipsView() {
    const activePet = getActivePet();
    const list = document.getElementById("custom-tips-list");
    list.innerHTML = "";

    const typeKey = activePet ? activePet.type : "other";
    const breedName = activePet ? activePet.breed : "mascota";
    const petName = activePet ? activePet.name : "tu amigo";
    
    // Select category tips or generic ones
    const petTips = window.MOCK_TIPS[typeKey] || window.MOCK_TIPS["other"];

    // Custom intro header
    const intro = document.createElement("div");
    intro.className = "p-4 rounded-2xl bg-brandPrimary/10 border border-brandPrimary/20 text-xs mb-4";
    intro.innerHTML = `
        <p class="text-gray-300">Estás viendo consejos recomendados para <strong>${petName}</strong> (${activePet.breed}).</p>
    `;
    list.appendChild(intro);

    petTips.forEach(tip => {
        const card = document.createElement("div");
        card.className = "p-4.5 rounded-2xl bg-darkBg/50 border border-glassBorder hover:border-brandPrimary/40 transition-all space-y-2";
        card.innerHTML = `
            <h4 class="text-sm font-bold text-white flex items-center space-x-2">
                <i class="fa-solid fa-star text-brandPrimary text-xs"></i>
                <span>${tip.title}</span>
            </h4>
            <p class="text-xs text-gray-300 leading-relaxed">${tip.content}</p>
        `;
        list.appendChild(card);
    });
}

// PETGPT INTERACTIVE CHAT HELPER
function sendChatMessage() {
    const input = document.getElementById("input-chat-query");
    const queryText = input.value.trim();
    if (!queryText) return;

    const chatBox = document.getElementById("chat-messages-box");

    // Add User Message
    const userMsg = document.createElement("div");
    userMsg.className = "message message-user max-w-[80%] text-white p-3 rounded-2xl rounded-tr-none self-end";
    userMsg.innerHTML = `<p class="text-sm leading-relaxed">${queryText}</p><span class="text-[9px] text-gray-300 mt-1 block text-right">Tú</span>`;
    chatBox.appendChild(userMsg);

    // Scroll to bottom
    chatBox.scrollTop = chatBox.scrollHeight;
    input.value = "";

    // Add bot typing loading block
    const botMsgLoading = document.createElement("div");
    botMsgLoading.className = "message message-bot max-w-[80%] bg-glassBg border border-glassBorder p-3 rounded-2xl rounded-tl-none self-start flex items-center space-x-2 pulse-primary";
    botMsgLoading.innerHTML = `<span class="text-xs text-gray-400">PetGPT está pensando...</span>`;
    chatBox.appendChild(botMsgLoading);
    chatBox.scrollTop = chatBox.scrollHeight;

    // Simulate "IA" responses using a smart match list
    const qLower = queryText.toLowerCase();
    let reply = "Vaya, esa es una pregunta interesante. Como recomendación general de PetGPT, te aconsejo vigilar el comportamiento de tu mascota, asegurarle agua limpia constante y consultar con su veterinario habitual si notas algún cambio en su apetito o energía.";

    if (qLower.includes("hola") || qLower.includes("buenos dias") || qLower.includes("buenas tardes")) {
        const activePet = getActivePet();
        reply = `¡Hola! ¿Cómo puedo ayudarte hoy con el cuidado de tu mascota? Cuéntame sobre ${activePet ? activePet.name : 'tus compañeros'}.`;
    } else if (qLower.includes("vacuna") || qLower.includes("vacunar")) {
        reply = "Las vacunas son esenciales. Para perros, la Rabia, Parvovirus, Moquillo y Leptospira son vitales. Para gatos, la Triple Felina y Leucemia. Si agregas vacunas pendientes en la pestaña 'Salud e Historial', ¡te recordaremos cuándo aplicarlas!";
    } else if (qLower.includes("comida") || qLower.includes("aliment") || qLower.includes("croqueta") || qLower.includes("comer")) {
        reply = "La alimentación depende de la edad. Evita darles comida humana condimentada, uvas, chocolate, cebolla y ajo, ya que son altamente tóxicos. Trata de mantener horarios fijos para evitar sobrepeso y problemas estomacales.";
    } else if (qLower.includes("dolor") || qLower.includes("sintoma") || qLower.includes("enfermo") || qLower.includes("vomito") || qLower.includes("diarrea")) {
        reply = "⚠️ <strong>ATENCIÓN:</strong> Si tu mascota presenta vómitos recurrentes, letargo severo o diarrea, podría estar deshidratada. Te aconsejamos agendar una cita veterinaria en tu panel de PetCare+ y llevarla a revisión de inmediato. ¡No la automediques!";
    } else if (qLower.includes("paseo") || qLower.includes("pasear") || qLower.includes("ejercicio")) {
        reply = "Los paseos diarios reducen la ansiedad por encierro. Para perros de alta energía (como Golden o Border Collie) se sugieren de 2 a 3 paseos de 30 min al día. Los gatos prefieren juegos con plumas o cañas de pescar dentro de casa.";
    } else if (qLower.includes("parque") || qLower.includes("jugar")) {
        reply = "¡Jugar estimula su mente! Llévalo a parques aptos, practica comandos básicos de obediencia durante 10 minutos al día usando premios saludables. Esto fortalece su vínculo afectivo increíblemente.";
    } else if (qLower.includes("baño") || qLower.includes("bañar") || qLower.includes("limpi")) {
        reply = "Los perros generalmente deben bañarse una vez al mes o cada 6 semanas con shampoo especial para no dañar su PH de la piel. Los gatos son muy limpios y se acicalan solos, pero puedes usar toallitas húmedas especiales si es necesario.";
    }

    setTimeout(() => {
        // Remove loading state
        chatBox.removeChild(botMsgLoading);

        // Add real Bot Message
        const botMsg = document.createElement("div");
        botMsg.className = "message message-bot max-w-[80%] bg-glassBg border border-glassBorder p-3 rounded-2xl rounded-tl-none self-start";
        botMsg.innerHTML = `<p class="text-sm text-gray-200 leading-relaxed">${reply}</p><span class="text-[9px] text-gray-500 mt-1 block">PetGPT</span>`;
        chatBox.appendChild(botMsg);
        
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 600);
}

// 7. APP TOAST NOTIFICATIONS HELPER
function simulateNotification(title, message) {
    const toast = document.getElementById("notification-toast");
    document.getElementById("toast-title").textContent = title;
    document.getElementById("toast-message").textContent = message;

    // Show toast
    toast.classList.add("show");
    toast.classList.remove("translate-x-80", "opacity-0");

    // Hide toast after 4.5 seconds
    setTimeout(() => {
        toast.classList.remove("show");
        toast.classList.add("translate-x-80", "opacity-0");
    }, 4500);
}

// 8. MODAL CONTROL HELPERS
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove("hidden");
        // Force reflow for transitions
        void modal.offsetWidth;
        modal.classList.add("active");
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove("active");
        setTimeout(() => {
            modal.classList.add("hidden");
        }, 300);
    }
}
