// ===== LANGUAGE SYSTEM =====
const translations = {
    ms: {
        // Navigation
        'lang-text': 'English',
        
        // Hero
        'hero-title': 'Ketenangan Kampung, Kemesraan Keluarga',
        'hero-subtitle': 'Penginapan selesa & mesra keluarga di kawasan kampung yang tenang',
        'hero-button': 'Tempah Sekarang',
        
        // About
        'about-title': 'Tentang CozyStay Homestay',
        'about-text': 'CozyStay Homestay menyediakan penginapan selesa dan mesra keluarga di kawasan kampung yang tenang, sesuai untuk percutian santai atau staycation pendek. Nikmati pengalaman unik hidup di kampung dengan keselesaan moden.',
        'feature1': 'Penginapan Harian & Mingguan',
        'feature2': 'Standard & Suite Keluarga',
        'feature3': 'Wi-Fi Percuma',
        'feature4': 'Dapur Lengkap',
        
        // Rooms
        'rooms-title': 'Pilihan Bilik Kami',
        'rooms-subtitle': 'Pilih penginapan yang sesuai untuk keperluan anda',
        'room1-title': 'Bilik Standard',
        'room1-desc': 'Sesuai untuk pasangan atau solo traveler. Termasuk bilik air peribadi, katil queen, dan TV.',
        'room1-price': 'RM120',
        'room1-night': '/malam',
        'room2-title': 'Suite Keluarga',
        'room2-desc': 'Luas untuk keluarga sehingga 5 orang. Dengan ruang tamu, dapur kecil, dan 2 bilik tidur.',
        'room2-price': 'RM220',
        'room2-night': '/malam',
        
        // Gallery
        'gallery-title': 'Galeri CozyStay',
        'gallery-subtitle': 'Lihat kemudahan dan persekitaran homestay kami',
        
        // Booking Form
        'booking-title': 'Tempah Penginapan Anda',
        'booking-subtitle': 'Isi borang di bawah dan kami akan hubungi anda untuk pengesahan',
        'label-name': 'Nama Penuh *',
        'label-email': 'Email *',
        'label-phone': 'No. Telefon *',
        'label-guests': 'Bilangan Tetamu *',
        'label-checkin': 'Tarikh Masuk *',
        'label-checkout': 'Tarikh Keluar *',
        'label-roomtype': 'Jenis Bilik *',
        'label-message': 'Mesej Khas',
        'submit-text': 'Hantar Tempahan',
        'form-note': '* Kami akan menghubungi anda dalam masa 24 jam untuk pengesahan.',
        
        // Messages
        'form-success': '✅ Terima kasih! Tempahan anda telah berjaya dihantar.',
        'form-error-date': '⚠️ Sila pastikan tarikh keluar adalah selepas tarikh masuk.',
        'form-error-future': '⚠️ Sila pilih tarikh masa hadapan.',
        'form-error-required': '⚠️ Sila isi semua maklumat yang diperlukan.',
        
        // Footer
        'footer-tagline': 'Ketenangan & Keselesaan untuk Keluarga Anda',
        'contact-title': 'Hubungi Kami',
        'contact-phone': '+60 12-345 6789',
        'contact-email': 'hello@cozystay.com',
        'contact-address': 'Kampung Tenang, Malaysia',
        'copyright': '© 2025 CozyStay Homestay. Hak Cipta Terpelihara.'
    },
    
    en: {
        // Navigation
        'lang-text': 'Bahasa Melayu',
        
        // Hero
        'hero-title': 'Village Tranquility, Family Warmth',
        'hero-subtitle': 'Comfortable & family-friendly accommodation in a peaceful village setting',
        'hero-button': 'Book Now',
        
        // About
        'about-title': 'About CozyStay Homestay',
        'about-text': 'CozyStay Homestay provides comfortable and family-friendly accommodation in a peaceful village setting, perfect for relaxing holidays or short staycations. Experience unique village living with modern comforts.',
        'feature1': 'Daily & Weekly Stays',
        'feature2': 'Standard & Family Suites',
        'feature3': 'Free Wi-Fi',
        'feature4': 'Fully Equipped Kitchen',
        
        // Rooms
        'rooms-title': 'Our Room Selection',
        'rooms-subtitle': 'Choose accommodation that suits your needs',
        'room1-title': 'Standard Room',
        'room1-desc': 'Perfect for couples or solo travelers. Includes private bathroom, queen bed, and TV.',
        'room1-price': 'RM120',
        'room1-night': '/night',
        'room2-title': 'Family Suite',
        'room2-desc': 'Spacious for families up to 5 people. With living area, small kitchenette, and 2 bedrooms.',
        'room2-price': 'RM220',
        'room2-night': '/night',
        
        // Gallery
        'gallery-title': 'CozyStay Gallery',
        'gallery-subtitle': 'View our facilities and homestay surroundings',
        
        // Booking Form
        'booking-title': 'Book Your Stay',
        'booking-subtitle': 'Fill out the form below and we will contact you for confirmation',
        'label-name': 'Full Name *',
        'label-email': 'Email *',
        'label-phone': 'Phone Number *',
        'label-guests': 'Number of Guests *',
        'label-checkin': 'Check-in Date *',
        'label-checkout': 'Check-out Date *',
        'label-roomtype': 'Room Type *',
        'label-message': 'Special Message',
        'submit-text': 'Submit Booking',
        'form-note': '* We will contact you within 24 hours for confirmation.',
        
        // Messages
        'form-success': '✅ Thank you! Your booking has been submitted successfully.',
        'form-error-date': '⚠️ Please ensure check-out date is after check-in date.',
        'form-error-future': '⚠️ Please select future dates.',
        'form-error-required': '⚠️ Please fill in all required information.',
        
        // Footer
        'footer-tagline': 'Tranquility & Comfort for Your Family',
        'contact-title': 'Contact Us',
        'contact-phone': '+60 12-345 6789',
        'contact-email': 'hello@cozystay.com',
        'contact-address': 'Kampung Tenang, Malaysia',
        'copyright': '© 2025 CozyStay Homestay. All Rights Reserved.'
    }
};

