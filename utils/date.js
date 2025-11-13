// Ne definim 2 functii utilitare care o sa ne extraga dintr-o datain format utc ziua si ora

function getDayOfTheWeek(dateInUtcFormat) {
    // Pentru a putea creea o data  pornind de la o valoare in UTC, este nevoie sa o inmultim cu 1000
    const date = new Date(dateInUtcFormat * 1000);
    // Extragem ziua saptamanii sub forma de index
    const dayIndex = date.getDay();
    let day;

    // Pentru a mapa index-ul zilei cu zilele in romana o sa folosim un switch
    switch (dayIndex) {
        case 0:
            day = 'Duminica';
            break;

        case 1:
            day = 'Luni';
            break;

        case 2:
            day = 'Marti';
            break;

        case 3:
            day = 'Miercuri';
            break;
        case 4:
            day = 'Joi';
            break;
        case 5:
            day = 'Vineri';
            break;
        case 6:
            day = 'Sambata';
            break;
        default:
            // Aruncam o eroare daca indexul nu este valid
            throw new Error('Index-ul trebuie sa fie intre 0 si 6');

    }
    return day;
}

function getHour(dateInUtcFormat){
    const date = new Date(dateInUtcFormat*1000);
    // Extragem ora
    let hour =  date.getHours();
    // Daca ora are o valoare may mica de 10 ii adaugam un 0 
    if (hour<10){
        hour = `0${hour}`;
    }
    // Extragem minutele, daca valoarea e mai mica de 10, ii adaugam un 0;
    let minutes= date.getMinutes();
    if (minutes <10){
        minutes=`0${minutes}`;
    };
    
    return `${hour}:${minutes}`;
}