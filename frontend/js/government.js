// government.js
document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('backBtn').onclick = () => history.back();
  document.getElementById('forwardBtn').onclick = () => history.forward();
  document.getElementById('logoutBtn').onclick = () => { localStorage.clear(); location.href='login.html'; };

  const insts = [
    {id:1, name:'National University', code:'NU-001', verified:false},
    {id:2, name:'City Tech', code:'CT-211', verified:true},
    {id:3, name:'St. Mary Institute', code:'SM-09', verified:false},
  ];
  const tbody = document.getElementById('instList');
  insts.forEach(i=>{
    const tr = document.createElement('tr');
    tr.innerHTML = `<td class="py-2">${i.id}</td><td class="py-2">${i.name}</td><td class="py-2">${i.code}</td>
    <td class="py-2">${i.verified ? 'Yes' : 'No'}</td>
    <td class="py-2"><button class="btn-ghost" onclick="toggleVerify(${i.id})">${i.verified?'Unverify':'Verify'}</button></td>`;
    tbody.appendChild(tr);
  });

  document.getElementById('verifySelected').onclick = () => {
    alert('Select some institutions and call your backend to set verified=true.');
  };
});

function toggleVerify(id){
  alert('Toggle verify for institution id ' + id + '. Connect API to flip verified state.');
}
