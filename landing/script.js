(() => {
  const modal = document.getElementById('download-modal');
  const modalTitle = document.getElementById('modal-title');
  const modalMessage = document.getElementById('modal-message');
  const modalClose = document.getElementById('modal-close');
  const downloadLinks = document.querySelectorAll('[data-download]');

  function openModal(platform, relativeHref) {
    modalTitle.textContent = `${platform} Coming Soon`;
    modalMessage.textContent = `The ${platform} installation package (${relativeHref}) has not been uploaded yet. Once added to the downloads folder, this button will start the download automatically.`;
    modal.hidden = false;
    modalClose.focus();
  }

  function closeModal() {
    modal.hidden = true;
  }

  downloadLinks.forEach((link) => {
    link.addEventListener('click', async (event) => {
      event.preventDefault();
      const relativeHref = link.getAttribute('href');
      const platform = link.dataset.platform || 'App';

      try {
        const response = await fetch(link.href, { method: 'HEAD' });
        const contentType = response.headers.get('content-type') || '';

        if (response.ok && !contentType.includes('text/html')) {
          const anchor = document.createElement('a');
          anchor.href = link.href;
          anchor.setAttribute('download', '');
          document.body.appendChild(anchor);
          anchor.click();
          anchor.remove();
          return;
        }
      } catch {
        // Network or file-protocol error falls through to the notice modal.
      }

      openModal(platform, relativeHref);
    });
  });

  modalClose.addEventListener('click', closeModal);

  modal.addEventListener('click', (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !modal.hidden) {
      closeModal();
    }
  });
})();
