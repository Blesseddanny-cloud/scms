async function loadCourses() {
  const q = new URLSearchParams(window.location.search).get('q') || '';
  const res = await fetch('/api/courses?q=' + encodeURIComponent(q));
  const courses = await res.json();
  const container = document.getElementById('course-list');
  if (!container) return;
  container.innerHTML = '';
  if (courses.length === 0) {
    container.innerHTML = '<div class="col-span-full text-center py-8 text-gray-400">No courses found</div>';
    return;
  }
  courses.forEach(c => {
    const levelColors = { beginner: 'bg-green-500', intermediate: 'bg-yellow-500', advanced: 'bg-red-500' };
    const card = document.createElement('div');
    card.className = 'bg-gradient-to-br from-slate-800 to-slate-700 p-6 rounded-xl shadow-lg hover:shadow-2xl hover:scale-105 transition-all duration-300 border border-slate-600 cursor-pointer group';
    card.innerHTML = `
      <div class="flex justify-between items-start mb-3">
        <h3 class="font-bold text-lg group-hover:text-blue-400 transition">${c.title}</h3>
        <span class="${levelColors[c.level] || 'bg-blue-500'} text-white text-xs px-2 py-1 rounded-full">${c.level}</span>
      </div>
      <p class="text-sm text-gray-300 mb-4 line-clamp-2">${c.description || 'No description'}</p>
      <div class="flex justify-between items-center text-xs text-gray-400">
        <span class="bg-slate-700 px-2 py-1 rounded">${c.category || 'General'}</span>
        <span>📚 ${c.materials?.length || 0} materials</span>
      </div>
    `;
    container.appendChild(card);
  });
}

window.addEventListener('DOMContentLoaded', () => {
  loadCourses();
});
