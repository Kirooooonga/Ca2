// dashboard.js
document.addEventListener('DOMContentLoaded', () => {
  const backBtn = document.getElementById('backBtn');
  const forwardBtn = document.getElementById('forwardBtn');
  const logoutBtn = document.getElementById('logoutBtnSidebar');
  const whoami = document.getElementById('whoami');

  backBtn.onclick = () => history.back();
  forwardBtn.onclick = () => history.forward();
  logoutBtn.onclick = () => {
    localStorage.clear();
    location.href = 'login.html';
  };

  // simple sample data (replace with fetch to your API)
  const sample = [
    {id:'VR-1', owner:'John Doe', type:'Degree', status:'pending'},
    {id:'VR-2', owner:'Alice M.', type:'Certificate', status:'confirmed'},
    {id:'VR-3', owner:'Stantz', type:'Diploma', status:'pending'},
  ];

  // populate stats
  document.getElementById('stat-requests').textContent = sample.length;
  document.getElementById('stat-confirmed').textContent = sample.filter(s=>s.status==='confirmed').length;
  document.getElementById('stat-insts').textContent = 8;

  const tbody = document.getElementById('recentRequests');
  sample.forEach(s=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="py-2">${s.id}</td><td class="py-2">${s.owner}</td><td class="py-2">${s.type}</td><td class="py-2">${s.status}</td>
    <td class="py-2"><button class="btn-ghost" onclick="viewRequest('${s.id}')">View</button></td>`;
    tbody.appendChild(tr);
  });

  // show who is signed in (role)
  const role = localStorage.getItem('credauth_role') || 'guest';
  const userLabel = localStorage.getItem('credauth_name') || 'Guest';
  whoami.textContent = `${userLabel} (${role})`;
});

// quick global action
function viewRequest(id){
  alert('Open request: ' + id + ' — wire to modal or API as needed.');
}
