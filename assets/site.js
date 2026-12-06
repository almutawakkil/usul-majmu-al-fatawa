const themeButton = document.querySelector('#theme');
themeButton.addEventListener('click', () => {
  const dark = document.documentElement.dataset.theme === 'dark' ||
    (!document.documentElement.dataset.theme && matchMedia('(prefers-color-scheme: dark)').matches);
  const theme = dark ? 'light' : 'dark';
  document.documentElement.dataset.theme = theme;
  try { localStorage.setItem('theme', theme); } catch {}
});
function normalize(value) {
  return value.toLowerCase().normalize('NFKC').replace(/[\u064b-\u065f\u0670ـ]/g,'').replace(/[أإآٱ]/g,'ا')
    .replace(/ى/g,'ي').replace(/[٠-٩]/g,c=>String('٠١٢٣٤٥٦٧٨٩'.indexOf(c)));
}
const query = document.querySelector('#query');
const filter = document.querySelector('#filter');
function updateResults() {
  const terms = normalize(query.value.trim()).split(/\s+/).filter(Boolean);
  let count = 0;
  for (const item of document.querySelectorAll('[data-search]')) {
    const visible = terms.every(t=>/^\d+$/.test(t)
      ? (Number(t)>=Number(item.dataset.start||Infinity) && Number(t)<=Number(item.dataset.end||-1)) || normalize(item.dataset.search).split(/\D+/).includes(t)
      : normalize(item.dataset.search).includes(t)) && (!filter.value || item.dataset.flags.split(' ').includes(filter.value));
    item.hidden = !visible;
    if (visible) count++;
  }
  document.querySelector('#count').textContent = count ? 'عدد النتائج '+count.toLocaleString('ar') : 'لا توجد نتائج مطابقة';
}
if(query){query.addEventListener('input',updateResults);filter.addEventListener('change',updateResults);}
