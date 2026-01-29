//data
let selectCountry = null;
let selectCapital = null;
let selectYear = 2026;
let intervalId;
let CounteriesExtraSelected = null;
// 1- load api data
//1-1-load Counteries
let counteries = [];
let counteriesExtra = [];
async function fetchCounteriesBasics() {
  let response = await fetch(
    "https://restcountries.com/v3.1/all?fields=cca2,name,capital,population,area,region,subregion,timezones,flags,currencies",
  );
  counteries = await response.json();

  // console.log(counteries);
  displayCounteriesDropDown(counteries);
}
async function fetchCounteriesExtra() {
  let response = await fetch(
    "https://restcountries.com/v3.1/all?fields=cca2,languages,currencies,idd,car,startOfWeek,borders,maps",
  );
  counteriesExtra = await response.json();

  // console.log(counteries);
}
const desitnation = document.querySelector(".selected-destination");
const dashboard = document.querySelector(".country-info-section");
desitnation.style.display = "none";
dashboard.style.display = "none";
const hoildayCardsBody = document.querySelector(".holidays-content");
hoildayCardsBody.style.display = "none";
const eventCardBody = document.querySelector("#events-content");
eventCardBody.style.display = "none";
fetchCounteriesBasics();
fetchCounteriesExtra();
//2- dashboard functionality phase
// display counteries in dropdown

function displayCounteriesDropDown(counteriesList) {
  let countryDropDown = document.getElementById("global-country");
  // console.log(countryDropDown);
  //remove egypt selection
  countryDropDown.innerHTML = `<option value="">Select Country</option>`;

  // add countries to drop down
  for (let i = 0; i < counteriesList.length; i++) {
    let countryOption = document.createElement("option");
    countryOption.value = counteriesList[i].cca2;
    // console.log(countryOption)
    countryOption.innerHTML = `<span>${counteriesList[i].name.common}</span> <span>${counteriesList[i].cca2}</span>`;
    // console.log(countryOption)
    countryDropDown.appendChild(countryOption);
  }
}

// function countrySelect() {
//   let countryDropDown = document.getElementById("global-country");
//   countryDropDown.addEventListener("change",()=>{
//   selectCountry = countryDropDown.value;

//   })
//   console.log(selectCountry);
//   if (selectCountry !== null) {
//     let data = null;
//     for (let i = 0; i < counteries.length; i++) {
//       if (selectCountry === counteries[i].cca2) {
//         data = counteries[i];
//         selectCapital = counteries[i].capital[0];
//         break;
//       }
//     }
//     for (let i = 0; i < counteriesExtra.length; i++) {
//       if (selectCountry === counteriesExtra[i].cca2) {
//         CounteriesExtraSelected = counteriesExtra[i];
//         break;
//       }
//     }
//     // console.log(data);
//     console.log(CounteriesExtraSelected);
//     displayFullInfo(data);
//     localStorage.setItem("SelectedCountry", JSON.stringify(data));
//     localStorage.setItem(
//       "ExtraSelectedCountry",
//       JSON.stringify(CounteriesExtraSelected),
//     );
//     localStorage.setItem("SelectedCapital", selectCapital);
//     displayCityDropDown(selectCapital);
//     displayCountryInDestinationBox(data, CounteriesExtraSelected);
//     DisplayCountryExtraInfo(data, CounteriesExtraSelected);
//   }
// }
function updateMapHref(countryExtra) {
  let map = document.querySelector(".dashboard-country-actions .btn-map-link");
  map.href = countryExtra.maps.googleMaps;
}
function DisplayCountryExtraInfo(country, countryExtra) {
  let details = document.querySelectorAll(
    ".dashboard-country-extras .dashboard-country-extra .extra-tags ",
  );
  details[0].textContent = "";
  const curriences = Object.values(countryExtra.currencies);
  for (const currency of curriences) {
    details[0].innerHTML += `<span class="extra-tag">${currency.name} (${currency.symbol})</span>`;
  }
  details[1].textContent = "";
  const languages = Object.values(countryExtra.languages);
  for (const language of languages) {
    details[1].innerHTML += `<span class="extra-tag">${language}</span>`;
  }
  details[2].textContent = "";
  for (var i = 0; i < countryExtra.borders.length; i++) {
    details[2].innerHTML += `<span class="extra-tag border-tag">${countryExtra.borders[i]}</span>`;
  }
  console.log(countryExtra.borders);
}

function displayCountryInDestinationBox(country, countryExtra) {
  console.log(countryExtra);
  let flag = document.getElementById("selected-country-flag");
  flag.src = country.flags.png;

  let name = document.getElementById("selected-country-name");
  name.innerHTML = country.name.common;
  let capital = document.getElementById("selected-city-name");
  capital.innerHTML = `• ${country.capital[0]}`;

  let details = document.querySelectorAll(".dashboard-country-grid .value");
  console.log(details);
  details[0].textContent = country.capital[0];
  details[1].textContent = country.population;
  details[2].textContent = country.area;
  details[3].textContent = country.region;
  details[4].textContent = `${countryExtra.idd.root}${countryExtra.idd.suffixes}`;
  details[5].textContent = countryExtra.car.side;
  details[6].textContent = countryExtra.startOfWeek;
  updateMapHref(countryExtra);
}

