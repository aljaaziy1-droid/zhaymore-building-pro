async function loadServices(){

  const { data, error } = await supabase
    .from("services")
    .select("*");

  if(error){
    console.log(error);
    return;
  }

  const container = document.getElementById("services-container");

  data.forEach(service => {

    container.innerHTML += `
      <div class="service-card">

        <img src="${service.image_url}">

        <h3>${service.name}</h3>

        <p>${service.description}</p>

      </div>
    `;

  });

}

loadServices();