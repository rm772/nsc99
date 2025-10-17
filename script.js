<script>
/* ===========================
   Original code preserved + enhancements
   - I DID NOT DELETE ANY ORIGINAL CONTENT
   - I ADDED new features below using unique ids and safe patterns
   =========================== */

/* ===== LOGIN LOGIC ===== */
function login() {
  const username = document.getElementById('username').value.trim();
  if (!username) return alert("Enter your name!");
  localStorage.setItem("user", username);
  document.getElementById("userDisplay").innerText = username;
  document.getElementById("loginSection").classList.add("hidden");
  document.getElementById("navbar").classList.remove("hidden");
  showSection('dashboard');
}
function logout() {
  localStorage.removeItem("user");
  location.reload();
}
window.onload = function() {
  // Dark mode persistence
  if (localStorage.getItem('nsportal_dark') === '1') {
    document.body.classList.add('dark');
    document.getElementById('darkToggleInput').checked = true;
  }

  // original login restore
  const user = localStorage.getItem("user");
  if (user) {
    document.getElementById("userDisplay").innerText = user;
    document.getElementById("loginSection").classList.add("hidden");
    document.getElementById("navbar").classList.remove("hidden");
    showSection('dashboard');
  }

  // initialize subjects (original APS inputs)
  initAPSInputs();

  // populate universities & tvets lists (preserve original items)
  populateInstitutions();

  // populate subject planner checkboxes
  populateSubjectPlanner();

  // Load forum
  renderForum();

  // Setup global search handler
  document.getElementById('globalSearch').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    if(!q) return;
    showSection('institutions');
    document.getElementById('uniSearch').value = q;
    liveUniSearch();
    // also search courses and bursaries (course finder)
    document.getElementById('interestSelect').value = "";
    showCourses();
    // filter course list by query
    filterCourseList(q);
  });

  // local listeners
  document.getElementById('uniSearch').addEventListener('input', liveUniSearch);
  document.getElementById('provinceFilter').addEventListener('change', liveUniSearch);

  // blog read more toggles already handled by toggleReadMore
};

/* ===== SECTION SWITCHING ===== */
function showSection(id) {
  const sections = document.querySelectorAll('.container > section, .container > div[id^="loginSection"]');
  // hide all main sections that are direct children (preserve other divs)
  const all = document.querySelectorAll('.container > *');
  all.forEach(s => {
    if(s.tagName.toLowerCase()==='section' || s.id==='loginSection') {
      s.classList.add('hidden');
      s.classList.remove('show');
    }
  });
  const el = document.getElementById(id);
  if(el) {
    el.classList.remove('hidden');
    // add show for animation
    setTimeout(()=> el.classList.add('show'), 15);
  }
  // nav active state
  document.querySelectorAll('nav button').forEach(b => b.classList.remove('active'));
  const navBtn = Array.from(document.querySelectorAll('nav button')).find(b => b.getAttribute('onclick') && b.getAttribute('onclick').includes(`'${id}'`));
  if(navBtn) navBtn.classList.add('active');
}
