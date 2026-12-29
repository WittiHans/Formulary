const KEY = 'formulary.formulas';
const $ = id => document.getElementById(id);
const form = $('form');

// Sample data: [name, subject, topic, expression, explanation, variables, example]
const samples = [
  ['Quadratic Formula', 'Mathematics', 'Algebra', 'x = (−b ± √(b² − 4ac)) / 2a', 'Solves ax² + bx + c = 0, where a ≠ 0.', 'a, b, c: coefficients\nx: solution', 'x² − 5x + 6 = 0 gives x = 2 or x = 3.'],
  ['Pythagorean Theorem', 'Mathematics', 'Geometry', 'a² + b² = c²', 'Relates the sides of a right triangle.', 'a, b: legs\nc: hypotenuse', 'a = 3, b = 4, so c = 5.'],
  ['Distance Formula', 'Mathematics', 'Coordinate geometry', 'd = √((x₂ − x₁)² + (y₂ − y₁)²)', 'Distance between two points.', '(x₁, y₁), (x₂, y₂): points', '(0, 0) to (6, 8): d = 10.'],
  ['Slope Formula', 'Mathematics', 'Coordinate geometry', 'm = (y₂ − y₁) / (x₂ − x₁)', 'Steepness of a non-vertical line.', 'm: slope\n(x₁, y₁), (x₂, y₂): points', '(1, 2) to (3, 8): m = 3.'],
  ['Newton\'s Second Law', 'Physics', 'Mechanics', 'F = ma', 'Net force equals mass times acceleration (constant mass).', 'F: net force (N)\nm: mass (kg)\na: acceleration (m/s²)', '2 kg × 3 m/s² = 6 N.'],
  ['Kinetic Energy', 'Physics', 'Energy', 'KE = ½mv²', 'Energy an object has because it is moving.', 'KE: energy (J)\nm: mass (kg)\nv: speed (m/s)', 'm = 4 kg, v = 3 m/s: KE = 18 J.'],
  ['Density Formula', 'Chemistry', 'Matter', 'ρ = m / V', 'Mass per unit volume.', 'ρ: density\nm: mass\nV: volume', '20 g / 4 cm³ = 5 g/cm³.'],
  ['Mean Formula', 'Statistics', 'Averages', 'x̄ = Σx / n', 'The sum of the values divided by how many there are.', 'x̄: mean\nΣx: sum of values\nn: number of values', 'Mean of 2, 4, 9 is 15 / 3 = 5.']
];

// Loads saved formulas. Samples are used only if nothing was ever saved.
function load() {
  const saved = localStorage.getItem(KEY);
  if (saved !== null) return JSON.parse(saved);
  const list = samples.map(([name, subject, topic, expression, explanation, variables, example], i) =>
    ({ id: 'sample' + i, name, subject, topic, expression, explanation, variables, example, notes: '' }));
  localStorage.setItem(KEY, JSON.stringify(list));
  return list;
}

let formulas = load(); // newest formulas go at the end

// Adds the formula pack once. Your own and edited formulas are never replaced,
// and pack formulas you delete later stay deleted.
if (!localStorage.getItem('formulary.pack2')) {
  const names = new Set(formulas.map(f => f.name.toLowerCase()));
  formulas = [...PACK.filter(f => !names.has(f.name.toLowerCase())), ...formulas];
  localStorage.setItem(KEY, JSON.stringify(formulas));
  localStorage.setItem('formulary.pack2', 'yes');
}

const SUBJECTS = {
  Mathematics: ['∑', 'Algebra to calculus'], Physics: ['⚛', 'Motion, energy and fields'],
  Chemistry: ['⚗', 'Matter and reactions'], Statistics: ['x̄', 'Data and probability'],
  Biology: ['❀', 'Life by the numbers'], 'Computer Science': ['</>', 'Logic and computing']
};

function star(f, after) {
  return button(f.favorite ? '★ Favorite' : '☆ Favorite', () => {
    f.favorite = !f.favorite;
    save();
    render();
    if (after) after();
  }, 'star');
}
let editingId = null;

function save() {
  localStorage.setItem(KEY, JSON.stringify(formulas));
}

// Makes an element. textContent keeps typed text from running as HTML.
function el(tag, text, className) {
  const node = document.createElement(tag);
  node.textContent = text || '';
  if (className) node.className = className;
  return node;
}

function button(text, action, className) {
  const b = el('button', text, className);
  b.type = 'button';
  b.onclick = action;
  return b;
}

function card(f) {
  const c = el('article', '', 'card');
  c.append(el('h3', f.name),
    el('p', f.topic ? f.subject + ', ' + f.topic : f.subject, 'muted'),
    el('div', f.expression, 'expression'),
    el('p', f.explanation, 'clamp'),
    button('View details', () => location.hash = 'details/' + encodeURIComponent(f.id)), star(f));
  return c;
}

function showCards(box, list, emptyMessage) {
  box.replaceChildren(...list.map(card));
  if (!list.length) box.append(el('p', emptyMessage, 'muted'));
}

// Applies the search text and subject filter together
function renderList() {
  const words = $('search').value.trim().toLowerCase();
  const subject = $('filter').value;
  const matches = formulas.filter(f => {
    const text = [f.name, f.subject, f.topic, f.expression, f.explanation, f.variables, f.example, f.notes, f.keywords].join(' ').toLowerCase();
    return text.includes(words) && (!subject || f.subject === subject) && (!$('favOnly').checked || f.favorite);
  });
  showCards($('list'), matches, 'No formulas found. Try another search or subject.');
}

