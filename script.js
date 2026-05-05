const form = document.getElementById('contactForm');
const formMessage = document.getElementById('formMessage');

if (form) {
  form.addEventListener('submit', async function(event) {
    event.preventDefault();

    const button = form.querySelector('button[type="submit"]');
    const originalText = button.textContent;

    formMessage.className = 'form-message';
    formMessage.textContent = '';

    button.disabled = true;
    button.textContent = 'Enviando...';

    const formData = new FormData(form);

    try {
      const response = await fetch('https://formsubmit.co/ajax/depoositobomgole@gmail.com', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: formData
      });

      if (!response.ok) {
        throw new Error('Falha no envio');
      }

      form.reset();

      formMessage.textContent = 'Mensagem enviada com sucesso! Você será redirecionado em instantes.';
      formMessage.classList.add('success');

      setTimeout(() => {
        window.location.href = 'sucesso.html';
      }, 1800);

    } catch (error) {
      formMessage.textContent = 'Não foi possível enviar agora. Tente novamente ou chame pelo WhatsApp.';
      formMessage.classList.add('error');
    } finally {
      button.disabled = false;
      button.textContent = originalText;
    }
  });
}
