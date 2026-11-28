const products = [
  { name: 'FOUNDRY 01', color: '#e8603c', price: 240 },
  { name: 'YARD 02', color: '#2f6b4f', price: 210 },
  { name: 'HANGAR 03', color: '#2d5fd0', price: 260 },
  { name: 'TIER 04', color: '#c9a6d8', price: 190 },
  { name: 'ESCARP 05', color: '#3a3a3a', price: 230 },
  { name: 'INDEX 06', color: '#f0e6d2', price: 180 },
  { name: 'FRAME 07', color: '#b5651d', price: 220 },
  { name: 'FORM 08', color: '#7b1e2b', price: 250 },
  { name: 'PLINTH 09', color: '#d9d4c7', price: 200 },
  { name: 'GRADE 10', color: '#1f8a9e', price: 270 },
];

const shelf = document.getElementById('collection');
const detailName = document.getElementById('detail-name');
const add = document.getElementById('add');
const bagCount = document.querySelector('#bag span');
let selected = null;
let bag = 0;

products.forEach((p, i) => {
  const btn = document.createElement('button');
  btn.className = 'item';
  btn.innerHTML = `
    <div class="board"><div class="shoe" style="background:${p.color}"></div></div>
    <div class="meta"><span>${p.name}</span><small>$${p.price}</small></div>`;
  btn.addEventListener('click', () => select(i, btn));
  shelf.appendChild(btn);
});

function select(i, btn) {
  document.querySelectorAll('.item.on').forEach(el => el.classList.remove('on'));
  btn.classList.add('on');
  selected = products[i];
  detailName.textContent = `${selected.name} · $${selected.price}`;
  add.disabled = false;
}

add.addEventListener('click', () => {
  bag += 1;
  bagCount.textContent = bag;
  detailName.textContent = `${selected.name} added to bag`;
});