// ===== GOOGLE SHEETS URL =====
// NANTI ANDA AKAN GANTIKAN INI DENGAN URL ANDA SENDIRI
const GOOGLE_SHEETS_URL = 'https://script.google.com/macros/s/AKfycbw-OYimtUBIwLJqvxnljCcXwhsJ2AbGZqHlLlNBOMrVnh2aJ0vnHlVRjTcvszkgMHYr/exec';

// ===== MAIN CODE =====
document.addEventListener('DOMContentLoaded', function() {
    // Set current year in copyright
    document.getElementById('copyright').textContent = document.getElementById('copyright').textContent.replace('2025', new Date().getFullYear());
    
    // Set minimum dates for date inputs
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('checkin').min = today;
    document.getElementById('checkout').min = today;
    
    // ===== LANGUAGE TOGGLE =====
    document.getElementById('language-toggle').addEventListener('click', function() {
        const html = document.documentElement;
        const currentLang = html.getAttribute('lang');
        const newLang = currentLang === 'ms' ? 'en' : 'ms';
        
        // Change HTML lang attribute
        html.setAttribute('lang', newLang);
        
        // Update all text elements
        const data = translations[newLang];
        for (const [key, value] of Object.entries(data)) {
            const element = document.getElementById(key);
            if (element) {
                element.textContent = value;
            }
        }
        
        // Update button text
        const langBtn = document.getElementById('lang-text');
        langBtn.textContent = newLang === 'ms' ? 'English' : 'Bahasa Melayu';
    });
    
    // ===== FORM SUBMISSION =====
    const bookingForm = document.getElementById('booking-form');
    const formMessage = document.getElementById('form-message');
    
    bookingForm.addEventListener('submit', async function(event) {
        event.preventDefault();
        
        // Get current language
        const currentLang = document.documentElement.getAttribute('lang');
        
        // Validate form
        if (!validateForm(currentLang)) {
            return;
        }
        
        // Collect form data
        const formData = {
            name: document.getElementById('name').value.trim(),
            email: document.getElementById('email').value.trim(),
            phone: document.getElementById('phone').value.trim(),
            guests: document.getElementById('guests').value,
            checkin: document.getElementById('checkin').value,
            checkout: document.getElementById('checkout').value,
            roomType: document.getElementById('room-type').value,
            message: document.getElementById('message').value.trim() || 'None'
        };
        
        // Show loading
        const submitBtn = document.getElementById('submit-btn');
        const originalText = submitBtn.innerHTML;
        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Menghantar...';
        submitBtn.disabled = true;
        
        try {
            // Send to Google Sheets
            await fetch(GOOGLE_SHEETS_URL, {
                method: 'POST',
                mode: 'no-cors',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            
            // Show success message
            showMessage(translations[currentLang]['form-success'], 'success');
            
            // Reset form after 3 seconds
            setTimeout(() => {
                bookingForm.reset();
                formMessage.style.display = 'none';
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
            }, 3000);
            
        } catch (error) {
            // Show error message
            showMessage('Error: Could not submit form. Please try again.', 'error');
            submitBtn.innerHTML = originalText;
            submitBtn.disabled = false;
        }
    });
    
    // Form validation
    function validateForm(lang) {
        const checkin = new Date(document.getElementById('checkin').value);
        const checkout = new Date(document.getElementById('checkout').value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        // Check dates
        if (checkin < today) {
            showMessage(translations[lang]['form-error-future'], 'error');
            return false;
        }
        
        if (checkout <= checkin) {
            showMessage(translations[lang]['form-error-date'], 'error');
            return false;
        }
        
        // Check required fields
        const required = ['name', 'email', 'phone', 'guests', 'checkin', 'checkout', 'room-type'];
        for (const fieldId of required) {
            const field = document.getElementById(fieldId);
            if (!field.value.trim()) {
                showMessage(translations[lang]['form-error-required'], 'error');
                field.focus();
                return false;
            }
        }
        
        return true;
    }
    
    // Show message
    function showMessage(message, type) {
        formMessage.textContent = message;
        formMessage.className = `form-message ${type}`;
        formMessage.style.display = 'block';
        formMessage.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
});