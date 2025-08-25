// Modal controls
function openGate(){ document.getElementById('gate').classList.remove('hidden'); document.getElementById('gate').classList.add('flex'); }
function closeGate(){ document.getElementById('gate').classList.add('hidden'); }

// Verify code via secure serverless function (no codes in client)
async function checkCode(){
  const code = (document.getElementById('code').value || '').trim();
  const msg = document.getElementById('msg');
  msg.textContent = '';
  try{
    const r = await fetch('/api/verify', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code })
    });
    const data = await r.json();
    if(data.ok){
      localStorage.setItem('cupidon_gate','ok');
      localStorage.setItem('cupidon_role', data.role || 'guest');
      window.location.href = '/dashboard.html';
    } else {
      msg.textContent = data.error || 'Invalid code.';
    }
  }catch(e){
    msg.textContent = 'Network error. Try again.';
  }
}

// Gate protection for dashboard
if(location.pathname.endsWith('/dashboard.html')){
  const ok = localStorage.getItem('cupidon_gate') === 'ok';
  if(!ok) location.href = '/index.html';
  const role = localStorage.getItem('cupidon_role') || 'guest';
  const tag = document.getElementById('roleTag');
  if(tag){ tag.innerHTML = role === 'owner' ? '<span class="px-2 py-1 rounded bg-yellow-500 text-black">Owner mode</span>' : '<span class="px-2 py-1 rounded border">Guest</span>'; }
}
