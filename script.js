document.getElementById("loadUser").addEventListener("click", getUserData);

function getUserData() {
  fetch("https://randomuser.me/api")
    .then((response) => response.json())
    .then((data) => {
      const user = data.results[0];

      const picture = user.picture.large;
      const cell = user.cell;
      const country = user.location.country;
      const email = user.email;
      const lat = user.location.coordinates.latitude;
      const lon = user.location.coordinates.longitude;

      const userDiv = document.getElementById("user");
      userDiv.innerHTML = `
                <img src="${picture}" alt="photo"><br>
                <div><b>Cell:</b> ${cell}</div>
                <div><b>Country:</b> ${country}</div>
                <div><b>Email:</b> ${email}</div>
                <div><b>Coordinates:</b> ${lat}, ${lon}</div>
            `;
      userDiv.classList.remove("hidden"); 
    })
    .catch((err) => {
      alert("Помилка завантаження даних");
      console.error(err);
    });
}
