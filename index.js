
const moviesData = [
{
title:'Интерстеллар',
year:2014,
image:'https://avatars.mds.yandex.net/get-kinopoisk-image/1600647/430042eb-ee69-4818-aed0-a312400a26bf/300x450',
link:'https://www.kinopoisk.ru/film/258687/'
},
{
title:'Дюна',
year:2021,
image:'https://avatars.mds.yandex.net/get-kinopoisk-image/4303601/9eb762d6-4cdd-464f-9937-aebf30067acc/300x450',
link:'https://www.kinopoisk.ru/film/409424/'
},
{
title:'Матрица',
year:1999,
image:'https://avatars.mds.yandex.net/get-kinopoisk-image/4774061/cf1970bc-3f08-4e0e-a095-2fb57c3aa7c6/300x450',
link:'https://www.kinopoisk.ru/film/301/'
},
{
title:'Джокер',
year:2019,
image:'https://avatars.mds.yandex.net/get-kinopoisk-image/1946459/84934543-5991-4c93-97eb-beb6186a3ad7/300x450',
link:'https://www.kinopoisk.ru/film/1048334/'
},
{
title:'Бэтмен',
year:2022,
image:'https://upload.wikimedia.org/wikipedia/ru/8/8a/The_Batman_Poster.jpg',
link:'https://www.kinopoisk.ru/film/590286/'
},
{
title:'Аватар',
year:2009,
image:'https://upload.wikimedia.org/wikipedia/ru/4/4b/Avatar-2009.jpg',
link:'https://www.kinopoisk.ru/film/251733/'
},
{
title:'Оппенгеймер',
year:2023,
image:'https://upload.wikimedia.org/wikipedia/ru/4/4a/Oppenheimer_%28film%29.jpg',
link:'https://www.kinopoisk.ru/film/4664634/'
},
{
title:'Бойцовский клуб',
year:1999,
image:'https://upload.wikimedia.org/wikipedia/ru/8/8a/Fight_club.jpg',
link:'https://www.kinopoisk.ru/film/361/'
}
];

const movies = document.getElementById('movies');
const search = document.getElementById('search');
const moreBtn = document.getElementById('moreBtn');

let visible = 4;

function render(list){

movies.innerHTML = '';

list.slice(0, visible).forEach(movie => {

movies.innerHTML += `
<div class="movie">
<img src="${movie.image}" alt="${movie.title}">
<h3>${movie.title}</h3>
<p>${movie.year}</p>
<a class="btn" href="${movie.link}" target="_blank">Смотреть на Кинопоиске</a>
</div>
`;

});

}

render(moviesData);

moreBtn.addEventListener('click', () => {
visible += 2;
render(moviesData);
});

search.addEventListener('input', e => {

const value = e.target.value.toLowerCase();

const filtered = moviesData.filter(movie =>
movie.title.toLowerCase().includes(value)
);

render(filtered);

});

const themeBtn = document.getElementById('themeBtn');

if(localStorage.getItem('theme') === 'light'){
document.body.classList.add('light');
}

themeBtn.addEventListener('click', () => {

document.body.classList.toggle('light');

if(document.body.classList.contains('light')){
localStorage.setItem('theme','light');
}else{
localStorage.setItem('theme','dark');
}

});

const form = document.getElementById('form');

if(form){
form.addEventListener('submit', e => {

e.preventDefault();

const data = {
name:document.getElementById('name').value,
email:document.getElementById('email').value,
message:document.getElementById('message').value
};

if(!data.email.includes('@')){
alert('Некорректный email');
return;
}

alert('Форма отправлена');

e.target.reset();

});
}