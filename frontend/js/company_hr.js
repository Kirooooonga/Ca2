// company_hr.js
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('backBtn').onclick = () => history.back();
  document.getElementById('forwardBtn').onclick = () => history.forward();
  document.getElementById('logoutBtn').onclick = () => { localStorage.clear(); location.href='login.html'; };

  const sample = [
    {rid:'R-100', idno:'12345678', owner:'John Doe', status:'pending'},
    {rid:'R-101', idno:'87654321', owner:'Jane Doe', status:'confirmed'},
  ];
  const tbody = document.getElementById('hrRequests');
  sample.forEach(s=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="py-2">${s.rid}</td><td class="py-2">${s.idno}</td><td class="py-2">${s.owner}</td><td class="py-2">${s.status}</td>
    <td class="py-2"><button class="btn-ghost" onclick="viewHR('${s.rid}')">Open</button></td>`;
    tbody.appendChild(tr);
  });

  document.getElementById('newReq').onclick = () => {
    const idno = prompt('Enter owner ID number to request verification');
    if(!idno) return;
    // Example: send POST to your backend endpoint creating a VerificationRequest
    alert('Would create a new verification request for ' + idno + '. Wire to API endpoint.');
  };

  document.getElementById('btnSearch').onclick = () => {
    const id = document.getElementById('searchId').value.trim();
    if(!id){ alert('Enter ID'); return; }
    alert('Search action - call API to create request and send OTP to owner with ID ' + id);
  };
});

function viewHR(rid){ alert('Open HR request ' + rid + ' — implement modal/API.'); }
