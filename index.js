// Ne selectam tag-ul de html care contine orasul curent si impreuna cu cheia din local storage o sa setam ce folosim:
    const currentCityTag= document.querySelector('.current-city');
    let currentCityFromLocalStorage= localStorage.getItem('city');

    // Daca nu avem un oras salvat in local storage atunci salvam ca default Bucuresti
    if (!currentCityFromLocalStorage){
        localStorage.setItem('city','București');
        currentCityFromLocalStorage='București';
    }

    // Actualizam pe ecran numele orasului
    currentCityTag.innerHTML= currentCityFromLocalStorage;
    
// Afisam vremea curenta pentru Bucuresti

displayCurrentWeather(currentCityFromLocalStorage);

// Afisam prognoza pentru urmatoarele 5 zile

displayWeatherForecast(currentCityFromLocalStorage);

let h =window.innerHeight;
const scrollToTopButton= document.querySelector('.scroll-to-top');
           
           
            scrollToTopButton.addEventListener('click', function(){
                
                window.scrollTo({
                    top:0,
                    behavior:'smooth'
                });
            })
           
            document.addEventListener('scroll', function(){
               
               
                if (window.scrollY> h/2){
                    scrollToTopButton.style.visibility='visible';
                } else{
                    scrollToTopButton.style.visibility='hidden';
                }
            })