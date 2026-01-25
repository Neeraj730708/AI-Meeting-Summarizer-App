
// Add this configuration at the top of your script section
const AI_CONFIG = {
    API_KEY: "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",
    ENDPOINT: "https://api.groq.com/openai/v1/chat/completions",
    MODEL: "meta-llama/llama-4-scout-17b-16e-instruct",
};
const EMAIL_CONFIG = {
    SERVICE_ID: "gneel1234@gmail.com",
    TEMPLATE_ID: "template_iwm20eo",
    PUBLIC_KEY: "edU4A0B3MmBYNyytV",
};


// File upload handling
const fileUpload = document.getElementById("file-upload");
const fileInput = document.getElementById("file-input");
const browseLink = document.getElementById("browse-link");
const transcript = document.getElementById("transcript");

browseLink.addEventListener("click", (e) => {
    e.preventDefault();
    fileInput.click();
});

fileUpload.addEventListener("dragover", (e) => {
    e.preventDefault();
    fileUpload.classList.add("dragover");
});

fileUpload.addEventListener("dragleave", () => {
    fileUpload.classList.remove("dragover");
});

fileUpload.addEventListener("drop", (e) => {
    e.preventDefault();
    fileUpload.classList.remove("dragover");
    const files = e.dataTransfer.files;
    if (files.length > 0) {
        handleFile(files[0]);
    }
});

fileInput.addEventListener("change", (e) => {
    if (e.target.files.length > 0) {
        handleFile(e.target.files[0]);
    }
});

function handleFile(file) {
    if (
        file.type === "text/plain" ||
        file.name.endsWith(".txt") ||
        file.name.endsWith(".md")
    ) {
        const reader = new FileReader();
        reader.onload = (e) => {
            transcript.value = e.target.result;
        };
        reader.readAsText(file);
    } else {
        showError("Please upload a text file (.txt or .md)");
    }
}

// Sample prompts handling
document.querySelectorAll(".sample-prompt").forEach((prompt) => {
    prompt.addEventListener("click", () => {
        document.getElementById("custom-prompt").value = prompt.textContent;
    });
});

// AI Summary Generation (Mock Implementation)
document
    .getElementById("generate-btn")
    .addEventListener("click", generateSummary);

async function generateSummary() {
    const transcriptText = transcript.value.trim();
    const customPrompt = document
        .getElementById("custom-prompt")
        .value.trim();

    if (!transcriptText) {
        showError("Please provide a meeting transcript");
        return;
    }

    showLoading(true);
    hideError();

    try {
        // Simulate AI processing delay
        await new Promise((resolve) => setTimeout(resolve, 2000));

        // Mock AI summary generation
        const summary = await realAIGeneration(transcriptText, customPrompt);

        document.getElementById("generated-summary").value = summary;
        document.getElementById("summary-section").style.display = "block";
        showLoading(false);
    } catch (error) {
        showError("Failed to generate summary. Please try again.");
        showLoading(false);
    }
}
// Add this configuration at the top of your script section
// Add this configuration

// Use the same realAIGeneration function as above, just with different config

// Replace the mockAIGeneration function with:
async function realAIGeneration(text, prompt) {
    const defaultPrompt =
        prompt ||
        "Summarize the following meeting transcript in a clear and organized manner";

    const response = await fetch(AI_CONFIG.ENDPOINT, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${AI_CONFIG.API_KEY}`,
        },
        body: JSON.stringify({
            model: AI_CONFIG.MODEL,
            messages: [
                {
                    role: "system",
                    content:
                        "You are a professional meeting summarizer. Create clear, actionable summaries.",
                },
                {
                    role: "user",
                    content: `${defaultPrompt}\n\nTranscript:\n${text}`,
                },
            ],
            max_tokens: 1000,
            temperature: 0.7,
        }),
    });

    if (!response.ok) {
        throw new Error(`AI API error: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content;
}

// Email sharing functionality
document.getElementById("share-btn").addEventListener("click", () => {
    document.getElementById("email-section").style.display = "block";
});

document
    .getElementById("send-email-btn")
    .addEventListener("click", sendEmail);

async function sendEmail() {
    const recipients = document
        .getElementById("recipient-emails")
        .value.trim();
    const subject = document.getElementById("email-subject").value.trim();
    const summary = document
        .getElementById("generated-summary")
        .value.trim();

    if (!recipients || !summary) {
        showEmailError("Please provide recipient emails and summary content");
        return;
    }

    // Validate email format
    const emails = recipients.split(",").map((email) => email.trim());
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    const invalidEmails = emails.filter((email) => !emailRegex.test(email));

    if (invalidEmails.length > 0) {
        showEmailError(`Invalid email format: ${invalidEmails.join(", ")}`);
        return;
    }

    try {
        // Mock email sending (in real app, this would integrate with email service)
        await realEmailSending(emails, subject, summary);
        showEmailSuccess(
            `Summary sent successfully to ${emails.length} recipient(s)!`
        );

        // Reset email form
        document.getElementById("recipient-emails").value = "";
        document.getElementById("email-subject").value = "Meeting Summary";
    } catch (error) {
        showEmailError("Failed to send email. Please try again.");
    }
}

async function realEmailSending(emails, subject, content) {
    // Initialize EmailJS with your public key
    emailjs.init(EMAIL_CONFIG.PUBLIC_KEY);

    // Prepare email parameters
    const templateParams = {
        to_emails: emails.join(", "),
        subject: subject,
        message: content,
        from_name: "Meeting Notes App",
    };

    // Send email using EmailJS
    const response = await emailjs.send(
        EMAIL_CONFIG.SERVICE_ID,
        EMAIL_CONFIG.TEMPLATE_ID,
        templateParams
    );

    return response;
}

// Utility functions
function showLoading(show) {
    document.getElementById("loading").style.display = show
        ? "block"
        : "none";
    document.getElementById("generate-btn").disabled = show;
}

function showError(message) {
    const errorDiv = document.getElementById("error");
    errorDiv.textContent = message;
    errorDiv.style.display = "block";
}

function hideError() {
    document.getElementById("error").style.display = "none";
}

function showEmailSuccess(message) {
    const successDiv = document.getElementById("email-success");
    successDiv.textContent = message;
    successDiv.style.display = "block";
    document.getElementById("email-error").style.display = "none";
}

function showEmailError(message) {
    const errorDiv = document.getElementById("email-error");
    errorDiv.textContent = message;
    errorDiv.style.display = "block";
    document.getElementById("email-success").style.display = "none";
}

