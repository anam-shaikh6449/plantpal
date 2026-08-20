

// Get saved plants from LocalStorage
let plants = JSON.parse(localStorage.getItem("plants")) || [];


// Add a new plant
function addPlant() {

    const name = document.getElementById("plantName").value.trim();

    const type = document.getElementById("plantType").value.trim();

    const lastWatered = document.getElementById("lastWatered").value;

    const interval = Number(
        document.getElementById("waterInterval").value
    );


    // Check if fields are filled
    if (!name || !type || !lastWatered || !interval) {

        alert("Please fill in all the plant details 🌱");

        return;
    }


    // Create plant object
    const plant = {

        id: Date.now(),

        name: name,

        type: type,

        lastWatered: lastWatered,

        interval: interval

    };


    // Add plant to array
    plants.push(plant);


    // Save plants
    savePlants();


    // Clear form
    document.getElementById("plantName").value = "";

    document.getElementById("plantType").value = "";

    document.getElementById("lastWatered").value = "";

    document.getElementById("waterInterval").value = "";


    // Show plants
    displayPlants();
}


// Calculate next watering date
function getNextWateringDate(plant) {

    const date = new Date(plant.lastWatered);

    date.setDate(date.getDate() + plant.interval);

    return date;
}


// Format date nicely
function formatDate(date) {

    return date.toLocaleDateString("en-IN", {

        day: "numeric",

        month: "short",

        year: "numeric"

    });
}


// Get today's date without time
function getToday() {

    const today = new Date();

    today.setHours(0, 0, 0, 0);

    return today;
}


// Get plant status
function getStatus(plant) {

    const nextDate = getNextWateringDate(plant);

    nextDate.setHours(0, 0, 0, 0);

    const today = getToday();


    const difference =
        Math.ceil(
            (nextDate - today) / (1000 * 60 * 60 * 24)
        );


    if (difference < 0) {

        return {

            text: `Overdue by ${Math.abs(difference)} day(s)`,

            className: "overdue"

        };

    }


    if (difference === 0) {

        return {

            text: "💧 Water today",

            className: "today"

        };

    }


    return {

        text: `💧 Water in ${difference} day(s)`,

        className: "upcoming"

    };
}


// Display plants
function displayPlants() {

    const plantList =
        document.getElementById("plantList");

    const emptyState =
        document.getElementById("emptyState");


    plantList.innerHTML = "";


    // Empty state
    if (plants.length === 0) {

        emptyState.style.display = "block";

    } else {

        emptyState.style.display = "none";
    }


    plants.forEach(function(plant) {

        const nextDate =
            getNextWateringDate(plant);

        const status =
            getStatus(plant);


        const card =
            document.createElement("div");

        card.className = "plant-card";


        card.innerHTML = `

            <div class="plant-icon">
                🌿
            </div>

            <h3>${plant.name}</h3>

            <p class="plant-type">
                ${plant.type}
            </p>

            <div class="date-box">

                <p>Next watering</p>

                <strong>
                    ${formatDate(nextDate)}
                </strong>

            </div>

            <div class="status ${status.className}">
                ${status.text}
            </div>

            <div class="card-buttons">

                <button
                    class="water-button"
                    onclick="waterPlant(${plant.id})"
                >
                    💧 Watered
                </button>

                <button
                    class="delete-button"
                    onclick="deletePlant(${plant.id})"
                >
                    ×
                </button>

            </div>

        `;


        plantList.appendChild(card);

    });


    updateDashboard();
}


// Mark plant as watered
function waterPlant(id) {

    const plant =
        plants.find(function(item) {

            return item.id === id;

        });


    if (!plant) return;


    // Set today's date
    const today = new Date();


    const year =
        today.getFullYear();


    const month =
        String(today.getMonth() + 1)
        .padStart(2, "0");


    const day =
        String(today.getDate())
        .padStart(2, "0");


    plant.lastWatered =
        `${year}-${month}-${day}`;


    savePlants();

    displayPlants();
}


// Delete plant
function deletePlant(id) {

    const confirmDelete =
        confirm("Remove this plant from your collection? 🌿");


    if (!confirmDelete) return;


    plants =
        plants.filter(function(plant) {

            return plant.id !== id;

        });


    savePlants();

    displayPlants();
}


// Save plants to LocalStorage
function savePlants() {

    localStorage.setItem(
        "plants",
        JSON.stringify(plants)
    );

}


// Update dashboard
function updateDashboard() {

    const total =
        plants.length;


    let needWater = 0;

    let upcoming = 0;


    plants.forEach(function(plant) {

        const nextDate =
            getNextWateringDate(plant);

        nextDate.setHours(0, 0, 0, 0);


        const today =
            getToday();


        const difference =
            Math.ceil(
                (nextDate - today) /
                (1000 * 60 * 60 * 24)
            );


        if (difference <= 0) {

            needWater++;

        } else {

            upcoming++;

        }

    });


    document.getElementById("totalPlants")
        .textContent = total;


    document.getElementById("needWater")
        .textContent = needWater;


    document.getElementById("upcoming")
        .textContent = upcoming;


    document.getElementById("plantCount")
        .textContent =
        `${total} ${total === 1 ? "plant" : "plants"}`;
}


// Display plants when page loads
displayPlants();