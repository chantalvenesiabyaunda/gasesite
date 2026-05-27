// Fonction de copie d'un élément spécifique
function copyText(elementId) {
    const element = document.getElementById(elementId);
    const textToCopy = element.innerText;
    
    // Créer un élément temporaire pour la copie
    const tempInput = document.createElement('input');
    tempInput.value = textToCopy;
    document.body.appendChild(tempInput);
    tempInput.select();
    tempInput.setSelectionRange(0, 99999); // Pour les mobiles
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showNotification(`Copié : ${textToCopy}`, 'success');
        } else {
            showNotification('Erreur lors de la copie', 'error');
        }
    } catch (err) {
        showNotification('Erreur lors de la copie', 'error');
    }
    
    document.body.removeChild(tempInput);
}

// Copier tous les Mobile Money
function copyAllMobileMoney() {
    const mm1 = document.getElementById('mm1').innerText;
    const mm2 = document.getElementById('mm2').innerText;
    const ref = document.getElementById('ref').innerText;
    
    const allText = `Mobile Money - GASE\nNuméro 1 : ${mm1}\nNuméro 2 : ${mm2}\nRéférence : ${ref}\n\n💡 Mentionnez "DON GASE + votre nom"`;
    
    copyToClipboard(allText);
}

// Copier toutes les informations bancaires
function copyAllBank() {
    const holder = document.getElementById('holder').innerText;
    const iban = document.getElementById('iban').innerText;
    const swift = document.getElementById('swift').innerText;
    const bank = document.getElementById('bank').innerText;
    
    const allText = `Informations Bancaires - GASE\nTitulaire : ${holder}\nIBAN : ${iban}\nSWIFT : ${swift}\nBanque : ${bank}`;
    
    copyToClipboard(allText);
}

// Copier tous les contacts
function copyAllContactsDon() {
    const email = document.getElementById('email').innerText;
    const phone = document.getElementById('phone').innerText;
    const whatsapp = document.getElementById('whatsapp').innerText;
    
    const allText = `Contacts GASE\nEmail : ${email}\nTéléphone : ${phone}\nWhatsApp : ${whatsapp}`;
    
    copyToClipboard(allText);
}

// Copier absolument tout
function copyEverything() {
    const mm1 = document.getElementById('mm1').innerText;
    const mm2 = document.getElementById('mm2').innerText;
    const ref = document.getElementById('ref').innerText;
    const holder = document.getElementById('holder').innerText;
    const iban = document.getElementById('iban').innerText;
    const swift = document.getElementById('swift').innerText;
    const bank = document.getElementById('bank').innerText;
    const email = document.getElementById('email').innerText;
    const phone = document.getElementById('phone').innerText;
    const whatsapp = document.getElementById('whatsapp').innerText;
    
    const allText = `=== INFORMATIONS DE DON GASE ===\n\n📱 MOBILE MONEY :\nNuméro 1 : ${mm1}\nNuméro 2 : ${mm2}\nRéférence : ${ref}\n💡 Mentionnez "DON GASE + votre nom"\n\n🏦 COMPTE BANCAIRE :\nTitulaire : ${holder}\nIBAN : ${iban}\nSWIFT : ${swift}\nBanque : ${bank}\n\n📧 CONTACTS :\nEmail : ${email}\nTéléphone : ${phone}\nWhatsApp : ${whatsapp}\n\n=== Reçu fiscal disponible sur demande ===`;
    
    copyToClipboard(allText);
}

// Fonction utilitaire pour copier du texte
function copyToClipboard(text) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    tempInput.setSelectionRange(0, 99999);
    
    try {
        const successful = document.execCommand('copy');
        if (successful) {
            showNotification('Informations copiées avec succès !', 'success');
        } else {
            showNotification('Erreur lors de la copie', 'error');
        }
    } catch (err) {
        showNotification('Erreur lors de la copie', 'error');
    }
    
    document.body.removeChild(tempInput);
}

