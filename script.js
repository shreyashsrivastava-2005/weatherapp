function getWeather(){
    var city = t1.value
    if(city != ""){
        fetch("http://api.weatherstack.com/current?access_key=d1ea8d5bbd40f7b7c66c7a0845e0ee59&query="+city)
        .then((response) => {
            return response.json()
        })
        .then((data) => {
            data1.innerHTML = data.current.temperature
            data2.innerHTML = data.current.weather_descriptions[0]
            data3.src = data.current.weather_icons[0]
            data4.innerHTML = data.current.feelslike
            data5.innerHTML = data.current.wind_speed
            data6.innerHTML = data.current.wind_dir
            data7.innerHTML = data.current.humidity
            data8.innerHTML = data.location.name+','+data.location.region
            data9.innerHTML = data.current.astro.sunset
            data10.innerHTML = data.current.astro.sunrise
            data11.innerHTML = data.current.observation_time
        })
    }else{
        alert("Please enter city name.")
    }
}