
const scriptURL = 'https://script.google.com/macros/s/AKfycbzNS9nn6SmHCt6vUj-5eoayc27MQHSvDTimDM0iDpxUxZudq_QTLpp9VUrfZMncGnf0/exec';

function searchStudent() {
  const name = document.getElementById('searchInput').value.trim();
  if (!name) {
    alert("Masukkan nama siswa");
    return;
  }

  fetch(scriptURL + '?action=get&name=' + encodeURIComponent(name))
    .then(res => res.json())
    .then(data => {
      const history = document.getElementById('paymentHistory');
      const form = document.getElementById('paymentForm');
      if (data.length === 0) {
        history.innerHTML = "<p><strong>Tidak ada riwayat pembayaran ditemukan.</strong></p>";
        form.style.display = "block"; // tetap bisa tambah pembayaran
      } else {
        let html = "<h3>Riwayat Pembayaran:</h3><ul>";
        data.forEach(item => {
          html += `<li>${item.jenis} - Rp${item.jumlah} (${item.tanggal})</li>`;
        });
        html += "</ul>";
        history.innerHTML = html;
        form.style.display = "block";
      }
    });
}

function addPayment() {
  const name = document.getElementById('searchInput').value.trim();
  const type = document.getElementById('paymentType').value;
  const amount = document.getElementById('amount').value;
  const date = document.getElementById('date').value;

  if (!name || !amount || !date) {
    alert("Mohon lengkapi semua data.");
    return;
  }

  const formData = new FormData();
  formData.append('action', 'add');
  formData.append('name', name);
  formData.append('jenis', type);
  formData.append('jumlah', amount);
  formData.append('tanggal', date);

  fetch(scriptURL, { method: 'POST', body: formData })
    .then(response => response.text())
    .then(result => {
      alert(result);
      searchStudent();
    })
    .catch(error => {
      alert("Terjadi kesalahan.");
      console.error(error);
    });
}
