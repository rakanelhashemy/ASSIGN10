var darkwhite= document.getElementById("theme-toggle-button");
var settingssidebar= document.getElementById("settings-sidebar");
var settingstoggle= document.getElementById("settings-toggle");
var closesettings= document.getElementById("close-settings");
var fontoption= document.querySelectorAll(".font-option");
var html_select =  document.documentElement;
var topButton = document.getElementById("scroll-to-top");
var sections = document.querySelectorAll("section");
var prevtestimonial= document.querySelector("#prev-testimonial");
var nexttestimonial= document.querySelector("#next-testimonial");
var testimonialscarousel = document.querySelector("#testimonials-carousel");
var testimonialcard = document.querySelectorAll(".testimonial-card");
var carouselindicator = document.querySelectorAll(".carousel-indicator");
var portfoliofilter = document.querySelectorAll(".portfolio-filter");
const portfolioItems = document.querySelectorAll(".portfolio-item");

darkwhite.addEventListener("click",function () {
    
    if(html_select.classList.contains("dark"))
        html_select.classList.replace("dark","white");
    else
        html_select.classList.replace("white","dark");
    }
,false)
var brq= document.querySelectorAll(".brq");





settingstoggle.addEventListener('click',function(){
    settingssidebar.classList.remove("translate-x-full");
     settingstoggle.style.marginRight="20rem";
}
)
closesettings.addEventListener('click',function(){
    settingssidebar.classList.add("translate-x-full");
      settingstoggle.style.marginRight="0";
}
)

for (let i = 0; i < fontoption.length; i++) {
  fontoption[i].addEventListener('click', function () {

    for (let k = 0; k < fontoption.length; k++) {
      fontoption[k].classList.remove("active");
        document.body.classList.remove(`font-${fontoption[k].dataset.font}`);
    }

     fontoption[i].classList.add("active");
    document.body.classList.add(`font-${fontoption[i].dataset.font}`);
});
}

for(let i = 0 ;i<brq.length; i++)
{

brq[i].addEventListener('click', function(e)
{
    var primar = e.target.getAttribute("data-primary")
    var sec = e.target.getAttribute("data-secondary")

   document.documentElement.style.setProperty("--color-primary", primar);
    document.documentElement.style.setProperty("--color-secondary", sec);
})

}

document.getElementById("reset-settings").addEventListener('click',function()
{

    document.documentElement.style.setProperty("--color-primary", "#6366f1");
    document.documentElement.style.setProperty("--color-secondary", "#6366f1"
    );
    for (let i = 0; i < fontoption.length; i++) {
      fontoption[i].classList.remove("active");
        document.body.classList.remove(`font-${fontoption[i].dataset.font}`);
    }
 document.body.classList.add(`font-tajawal`);
  fontoption[1].classList.add("active");

    }

)

window.addEventListener("scroll", function () {
  const secondSectionBottom = sections[1].offsetTop + sections[1].offsetHeight;

  if (window.scrollY > secondSectionBottom - window.innerHeight -700) {
    topButton.classList.remove("invisible");
 topButton.classList.remove("opacity-0");
  } else {
    topButton.classList.add("invisible");
        topButton.classList.add("opacity-0");
  }
 
});
topButton.addEventListener('click',function()
{
   window.scrollTo({top:0, behavior:"smooth"})
}
)

index=0;
function carousell( slip)
{
  carouselindicator[index].classList.remove("bg-slate-400","dark:bg-slate-600"  );
carouselindicator[index].classList.add("bg-accent");
  index+=slip


if(index ==testimonialcard.length/2 +1)
{
  index=0;
}
if( index<0)
{
  index = testimonialcard.length/2;
}
var widthCard = 200/testimonialcard.length;
for(let  i= 0 ;i< carouselindicator.length; i++)
{
carouselindicator[i].classList.add("bg-slate-400", "dark:bg-slate-600" );
}

carouselindicator[index].classList.remove("bg-slate-400","dark:bg-slate-600"  );
carouselindicator[index].classList.add("bg-accent");

 testimonialscarousel.style.transform =
    `translateX(${index * widthCard}%)`;

}

nexttestimonial.addEventListener('click',function(){
  carousell(1)
})
prevtestimonial.addEventListener('click',function(){
  carousell(-1)
})

document.addEventListener('keydown',function(e){
 if(e.key =="ArrowRight")carousell(1) 
 if(e.key =="ArrowLeft") carousell(-1)
})

for(let k=0; k<carouselindicator.length;k++)
{
carouselindicator[k].addEventListener("click", function()
{
  index=k;
carousell(0);
})}


for(let k=0; k<portfoliofilter.length;k++)
{

portfoliofilter[k].addEventListener("click", function()
{
for(let i = 0; i<portfoliofilter.length;i++)
 { 
  portfoliofilter[i].classList.remove("active" ,"bg-linear-to-r", "from-primary", "to-secondary","hover:shadow-lg");

   portfoliofilter[i].classList.add("bg-white" ,"dark:bg-slate-800", "text-slate-600", "dark:text-slate-300");

}
portfoliofilter[k].classList.add("active","bg-linear-to-r", "from-primary", "to-secondary" ,"hover:shadow-lg")
 const filter = portfoliofilter[k].dataset.filter;

 for(let  i=0;i< portfolioItems.length;i++)
 {
 const caty = portfolioItems[i].dataset.category;

 if(filter==="all"|| filter===caty)
 {
    portfolioItems[i].classList.remove("hidden");
        portfolioItems[i].classList.add("block");
 }
 else {
        portfolioItems[i].classList.add("hidden");
        portfolioItems[i].classList.remove("block");
 }
}
}

)}







const navLinks = document.querySelectorAll('.nav-links a'); 

function scrollSpy() {
  const scrollPos = window.scrollY +90; // adjust offset for fixed header

  let currentSectionId = sections[0].id;

  sections.forEach(section => {
    if (scrollPos >= section.offsetTop && scrollPos < section.offsetTop + section.offsetHeight ) {
      currentSectionId = section.id;
    }
  });

  navLinks.forEach(link => {
    if (link.getAttribute('href') === '#' + currentSectionId) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

window.addEventListener('scroll', scrollSpy);
window.addEventListener('load', scrollSpy);


