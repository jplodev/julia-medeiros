/**
 * LINKTREE PROFISSIONAL — JULIA MEDEIROS
 * JavaScript Puro • Interações Fluidas e Otimizadas
 */

document.addEventListener('DOMContentLoaded', () => {
  initShareProfile();
  initCardInteractions();
});

/**
 * Sistema de Compartilhamento do Perfil
 * Utiliza a API nativa navigator.share quando disponível ou copia o link com feedback Toast
 */
function initShareProfile() {
  const shareBtn = document.getElementById('shareBtn');
  const toast = document.getElementById('toastNotification');
  const toastMsg = document.getElementById('toastMessage');

  if (!shareBtn) return;

  shareBtn.addEventListener('click', async (e) => {
    e.preventDefault();

    const shareData = {
      title: 'Julia Medeiros | Regeneração Capilar Integrativa',
      text: 'Conheça os tratamentos de regeneração capilar com abordagem integrativa com Julia Medeiros.',
      url: window.location.href
    };

    if (navigator.share && navigator.canShare && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
        return;
      } catch (err) {
        if (err.name !== 'AbortError') {
          copyToClipboardFallback(window.location.href);
        }
      }
    } else {
      copyToClipboardFallback(window.location.href);
    }
  });

  function copyToClipboardFallback(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast('Link do perfil copiado com sucesso!');
      }).catch(() => {
        fallbackExecCommand(text);
      });
    } else {
      fallbackExecCommand(text);
    }
  }

  function fallbackExecCommand(text) {
    const tempInput = document.createElement('input');
    tempInput.value = text;
    document.body.appendChild(tempInput);
    tempInput.select();
    try {
      document.execCommand('copy');
      showToast('Link do perfil copiado!');
    } catch (e) {
      showToast('Não foi possível copiar o link.');
    }
    document.body.removeChild(tempInput);
  }

  function showToast(message) {
    if (!toast) return;
    toastMsg.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
      toast.classList.remove('show');
    }, 3200);
  }
}

/**
 * Feedback Tátil e Efeitos ao Tocar/Clicar nos Botões
 */
function initCardInteractions() {
  const cards = document.querySelectorAll('.nav-card');

  cards.forEach(card => {
    // Efeito tátil suave para mobile
    card.addEventListener('touchstart', () => {
      card.style.transform = 'scale(0.985)';
    }, { passive: true });

    card.addEventListener('touchend', () => {
      card.style.transform = '';
    }, { passive: true });
    
    card.addEventListener('touchcancel', () => {
      card.style.transform = '';
    }, { passive: true });
  });
}


