// Formulário

// EmailJS - substitua pelos seus IDs
const EMAILJS_USER_ID = '-4bdNqPrfGmRRlHEJ'; // ex: 'user_xxxxxxxx'
const EMAILJS_SERVICE_ID = 'service_36dz1xg'; // ex: 'service_xxxxx'
const EMAILJS_TEMPLATE_ID = 'template_83o1fah'; // ex: 'template_xxxxx'

emailjs.init(EMAILJS_USER_ID);

document.getElementById('contact-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const form = this;
    const status = document.getElementById('form-status');
    status.textContent = 'Enviando...';
    emailjs.sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, form)
        .then(function() {
            status.textContent = 'Mensagem enviada com sucesso!';
            form.reset();
            setTimeout(() => {
                status.textContent = '';
            }, 5000);
        }, function(error) {
            status.textContent = 'Erro ao enviar. Tente novamente.';
        });
});

// Animar barras de habilidades ao entrar na tela
const skillsSection = document.getElementById('skills');
const bars = document.querySelectorAll('.bar');

function animateBars() {
    const rect = skillsSection.getBoundingClientRect();
    if(rect.top < window.innerHeight - 50) {
        bars.forEach(bar => {
            bar.style.width = bar.dataset.width;
        });
        window.removeEventListener('scroll', animateBars);
    }
}
window.addEventListener('scroll', animateBars);

// Fade-in para seções
const faders = document.querySelectorAll('.fade-in');

function checkFade() {
    faders.forEach(section => {
        const rect = section.getBoundingClientRect();
        if(rect.top < window.innerHeight - 50) {
            section.classList.add('visible');
        }
    });
}
window.addEventListener('scroll', checkFade);
checkFade(); // Inicial

// Inicializar o EmailJS

