document.addEventListener("DOMContentLoaded",function(){initScrollAnimations(),initScrollToTop(),initTextEffects()});function initScrollAnimations(){const e={threshold:.1,rootMargin:"0px 0px -50px 0px"},t=new IntersectionObserver(e=>{e.forEach(e=>{if(e.isIntersecting&&(e.target.classList.add("is-visible"),e.target.tagName==="P")){const t=e.target.parentElement.querySelectorAll("p"),n=Array.from(t).indexOf(e.target);e.target.style.animationDelay=`${n*.1}s`}})},e),n=document.querySelectorAll(".declaration-content p, .declaration-content h2, .declaration-content h3, .declaration-content ul, .declaration-content ol, .declaration-content blockquote, .declaration-notice");n.forEach(e=>{t.observe(e)})}function initScrollToTop(){let e=document.querySelector(".scroll-to-top");e||(e=document.createElement("div"),e.className="scroll-to-top",e.innerHTML="↑",e.setAttribute("aria-label","Наверх"),document.body.appendChild(e)),window.addEventListener("scroll",()=>{window.pageYOffset>300?e.classList.add("visible"):e.classList.remove("visible")}),e.addEventListener("click",()=>{window.scrollTo({top:0,behavior:"smooth"})})}function initTextEffects(){const e=document.querySelector(".declaration-header h1");if(e&&!e.classList.contains("typed")){const n=e.textContent;e.textContent="",e.classList.add("typed");let t=0;const s=setInterval(()=>{t<n.length?(e.textContent+=n[t],t++):(clearInterval(s),e.style.animation="goldPulse 4s ease-in-out infinite")},50)}}const style=document.createElement("style");style.textContent=`
    @keyframes goldPulse {
        0%, 100% {
            text-shadow: 
                1px 1px 3px rgba(0, 0, 0, 0.5),
                0 0 20px rgba(191, 149, 63, 0.3);
        }
        50% {
            text-shadow: 
                1px 1px 3px rgba(0, 0, 0, 0.5),
                0 0 40px rgba(191, 149, 63, 0.5);
        }
    }
    
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .is-visible {
        animation: fadeInUp 1s ease-out;
    }
`,document.querySelector("style[data-animations]")||(style.setAttribute("data-animations","true"),document.head.appendChild(style)),window.addEventListener("resize",()=>{const e=document.querySelector("body > header");e&&window.innerWidth<768&&(e.style.position="relative")})