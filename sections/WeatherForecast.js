// Declaram functia pentru afisarea vremii pe urmatoarele 5 zile- apelul functiei se va face in alte fisiere
function displayWeatherForecast(city){
    // Generam link-ul catre open Weather catre care o sa facem call-ul

    const forecastEndPoint= getForecastEndpoint(city);

    // Inainte de a face cererea catre server si sa afisam  noile informatii, selectam tag-ul de HTML pentru afisarea prognozei si stergem orice ar fi inauntru
    let weatherForecastContainer=document.querySelector('.weather-forecast');
    weatherForecastContainer.innerHTML='';


    // facem call-ul catre endpoint (fetch)

    fetch(forecastEndPoint)
        .then (response => response.json())
        .then((data)=>{
            // Din datele venite de la server ne intereseaza doar lista
            const {list}=data;

            // Ne definim un obiect in care sa grupam predictiile venite de la server pe zile
            const daysMap={};
            // Iteram prin predictiile venite de la server(list);
            list.forEach((element)=> {
                // Extragem data predictiei pentru a putea face gruparea pe zile
                const {dt}= element;
                // Folosind utilitarul creat de nou parsa ziua curenta
                const day= getDayOfTheWeek(dt);
                // Facem o verificare si daca avem ziua saptamanii in obiect - ii adaugam o noua predictie

                if(daysMap[day]){
                    daysMap[day].push(element);
                }else{
                    // Altfel- daca nu exista atunci o adaugam in obiect impreuna cu predictia
                    daysMap[day]=[element];
                }
            });

            //   Parcurgem cu for...in continutul obiectului daysMap- cheile din obiect sunt zilele saptamanii pentru care avem predictii
            for (key in daysMap){
                // Afisam ziua curenta pe ecran
                weatherForecastContainer.innerHTML+= `
                <h3 class="text-primary">${key}</h3>`

                // Pentru fiecare zi a saptamanii extragem predictiile asociate si iteram prin ele
                const days = daysMap[key];
                days.forEach((element)=>{
                    // Extragem datele de interes
                    const { dt, main, weather}=element;

                    // Incepem sa parsam datele cu ajutorul functiilor utilitare create deja de noi
                    const hour = getHour(dt);
                    // rotunjim temperaturile
                    const temperature=Math.round(main.temp);
                    const realFeel=Math.round(main['feels_like']);
                    // Pentru a obtine descrierea trebuie sa avem grija ca weather este un array cu un singur element
                    const weatherDescription =weather[0].description;
                    // Parsam iconita
                    const weatherIcon=getWeatherIcon(weather[0].icon);

                    // Afisam datele pe ecran
                    weatherForecastContainer.innerHTML+=`
                        <div class="weather-forecast-box d-flex w-100 justify-content-between align-items-center border rounded p-3 mb-3">
                            <div>${hour}</div>
                            <div><img src="${weatherIcon}" alt=""/></div>
                            <div class='fs-3'><strong>${temperature}°C</strong></div>
                            <div class="real-feel">Real feel: <strong>${realFeel}</strong></div>
                        </div>
                    `
                });
            }
        })

}