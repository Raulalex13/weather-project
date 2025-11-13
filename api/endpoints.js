const API_KEY ='4b240f7c37ad8032bbb91e15e772efd0';

// Aceste API-KEY-uri nu ar trebui stocate in repo si in format text deoarece nu este secure. API key-urile de preferat sa fie stocate pe un server insa fiindca API-ul de la Open Weather este gratuit momentan este ok sa il tinem aici.

// Definim endpoint-urile catre server: 

// Pentru Endpoint de vreme curenta trebuie sa inseram dinamic parametrul city - ne definim in functie un parametru

function getCurrentWeatherEndpoint(city){
    // API-ul de la Open Weather are nevoie de urmatorii querry params
    // city
    // lang-noi o sa trimitem ro
    // units - pentru metric sistem  (celsius)

    return `https://api.openweathermap.org/data/2.5/weather?q=${city}&lang=ro&units=metric&appid=${API_KEY}`;

}

function getForecastEndpoint(city){
    return `https://api.openweathermap.org/data/2.5/forecast?q=${city}&lang=ro&units=metric&appid=${API_KEY}`;
}