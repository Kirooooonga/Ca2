// institution.js
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('backBtn').onclick = () => history.back();
  document.getElementById('forwardBtn').onclick = () => history.forward();
  document.getElementById('logoutBtn').onclick = () => { localStorage.clear(); location.href='login.html'; };

  // demo certificate rows
  const certs = [
    {id:1, owner:'John Doe', degree:'BSc Computer Science', date:'2021-08-12'},
    {id:2, owner:'Jane Ayers', degree:'Diploma in Accounts', date:'2019-11-01'},
  ];
  const tbody = document.getElementById('certTable');
  certs.forEach(c=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="py-2">${c.id}</td><td class="py-2">${c.owner}</td><td class="py-2">${c.degree}</td><td class="py-2">${c.date}</td>
    <td class="py-2"><button class="btn-ghost" onclick="editCert(${c.id})">Edit</button></td>`;
    tbody.appendChild(tr);
  });

  document.getElementById('addCert').onclick = () => {
    const owner = prompt('Owner name');
    if(!owner) return;
    alert('Here you would open a nice upload form; connect to API to create certificate record.');
  };
});

function editCert(id){
  alert('Edit certificate ' + id + ' — wire to a modal and API.');
}
