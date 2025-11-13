// Selectam butoanele din dropdown-ul cu orase

const bucharestButton= document.querySelector('.dropdown-item.bucharest');

const timisoaraButton= document.querySelector('.dropdown-item.timisoara');

const oradeaButton=document.querySelector('.dropdown-item.oradea');
const aradButton=document.querySelector('.dropdown-item.arad');
const sibiuButton= document.querySelector('.dropdown-item.sibiu');



// Definim o functie care sa ne schimbe orasul curent afisat pe ecran

function updateCurrentCityName(city){
    // Selectam tag-ul de html unde o sa updatam orasul curent
    const currentCity= document.querySelector('.current-city');
    currentCity.innerHTML=`${city}.`;
}


function updateWeather(city){
    // Salvam in local storage  optiunea aleasa
    localStorage.setItem('city', city);

    // Afisam vremea curenta
    displayCurrentWeather(city);
    // Apelam functia care ne schimba orasul curent de pe ecran
    updateCurrentCityName(city);
    // Reafisam si prognoza pentru urmaotarele 5 zile
    displayWeatherForecast(city);
}

// Adaugam event listener pentru butoane

bucharestButton.addEventListener('click', function(){
  updateWeather('București')
}) ;

timisoaraButton.addEventListener('click', function(){
   updateWeather('Timișoara');
});

oradeaButton.addEventListener('click', function(){
    updateWeather('Oradea');
});

aradButton.addEventListener('click', function(){
    updateWeather('Arad');
});
sibiuButton.addEventListener('click',function(){
    updateWeather('Sibiu');
});