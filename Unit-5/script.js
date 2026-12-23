function addElement(parent, tag, text) {
  const element = document.createElement(tag);
  element.textContent = text;
  parent.appendChild(element);
  return element;
}

// Load details from student.json; the HTML text stays if loading fails
fetch("student.json")
  .then(response => response.json())
  .then(data => {
    document.getElementById("name").textContent = data.name;
    document.getElementById("aboutText").textContent = data.about;

    const education = document.getElementById("eduList");
    education.textContent = "";
    data.education.forEach(item => {
      const card = addElement(education, "article", "");
      addElement(card, "h3", item.title);
      addElement(card, "p", item.place);
    });

    const skills = document.getElementById("skillList");
    skills.textContent = "";
    data.skills.forEach(skill => addElement(skills, "li", skill));
  })
  .catch(error => console.log("Could not load student.json:", error));
