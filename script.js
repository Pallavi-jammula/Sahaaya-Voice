
// =====================================
// 1. GET HTML ELEMENTS
// =====================================

const speakBtn = document.getElementById("speakBtn");
const statusText = document.getElementById("status");
const complaintBox = document.getElementById("complaint");
const languageSelect = document.getElementById("language");
const categorySelect = document.getElementById("category");
const locationBox = document.getElementById("location");

const complaintImage = document.getElementById("complaintImage");
const imagePreview = document.getElementById("imagePreview");

const submitBtn = document.getElementById("submitBtn");
const resultBox = document.getElementById("result");

const confirmBox = document.getElementById("confirmBox");
const confirmComplaint = document.getElementById("confirmComplaint");
const confirmCategory = document.getElementById("confirmCategory");
const confirmLocation = document.getElementById("confirmLocation");
const confirmImage = document.getElementById("confirmImage");

const confirmBtn = document.getElementById("confirmBtn");
const editBtn = document.getElementById("editBtn");

const micCircle = document.querySelector(".mic-circle");
const historyList = document.getElementById("historyList");

const clearHistoryBtn = document.getElementById("clearHistoryBtn");

const trackReference = document.getElementById("trackReference");
const trackBtn = document.getElementById("trackBtn");
const trackResult = document.getElementById("trackResult");

let selectedImageData = "";


// =====================================
// 2. MULTILINGUAL SPEECH FUNCTION
// =====================================

function speakText(message, language) {

    if (!("speechSynthesis" in window)) {
        console.log("Speech synthesis is not supported.");
        return;
    }

    window.speechSynthesis.cancel();

    const speech = new SpeechSynthesisUtterance(message);

    speech.lang = language;
    speech.rate = 0.9;
    speech.pitch = 1;

    const voices = window.speechSynthesis.getVoices();

    const matchingVoice = voices.find((voice) =>
        voice.lang.toLowerCase() === language.toLowerCase()
    );

    const languageVoice = voices.find((voice) =>
        voice.lang.toLowerCase().startsWith(language.split("-")[0].toLowerCase())
    );

    if (matchingVoice) {
        speech.voice = matchingVoice;
    } else if (languageVoice) {
        speech.voice = languageVoice;
    }

    window.speechSynthesis.speak(speech);
}


// =====================================
// 3. DISPLAY COMPLAINT HISTORY
// =====================================

function displayHistory() {

    const complaints =
        JSON.parse(localStorage.getItem("complaints")) || [];

    historyList.replaceChildren();

    if (complaints.length === 0) {

        const message = document.createElement("p");
        message.textContent = "No complaints submitted yet.";

        historyList.appendChild(message);
        return;
    }

    complaints.slice().reverse().forEach((item) => {

        const card = document.createElement("div");
        card.className = "history-card";

        const details = [
            "Reference Number: " + item.referenceNumber,
            "Complaint: " + item.complaint,
            "Category: " + (item.category || "Not specified"),
            "Location: " + item.location,
            "Status: " + item.status,
            "Date: " + item.date
        ];

        details.forEach((detail) => {

            const paragraph = document.createElement("p");
            paragraph.textContent = detail;

            card.appendChild(paragraph);
        });

        if (item.photo) {

            const image = document.createElement("img");

            image.src = item.photo;
            image.alt = "Uploaded complaint photo";
            image.style.width = "150px";
            image.style.marginTop = "10px";
            image.style.borderRadius = "10px";

            card.appendChild(image);
        }

        historyList.appendChild(card);
    });
}


// =====================================
// 4. VOICE RECOGNITION
// =====================================

const SpeechRecognition =
    window.SpeechRecognition || window.webkitSpeechRecognition;

let recognition;

