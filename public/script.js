document.addEventListener('DOMContentLoaded', function() {
  const downloadButtons = document.querySelectorAll('#download-btn, #download-btn-footer');
  
  downloadButtons.forEach(function(button) {
    button.addEventListener('click', function(e) {
      e.preventDefault();
      alert('PDF-резюме будет доступно после загрузки файла владельцем сайта.');
    });
  });
});
