
const imageInput = document.getElementById("imageInput");
const preview = document.getElementById("preview");
const previewContainer = document.getElementById("previewContainer");
const classifyBtn = document.getElementById("classifyBtn");
const message = document.getElementById("message");
const result = document.getElementById("result");

let selectedFile = null;

// When user selects an image
imageInput.addEventListener("change", function () {

    const file = imageInput.files[0];

    if (!file) return;

    // Validate image format
    const allowedTypes = ["image/jpeg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
        message.textContent = "Only JPG, JPEG and PNG files are allowed!";
        selectedFile = null;
        classifyBtn.disabled = true;
        previewContainer.style.display = "none";
        result.style.display = "none";
        imageInput.value = "";
        return;
    }

    // Validate file size (5 MB)
    if (file.size > 5 * 1024 * 1024) {
        message.textContent = "Image size must be below 5 MB!";
        selectedFile = null;
        classifyBtn.disabled = true;
        previewContainer.style.display = "none";
        result.style.display = "none";
        imageInput.value = "";
        return;
    }

    selectedFile = file;

    // Display image preview
    preview.src = URL.createObjectURL(file);
    previewContainer.style.display = "block";

    classifyBtn.disabled = false;
    message.textContent = "Image uploaded successfully!";
    result.style.display = "none";
});


// When user clicks classify
classifyBtn.addEventListener("click", async function () {

    if (!selectedFile) return;

    const formData = new FormData();
    formData.append("image", selectedFile);

    classifyBtn.disabled = true;
    message.textContent = "Classifying image... Please wait.";
    result.style.display = "none";

    try {

        const response = await fetch("/api/classify", {
            method: "POST",
            body: formData
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Classification failed");
        }

        // Display prediction
        document.getElementById("predictedClass").textContent =
            data.predicted_class;

        document.getElementById("confidence").textContent =
            data.confidence + "%";

        // Display top predictions
        const predictions = document.getElementById("topPredictions");
        predictions.innerHTML = "";

        data.top_predictions.forEach(item => {

            const div = document.createElement("div");
            div.className = "prediction-item";

            const name = document.createElement("strong");
            name.textContent = item.class;

            const score = document.createElement("span");
            score.textContent = " - " + item.confidence + "%";

            div.append(name, score);
            predictions.appendChild(div);

        });

        result.style.display = "block";
        message.textContent = "Image classified successfully!";

    } catch (error) {

        message.textContent = error.message;

    } finally {

        classifyBtn.disabled = !selectedFile;

    }

});
