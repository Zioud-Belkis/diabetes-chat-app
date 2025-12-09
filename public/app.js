// --- helpers ---
/*function $(sel){ return document.querySelector(sel); }
function show(id){ document.querySelectorAll('.card').forEach(c=>c.classList.add('hidden')); document.getElementById(id).classList.remove('hidden'); }

// main menu buttons
$('#btn-tips').addEventListener('click', ()=> show('tips-view'));
$('#btn-test').addEventListener('click', ()=> show('test-view'));
$('#btn-chat').addEventListener('click', ()=> show('chat-view'));

// back buttons
$('#back-from-tips').addEventListener('click', ()=> show('main-menu'));
$('#back-from-test').addEventListener('click', ()=> show('main-menu'));
$('#back-from-chat').addEventListener('click', ()=> show('main-menu'));

// TIPS
document.querySelectorAll('.tab-btn').forEach(btn=>{
  btn.addEventListener('click', async (e)=>{
    document.querySelectorAll('.tab-btn').forEach(b=>b.classList.remove('active'));
    e.target.classList.add('active');
    const type = e.target.dataset.type;
    const res = await fetch(/api/tips/${type});
    const data = await res.json();
    const ul = $('#tips-list');
    ul.innerHTML = '';
    (data.tips || []).forEach(t=>{
      const li = document.createElement('li');
      li.textContent = "• " + t;
      ul.appendChild(li);
    });
  });
});
// activate first tab by default
document.querySelectorAll('.tab-btn')[0].click();

// TEST form
$('#test-form').addEventListener('submit', async (ev)=>{
  ev.preventDefault();
  const form = new FormData(ev.target);
  const payload = {
    age: Number(form.get('age')),
    bmi: Number(form.get('bmi')),
    familyHistory: form.get('familyHistory') === 'true',
    polyuria: form.get('polyuria') === 'on',
    polydipsia: form.get('polydipsia') === 'on',
    fatigue: form.get('fatigue') === 'on',
    physicalActivity: form.get('physicalActivity'),
    hypertension: form.get('hypertension') === 'on'
  };

  const res = await fetch('/api/test', {
    method: 'POST',
    headers: {'Content-Type':'application/json'},
    body: JSON.stringify(payload)
  });
  const data = await res.json();
  $('#test-result').classList.remove('hidden');
  $('#result-text').textContent = data.result === 'diabetic' ? 'Diabetic patient (Probability High)' :
                             data.result === 'predisposed' ? 'Sick relative (At risk)' :
                             ' Not sick';
  $('#result-percent').textContent = 'Risk ratio: ' + data.percent + '%';
  $('#result-note').textContent = data.note;
});

// CHAT
const chatBox = $('#chat-box');
function pushMsg(text, from='bot'){
  const div = document.createElement('div');
  div.className = 'msg ' + (from==='user' ? 'user' : 'bot');
  div.textContent = text;
  chatBox.appendChild(div);
  chatBox.scrollTop = chatBox.scrollHeight;
}

$('#chat-form').addEventListener('submit', async (ev)=>{
  ev.preventDefault();
  const input = $('#chat-input');
  const msg = input.value.trim();
  if(!msg) return;
  pushMsg(msg, 'user');
  input.value = '';
  // call backend
  const res = await fetch('/api/chat', {
    method:'POST',
    headers:{'Content-Type':'application/json'},
    body: JSON.stringify({message: msg})
  });
  const data = await res.json();
  const reply = data.reply || ' Repetition';
  pushMsg(reply, 'bot');
});*/