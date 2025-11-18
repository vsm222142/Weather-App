
let apikey='9a6773000fda63531352988a37ddfda7';

const weather_dataEle=document.querySelector(".weather-data");

const cityNameEle=document.querySelector("#city");

const fromEle= document.querySelector("form");

const ImgIcon=document.querySelector(".icon");

fromEle.addEventListener("submit",(e)=>{
    // console.log(cityNameEle.value);
     e.preventDefault();

    const cityName=cityNameEle.value;

    getweatherData(cityName);




})

 async function getweatherData(cityName){
    try{
  const response=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apikey}&units=metric`);
  if(!response.ok){
   //  alert("Sorry this city can't find data ! ");
    throw new Error("Network Response is  not Ok !");
   
  }
 
  const data= await response.json();

  const temperature= Math.floor(data.main.temp);

  const description=data.weather[0].description;

  const icon=data.weather[0].icon;

//   Details data collect from Api .

  const arrdetails=[
    `Feel like: ${data.main.feels_like}℃`,
    `Humidity: ${data.main.humidity}%`,
    `Wind Speed: ${data.wind.speed}m/s`
  ];

  // Dynamic data Includes in Project .

  weather_dataEle.querySelector(".temp").textContent=`${temperature}℃`;

  weather_dataEle.querySelector(".desc").textContent=`${description}`;

  ImgIcon.innerHTML=`<img src="https://openweathermap.org/img/wn/${icon}.png" alt="Weather Image">`

 const detailsEle=weather_dataEle.querySelector(".details");

 detailsEle.innerHTML=arrdetails.map((el)=>{
    return `<div>${el}</div>`;
 }).join();





  console.log(data);
    }catch(err){
          alert("Sorry this city can't find data ! ");
    }
}


































// apikey.then((res)=>{
//     console.log("It is Response Fact : ",res.status);
//     console.log(res.ok);
//     console.log(res);
//     return res.json();
// })