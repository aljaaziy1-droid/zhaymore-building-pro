const form = document.querySelector("form");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const { error } = await supabase
    .from("messages")
    .insert({
      name: document.getElementById("name").value,
      email: document.getElementById("email").value,
      phone: document.getElementById("phone").value,
      message: document.getElementById("message").value
    });

  if(error){
    alert("Message failed");
  } else {
    alert("Message sent successfully");
    form.reset();
  }
});