const apiKey = "VCMIsBXzwutjgqe4CKUbSYXAOqKLmntTD4af7ZyM";
const apodTitle = document.getElementById("apodTitle");
const apodImage = document.getElementById("apodImg");
const apodVideo = document.getElementById("apodVideo");
const apodExplanation = document.getElementById("apodExplanation");
const apodDate = document.getElementById("apodDate");
const apodCopyright = document.getElementById("apodCopyright");
const datePick = document.getElementById("datePick");
const todayBtn = document.getElementById("todayBtn");
const fetchBtn = document.getElementById("fetchBtn");
const bookmarkBtn = document.getElementById("bookmarkBtn");
const favoritesContainer = document.getElementById("favoritesContainer");

function getTodayDate()
{
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

async function fetchAPOD(date) 
{
  const url = `https://api.nasa.gov/planetary/apod?api_key=${apiKey}&date=${date}`;

  apodTitle.textContent = "Loading...";
  apodExplanation.textContent = "";
  apodImage.style.display = "none";
  apodVideo.style.display = "none";
  
  try
  {
    const res = await fetch(url);
    if (!res.ok) throw new Error("API request failed");

    const data = await res.json();

    apodTitle.textContent = data.title || "No title";
    apodExplanation.textContent = data.explanation || "No explanation";
    apodDate.textContent = data.date || "Unknown date";
    apodCopyright.textContent = data.copyright || "Public Domain";

    if (data.media_type === "image")
    {
      apodImage.src = data.url;
      apodImage.alt = data.title || "NASA Astronomy Picture";
      apodImage.style.display = "block";
      apodVideo.style.display = "none";
    }
    else if (data.media_type === "video")
    {
      apodVideo.src = data.url;
      apodVideo.style.display = "block";
      apodImage.style.display = "none";
    }

    bookmarkBtn.onclick = () => saveFavorite(data);
  }
  catch (error)
  {
    apodTitle.textContent = "Error loading APOD";
  }
}

function saveFavorite(apodData)
{
  let favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  if (!favorites.find(item => item.date === apodData.date))
  {
    favorites.push({title: apodData.title,url: apodData.url,date: apodData.date,media_type: apodData.media_type});
    localStorage.setItem("favorites", JSON.stringify(favorites));
    displayFavorites();
  }
}

function displayFavorites()
{
  favoritesContainer.innerHTML = "";
  const favorites = JSON.parse(localStorage.getItem("favorites")) || [];
  favorites.forEach(item =>{
    if (item.media_type === "image")
    {
      const img = document.createElement("img");
      img.src = item.url;
      img.title = item.title;
      img.onclick = () => fetchAPOD(item.date);favoritesContainer.appendChild(img);
    }});
}

fetchBtn.addEventListener("click", () => {const selectedDate = datePick.value || getTodayDate();fetchAPOD(selectedDate);});

todayBtn.addEventListener("click", () => {datePick.value = getTodayDate();fetchAPOD(getTodayDate());});

datePick.value = getTodayDate();
fetchAPOD(getTodayDate());
displayFavorites();

fetchBtn.addEventListener("click", () => {const selectedDate = datePick.value || getTodayDate();fetchAPOD(selectedDate);});

todayBtn.addEventListener("click", () => {datePick.value = getTodayDate();fetchAPOD(getTodayDate());});

datePick.value = getTodayDate();
fetchAPOD(getTodayDate());
displayFavorites();
