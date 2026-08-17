// उत्पाद सेक्शन तक स्क्रॉल
function scrollToProducts() {
    document.getElementById('products').scrollIntoView({ behavior: 'smooth' });
}

// डार्क मोड स्विच लॉजिक
const darkModeToggle = document.getElementById('darkModeToggle');
darkModeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-mode');
    darkModeToggle.textContent = document.body.classList.contains('dark-mode') ? "☀️ लाइट मोड" : "🌙 डार्क मोड";
});

// लाइव कैलकुलेटर और डायनेमिक QR कोड जेनरेटर लॉजिक
function calculateTotal() {
    // प्रति इकाई दरें
    const milkRate = 60;
    const gheeRate = 650;
    const paneerRate = 320;

    // ग्राहकों द्वारा चुनी गई मात्रा
    const milkQty = parseFloat(document.getElementById('milkQty').value) || 0;
    const gheeQty = parseFloat(document.getElementById('gheeQty').value) || 0;
    const paneerQty = parseFloat(document.getElementById('paneerQty').value) || 0;

    // कुल बिल की गणना
    const total = (milkQty * milkRate) + (gheeQty * gheeRate) + (paneerQty * paneerRate);
    
    // स्क्रीन पर कुल रुपया दिखाना
    document.getElementById('totalPrice').textContent = `₹${total}`;

    // 🔴 डायनेमिक UPI QR कोड अपडेट करना 🔴
    // अपना असली UPI ID यहाँ लिखें (जैसे:shaniroy805-1@okaxis)
    const myUpiId = "shaniroy805-1@okaxis"; 
    const businessName = "Krishna Dairy Farm";

    // मुफ़्त QR कोड API का उपयोग करके लाइव राशि का QR जनरेट करना
    const upiUrl = `upi://pay?pa=${myUpiId}&pn=${encodeURIComponent(businessName)}&am=${total}&cu=INR&tn=Dairy%20Order`;
    const qrApiUrl = `https://qrserver.com{encodeURIComponent(upiUrl)}`;
    
    // इमेज सोर्स को लाइव बदलना
    document.getElementById('upiQrCode').src = qrApiUrl;
}

// व्हाट्सएप पर विवरण के साथ ऑर्डर भेजना
function sendWhatsAppOrder() {
    const milkQty = document.getElementById('milkQty').value || 0;
    const gheeQty = document.getElementById('gheeQty').value || 0;
    const paneerQty = document.getElementById('paneerQty').value || 0;
    
    const milkRate = 60, gheeRate = 650, paneerRate = 320;
    const total = (milkQty * milkRate) + (gheeQty * gheeRate) + (paneerQty * paneerRate);

    if(total === 0) {
        alert("कृपया पहले उत्पादों की मात्रा चुनें और पेमेंट करें!");
        return;
    }

    // अपना व्हाट्सएप नंबर यहाँ 91 कंट्री कोड के साथ लिखें
    const myWhatsAppNumber = "917510099192"; 

    // टेक्स्ट संदेश फ़ॉर्मेटिंग
    let message = `*नया ऑर्डर और पेमेंट विवरण*%0A%0A`;
    if(milkQty > 0) message += `🥛 ताज़ा दूध: ${milkQty} लीटर%0A`;
    if(gheeQty > 0) message += `🍯 देसी घी: ${gheeQty} लीटर%0A`;
    if(paneerQty > 0) message += `🧀 पनीर: ${paneerQty} किलो%0A`;
    
    message += `%0A*कुल पेड राशि:* ₹${total}%0A%0A✅ मैंने QR कोड स्कैन करके पेमेंट कर दिया है। कृपया ऑर्डर डिलीवर करें।`;

    const whatsappUrl = `https://whatsapp.com{myWhatsAppNumber}&text=${message}`;
    window.open(whatsappUrl, '_blank');
}

// संपर्क फॉर्म सबमिशन हैंडलर
document.getElementById('dairyContactForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const name = document.getElementById('name').value;
    alert(`धन्यवाद ${name}! आपका संदेश प्राप्त हुआ।`);
    document.getElementById('dairyContactForm').reset();
});