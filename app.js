/* =====================================================
   APP.JS — Lista de Presença Samsung
   ===================================================== */

const SUPABASE_URL  = 'https://pfhcsqooftpkohpplubl.supabase.co';
const SUPABASE_ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBmaGNzcW9vZnRwa29ocHBsdWJsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgxNzg1MjcsImV4cCI6MjA5Mzc1NDUyN30.-fzUaox3afpfvkmKSdstCzYcg6k-DCOBs29gwisX0EA';
const TABLE_NAME    = 'samsung_lista_presenca';

const supabase = window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON);

const GUESTS = [
  { nome: 'Maicon', empresa: 'Estação do Ar', cidade: 'Fernandópolis' },
  { nome: 'Reginaldo', empresa: 'Instartec', cidade: 'Jales' },
  { nome: 'Osmar', empresa: 'Instartec', cidade: 'Jales' },
  { nome: 'Marcos Leandro', empresa: 'MG', cidade: 'Votuporanga' },
  { nome: 'Jonatas Batista', empresa: 'MG', cidade: 'Votuporanga' },
  { nome: 'Gilberto Sassa', empresa: 'Maracanã Ar', cidade: 'São José do Rio Preto' },
  { nome: 'Max', empresa: 'Totalcool', cidade: 'São José do Rio Preto' },
  { nome: 'Damaris', empresa: 'D&LAC Refrigeração Ltda', cidade: 'São José do Rio Preto' },
  { nome: 'Lú Damares', empresa: 'D&LAC Refrigeração Ltda', cidade: 'São José do Rio Preto' },
  { nome: 'Leandro', empresa: 'Dois Irmãos Ar Cond.', cidade: 'São José do Rio Preto' },
  { nome: 'Mateus', empresa: 'Dois Irmãos Ar Cond.', cidade: 'São José do Rio Preto' },
  { nome: 'Fábio', empresa: 'Espaço do Ar', cidade: 'Olímpia' },
  { nome: 'Fernando', empresa: 'Espaço do Ar', cidade: 'Olímpia' },
  { nome: 'James', empresa: 'James Moreira dos Santos', cidade: 'São José do Rio Preto' },
  { nome: 'Shalisy', empresa: 'James Moreira dos Santos', cidade: 'São José do Rio Preto' },
  { nome: 'Bruno', empresa: 'Tg Pagliarani', cidade: 'São José do Rio Preto' },
  { nome: 'Ruliane', empresa: 'Tg Pagliarani', cidade: 'São José do Rio Preto' },
  { nome: 'Tânia Matias', empresa: 'Frigelar', cidade: 'SJRP' },
  { nome: 'André Romagnoli', empresa: 'Frigelar', cidade: 'SJRP' },
  { nome: 'Tomas Lopes', empresa: 'Frigelar', cidade: 'POA' },
  { nome: 'Mario Sergio', empresa: 'Frigelar', cidade: 'São Paulo' },
  { nome: 'Eduardo Dezen', empresa: 'Frigelar', cidade: 'SJR' },
  { nome: 'Gabriela', empresa: 'Samsung', cidade: 'São Paulo' },
  { nome: 'Carlos', empresa: 'Samsung', cidade: 'São Paulo' },
  { nome: 'Felipe', empresa: 'Samsung', cidade: 'São Paulo' },
  { nome: 'Alexandre', empresa: 'Samsung', cidade: 'São Paulo' }
];

let records = {};
let currentObsId = null;

function guestId(g) {
  return (g.nome + '_' + g.empresa).toLowerCase().replace(/[^a-z0-9]/g, '_');
}

function selectClass(val) {
  if (val === 'Sim') return 'val-sim';
  if (val === 'Não') return 'val-nao';
  if (val === 'Cadastro Realizado') return 'val-cadastro';
  return '';
}

function buildSelect(field, id, currentVal, options) {
  const cls = selectClass(currentVal);
  const opts = options.map(o => `<option value="${o.value}" ${o.value === currentVal ? 'selected' : ''}>${o.label}</option>`).join('');
  return `<select class="field-select ${cls}" id="sel-${field}-${id}" onchange="onSelectChange('${field}', '${id}', this)">${opts}</select>`;
}