// Système de notification
function showNotification(message, type) {
    // Vérifier si une notification existe déjà et la supprimer
    const existingNotification = document.querySelector('.copy-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Créer la notification
    const notification = document.createElement('div');
    notification.className = `copy-notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-icon">${type === 'success' ? '✅' : '❌'}</span>
            <span class="notification-message">${message}</span>
        </div>
    `;
    
    // Ajouter les styles CSS dynamiquement
    const style = document.createElement('style');
    style.textContent = `
        .copy-notification {
            position: fixed;
            top: 20px;
            right: 20px;
            z-index: 10000;
            animation: slideInRight 0.3s ease-out;
        }
        
        .notification-content {
            background: white;
            border-radius: 8px;
            padding: 12px 20px;
            box-shadow: 0 4px 12px rgba(0,0,0,0.15);
            display: flex;
            align-items: center;
            gap: 12px;
            min-width: 250px;
            border-left: 4px solid;
        }
        
        .copy-notification.success .notification-content {
            border-left-color: #4CAF50;
        }
        
        .copy-notification.error .notification-content {
            border-left-color: #f44336;
        }
        
        .notification-icon {
            font-size: 18px;
        }
        
        .notification-message {
            font-size: 14px;
            color: #333;
            font-family: Arial, sans-serif;
        }
        
        @keyframes slideInRight {
            from {
                transform: translateX(100%);
                opacity: 0;
            }
            to {
                transform: translateX(0);
                opacity: 1;
            }
        }
        
        @keyframes slideOutRight {
            from {
                transform: translateX(0);
                opacity: 1;
            }
            to {
                transform: translateX(100%);
                opacity: 0;
            }
        }
        
        /* Styles responsifs */
        @media (max-width: 768px) {
            .copy-notification {
                top: auto;
                bottom: 20px;
                right: 20px;
                left: 20px;
            }
            
            .notification-content {
                width: auto;
                justify-content: center;
            }
        }
    `;
    document.head.appendChild(style);
    
    document.body.appendChild(notification);
    
    // Animation de sortie après 3 secondes
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease-out';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 3000);
}

// Fonction pour fermer la section (optionnelle)
function closeDonationSection() {
    const section = document.getElementById('donationSection');
    if (section) {
        section.style.display = 'none';
    }
}

// Alternative moderne avec Clipboard API (si supporté)
async function copyWithModernAPI(text, elementId) {
    try {
        await navigator.clipboard.writeText(text);
        if (elementId) {
            showNotification(`Copié : ${document.getElementById(elementId).innerText}`, 'success');
        } else {
            showNotification('Informations copiées avec succès !', 'success');
        }
    } catch (err) {
        // Fallback vers la méthode traditionnelle
        copyToClipboard(text);
    }
}

// Version améliorée des fonctions avec Clipboard API
function copyTextModern(elementId) {
    const text = document.getElementById(elementId).innerText;
    copyWithModernAPI(text, elementId);
}

// Note : Pour utiliser la version moderne, remplacez onclick="copyText('id')" 
// par onclick="copyTextModern('id')" dans votre HTML

// Gestion du formulaire de contact
document.addEventListener('DOMContentLoaded', function() {
    const contactForm = document.getElementById('contactForm');
    
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Récupération des valeurs
            const fullName = document.getElementById('fullName')?.value.trim();
            const email = document.getElementById('emailContact')?.value.trim();
            const phone = document.getElementById('phoneContact')?.value.trim();
            const subject = document.getElementById('subject')?.value;
            const message = document.getElementById('message')?.value.trim();
            const newsletter = document.getElementById('newsletter')?.checked;
            const privacy = document.getElementById('privacy')?.checked;
            
            // Validation
            if (!fullName || !email || !subject || !message) {
                showFormNotification('error', 'Champs manquants', 'Veuillez remplir tous les champs obligatoires.');
                return;
            }
            
            if (!privacy) {
                showFormNotification('error', 'Acceptation requise', 'Veuillez accepter la politique de confidentialité.');
                return;
            }
            
            if (!isValidEmail(email)) {
                showFormNotification('error', 'Email invalide', 'Veuillez entrer une adresse email valide.');
                return;
            }
            
            // Simulation d'envoi (à remplacer par votre logique d'envoi réelle)
            const submitButton = contactForm.querySelector('.btn-submit-contact');
            const originalText = submitButton.innerHTML;
            submitButton.innerHTML = '<i class="bx bx-loader-alt bx-spin"></i> Envoi en cours...';
            submitButton.disabled = true;
            
            // Simuler un délai d'envoi
            setTimeout(() => {
                // Réinitialiser le formulaire
                contactForm.reset();
                
                // Afficher le succès
                showFormNotification('success', 'Message envoyé !', 'Merci ' + fullName + ' ! Nous vous répondrons dans les plus brefs délais.');
                
                // Réactiver le bouton
                submitButton.innerHTML = originalText;
                submitButton.disabled = false;
                
                // Optionnel : envoyer les données à un serveur
                console.log('Données du formulaire:', {
                    fullName, email, phone, subject, message, newsletter
                });
            }, 1500);
        });
    }
});

