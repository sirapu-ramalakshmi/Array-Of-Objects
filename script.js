var Places = [
    {
        img:"https://www.thoughtco.com/thmb/mvzDYqXzP4T_D7JfMTsWm5GgDZA=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/sunrise-at-taj-mahal--agra--uttar-pradash--india-583682538-5b91840bc9e77c0050bdc67b.jpg",
        title:"Taj Mahal",
        description:"The Taj Mahal is an ivory-white marble mausoleum on the right bank of the river Yamuna in Agra, Uttar Pradesh, India."
    },
    {
        img:"https://c.ndtvimg.com/2024-08/bfia2rug_independence-day_625x300_15_August_24.jpeg?downsize=545:307",
        title:"Red Fort",
        description:"The Red Fort is a historic Mughal fort located in the Old Delhi area of Delhi, India. It served as the main residence of the Mughal emperors."
    },
    {
        img:"https://media-cdn.tripadvisor.com/media/photo-s/11/f4/ff/11/charminar.jpg",
        title:"Charminar",
        description:"The Charminar is a monument located in Hyderabad, Telangana, India. Constructed in 1591, the landmark is a symbol of Hyderabad."
    }
];

var btn = document.getElementById("btn");
var container = document.getElementById("container");

btn.addEventListener("click", function(){

    container.innerHTML = "";

    Places.forEach(function(place){

        var card = `
        <div class="card">
            <img src="${place.img}">
            <h3>${place.title}</h3>
            <p>${place.description}</p>
        </div>
        `;

        container.innerHTML += card;

    });

});