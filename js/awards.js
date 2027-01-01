// ─── AWARDS ───
// Source: Wikipedia "Prabhas" – Awards and nominations (wins + nominations,
// plus documented honorary/major recognitions). `result` is 'won' | 'nom'.
// `note` carries context that the award/category/film fields can't express.
const awards = [
  // ── WINS ──
  { award:'Nandi Award', category:'Best Actor – Telugu (State Award)', film:'Mirchi', year:2013, result:'won', icon:'fas fa-crown' },
  { award:'SIIMA Award', category:'Best Actor (Telugu)', film:'Baahubali 2: The Conclusion', year:2017, result:'won', icon:'fas fa-medal' },
  { award:'CineMAA Award', category:'Best Actor (Critics)', film:'Darling', year:2010, result:'won', icon:'fas fa-award' },
  { award:'Santosham Film Award', category:'Best Actor', film:'Baahubali: The Beginning', year:2015, result:'won', icon:'fas fa-trophy' },
  { award:'Santosham Film Award', category:'Best Young Performer', film:'Varsham', year:2004, result:'won', icon:'fas fa-star' },
  { award:'Madame Tussauds', category:'Wax Sculpture Honour', film:'—', year:2022, result:'won', icon:'fas fa-user-tie', note:'First South Indian actor honoured with a wax figure' },

  // ── HONORARY / INTERNATIONAL RECOGNITION ──
  { award:'Zee Cine Award', category:'Best International Icon', film:'Baahubali 2: The Conclusion', year:2018, result:'won', icon:'fas fa-globe' },
  { award:'Indian Film Festival of Melbourne', category:'Best Actor', film:'Kalki 2898 AD', year:2024, result:'won', icon:'fas fa-video' },
  { award:'Russian Audience Heart Award', category:'International Audience Honour', film:'—', year:2020, result:'won', icon:'fas fa-heart', note:'A distinction previously held by Raj Kapoor' },
  { award:'GAMA Award', category:'Global Indian Cinema Icon', film:'—', year:2024, result:'won', icon:'fas fa-earth-asia' },

  // ── NOMINATIONS ──
  { award:'Filmfare Award South', category:'Best Actor – Telugu', film:'Varsham', year:2004, result:'nom', icon:'fas fa-film' },
  { award:'Filmfare Award South', category:'Best Actor – Telugu', film:'Chatrapathi', year:2005, result:'nom', icon:'fas fa-film' },
  { award:'Filmfare Award South', category:'Best Actor – Telugu', film:'Ek Niranjan', year:2009, result:'nom', icon:'fas fa-film' },
  { award:'Filmfare Award South', category:'Best Actor – Telugu', film:'Mr. Perfect', year:2011, result:'nom', icon:'fas fa-film' },
  { award:'Filmfare Award South', category:'Best Actor – Telugu', film:'Mirchi', year:2013, result:'nom', icon:'fas fa-film' },
  { award:'Filmfare Award South', category:'Best Actor – Telugu', film:'Baahubali: The Beginning', year:2015, result:'nom', icon:'fas fa-film' },
  { award:'Filmfare Award South', category:'Best Actor – Telugu', film:'Baahubali 2: The Conclusion', year:2017, result:'nom', icon:'fas fa-film' },
  { award:'SIIMA Award', category:'Best Actor (Telugu)', film:'Mr. Perfect', year:2011, result:'nom', icon:'fas fa-medal' },
  { award:'SIIMA Award', category:'Best Actor (Telugu)', film:'Baahubali: The Beginning', year:2015, result:'nom', icon:'fas fa-medal' },
  { award:'IIFA Utsavam', category:'Best Actor – Telugu', film:'Baahubali: The Beginning', year:2015, result:'nom', icon:'fas fa-star' },
  { award:'IIFA Utsavam', category:'Best Actor – Tamil', film:'Baahubali: The Beginning', year:2015, result:'nom', icon:'fas fa-star' }
];

function renderAwards() {
  const grid = document.getElementById('awardsGrid');
  if (!grid) return;
  const wins = awards.filter(a => a.result === 'won').length;
  const noms = awards.filter(a => a.result === 'nom').length;
  grid.innerHTML = awards.map((a, i) => `
    <div class="award-card fade-in ${a.result === 'won' ? 'award-won' : 'award-nom'}" style="transition-delay:${i * 0.05}s">
      <div class="award-icon"><i class="${a.icon}"></i></div>
      <div class="award-name">${a.award}</div>
      <div class="award-cat">${a.category}</div>
      <div class="award-film">${a.film} <span>•</span> <span class="award-year" data-target="${a.year}">0</span></div>
      <span class="award-result">${a.result === 'won' ? 'Won' : 'Nominated'}</span>
      ${a.note ? `<div class="award-note">${a.note}</div>` : ''}
    </div>
  `).join('') + `
    <div class="award-summary fade-in">
      <div><strong>${wins}</strong><span>Wins &amp; honours</span></div>
      <div><strong>${noms}</strong><span>Nominations</span></div>
    </div>
  `;
  document.querySelectorAll('#awardsGrid .fade-in').forEach(el => observer.observe(el));
}