if (SpeechRecognition) {

    recognition = new SpeechRecognition();

    recognition.continuous = false;
    recognition.interimResults = false;

    speakBtn.addEventListener("click", () => {

        recognition.lang = languageSelect.value;

        try {
            recognition.start();
        } catch (error) {
            statusText.textContent = "Already listening. Please wait.";
        }
    });

    recognition.onstart = () => {

        micCircle.classList.add("listening");
        statusText.textContent = "Listening... Please speak now.";
    };

    recognition.onresult = (event) => {

        const spokenText = event.results[0][0].transcript;

        complaintBox.value = spokenText;

        statusText.textContent = "Your complaint was captured!";

        micCircle.classList.remove("listening");

        speakText(spokenText, languageSelect.value);
    };

    recognition.onerror = () => {

        statusText.textContent =
            "Voice recognition failed. Please try again or type your complaint.";

        micCircle.classList.remove("listening");
    };

    recognition.onend = () => {

        micCircle.classList.remove("listening");
    };

} else {

    speakBtn.disabled = true;

    statusText.textContent =
        "Voice recognition is not supported. Please type your complaint.";
}


// =====================================
// 5. PHOTO UPLOAD AND PREVIEW
// =====================================

complaintImage.addEventListener("change", () => {

    const file = complaintImage.files[0];

    imagePreview.replaceChildren();
    selectedImageData = "";

    if (!file) {
        return;
    }

    if (!file.type.startsWith("image/")) {

        imagePreview.textContent = "Please select a valid image.";
        complaintImage.value = "";

        return;
    }

    if (file.size > 2 * 1024 * 1024) {

        imagePreview.textContent =
            "Please select an image smaller than 2 MB.";

        complaintImage.value = "";

        return;
    }

    const reader = new FileReader();

    reader.onload = () => {

        selectedImageData = reader.result;

        const image = document.createElement("img");

        image.src = selectedImageData;
        image.alt = "Complaint photo preview";

        image.style.width = "100%";
        image.style.maxWidth = "300px";
        image.style.marginTop = "12px";
        image.style.borderRadius = "12px";

        imagePreview.replaceChildren(image);
    };

    reader.onerror = () => {

        imagePreview.textContent = "Unable to read this image.";
        selectedImageData = "";
        complaintImage.value = "";
    };

    reader.readAsDataURL(file);
});


// =====================================
// 6. SHOW COMPLAINT CONFIRMATION
// =====================================

submitBtn.addEventListener("click", () => {

    const complaint = complaintBox.value.trim();
    const category = categorySelect.value;
    const location = locationBox.value.trim();

    if (!complaint || !category || !location) {

        resultBox.textContent =
            "Please enter your complaint, select a category, and enter your location.";

        confirmBox.style.display = "none";

        return;
    }

    resultBox.replaceChildren();

    confirmComplaint.textContent = complaint;
    confirmCategory.textContent = category;
    confirmLocation.textContent = location;

    confirmImage.replaceChildren();

    if (selectedImageData) {

        const image = document.createElement("img");

        image.src = selectedImageData;
        image.alt = "Selected complaint photo";

        image.style.width = "150px";
        image.style.borderRadius = "10px";

        confirmImage.appendChild(image);

    } else {

        confirmImage.textContent = "No photo uploaded";
    }

    confirmBox.style.display = "block";
    submitBtn.style.display = "none";
});


// =====================================
// 7. CONFIRM AND SUBMIT COMPLAINT
// =====================================

