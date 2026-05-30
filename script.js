<!-- ✅ Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-KVF759RV16"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'G-KVF759RV16');
</script>
<!-- ✅ End Google Analytics -->

<script>
document.addEventListener('DOMContentLoaded', function() {
  // Set current year
  const yearEl = document.getElementById('year');
  if(yearEl) yearEl.innerText = new Date().getFullYear();

  // Handle all subscribe & feedback forms
  document.querySelectorAll('#subscribe-form, #feedback-form').forEach(function(form){
    form.addEventListener('submit', function(e){
      e.preventDefault();
      alert('Feedback/Subscription successfully submitted!');
      form.reset(); // Reset the form
    });
  });

  // Cookies notice handling
  const cookiesNotice = document.getElementById('cookies-notice');
  const acceptBtn = document.getElementById('accept-cookies');
  if(cookiesNotice && acceptBtn){
    // Check if already accepted
    if(localStorage.getItem('cookiesAccepted') === 'true'){
      cookiesNotice.style.display = 'none';
    }

    acceptBtn.addEventListener('click', function(){
      localStorage.setItem('cookiesAccepted','true');
      cookiesNotice.style.display = 'none';
    });
  }

  // Search box handling
  const searchBox = document.querySelector('.search-box input');
  if(searchBox){
    searchBox.addEventListener('keypress', function(e){
      if(e.key === 'Enter'){
        const query = searchBox.value.trim().toLowerCase();
        if(!query) return;
        const searchMap = {
          "home": "index.html",
          "overview": "index.html",
          "history": "history.html",
          "journey": "journey.html",
          "latest tech": "latest.html",
          "latest": "latest.html",
          "applications": "applications.html",
          "ethics": "ethics.html",
          "future": "future.html",
          "faq": "index.html#faq",
          "privacy": "privacy.html"
	  "about us": "about.html"
	  "contact info": "contact.html"
        };
        const page = searchMap[query];
        if(page) window.location.href = page;
        else alert("Sorry, no page found for '" + query + "'");
      }
    });
  }
});
function searchPage() {
let input = document.getElementById("searchBox").value.toLowerCase();

if(input.includes("about")) {
window.location.href = "about.html";
}
else if(input.includes("contact")) {
window.location.href = "contact.html";
}
else if(input.includes("history")) {
window.location.href = "history.html";
}
else if(input.includes("future")) {
window.location.href = "future.html";
}
else {
alert("Page not found");
}
}
</script>
