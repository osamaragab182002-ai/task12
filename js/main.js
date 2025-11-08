const input= document.querySelector(".search")
const btn = document.querySelector('.btn')
//اليوم الاول
const day = document.querySelector('#day')
const date = document.querySelector('#date')
const cityName= document.querySelector('.city')
const todayTemp= document.querySelector('.todayTemp')
const todayIcon= document.querySelector('.todayIcon') ;
const todayCondition= document.querySelector('.todayCondition')
//اليوم التاني
const daay2=document.querySelector('#daay2')
const icon2 = document.querySelector('#icon2')
const Tempt2 = document.querySelector('#Tempt2')
const mine2 = document.querySelector('#mine2')
const condition2 = document.querySelector('#condition2')
//  اليوم التالت
const daay3=document.querySelector('#daay3')
const icon3 = document.querySelector('#icon3')
const Tempt3 = document.querySelector('#Tempt3')
const mine3 = document.querySelector('#mine3')
const condition3 = document.querySelector('#condition3')

const apiKey = "393e494797ff40eb95f164704250211";


function clear(){
    input.value=null;
}




const dayNames = ["الأحد", "الإثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];

async function getWeather(city = 'cairo' ) {
  try {
    const res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=${apiKey}&q=${city}&days=3`);
    const data = await res.json();

    // --- اليوم الأول (اليوم الحالي) ---
    const todayData = data.forecast.forecastday[0];
    const todayDate = new Date(todayData.date);
    day.innerHTML= `${dayNames[todayDate.getDay()]}`
    date.innerHTML=`${todayData.date}`
    cityName.innerHTML = `${data.location.name} `;
    
    todayTemp.innerHTML = `${todayData.day.avgtemp_c}°C`;
    todayIcon.src = `https:${todayData.day.condition.icon}`;
    todayCondition.innerHTML = todayData.day.condition.text;

    // --- اليوم الثاني ---
    const day2 = data.forecast.forecastday[1];
    const date2 = new Date(day2.date);
    daay2.innerHTML = dayNames[date2.getDay()];
    icon2.src = `https:${day2.day.condition.icon}`;
    Tempt2.innerHTML = `${day2.day.maxtemp_c}°C`;
    mine2.innerHTML = `${day2.day.mintemp_c}°C`;
    condition2.innerHTML = `${day2.day.condition.text}`;

    // --- اليوم الثالث ---
    const day3 = data.forecast.forecastday[2];
    const date3 = new Date(day3.date);
    daay3.innerHTML = dayNames[date3.getDay()];
    icon3.src = `https:${day3.day.condition.icon}`;
    Tempt3 .innerHTML = `${day3.day.maxtemp_c}°C`;
    mine3.innerHTML = `${day3.day.mintemp_c}°C`;
    condition3.innerHTML = `${day3.day.condition.text}`;

  } catch (error) {
    alert("حدث خطأ أثناء جلب البيانات 😢");
    console.log(error);
  }
}

window.addEventListener("load", () => {
  getWeather("Cairo");
});

btn.addEventListener("click", () => {
  const city = input.value.trim();
  if (city) {
    getWeather(city);
clear();
  } else {
    alert("من فضلك اكتب اسم المدينة");
  }
  
});