function displayFullInfo(country) {
  let box = document.getElementById("dashboard-country-info");
  let flag = box.querySelector(".dashboard-country-flag");
  flag.src = country.flags.png;

  let name = box.querySelector(".dashboard-country-title h3");
  name.innerHTML = country.name.common;
  let officialName = box.querySelector(
    ".dashboard-country-title .official-name",
  );
  officialName.innerHTML = country.name.official;
  let region = box.querySelector(".dashboard-country-title .region");
  region.innerHTML = `<i class="fa-solid fa-location-dot"></i> ${country.region} • ${country.subregion}`;
  let timeZone = box.querySelector(".dashboard-local-time .local-time-zone");
  let clock = box.querySelector(".dashboard-local-time .local-time-value");
  timeZone.textContent = country.timezones[0];
  getTimeOfCountry(country.timezones[0], clock);
}

function getTimeOfCountry(timezone, clock) {
  if (timezone === "UTC") {
    updateTimeZone(0);
  } else {
    //UTC+09:00
    const splitTime = timezone.split(":");
    console.log(splitTime);
    const minutes = Number(splitTime[1]); //00
    const signNumber = splitTime[0].includes("-") ? -1 : 1;
    // console.log(signNumber);

    const hours = Number(splitTime[0].slice(4, 6));
    console.log(hours);
    const totalMinutes = signNumber * (hours * 60 + minutes);
    console.log(totalMinutes);
    clearInterval(intervalId);
    clock.textContent = updateTimeZone(totalMinutes);
    intervalId = setInterval(
      () => (clock.textContent = updateTimeZone(totalMinutes)),
      1000,
    );
  }
}
function updateTimeZone(totalMinutes) {
  let timeNow = new Date();
  let UTC = timeNow.getTime() + timeNow.getTimezoneOffset() * 60000;
  let finialTime = new Date(UTC + totalMinutes * 60000);
  return finialTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });
}

let exploreCountry = document.getElementById("global-search-btn");
exploreCountry.addEventListener("click", () => {
  let countryDropDown = document.getElementById("global-country");
  selectCountry = countryDropDown.value;

  // console.log(selectCountry);
  if (selectCountry !== null) {
    let data = null;
    for (let i = 0; i < counteries.length; i++) {
      if (selectCountry === counteries[i].cca2) {
        data = counteries[i];
        selectCapital = counteries[i].capital[0];
        break;
      }
    }
    for (let i = 0; i < counteriesExtra.length; i++) {
      if (selectCountry === counteriesExtra[i].cca2) {
        CounteriesExtraSelected = counteriesExtra[i];
        break;
      }
    }
    const desitnation = document.querySelector(".selected-destination");
    const dashboard = document.querySelector(".country-info-section");
    desitnation.style.display = "flex";
    dashboard.style.display = "block";
    // console.log(data);
    console.log(CounteriesExtraSelected);
    displayFullInfo(data);
    localStorage.setItem("SelectedCountry", JSON.stringify(data));
    localStorage.setItem(
      "ExtraSelectedCountry",
      JSON.stringify(CounteriesExtraSelected),
    );
    localStorage.setItem("SelectedCapital", selectCapital);
    let cityDropDown = document.getElementById("global-city");
    //remove egypt selection
    cityDropDown.innerHTML = `<option value="${selectCapital}">${selectCapital}</option>`;
    displayCountryInDestinationBox(data, CounteriesExtraSelected);
    DisplayCountryExtraInfo(data, CounteriesExtraSelected);
    fetchHoildays(data.cca2);
    fetchEvents(selectCapital, data.cca2);
  }
});

const crossbtn = document.querySelector(".clear-selection-btn");
crossbtn.addEventListener("click", () => {
  const desitnation = document.querySelector(".selected-destination");
  const dashboard = document.querySelector(".country-info-section");
  desitnation.style.display = "none";
  dashboard.style.display = "none";
});

const navitems = document.querySelectorAll(".nav-item");

navitems.forEach((item) => {
  item.addEventListener("click", () => {
    const allViews = document.querySelectorAll(".view");
    console.log(item);
    allViews.forEach((view) => {
      view.style.display = "none";
    });
    navitems.forEach((item) => item.classList.remove("active"));

    const active = item.getAttribute("data-view");
    document.getElementById(active + `-view`).style.display = "flex";
    document.getElementById(active + `-view`).style.flexDirection = "column";
    item.classList.add("active");
  });
});

//2-Hoildays
let hoildays = [];
async function fetchHoildays(selectedCountry) {
  let response = await fetch(
    `https://date.nager.at/api/v3/PublicHolidays/${selectYear}/${selectedCountry}`,
  );
  if (selectCountry !== "") {
    hoildays = await response.json();
    console.log(hoildays);
    displayHoildaysCountry(hoildays);
  } else {
    console.log("selected country is empty");
  }
}

