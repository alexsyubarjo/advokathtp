'use strict';

function initBooking() {
  const booking = document.querySelector('#booking');
  if (!booking) return; // Halaman tanpa formulir konsultasi.

  const fields = booking.elements;
  const date = fields.namedItem('date');
  const nameField = fields.namedItem('name');
  const phone = fields.namedItem('phone');
  const whatsappNumber = '6282226554626'; // Kode negara + nomor, tanpa tanda "+".

  function setMinimumDate() {
    const today = new Date();
    const pad = (number) => String(number).padStart(2, '0');
    date.min = `${today.getFullYear()}-${pad(today.getMonth() + 1)}-${pad(today.getDate())}`;
  }

  setMinimumDate();
  date.addEventListener('focus', setMinimumDate);
  for (const field of [nameField, phone]) {
    field.addEventListener('input', () => field.setCustomValidity(''));
  }

  booking.addEventListener('submit', (event) => {
    event.preventDefault();
    setMinimumDate();
    const data = new FormData(booking);
    const name = data.get('name').trim();
    const phoneNumber = data.get('phone').trim();
    const topic = data.get('topic');
    const requestedDate = data.get('date');
    const summary = data.get('msg').trim();
    const digits = phoneNumber.replace(/\D/g, '');
    nameField.setCustomValidity(name ? '' : 'Masukkan nama lengkap Anda.');
    phone.setCustomValidity(/^\+?[0-9 ()-]+$/.test(phoneNumber) && digits.length >= 8 && digits.length <= 15
      ? '' : 'Masukkan nomor WhatsApp yang valid (8–15 digit).');
    if (!booking.reportValidity()) return;

    const message = [
      'Halo, saya ingin membuat janji konsultasi hukum.',
      `Nama: ${name}`,
      `No. WhatsApp: ${phoneNumber}`,
      `Jenis perkara: ${topic}`,
    ];
    if (requestedDate) message.push(`Tanggal yang diinginkan: ${requestedDate.split('-').reverse().join('/')}`);
    if (summary) message.push(`Ringkasan: ${summary}`);

    const url = new URL(`https://wa.me/${whatsappNumber}`);
    url.searchParams.set('text', message.join('\n'));
    window.location.assign(url.href);
  });

  booking.querySelector('button').disabled = false;
}

// Tunggu sampai formulir ada, bagaimanapun cara skrip ini dimuat.
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initBooking, { once: true });
} else {
  initBooking();
}
