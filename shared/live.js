// Real calendar: one card unlocks each morning (local time). ?day=N previews as if N cards were unlocked.
(function(){
  const D = window.DOORS, key = 'adv:japan2027', q = new URLSearchParams(location.search);
  const today = new Date(); today.setHours(0,0,0,0);
  const at = s => new Date(s + 'T00:00');
  let day = q.has('day') ? +q.get('day') : D.filter(d => at(d.unlock) <= today).length; // cards unlocked so far (0..18)
  const opened = new Set(JSON.parse(localStorage.getItem(key) || '[]'));
  const fmt = s => at(s).toLocaleDateString('en-US', {month:'short', day:'numeric'});
  window.ADV = {
    day, fmt,
    isOpen: n => n < day || opened.has(n),
    open(n){ if(n > day) return false; opened.add(n); localStorage.setItem(key, JSON.stringify([...opened])); return true },
    on(){},
    daysLeft: () => Math.max(0, Math.round((at('2027-03-24') - (q.has('day') ? at(D[Math.max(day,1)-1].unlock) : today)) / 864e5))
  };
})();
