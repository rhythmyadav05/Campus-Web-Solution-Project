const USAGE_METRICS = [
    { id: "cpu", name: "CPU", warning: 70, critical: 90 },
    { id: "gpu", name: "GPU", warning: 70, critical: 90 },
    { id: "ram", name: "RAM", warning: 75, critical: 90 },
    { id: "storage", name: "Storage", warning: 80, critical: 95 }
];

const ALL_METRICS = [
    ...USAGE_METRICS,
    { id: "battery", name: "Battery" }
];

const STATUS_COLORS = {
    CRITICAL: "#ef4444",
    WARNING: "#facc15",
    NORMAL: "#22c55e"
};

function evaluateMetric(metric, value) {
    if (metric.id === "battery") {
        // Battery value represents charge remaining, not usage.
        if (value <= 15) {
            return {
                status: "CRITICAL",
                description: "Battery is very low. Connect a charger."
            };
        }
        if (value <= 30) {
            return {
                status: "WARNING",
                description: "Battery is low. Consider charging soon."
            };
        }
        return {
            status: "NORMAL",
            description: "Battery charge is sufficient."
        };
    }

    if (value >= metric.critical) {
        return {
            status: "CRITICAL",
            description: `${metric.name} usage is very high.`
        };
    }
    if (value >= metric.warning) {
        return {
            status: "WARNING",
            description: `${metric.name} usage is elevated.`
        };
    }
    return {
        status: "NORMAL",
        description: `${metric.name} usage is within the configured limits.`
    };
}

function validateInputs() {
    for (const metric of ALL_METRICS) {
        const input = document.getElementById(metric.id);
        const value = input.valueAsNumber;

        if (
            input.value.trim() === "" ||
            !Number.isFinite(value) ||
            !Number.isInteger(value) ||
            value < 0 ||
            value > 100
        ) {
            return { valid: false, invalidInput: input };
        }
    }

    return { valid: true, invalidInput: null };
}

function updateCard(metric) {
    const value = document.getElementById(metric.id).valueAsNumber;
    const { status, description } = evaluateMetric(metric, value);

    document.getElementById(`${metric.id}Value`).textContent = `${value}%`;

    const bar = document.getElementById(`${metric.id}Bar`);
    bar.style.width = `${value}%`;
    bar.style.background = STATUS_COLORS[status];

    const badge = document.getElementById(`${metric.id}Status`);
    badge.textContent = status;
    badge.className = `status ${status.toLowerCase()}`;

    document.getElementById(`${metric.id}Description`).textContent = description;

    return status;
}

function updateOverallSummary(hasCritical, hasWarning) {
    let overall = "NORMAL";
    let summary = "All entered values are within the configured limits.";
    let borderColor = "#0f766e";
    let backgroundColor = "#102b35";

    if (hasCritical) {
        overall = "CRITICAL";
        summary = "One or more components need immediate attention.";
        borderColor = "#ef4444";
        backgroundColor = "#35151d";
    } else if (hasWarning) {
        overall = "WARNING";
        summary = "One or more components have elevated usage or low battery.";
        borderColor = "#eab308";
        backgroundColor = "#302714";
    }

    document.getElementById("overallTitle").textContent = `Overall Health: ${overall}`;
    document.getElementById("overallDescription").textContent = summary;

    const overallBox = document.getElementById("overallBox");
    overallBox.style.borderColor = borderColor;
    overallBox.style.background = backgroundColor;
}

function generateReport() {
    const message = document.getElementById("message");
    message.textContent = "";

    const { valid, invalidInput } = validateInputs();
    if (!valid) {
        message.textContent = "Enter a whole number from 0 to 100 for every component.";
        invalidInput.focus();
        return;
    }

    let hasWarning = false;
    let hasCritical = false;

    for (const metric of ALL_METRICS) {
        const status = updateCard(metric);
        if (status === "WARNING") hasWarning = true;
        if (status === "CRITICAL") hasCritical = true;
    }

    updateOverallSummary(hasCritical, hasWarning);

    document.getElementById("reportTime").textContent =
        `Generated: ${new Date().toLocaleString()}`;
}

document.addEventListener("DOMContentLoaded", () => {
    const generateBtn = document.getElementById("generateBtn");
    generateBtn.addEventListener("click", generateReport);

    for (const metric of ALL_METRICS) {
        const input = document.getElementById(metric.id);
        input.addEventListener("keydown", (event) => {
            if (event.key === "Enter") {
                generateReport();
            }
        });
    }

    // Generate an initial report using the default values.
    generateReport();
});