// Redraws the dashboard, subject menus and library
function render() {
  const subjects = [...new Set(formulas.map(f => f.subject))].sort();
  $('total').textContent = formulas.length;
  $('subjectCount').textContent = subjects.length;
  showCards($('recent'), formulas.slice(-4).reverse(), 'No formulas yet. Add your first one.');

  $('favCount').textContent = formulas.filter(f => f.favorite).length;
  // Your own formulas use the time they were created as their id
  $('weekCount').textContent = formulas.filter(f => Date.now() - Number(f.id) < 7 * 864e5).length;
  $('browse').replaceChildren(...subjects.map(s => {
    const [icon, about] = SUBJECTS[s] || ['∗', 'Your own subject'];
    const count = formulas.filter(f => f.subject === s).length;
    const b = button('', () => openLibrary(s), 'card subject');
    b.append(el('span', icon, 'icon'), el('strong', s), el('span', about, 'muted'), el('span', count + ' formulas'));
    return b;
  }));

  const chosen = $('filter').value;
  $('filter').replaceChildren(new Option('All subjects', ''), ...subjects.map(s => new Option(s, s)));
  $('filter').value = subjects.includes(chosen) ? chosen : '';
  $('subjects').replaceChildren(...subjects.map(s => new Option(s)));
  renderList();
}

function openLibrary(subject, favorites) {
  $('search').value = '';
  $('filter').value = subject;
  $('favOnly').checked = !!favorites;
  renderList();
  location.hash = 'formulas';
}

function showDetails(f) {
  const box = el('div', '', 'detail');
  box.append(el('h1', f.name), el('p', f.topic ? f.subject + ', ' + f.topic : f.subject, 'muted'),
    el('div', f.expression, 'expression'));
  const parts = { Explanation: f.explanation, 'Variable definitions': f.variables, 'Worked example': f.example, 'Personal notes': f.notes };
  for (const title in parts) box.append(el('h3', title), el('p', parts[title] || 'Nothing added yet.'));

  const actions = el('div', '', 'actions');
  actions.append(star(f, () => showDetails(f)));
  const copy = button('Copy formula', () => copyText(f.expression, copy), 'primary');
  actions.append(copy,
    button('Edit', () => location.hash = 'edit/' + encodeURIComponent(f.id)),
    button('Delete', () => {
      if (!confirm('Delete "' + f.name + '"?')) return;
      formulas = formulas.filter(x => x.id !== f.id);
      save();
      render();
      location.hash = 'formulas';
    }, 'danger'));
  box.append(actions);
  $('details').replaceChildren(box);
}

// Copies text, with a manual fallback if the browser blocks the clipboard
function copyText(text, btn) {
  const fallback = () => prompt('Copy the formula:', text);
  if (!navigator.clipboard) return fallback();
  navigator.clipboard.writeText(text).then(() => btn.textContent = 'Copied', fallback);
}

// Navigation: reads the part after # and shows the matching section
function route() {
  let [page, id] = location.hash.slice(1).split('/');
  id = decodeURIComponent(id || '');
  const found = formulas.find(f => f.id === id);
  if ((page === 'details' || page === 'edit') && !found) page = 'formulas';
  if (!['formulas', 'add', 'edit', 'details'].includes(page)) page = 'dashboard';

  if (page === 'add' || page === 'edit') {
    form.reset();
    editingId = page === 'edit' ? id : null;
    if (editingId) for (const field of form.elements) if (field.name) field.value = found[field.name];
    $('formTitle').textContent = editingId ? 'Edit formula' : 'Add formula';
    page = 'add';
  }
  if (page === 'details') showDetails(found);

  document.querySelectorAll('section').forEach(s => s.classList.toggle('show', s.id === page));
  document.querySelectorAll('nav a').forEach(a => a.classList.toggle('active', a.hash === '#' + page));
  window.scrollTo(0, 0);
}

// Create or update a formula
form.onsubmit = event => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  for (const key in data) data[key] = data[key].trim();

  // "required" allows spaces only, so check again
  for (const key of ['name', 'subject', 'expression']) {
    if (!data[key]) {
      form.elements[key].value = '';
      return form.reportValidity();
    }
  }
  const id = editingId || String(Date.now());
  if (editingId) formulas = formulas.map(f => f.id === id ? { ...f, ...data } : f);
  else formulas.push({ id, ...data });
  save();
  render();
  location.hash = 'details/' + id;
};

// Symbol buttons type into the expression box at the cursor
for (const symbol of ['√', 'π', '±', '²', '³', '×', '÷', '≠', '≤', '≥', 'Σ', 'Δ']) {
  $('symbols').append(button(symbol, () => {
    const input = form.elements.expression;
    input.setRangeText(symbol, input.selectionStart, input.selectionEnd, 'end');
    input.focus();
  }));
}

$('search').oninput = renderList;
$('filter').onchange = renderList;
$('favOnly').onchange = renderList;
$('goFav').onclick = () => openLibrary('', true);
$('goAll').onclick = () => openLibrary('');
window.onhashchange = route;
render();
route();
