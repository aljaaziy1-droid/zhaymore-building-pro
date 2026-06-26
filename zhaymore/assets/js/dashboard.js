const projectForm = document.getElementById("project-form");

projectForm.addEventListener("submit", async(e)=>{
e.preventDefault();

await supabase
.from("projects")
.insert({
title: document.getElementById("project-title").value,
location: document.getElementById("project-location").value,
image_url: document.getElementById("project-image").value,
description: document.getElementById("project-description").value
});

alert("Project added");
});


const serviceForm = document.getElementById("service-form");

serviceForm.addEventListener("submit", async(e)=>{
e.preventDefault();

await supabase
.from("services")
.insert({
name: document.getElementById("service-name").value,
image_url: document.getElementById("service-image").value,
description: document.getElementById("service-description").value
});

alert("Service added");
});