const weatherForm=document.querySelector(".weather");
const city=document.querySelector(".city");
const card=document.querySelector(".card");
const apikey="4c0da3560ead6dfd6901ff0b5b7116f8";

 weatherForm.addEventListener("submit", async event=>{
     event.preventDefault(); 
 
    const cities=city.value
    if(cities){
        try{
            const weatherdata=await getWeatherData(cities);
            displayWeatherInfo(weatherdata);
        }
         catch(error){
            console.error(error);
            displayError(error);
         }
    }
    else{
        displayError("plase enter a city");
    }

 });
 async function getWeatherData(city) {
const apiurl= ` https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apikey}`;
   const response=await fetch(apiurl);
   if(!response.ok){
    throw new Error("Could not fetch weather data");
   }

   return await response.json();
 }

 function displayWeatherInfo(data){

const {name:city,
        main:{temp,humidity},
        weather:[{description,id}]}=data;

    card.textContent="";
    card.style.display="flex";
    const citys=document.createElement("h1");
    const dis=document.createElement("p");
    const hum=document.createElement("p");
    const desc=document.createElement("p");
    const emoji=document.createElement("p");

   citys.textContent=city;
   dis.textContent=`${((temp-273.15)*(9/5)+32).toFixed(1)}deg F`;
   hum.textContent=`Humity:${humidity}`;
   desc.textContent=description;
   emoji.textContent=getWeatherEmoji(id);

   citys.classList.add("citys");
   dis.classList.add("dis");
   hum.classList.add("hum");
   desc.classList.add("desc");
   emoji.classList.add("emoji");

   card.appendChild(citys);
   card.appendChild(dis);
   card.appendChild(hum);
   card.appendChild(desc);
   card.appendChild(emoji); 
 }
 function getWeatherEmoji(weatherId){
    switch(true){
        case(weatherId>=200 && weatherId<300):
        return "⛈️";
         case(weatherId>=300 && weatherId<400):
        return "🌦️";
         case(weatherId>=500 && weatherId<600):
        return "🌧️";
         case(weatherId>=600 && weatherId<700):
        return "❄️";
         case(weatherId>=700 && weatherId<800):
        return "💨";
          case(weatherId===800):
        return "☀️";

         case(weatherId>=801 && weatherId<810):
        return "☁️";
        default:
            return "❓";
    }

 
 }
 function displayError(message){
    const errorDisplay=document.createElement("p");
    errorDisplay.textContent=message;
    errorDisplay.classList.add("error");

    card.textContent="";
    card.style.display="flex";
    card.appendChild(errorDisplay);
 }


  
   
   
