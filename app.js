// Example interaction only: replace with your team's researched city data.
const cities = [{name:'New York',description:'Culture, food & creativity'},{name:'Austin',description:'Music, art & local flavors'},{name:'New Orleans',description:'Traditions, crafts & culture'}];
const search = document.querySelector('#search');
const results = document.querySelector('#results');
function renderCities(){
 const matches = cities.filter(city => city.name.toLowerCase().includes(search.value.trim().toLowerCase()));
 results.replaceChildren();
 for(const city of matches){const card=document.createElement('article');const heading=document.createElement('h3');heading.textContent=city.name;const description=document.createElement("p");description.textContent=city.description;card.append(heading,description);results.append(card);}
 if(!matches.length) results.textContent='No matching cities.';
}
search.addEventListener('input',renderCities);renderCities();
document.querySelector('#login').addEventListener('submit',event=>{event.preventDefault();document.querySelector('#status').textContent='Authentication is not implemented in this starter.';event.currentTarget.reset();});

// Demonstration only: no purchase or personal data is processed.
const planDemo=document.querySelector('#plan-demo');
if(planDemo) planDemo.addEventListener('submit',event=>{event.preventDefault();document.querySelector('#plan-status').textContent='Selected: '+document.querySelector('#frequency').value+'. This is a preview, not an actual subscription.';});
