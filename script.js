// script.js

document.addEventListener('DOMContentLoaded', () => {
  const chatItems = document.querySelectorAll('.chat-item');

  chatItems.forEach(item => {
    item.addEventListener('click', () => {
      const user = item.dataset.user;
      // her kan vi åpne en chat-side for brukeren
      // for nå simulerer vi ved å gå til en chat-side
      window.location.href = `inchat.html?user=${encodeURIComponent(user)}`;
    });
  });
});