// Validation d'email
function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// Affichage des notifications du formulaire
function showFormNotification(type, title, message) {
    // Supprimer les notifications existantes
    const existingNotification = document.querySelector('.form-notification');
    if (existingNotification) {
        existingNotification.remove();
    }
    
    // Créer la notification
    const notification = document.createElement('div');
    notification.className = `form-notification ${type}`;
    notification.innerHTML = `
        <i class='bx ${type === 'success' ? 'bx-check-circle' : 'bx-x-circle'}'></i>
        <h4>${title}</h4>
        <p>${message}</p>
        <button onclick="this.parentElement.remove()">Fermer</button>
    `;
    
    document.body.appendChild(notification);
    
    // Auto-fermeture après 5 secondes
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// Fonction pour le partenaire (déjà existante)
function showPartnerMessage() {
    showFormNotification('success', 'Partenariat', 'Merci de votre intérêt ! Notre équipe vous contactera sous 48h. ou contacter nous sur gase68447@gmail.com');
    return false;
}

// Fonction pour les contacts volontaires
function showVolunteerContacts() {
    const contacts = "📞 Téléphone: +243 812 345 678\n📧 Email: gase68447@gmail.com\n💬 WhatsApp: +243 834 752 192";
    showFormNotification('success', 'Contacts Volontariat', contacts);
}

// Fonction pour ouvrir le modal d'adhésion (si nécessaire)
function openAdhesionModal() {
    // Créer un modal simple si pas existant
    const modal = document.createElement('div');
    modal.className = 'form-notification';
    modal.innerHTML = `
        <i class='bx bx-user-plus'></i>
        <h4>Adhésion Gratuite</h4>
        <p>Pour adhérer, veuillez nous envoyer vos coordonnées à :<br>
        <strong>gase68447@gmail.com</strong><br>
        avec pour objet "Adhésion GASE"</p>
        <button onclick="this.parentElement.remove()">Fermer</button>
    `;
    document.body.appendChild(modal);
}

// Animation au scroll pour les éléments de contact
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Appliquer l'animation aux cartes de contact
document.querySelectorAll('.contact-info-card, .contact-form-card, .map-container').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'all 0.6s ease-out';
    observer.observe(el);
});

 window.addEventListener('scroll', function(){
        const header =document.querySelector('header');
        header.classList.toggle("sticky", window.scrollY > 0);
    });

    function toggleMenu(){
        const tmenutoggle = document.querySelector('.menutoggle');
        const navbar  = document.querySelector('.navbar');
        menutoggle.classList.toggle('active');
        navbar.classList.toggle('active');
    }

    var typed = new Typed(".text", {
            strings: ["Agissez aujourd'hui pour proteger demain", " grace à la surveillance communautaire","et au reboisement actif."],
            typeSpeed: 100,
            backSpeed: 60,
            backDelay: 1500,
            loop: true,
            showCursor: true,
            cursorChar: "|"
        });