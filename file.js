// 1. الإعدادات الأساسية
const API_BASE_URL = "http://localhost:3000"; // تأكد من تشغيل السيرفر على هذا المنفذ
let isLoginMode = true;

// 2. العناصر (Elements)
const fileInput = document.getElementById('file-input');
const selectBtn = document.getElementById('selectBtn');
const preview = document.getElementById('image-preview');
const analyzeBtn = document.getElementById('analyze-btn');
const authModal = document.getElementById('authModal');
const authSubmitBtn = document.getElementById('authSubmitBtn');

// 3. فتح وإغلاق النافذة المنبثقة (Auth Modal)
document.getElementById('openAuthBtn').onclick = () => authModal.style.display = 'block';
document.getElementById('closeAuth').onclick = () => authModal.style.display = 'none';

// 4. التبديل بين Login و Signup
document.getElementById('toggleAuth').onclick = () => {
    isLoginMode = !isLoginMode;
    document.getElementById('modal-title').innerText = isLoginMode ? "Welcome Back" : "Create Account";
    authSubmitBtn.innerText = isLoginMode ? "Login" : "Sign Up";
};

// 5. التعامل مع الصورة (Preview)
selectBtn.onclick = () => fileInput.click();
fileInput.onchange = () => {
    const [file] = fileInput.files;
    if (file) {
        preview.src = URL.createObjectURL(file);
        document.getElementById('preview-container').style.display = 'block';
        analyzeBtn.disabled = false;
        analyzeBtn.classList.add('active');
        document.getElementById('result-display').style.display = 'none';
    }
};

// 6. تسجيل الدخول (Authentication)
authSubmitBtn.onclick = async () => {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const endpoint = isLoginMode ? "/auth/login" : "/auth/signup";

    try {
        const response = await fetch(`${API_BASE_URL}${endpoint}`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        const result = await response.json();

        if (response.ok) {
            localStorage.setItem('floraToken', result.token); // حفظ التوكين
            alert("Success! You are now connected.");
            authModal.style.display = 'none';
            document.getElementById('openAuthBtn').innerText = "Logged In";
        } else {
            alert("Error: " + result.message);
        }
    } catch (err) {
        alert("Server is not responding.");
    }
};

// 7. إرسال الصورة للتحليل (Diagnosis)
analyzeBtn.onclick = async () => {
    const file = fileInput.files[0];
    const token = localStorage.getItem('floraToken');

    if (!token) {
        alert("Please login first!");
        authModal.style.display = 'block';
        return;
    }

    const formData = new FormData();
    formData.append('plantImage', file); // "plantImage" يجب أن يطابق اسم الحقل في Multer بالسيرفر

    // حالة التحميل
    analyzeBtn.innerHTML = 'Analyzing... <i class="fas fa-spinner fa-spin"></i>';
    analyzeBtn.disabled = true;

    try {
        const response = await fetch(`${API_BASE_URL}/plant/diagnose`, {
            method: 'POST',
            headers: { 'authorization': `Bearer ${token}` },
            body: formData
        });

        const result = await response.json();

        if (response.ok) {
            document.getElementById('result-display').style.display = 'block';
            document.getElementById('diag-name').innerText = result.data.diagnosis;
            document.getElementById('diag-treat').innerText = result.data.treatment;
            document.getElementById('result-display').scrollIntoView({ behavior: 'smooth' });
        } else {
            alert("Diagnosis failed: " + result.message);
        }
    } catch (err) {
        alert("Connection to AI Server failed.");
    } finally {
        analyzeBtn.innerHTML = 'Start AI Diagnosis <i class="fas fa-magic"></i>';
        analyzeBtn.disabled = false;
    }
};

// 8. الشات البسيط
document.getElementById('chatBtn').onclick = () => {
    const userMsg = prompt("Ask FLORA anything about your plant:");
    if (userMsg) alert("Thank you! Our AI Expert will reply soon.");
};