confirmBtn.addEventListener("click", () => {

    const complaint = complaintBox.value.trim();
    const category = categorySelect.value;
    const location = locationBox.value.trim();

    if (!complaint || !category || !location) {

        resultBox.textContent = "Please complete all complaint details.";

        return;
    }

    const referenceNumber =
        "SAH" + Date.now().toString().slice(-8);

    const newComplaint = {

        referenceNumber: referenceNumber,
        complaint: complaint,
        category: category,
        location: location,
        photo: selectedImageData,
        status: "Received (Demo)",
        date: new Date().toLocaleString("en-IN")
    };

    const complaints =
        JSON.parse(localStorage.getItem("complaints")) || [];

    complaints.push(newComplaint);

    try {

        localStorage.setItem(
            "complaints",
            JSON.stringify(complaints)
        );

    } catch (error) {

        resultBox.textContent =
            "Unable to save this complaint. Browser storage may be full. Try a smaller image.";

        return;
    }

    resultBox.replaceChildren();

    const heading = document.createElement("h3");
    heading.textContent = "Complaint Recorded Successfully!";

    resultBox.appendChild(heading);

    const details = [
        "Reference Number: " + referenceNumber,
        "Complaint: " + complaint,
        "Category: " + category,
        "Location: " + location,
        "Photo: " + (selectedImageData ? "Uploaded" : "Not uploaded"),
        "Status: Received (Demo)"
    ];

    details.forEach((detail) => {

        const paragraph = document.createElement("p");
        paragraph.textContent = detail;

        resultBox.appendChild(paragraph);
    });

    confirmBox.style.display = "none";
    submitBtn.style.display = "block";

    complaintBox.value = "";
    categorySelect.value = "";
    locationBox.value = "";

    complaintImage.value = "";
    imagePreview.replaceChildren();
    confirmImage.replaceChildren();

    selectedImageData = "";

    displayHistory();
});


// =====================================
// 8. EDIT COMPLAINT
// =====================================

editBtn.addEventListener("click", () => {

    confirmBox.style.display = "none";
    submitBtn.style.display = "block";
});


// =====================================
// 9. CLEAR COMPLAINT HISTORY
// =====================================

clearHistoryBtn.addEventListener("click", () => {

    const confirmDelete = window.confirm(
        "Are you sure you want to clear all complaint history?"
    );

    if (confirmDelete) {

        localStorage.removeItem("complaints");

        displayHistory();

        trackResult.replaceChildren();
        trackReference.value = "";

        resultBox.textContent =
            "Complaint history cleared successfully.";
    }
});


// =====================================
// 10. TRACK COMPLAINT
// =====================================

trackBtn.addEventListener("click", () => {

    const enteredReference =
        trackReference.value.trim().toUpperCase();

    trackResult.replaceChildren();

    if (!enteredReference) {

        trackResult.textContent =
            "Please enter your reference number.";

        return;
    }

    const complaints =
        JSON.parse(localStorage.getItem("complaints")) || [];

    const foundComplaint = complaints.find((item) =>

        item.referenceNumber &&
        item.referenceNumber.toUpperCase() === enteredReference
    );

    if (!foundComplaint) {

        trackResult.textContent =
            "No complaint found. Please check your reference number.";

        return;
    }

    const heading = document.createElement("h4");

    heading.textContent = "Complaint Found!";

    trackResult.appendChild(heading);

    const details = [
        "Reference Number: " + foundComplaint.referenceNumber,
        "Complaint: " + foundComplaint.complaint,
        "Category: " + foundComplaint.category,
        "Location: " + foundComplaint.location,
        "Status: " + foundComplaint.status,
        "Date: " + foundComplaint.date
    ];

    details.forEach((detail) => {

        const paragraph = document.createElement("p");

        paragraph.textContent = detail;

        trackResult.appendChild(paragraph);
    });

    // MULTILINGUAL STATUS ANNOUNCEMENT

    const selectedLanguage = languageSelect.value;

    const statusMessages = {

        "en-IN": "Your complaint has been received successfully.",

        "te-IN": "మీ ఫిర్యాదు విజయవంతంగా స్వీకరించబడింది.",

        "hi-IN": "आपकी शिकायत सफलतापूर्वक प्राप्त हो गई है।"

    };

    const statusMessage =
        statusMessages[selectedLanguage] ||
        statusMessages["en-IN"];

    speakText(statusMessage, selectedLanguage);

    // DISPLAY COMPLAINT PHOTO

    if (foundComplaint.photo) {

        const image = document.createElement("img");

        image.src = foundComplaint.photo;
        image.alt = "Complaint photo";
        image.style.width = "150px";
        image.style.marginTop = "10px";
        image.style.borderRadius = "10px";

        trackResult.appendChild(image);
    }
});


// =====================================
// 11. LOAD HISTORY WHEN WEBSITE OPENS
// =====================================

displayHistory();
