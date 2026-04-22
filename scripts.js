import { countries_data } from "./data/countries_data.js";

const startBtn = document.getElementById("startBtn");
const anyBtn = document.getElementById("anyBtn");
const sortBtn = document.getElementById("sortBtn");
const searchInput = document.getElementById("searchInput");
const countriesList = document.getElementById("countriesList");
const totalCountElement = document.getElementById("totalCount");

let countries = [...countries_data]; // Copy of data for manipulation

let searchMode = "start"; // 'start' veya 'any'
let isAscending = true; // Sıralama yönü

// Function to display countries
function displayCountries(list) {
  countriesList.innerHTML = "";

  // Sayacı güncelle
  totalCountElement.textContent = list.length;

  list.forEach((country) => {
    const div = document.createElement("div");
    div.classList.add("country-item"); // CSS'teki sınıfı ekledik
    div.textContent = country.name.toUpperCase();
    countriesList.appendChild(div);
  });
}

function filterCountries() {
  const query = searchInput.value.toLowerCase();

  let filtered = countries_data.filter((country) => {
    const name = country.name.toLowerCase();
    if (searchMode === "start") {
      return name.startsWith(query); // Kelime ile başlayanlar
    } else {
      return name.includes(query); // İçinde herhangi bir yerde geçenler
    }
  });

  // Sıralama durumuna göre listeyi düzenle
  filtered.sort((a, b) => {
    return isAscending
      ? a.name.localeCompare(b.name)
      : b.name.localeCompare(a.name);
  });

  displayCountries(filtered);
}

// Arama Kutusu
searchInput.addEventListener("input", filterCountries);

// Başlangıç Kelimesi Butonu
startBtn.addEventListener("click", () => {
  searchMode = "start";
  startBtn.classList.add("active");
  anyBtn.classList.remove("active");
  filterCountries();
});

// Herhangi Bir Yer Butonu
anyBtn.addEventListener("click", () => {
  searchMode = "any";
  anyBtn.classList.add("active");
  startBtn.classList.remove("active");
  filterCountries();
});

// Sıralama Butonu (A-Z / Z-A Değiştirici)
sortBtn.addEventListener("click", () => {
  isAscending = !isAscending; // Yönü tersine çevir
  sortBtn.textContent = isAscending ? "SORT (A-Z)" : "SORT (Z-A)";
  filterCountries();
});

// İlk açılışta tüm ülkeleri göster
displayCountries(countries_data);