function displayHoildaysCountry(hoildays) {
  let box = document.querySelector(".view-header-selection");
  box.style.display = "flex";
  let flag = box.querySelector(".selection-flag");
  const country = JSON.parse(localStorage.getItem("SelectedCountry"));
  flag.src = country.flags.png;
  let year = box.querySelector(".selection-year");
  year.textContent = selectYear;
  let name = box.querySelector("span");
  name.textContent = country.name.common;
  displayHoildaysCards(hoildays);
}

function displayHoildaysCards(hoildays) {
  let box = document.querySelector(".holidays-content");
  box.style.display = "grid";
  let favoriteHolidays =
    JSON.parse(localStorage.getItem("FavoriteHolidays")) || [];
  for (let i = 0; i < hoildays.length; i++) {
    let hoildayCard = document.querySelector(".holiday-card");
    hoildayCard.innerHTML = ` 
                  <div class="holiday-card-header">
             
  <div class="holiday-date-box"><span class="day">${new Date(hoildays[i].date).getDate()}</span><span class="month">${new Date(hoildays[i].date).toLocaleString("en-US", { month: "short" })}</span></div>
  <button class="holiday-action-btn"><i class="fa-regular fa-heart"></i></button>
</div>
<h3>${hoildays[i].name}</h3>
<p class="holiday-name">${hoildays[i].localName}</p>
<div class="holiday-card-footer">
  <span class="holiday-day-badge"><i class="fa-regular fa-calendar"></i> ${new Date(hoildays[i].date).toLocaleString("en-US", { weekday: "long" })}</span>
  <span class="holiday-type-badge">${hoildays[i].types[0]}</span>
`;
    box.append(hoildayCard);
    hoildayCard
      .querySelector(".holiday-action-btn")
      .addEventListener("click", () => {
        const exists = favoriteHolidays.some(
          (hoilday) => hoilday.date === hoildays[i].date,
        );
        if (!exists) {
          favoriteHolidays.push(hoildays[i]);
          localStorage.setItem(
            "FavoriteHolidays",
            JSON.stringify(favoriteHolidays),
          );
        }
      });
  }
}

//events

let events = [];

async function fetchEvents(selectedCity, selectedCountry) {

    let response = await fetch(
      `https://app.ticketmaster.com/discovery/v2/events.json?apikey=izxptXB0W7SQQyjGDUw7M72fA9YxhzuF&city=${selectedCity}&countryCode=${selectedCountry}&size=20`,
    );

    let data = await response.json();
      events = data._embedded.events;
      console.log(events);
      displayEventsCountry(events, selectedCity, selectedCountry);
    
  
}
function displayEventsCountry(events, selectedCity, selectedCountry) {
  let box = document.querySelector(".view-header-selection");
  box.style.display = "flex";
  let flag = box.querySelector(".selection-flag");
  const country = JSON.parse(localStorage.getItem("selectedCountry"));
  flag.src = country.flags.png;
  let city = box.querySelector(".selection-city");
  city.textContent = selectedCity;
  let name = box.querySelector("span");
  name.textContent = country.name.common;
  displayEventsCards(events);
}

function displayEventsCards(events) {
  let box = document.querySelector("#events-content");
  box.style.display = "grid";
  let favouritesEvents =
    JSON.parse(localStorage.getItem("favouritesEvents")) || [];
  for (let i = 0; i < events.length; i++) {
    let eventCard = document.querySelector(".event-card");
    eventCard.innerHTML = ` 
                            <div class="event-card">
              <div class="event-card-image">
                <img src="${events[i].images.url}" alt="${events[i].name}">
                <span class="event-card-category">${events[i].classification.name}</span>
                <button class="event-card-save"><i class="fa-regular fa-heart"></i></button>
              </div>
              <div class="event-card-body">
                <h3>${events[i].name}</h3>
                <div class="event-card-info">
                  <div><i class="fa-regular fa-calendar"></i>${events[i].dates.start.localDate} at ${events[i].dates.start.localTime}  </div>
                  <div><i class="fa-solid fa-location-dot"></i>${events[i]._embedded.venues[0].name}, ${events[i]._embedded.venues[0].city.name}</div>
                </div>
                <div class="event-card-footer">
                  <button class="btn-event"><i class="fa-regular fa-heart"></i> Save</button>
                  <a href="#" class="btn-buy-ticket"><i class="fa-solid fa-ticket"></i> Buy Tickets</a>
                </div>
              </div>
            </div>
`;
    box.append(eventCard);
    eventCard
      .querySelector(".event-card-save")
      .addEventListener("click", () => {
        const exists = favouritesEvents.some(
          (event) => event.id === events[i].id,
        );
        if (!exists) {
          favoriteHolidays.push(events[i]);
          localStorage.setItem(
            "favouritesEvents",
            JSON.stringify(favouritesEvents),
          );
        }
      });
  }
}
