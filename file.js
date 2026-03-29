document.addEventListener('DOMContentLoaded', () => {
    // --- الشات بوت ---
    const chatInput = document.getElementById('chatInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatMessages = document.getElementById('chatMessages');
    const clearChatBtn = document.getElementById('clearChatBtn');
    const micBtn = document.getElementById('micBtn');

    function appendMessage(text, type) {
        const div = document.createElement('div');
        div.className = type === 'user' ? 'user-msg' : 'bot-msg';
        div.innerText = text;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    }

    sendBtn.onclick = () => {
        const msg = chatInput.value.trim();
        if(msg) {
            appendMessage(msg, 'user');
            chatInput.value = '';
            setTimeout(() => appendMessage("I am processing your request... 🌿", 'bot'), 600);
        }
    };

    clearChatBtn.onclick = () => { chatMessages.innerHTML = ''; };

    // --- المايك الحقيقي ---
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        micBtn.onclick = () => { recognition.start(); micBtn.classList.add('recording'); };
        recognition.onresult = (e) => { chatInput.value = e.results[0][0].transcript; micBtn.classList.remove('recording'); };
        recognition.onend = () => micBtn.classList.remove('recording');
    }

    // --- الدارك مود ---
    document.getElementById('darkToggle').onclick = () => {
        document.body.classList.toggle('dark');
        document.getElementById('darkToggle').innerText = document.body.classList.contains('dark') ? '☀️' : '🌙';
    };

    // --- رفع وتحليل الصور ---
    const fileInput = document.getElementById('file-input');
    const analyzeBtn = document.getElementById('analyze-btn');
    const previewContainer = document.getElementById('preview-container');
    const uploadPrompt = document.getElementById('upload-prompt');

    document.getElementById('selectBtn').onclick = () => fileInput.click();

    fileInput.onchange = () => {
        if(fileInput.files[0]) {
            document.getElementById('image-preview').src = URL.createObjectURL(fileInput.files[0]);
            previewContainer.style.display = 'block';
            uploadPrompt.style.display = 'none';
            analyzeBtn.disabled = false;
        }
    };

    document.getElementById('remove-img-btn').onclick = () => {
        fileInput.value = '';
        previewContainer.style.display = 'none';
        uploadPrompt.style.display = 'flex';
        analyzeBtn.disabled = true;
        document.getElementById('result-display').style.display = 'none';
        document.getElementById('progress-bar').style.width = '0%';
    };

    analyzeBtn.onclick = () => {
        analyzeBtn.disabled = true;
        document.getElementById('progress-container').style.display = 'block';
        let width = 0;
        const bar = document.getElementById('progress-bar');
        const interval = setInterval(() => {
            width += 2;
            bar.style.width = width + '%';
            if(width >= 100) {
                clearInterval(interval);
                document.getElementById('result-display').style.display = 'block';
                document.getElementById('diag-name').innerText = "Early Blight";
                document.getElementById('diag-treat').innerText = "Prune infected leaves and use organic fungicide.";
                
                // ربط الشات بالنتيجة
                setTimeout(() => {
                    document.getElementById('chatBox').style.display = 'flex';
                    appendMessage("I've analyzed the photo. It looks like Early Blight. Would you like a detailed treatment plan?", "bot");
                }, 1000);
            }
        }, 30);
    };

    document.getElementById('chatBtn').onclick = () => {
        const box = document.getElementById('chatBox');
        box.style.display = box.style.display === 'none' ? 'flex' : 'none';
    };
});