// Example interaction only: replace with your team's researched city data.
const cities = [{"name":"New York","description":"Experience the energy of New York with iconic flavors, creative finds, and city-inspired souvenirs.","items":["New York-style bagel mix","Artisan chocolate","NYC-themed coffee","Local artist postcard","New York souvenir keychain"]},{"name":"Austin","description":"Discover Austin's music, creativity, and Texas flavors through locally inspired products.","items":["Texas BBQ seasoning","Local roasted coffee","Handmade candle","Austin music-themed sticker","Texas-made hot sauce"]},{"name":"New Orleans","description":"Explore the rich culture of New Orleans with traditional treats, local flavors, and colorful souvenirs.","items":["Café-style chicory coffee","Praline candies","Creole seasoning","Mardi Gras-themed accessory","Local artist postcard"]}];
const search = document.querySelector('#search');
const results = document.querySelector('#results');
function renderCities(){
 const matches = cities.filter(city => city.name.toLowerCase().includes(search.value.trim().toLowerCase()));
 results.replaceChildren();
 for(const city of matches){const card=document.createElement('article');const heading=document.createElement('h3');heading.textContent=city.name;const description=document.createElement("p");description.textContent=city.description;const list=document.createElement('ul');for(const item of city.items){const li=document.createElement('li');li.textContent=item;list.append(li);}card.append(heading,description,list);results.append(card);}
 if(!matches.length) results.textContent='No matching cities.';
}
search.addEventListener('input',renderCities);renderCities();
document.querySelector('#login').addEventListener('submit',event=>{event.preventDefault();document.querySelector('#status').textContent='Authentication is not implemented in this starter.';event.currentTarget.reset();});

// Demonstration only: no purchase or personal data is processed.
const planDemo=document.querySelector('#plan-demo');
const prices={Monthly:'$34.99 per month',Quarterly:'$98.97 every 3 months',Annual:'$359.88 per year'};
if(planDemo) planDemo.addEventListener('submit',event=>{event.preventDefault();const plan=event.submitter?.value;if(!prices[plan])return;const status=document.querySelector('#plan-status');status.textContent='Selected: '+plan+' — '+prices[plan]+'. Demo only; no payment or subscription created.';status.focus();});
