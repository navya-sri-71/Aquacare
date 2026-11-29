/* =====================================================
   AQUACARE JAVASCRIPT
===================================================== */


/* =====================================================
   GET ELEMENTS
===================================================== */

const navButtons =
    document.querySelectorAll(".nav-button");

const pages =
    document.querySelectorAll(".page");

const backButtons =
    document.querySelectorAll(".back-button");



/* =====================================================
   PAGE NAVIGATION
===================================================== */

function showPage(pageName) {


    // Hide every page

    pages.forEach(function(page) {

        page.classList.remove("active-page");

    });


    // Show selected page

    const selectedPage =
        document.getElementById(pageName);

    if (selectedPage) {

        selectedPage.classList.add("active-page");

    }


    // Change active sidebar button

    navButtons.forEach(function(button) {

        button.classList.remove("active");

    });


    const selectedButton =
        document.querySelector(
            `[data-page="${pageName}"]`
        );


    if (selectedButton) {

        selectedButton.classList.add("active");

    }


    // Scroll to top

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

}



/* =====================================================
   SIDEBAR BUTTONS
===================================================== */

navButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const pageName =
            button.getAttribute("data-page");

        showPage(pageName);

    });

});



/* =====================================================
   BACK BUTTONS
===================================================== */

backButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        showPage("dashboard");

    });

});



/* =====================================================
   SENSOR DATA
===================================================== */

let temperature = 28.4;

let ph = 7.3;

let oxygen = 6.1;

let waterLevel = 78;



/* =====================================================
   UPDATE SENSOR VALUES
===================================================== */

function updateSensors() {


    // Generate simulated values

    temperature =
        (27 + Math.random() * 4).toFixed(1);


    ph =
        (6.8 + Math.random() * 1.0).toFixed(1);


    oxygen =
        (4 + Math.random() * 3).toFixed(1);


    waterLevel =
        Math.floor(
            70 + Math.random() * 20
        );


    // Dashboard

    document.getElementById("temperature")
        .textContent = temperature;


    document.getElementById("ph")
        .textContent = ph;


    document.getElementById("oxygen")
        .textContent = oxygen;


    document.getElementById("waterLevel")
        .textContent = waterLevel;


    // Water Quality page

    document.getElementById("waterTemperature")
        .textContent =
        temperature + "°C";


    document.getElementById("waterPH")
        .textContent = ph;


    document.getElementById("waterOxygen")
        .textContent =
        oxygen + " mg/L";


    document.getElementById("waterLevelQuality")
        .textContent =
        waterLevel + "%";


    // Analyze the data

    analyzePond();

}



/* =====================================================
   POND ANALYSIS
===================================================== */

function analyzePond() {


    let score = 100;

    let status =
        "🟢 Healthy";

    let message =
        "Pond conditions are currently stable.";

    let recommendation =
        "Continue regular monitoring.";


    let alertHTML = `

        <div class="alert normal-alert">

            <h2>
                🟢 No Critical Alerts
            </h2>

            <p>
                Your pond is currently operating
                within normal conditions.
            </p>

        </div>

    `;



    /* LOW OXYGEN */

    if (oxygen < 5) {

        score -= 25;

        status =
            "🟡 Attention Required";

        message =
            "Dissolved oxygen is below the preferred level.";

        recommendation =
            "Increase aeration and monitor fish activity.";

        alertHTML = `

            <div class="alert warning-alert">

                <h2>
                    🟡 Low Dissolved Oxygen
                </h2>

                <p>
                    Current oxygen:
                    ${oxygen} mg/L
                </p>

                <p>
                    💡 Recommended action:
                    Increase aeration and monitor
                    fish activity.
                </p>

            </div>

        `;

    }



    /* HIGH TEMPERATURE */

    if (temperature > 30) {

        score -= 20;

        status =
            "🟡 Attention Required";

        message =
            "Water temperature is higher than normal.";

        recommendation =
            "Monitor water temperature and fish activity.";

        alertHTML = `

            <div class="alert warning-alert">

                <h2>
                    🟡 High Temperature
                </h2>

                <p>
                    Current temperature:
                    ${temperature}°C
                </p>

                <p>
                    💡 Recommended action:
                    Monitor the pond closely.
                </p>

            </div>

        `;

    }



    /* ABNORMAL PH */

    if (ph < 6.8 || ph > 8.0) {

        score -= 20;

        status =
            "🟡 Attention Required";

        message =
            "The pond pH is outside the preferred range.";

        recommendation =
            "Check water quality and monitor pH.";

        alertHTML = `

            <div class="alert warning-alert">

                <h2>
                    🟠 Abnormal pH
                </h2>

                <p>
                    Current pH:
                    ${ph}
                </p>

                <p>
                    💡 Recommended action:
                    Check water quality and
                    monitor pH.
                </p>

            </div>

        `;

    }



    /* LOW WATER */

    if (waterLevel < 72) {

        score -= 15;

        status =
            "🟡 Attention Required";

        message =
            "Water level is getting low.";

        recommendation =
            "Check the pond water level.";

        alertHTML = `

            <div class="alert warning-alert">

                <h2>
                    🔵 Low Water Level
                </h2>

                <p>
                    Current water level:
                    ${waterLevel}%
                </p>

                <p>
                    💡 Recommended action:
                    Check and maintain the
                    pond water level.
                </p>

            </div>

        `;

    }



    /* CRITICAL SCORE */

    if (score < 60) {

        status =
            "🔴 Critical";

    }



    /* UPDATE DASHBOARD */

    document.getElementById("healthScore")
        .textContent = score;


    document.getElementById("healthStatus")
        .textContent = status;


    document.getElementById("healthMessage")
        .textContent = message;


    document.getElementById("recommendation")
        .textContent = recommendation;



    /* UPDATE ALERT PAGE */

    document.getElementById("alertContainer")
        .innerHTML = alertHTML;



    /* UPDATE WATER QUALITY MESSAGE */

    document.getElementById(
        "waterQualityMessage"
    ).textContent = recommendation;

}



