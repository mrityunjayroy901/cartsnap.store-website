const products=[
{id:1,name:'Car Poster Collection',category:'Car',tag:'Car & Auto',desc:'A collection of eye-catching car-themed poster designs for your wall.',image:'assets/car-posters.png',link:'https://link.amazon/B09AjSQnq'},
{id:2,name:'Magnetic Dry Erase Whiteboard Sticker',category:'Home',tag:'Home & Study',desc:'Peel-and-stick whiteboard surface for notes, planning, drawing and more.',image:'assets/whiteboard.png',link:'https://link.amazon/B0gDOO6Pk'},
{id:3,name:'Wall-Mounted Soap Holder',category:'Home',tag:'Home Upgrade',desc:'A compact wall-mounted holder designed to keep your soap area tidy.',image:'assets/soap-holder.png',link:'https://link.amazon/B08S6Jmkd'},
{id:4,name:'Adjustable Floor Wiper',category:'Home',tag:'Cleaning',desc:'Durable floor-cleaning tool with an adjustable-length handle.',image:'assets/floor-wiper.png',link:'https://link.amazon/B07hsdR3f'},
{id:5,name:'Cute Cat Wall Hooks — Pack of 2',category:'Home',tag:'Cute Find',desc:'Fun adhesive cat hooks for keys, car keys, keychains and lightweight items.',image:'assets/cat-hooks.png',link:'https://link.amazon/B01n7siAF'},
{id:6,name:'Black Wheel-Inspired Analog Watch',category:'Style',tag:'Style',desc:'Bold black metal-look watch with a sporty red-accented dial.',image:'assets/watch.png',link:'https://link.amazon/B0eCYG7Sq'},
{id:7,name:'Frog Light & Sound Keychain',category:'Gadgets',tag:'Fun Gadget',desc:'Compact frog keychain with light and sound for a playful everyday carry.',image:'assets/frog-keychain.png',link:'https://link.amazon/B0ce5ABIS'},
{id:8,name:'360° LED Stunt RC Car',category:'Gadgets',tag:'Trending',desc:'Rechargeable stunt car with rotating action, LED lights and remote control.',image:'assets/rc-car.png',link:'https://link.amazon/B0bIWKsT2'}
];
const grid=document.getElementById('products');
function render(filter='All'){grid.innerHTML=products.filter(p=>filter==='All'||p.category===filter).map(p=>`<article class="product-card"><a class="product-img" href="${p.link}" target="_blank" rel="noopener sponsored"><img src="${p.image}" alt="${p.name}" loading="lazy"></a><div class="product-info"><span class="tag">${p.tag}</span><h3>${p.name}</h3><p>${p.desc}</p><a class="deal" href="${p.link}" target="_blank" rel="noopener sponsored"><span>View deal ↗</span><b>→</b></a></div></article>`).join('')}
render();
document.querySelectorAll('.filter').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('.filter').forEach(b=>b.classList.remove('active'));btn.classList.add('active');render(btn.dataset.filter);document.getElementById('shop').scrollIntoView({behavior:'smooth',block:'start'});}));
document.querySelectorAll('.cat-grid a').forEach(card=>card.addEventListener('click',()=>{const f=card.dataset.filter;document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active',b.dataset.filter===f));setTimeout(()=>render(f),0)}));
