// ===========================
// ShopHub Popup / Toast System
// ===========================

const POPUP_ICONS = {
  success: 'fas fa-check',
  error: 'fas fa-times',
  info: 'fas fa-info',
  warning: 'fas fa-exclamation'
};

/**
 * Show a beautiful toast popup.
 * @param {string} title - Bold title text
 * @param {string} message - Description text
 * @param {'success'|'error'|'info'|'warning'} type - Popup type
 * @param {number} duration - Auto-dismiss in ms (default 4000)
 */
window.showPopup = function(title, message, type = 'info', duration = 4000) {
  // Ensure container exists (create if missing — for non-home pages)
  let container = document.getElementById('popup-container');
  if (!container) {
    container = document.createElement('div');
    container.id = 'popup-container';
    document.body.appendChild(container);
  }

  const toast = document.createElement('div');
  toast.className = `popup-toast ${type}`;
  toast.innerHTML = `
    <div class="popup-icon"><i class="${POPUP_ICONS[type] || POPUP_ICONS.info}"></i></div>
    <div class="popup-body">
      <div class="popup-title">${title}</div>
      <div class="popup-msg">${message}</div>
    </div>
    <button class="popup-close" onclick="this.parentElement.classList.add('hiding'); setTimeout(()=>this.parentElement.remove(), 300);">
      <i class="fas fa-times"></i>
    </button>
  `;

  container.appendChild(toast);

  // Auto-dismiss
  if (duration > 0) {
    setTimeout(() => {
      if (toast.parentElement) {
        toast.classList.add('hiding');
        setTimeout(() => toast.remove(), 300);
      }
    }, duration);
  }
};