function buildRow(num, guest, id, rec) {
  return `
    <tr id="row-${id}" class="${rec.presenca === 'Sim' ? 'row-present' : ''}">
      <td class="td-num">${num}</td>
      <td class="td-name">${guest.nome}</td>
      <td class="td-empresa">${guest.empresa}</td>
      <td class="td-cidade">${guest.cidade}</td>
      <td>${buildSelect('climatiza', id, rec.climatiza, [{value:'',label:'—'},{value:'Sim',label:'Sim'},{value:'Não',label:'Não'},{value:'Cadastro Realizado',label:'Cadastro'}])}</td>
      <td>${buildSelect('presenca', id, rec.presenca, [{value:'',label:'—'},{value:'Sim',label:'Sim'},{value:'Não',label:'Não'}])}</td>
      <td>${buildSelect('brinde', id, rec.brinde, [{value:'',label:'—'},{value:'Sim',label:'Sim'},{value:'Não',label:'Não'}])}</td>
      <td style="text-align:center">
        <button class="btn-obs ${rec.obs ? 'has-note' : ''}" id="obs-btn-${id}" onclick="openModal('${id}', '${guest.nome.replace(/'/g, "\\'")}')">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>
        </button>
      </td>
    </tr>`;
}

function renderTable() {
  const tbody = document.getElementById('tableBody');
  if (!tbody) return;
  tbody.innerHTML = GUESTS.map((g, idx) => {
    const id = guestId(g);
    const rec = records[id] || { climatiza: '', presenca: '', brinde: '', obs: '' };
    return buildRow(idx + 1, g, id, rec);
  }).join('');
}

function updateStats() {
  document.getElementById('totalCount').textContent = GUESTS.length;
  document.getElementById('presentCount').textContent = Object.values(records).filter(r => r.presenca === 'Sim').length;
  document.getElementById('climatizaCount').textContent = Object.values(records).filter(r => r.climatiza === 'Sim').length;
}

function setStatus(state, msg) {
  const dot = document.getElementById('statusDot');
  const txt = document.getElementById('statusText');
  if (dot) dot.className = 'status-dot ' + state;
  if (txt) txt.textContent = msg || (state === 'online' ? 'Conectado' : 'Carregando...');
}

async function loadData() {
  setStatus('loading', 'Sincronizando...');
  const { data, error } = await supabase.from(TABLE_NAME).select('*');
  if (error) {
    setStatus('error', 'Erro ao carregar');
    return;
  }
  (data || []).forEach(row => {
    records[row.guest_id] = { climatiza: row.climatiza, presenca: row.presenca, brinde: row.brinde, obs: row.obs };
    updateRowUI(row.guest_id);
  });
  updateStats();
  setStatus('online', 'Sincronizado');
}

function updateRowUI(id) {
  const rec = records[id];
  const row = document.getElementById(`row-${id}`);
  if (!row || !rec) return;
  const sC = document.getElementById(`sel-climatiza-${id}`);
  const sP = document.getElementById(`sel-presenca-${id}`);
  const sB = document.getElementById(`sel-brinde-${id}`);
  const oB = document.getElementById(`obs-btn-${id}`);
  if (sC) { sC.value = rec.climatiza; sC.className = `field-select ${selectClass(rec.climatiza)}`; }
  if (sP) { sP.value = rec.presenca; sP.className = `field-select ${selectClass(rec.presenca)}`; row.className = rec.presenca === 'Sim' ? 'row-present' : ''; }
  if (sB) { sB.value = rec.brinde; sB.className = `field-select ${selectClass(rec.brinde)}`; }
  if (oB) oB.classList.toggle('has-note', !!rec.obs);
}

async function onSelectChange(field, id, el) {
  el.className = `field-select ${selectClass(el.value)}`;
  if (!records[id]) records[id] = { climatiza:'', presenca:'', brinde:'', obs:'' };
  records[id][field] = el.value;
  if (field === 'presenca') document.getElementById(`row-${id}`).className = el.value === 'Sim' ? 'row-present' : '';
  updateStats();
  await supabase.from(TABLE_NAME).upsert({ guest_id: id, ...records[id], updated_at: new Date().toISOString() }, { onConflict: 'guest_id' });
}

function openModal(id, nome) {
  currentObsId = id;
  document.getElementById('modalTitle').textContent = `Nota: ${nome}`;
  document.getElementById('modalTextarea').value = (records[id] || {}).obs || '';
  document.getElementById('modalOverlay').classList.add('open');
}

function closeModal() { document.getElementById('modalOverlay').classList.remove('open'); }

async function saveObs() {
  const txt = document.getElementById('modalTextarea').value.trim();
  if (!records[currentObsId]) records[currentObsId] = { climatiza:'', presenca:'', brinde:'', obs:'' };
  records[currentObsId].obs = txt;
  closeModal();
  updateRowUI(currentObsId);
  await supabase.from(TABLE_NAME).upsert({ guest_id: currentObsId, ...records[currentObsId], updated_at: new Date().toISOString() }, { onConflict: 'guest_id' });
}

document.addEventListener('DOMContentLoaded', () => {
  renderTable();
  updateStats();
  loadData();
});
