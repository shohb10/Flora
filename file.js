// --- Navigation Logic (SPA) ---
function showSection(section) {
    const landing = document.getElementById('landingView');
    const app = document.getElementById('appView');
    
    if(section === 'app') {
        landing.style.display = 'none';
        app.style.display = 'block';
    } else {
        landing.style.display = 'block';
        app.style.display = 'none';
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const userInput = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatMessages = document.getElementById('chatMessages');
    const fileInput = document.getElementById('fileInput');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const imagePreviewContainer = document.getElementById('imagePreviewContainer');
    const imagePreview = document.getElementById('imagePreview');
    const sidebar = document.getElementById('sidebar');
    const clearChatBtn = document.getElementById('clearChatBtn');

    // --- Chat Logic ---
    function appendMessage(text, type) {
        const div = document.createElement('div');
        div.className = type === 'user' ? 'user-msg' : 'bot-msg';
        div.innerText = text;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    // Handle Send Click
    sendBtn.onclick = () => {
        const msg = userInput.value.trim();
        if(msg) {
            appendMessage(msg, 'user');
            userInput.value = '';
            // Connect to Ollama API here
            setTimeout(() => appendMessage("Ollama is typing... 🌿", 'bot'), 600);
        }
    };

    // FIX: Enter key listener moved OUTSIDE the onclick so it works immediately
    userInput.addEventListener("keypress", (event) => {
        if (event.key === "Enter") {
            event.preventDefault(); // Prevents page reload
            sendBtn.click();
        }
    });

    // --- Upload & Analysis ---
    fileInput.onchange = (e) => {
        const file = e.target.files[0];
        if(file) {
            imagePreview.src = URL.createObjectURL(file);
            imagePreviewContainer.style.display = 'block';
            analyzeBtn.style.display = 'block';
            sendBtn.style.display = 'none';
        }
    };

    document.getElementById('cancelUpload').onclick = () => {
        imagePreviewContainer.style.display = 'none';
        analyzeBtn.style.display = 'none';
        sendBtn.style.display = 'block';
        fileInput.value = '';
    };

    analyzeBtn.onclick = () => {
        analyzeBtn.innerText = "Analyzing...";
        setTimeout(() => {
            const res = "Bacterial Spot";
            document.getElementById('analysisResult').style.display = 'block';
            document.getElementById('resText').innerHTML = `Detected: <b>${res}</b>`;
            document.getElementById('resTreatment').innerText = "Treatment: Use organic spray.";
            
            appendMessage(`Analysis Done: It looks like ${res}.`, "bot");
            document.getElementById('cancelUpload').click();
            analyzeBtn.innerText = "Analyze Photo";
        }, 1500);
    };

    // FIX: New Chat / Clear Chat Logic (Removed Alert)
    if (clearChatBtn) {
        clearChatBtn.onclick = () => {
            chatMessages.innerHTML = '<div class="bot-msg">Chat cleared. How can I help you today? 🌿</div>';
            document.getElementById('analysisResult').style.display = 'none';
            if (imagePreviewContainer) imagePreviewContainer.style.display = 'none';
        };
    }

        // --- Mic Support ---
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;

    if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        const micBtn = document.getElementById('micBtn');

        recognition.lang = "en-US";
        recognition.continuous = false;
        recognition.interimResults = false;

        // 🎤 Click mic
        micBtn.onclick = () => {
            recognition.start();
        };

        // ✅ When mic STARTS
        recognition.onstart = () => {
            console.log("Mic started 🎤");
            micBtn.innerHTML = "🔴"; // change icon
            micBtn.classList.add("listening");

            appendMessage("Listening... 🎤", "bot");
        };

        // ✅ When result comes
        recognition.onresult = (e) => {
            const transcript = e.results[0][0].transcript;
            userInput.value = transcript;
            console.log("You said:", transcript);
        };

        // ✅ When mic ENDS
        recognition.onend = () => {
            console.log("Mic stopped ⛔");
            micBtn.innerHTML = '<i class="fas fa-microphone"></i>';
            micBtn.classList.remove("listening");
        };

        // ❌ Handle errors
        recognition.onerror = (e) => {
            console.error("Mic error:", e.error);

            appendMessage("Mic error: " + e.error, "bot");

            micBtn.innerHTML = '<i class="fas fa-microphone"></i>';
            micBtn.classList.remove("listening");
        };

    } else {
        console.log("Speech Recognition not supported ❌");
        appendMessage("Your browser does not support voice input.", "bot");
    }

    // --- Sidebar Toggle ---
    document.getElementById('openSidebar').onclick = () => sidebar.classList.add('active');
    document.getElementById('closeSidebar').onclick = () => sidebar.classList.remove('active');
    
    document.getElementById('darkToggle').onclick = () => {
        document.body.classList.toggle('dark');
    };
});