// owner.js
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('backBtn').onclick = () => history.back();
  document.getElementById('forwardBtn').onclick = () => history.forward();
  document.getElementById('logoutBtn').onclick = () => { localStorage.clear(); location.href='login.html'; };

  // demo creds
  const creds = [
    {ref:'C-2021-001', degree:'BSc Computer Science', inst:'National University', date:'2021-07-15'},
    {ref:'C-2019-042', degree:'Diploma Accounting', inst:'City College', date:'2019-05-30'},
  ];
  const tbody = document.getElementById('ownerCreds');
  creds.forEach(c=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="py-2">${c.ref}</td><td class="py-2">${c.degree}</td><td class="py-2">${c.inst}</td><td class="py-2">${c.date}</td>`;
    tbody.appendChild(tr);
  });
});
