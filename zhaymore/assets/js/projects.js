async function loadProjects(){

  const { data, error } = await supabase
    .from("projects")
    .select("*");

  if(error){
    console.log(error);
    return;
  }

  const container = document.getElementById("projects-container");

  data.forEach(project => {

    container.innerHTML += `
      <div class="project-card">

        <img src="${project.image_url}">

        <h3>${project.title}</h3>

        <p>${project.description}</p>

        <p>${project.location}</p>

      </div>
    `;

  });

}

loadProjects();