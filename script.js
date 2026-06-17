function loadSection(id, file) {
  fetch(file)
    .then(res => res.text())
    .then(data => {
      document.getElementById(id).innerHTML = data;
    });
}

loadSection("home", "sections/home.html");
loadSection("about", "sections/about.html");
loadSection("projects", "sections/projects.html");
loadSection("sertifikat", "sections/sertifikat.html");
loadSection("contact", "sections/contact.html");