/* =====================================================
   FEEDING SYSTEM
===================================================== */

let feedingCompleted = true;


function markAsFed() {

    feedingCompleted = true;


    document.getElementById(
        "feedingStatus"
    ).textContent =
        "🟢 Feeding Completed";


    document.getElementById(
        "dashboardFeedingStatus"
    ).textContent =
        "🟢 Today's feeding completed.";

}



/* Feeding page button */

document.getElementById(
    "feedButton"
).addEventListener(
    "click",
    markAsFed
);



/* Dashboard feeding button */

document.getElementById(
    "dashboardFeedButton"
).addEventListener(
    "click",
    markAsFed
);



/* =====================================================
   SIMULATOR
===================================================== */

document.getElementById(
    "simulateButton"
).addEventListener(
    "click",
    runSimulation
);



function runSimulation() {


    const scenario =
        document.getElementById(
            "scenario"
        ).value;


    const result =
        document.getElementById(
            "simulationResult"
        );



    /* HEALTHY */

    if (scenario === "healthy") {

        result.innerHTML = `

            <h2>
                🟢 Healthy Pond
            </h2>

            <p>
                Temperature: 28°C
            </p>

            <p>
                pH: 7.3
            </p>

            <p>
                Dissolved Oxygen: 6.2 mg/L
            </p>

            <p>
                💡 Pond conditions are stable.
            </p>

        `;

    }



    /* LOW OXYGEN */

    else if (scenario === "oxygen") {

        result.innerHTML = `

            <h2>
                🔴 Low Dissolved Oxygen
            </h2>

            <p>
                Dissolved Oxygen: 2.8 mg/L
            </p>

            <p>
                ⚠️ Fish may experience stress.
            </p>

            <p>
                💡 Recommended action:
                Increase aeration and monitor
                fish activity.
            </p>

        `;

    }



    /* HIGH TEMPERATURE */

    else if (scenario === "temperature") {

        result.innerHTML = `

            <h2>
                🟡 High Temperature
            </h2>

            <p>
                Temperature: 33°C
            </p>

            <p>
                ⚠️ Water temperature is elevated.
            </p>

            <p>
                💡 Recommended action:
                Monitor the pond closely.
            </p>

        `;

    }



    /* ABNORMAL PH */

    else if (scenario === "ph") {

        result.innerHTML = `

            <h2>
                🟠 Abnormal pH
            </h2>

            <p>
                pH Level: 8.6
            </p>

            <p>
                ⚠️ pH is outside the preferred range.
            </p>

            <p>
                💡 Recommended action:
                Check water quality.
            </p>

        `;

    }



    /* LOW WATER */

    else if (scenario === "water") {

        result.innerHTML = `

            <h2>
                🔵 Low Water Level
            </h2>

            <p>
                Water Level: 55%
            </p>

            <p>
                ⚠️ Pond water level is low.
            </p>

            <p>
                💡 Recommended action:
                Check and maintain water level.
            </p>

        `;

    }

}



/* =====================================================
   POND SELECTION
===================================================== */

document.getElementById(
    "pondSelect"
).addEventListener(
    "change",
    function() {

        alert(
            "Selected: " + this.value
        );

    }
);



/* =====================================================
   START SENSOR SIMULATION
===================================================== */

updateSensors();


setInterval(
    updateSensors,
    4000
);