const pages = {

team:{
title:"Team",
content:`

<h2>Our Team</h2>

<div class="gallery">

<img src="https://randomuser.me/api/portraits/men/32.jpg">
<img src="https://randomuser.me/api/portraits/women/44.jpg">
<img src="https://randomuser.me/api/portraits/men/75.jpg">

</div>

`
},

facilities:{
title:"Facilities",
content:`

<h2>Our Facilities</h2>

<div class="gallery">

<div>
<img src="https://images.unsplash.com/photo-1583511655857-d19b40a7a54e">
<p>Dog Rooms</p>
</div>

<div>
<img src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1">
<p>Play Area</p>
</div>

<div>
<img src="https://images.unsplash.com/photo-1516734212186-a967f81ad0d7">
<p>Grooming Room</p>
</div>

</div>

`
},

services:{
title:"Services",
content:`

<h2>Service Packages</h2>

<h3>🐾 Premium Package</h3>
<ul>
<li>4 walks daily</li>
<li>4 play sessions daily</li>
<li>Private grass area</li>
<li>Daily photo updates</li>
<li>Treats (with owner approval)</li>
</ul>

<h3>🐶 Classic Package</h3>
<ul>
<li>3 walks daily</li>
<li>3 play sessions daily</li>
<li>Indoor play yard</li>
<li>Relax area</li>
<li>Cleaning session</li>
</ul>

<h3>🐕 Basic Package</h3>
<ul>
<li>2 walks daily</li>
<li>Outdoor play area</li>
<li>Comfort resting space</li>
<li>Dog park access</li>
</ul>

<h3>⭐ Custom Package</h3>
<ul>
<li>Custom packages for long stays</li>
<li>Special care for dogs with additional needs</li>
<li>Flexible daily activities</li>
<li>Personalized feeding and care routines</li>
</ul>

<p style="margin-top:15px;font-weight:bold;">
Contact us for custom packages: 📞 +1 555 123 4567
</p>

`
},

dogs:{
title:"Dogs",
content:`

<h2>Our Dogs</h2>

<div class="gallery">

<img src="https://placedog.net/200/200?id=1">
<img src="https://placedog.net/200/200?id=2">
<img src="https://placedog.net/200/200?id=3">

</div>

`
},

about:{
title:"About",
content:`

<h2>About Us</h2>

<p>
We are a dog hotel that provides
care and comfort for dogs
while their owners are away.
</p>

`
}

}

/* change page */

function showPage(page){

document.getElementById("title").innerText = pages[page].title;

document.getElementById("content").innerHTML = pages[page].content;

}

/* home page */

function goHome(){

document.getElementById("title").innerText="Home";

document.getElementById("content").innerHTML=`

<h2>Dog Hotel</h2>

<p>
We provide a comfortable and safe place
for dogs while their owners travel.
</p>

`;

}