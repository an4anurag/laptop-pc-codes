// Lazy Loading
document.addEventListener("DOMContentLoaded", () => {
    const lazyElements = document.querySelectorAll(".lazyload, .lazyload-bg");

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
        (entries, obs) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) return;

            const el = entry.target as HTMLElement;

            if (el.classList.contains("lazyload")) {
            const img = el as HTMLImageElement;
            img.src = img.dataset.src || "";
            }

            if (el.classList.contains("lazyload-bg")) {
            el.style.backgroundImage = `url('${el.dataset.bg}')`;
            }

            el.classList.add("loaded");
            obs.unobserve(el);
        });
        },
        { rootMargin: "0px 0px 100px 0px" }
    );

    lazyElements.forEach((el) => observer.observe(el));
});

// Mobile menu toggle
(window as any).toggleMenu = () => {
    const menu = document.getElementById("mobile-menu");
    const menuIcon = document.querySelector(".menu-icon");

    if (!menu || !menuIcon) return;

    const isOpening = menu.classList.contains("hidden");

    menu.classList.toggle("hidden");
    menuIcon.classList.toggle("open");

    const [bar1, bar2, bar3] = Array.from(menuIcon.children);

    bar1.classList.toggle("rotate-45", !isOpening);
    bar1.classList.toggle("translate-y-2", !isOpening);
    bar2.classList.toggle("opacity-0", !isOpening);
    bar3.classList.toggle("-rotate-45", !isOpening);
    bar3.classList.toggle("-translate-y-2", !isOpening);
};




    // <!-- JavaScript for Lazy Loading and Menu Toggle -->
    // <script>
    //     // Lazy Loading Background Images
    //     document.addEventListener('DOMContentLoaded', () => {
    //         const lazyImages = document.querySelectorAll('.lazyload-bg');
    //         const observer = new IntersectionObserver((entries, observer) => {
    //             entries.forEach(entry => {
    //                 if (entry.isIntersecting) {
    //                     const element = entry.target;
    //                     const bgUrl = element.getAttribute('data-bg');
    //                     element.style.backgroundImage = url('${bgUrl}');
    //                     element.classList.add('loaded');
    //                     observer.unobserve(element);
    //                 }
    //             });
    //         }, { rootMargin: '0px 0px 100px 0px' });

    //         lazyImages.forEach(image => observer.observe(image));
    //     });

    //     // Toggle Mobile Menu
    //     function toggleMenu() {
    //         const menu = document.getElementById('mobile-menu');
    //         const menuIcon = document.querySelector('.menu-icon');
    //         menu.classList.toggle('hidden');
    //         menuIcon.classList.toggle('open');
    //     }
    // </script>


    
    // <!-- Floating Contact -->
    // <div class="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">

    //     <div id="floating-btn">
    //         <div class="fixed bottom-4 right-4 z-50 flex flex-col items-end gap-3">
    //             <!-- Message Box (hidden initially) -->
    //             <div id="serviceMessage"
    //                 class="hidden bg-white text-black text-sm shadow-lg rounded-lg px-4 py-2 animate-fade-in">
    //                 Hii this is InBangaloreEscorts, available for service
    //             </div>

    //             <!-- Call Button -->
    //             <a href="tel:+917050223804"
    //                 class="bg-gradient-to-r from-[#ff0066] to-[#ffcc00] p-3 rounded-full shadow-xl animate-bounce hover:from-[#e6005c] hover:to-[#e6b800] transition">
    //                 <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24"
    //                     stroke="currentColor" stroke-width="2">
    //                     <path stroke-linecap="round" stroke-linejoin="round"
    //                         d="M3 5l2-2m0 0l7 7m-7-7l7 7M21 16v-1a4 4 0 00-4-4h-3a4 4 0 00-4 4v1m8 4h-8m4-4v4"></path>
    //                 </svg>
    //             </a>
    //             <!-- WhatsApp Button -->
    //             <a href="https://wa.link/m12nsg"
    //                 class="bg-green-600 p-3 rounded-full shadow-xl hover:bg-green-700 transition animate-bounce">
    //                 <svg xmlns="http://www.w3.org/2000/svg" class="w-8 h-8 text-white" viewBox="0 0 448 512"
    //                     fill="currentColor">
    //                     <path
    //                         d="M380.9 97.1C339.5 55.7 282.4 32 224.4 32c-96.2 0-174.8 78.6-174.8 174.8 0 30.8 8 61 23.1 87.6L32 480l187.6-48.9c25.5 13.9 54.3 21.1 84.8 21.1h.1c96.2 0 174.8-78.6 174.8-174.8 0-58-23.7-115.1-66.4-157.3zm-156.5 316c-24.3 0-48.2-6.4-69-18.5l-4.9-2.9-111.3 29 29.7-108.5-3.2-5c-15.3-24.3-23.4-52.3-23.4-81.1 0-84.1 68.4-152.5 152.5-152.5 40.7 0 78.9 15.9 107.8 44.8s44.8 67.1 44.8 107.8c-.1 84.1-68.5 152.5-152.5 152.5zm90.4-109.7c-5-2.5-29.6-14.6-34.2-16.2-4.6-1.7-8-2.5-11.4 2.5s-13 16.2-16 19.6c-2.9 3.3-5.8 3.7-10.8 1.2-29.3-14.6-48.4-26-67.6-59.1-5.1-8.8 5.1-8.2 14.6-27.3 1.6-3.3.8-6.2-.4-8.7s-11.4-27.5-15.6-37.6c-4.1-10-8.3-8.6-11.4-8.7-2.9-.1-6.2-.1-9.5-.1s-8.7 1.2-13.2 6.2c-4.6 5-17.4 17-17.4 41.4s17.8 48 20.3 51.3c2.5 3.3 35.2 53.8 85.3 75.4 50 21.6 50 14.4 59 13.5 9.1-.9 29.6-12 33.8-23.6 4.2-11.7 4.2-21.6 2.9-23.6-1.2-2-4.6-3.3-9.6-5.8z">
    //                     </path>
    //                 </svg>
    //             </a>
    //         </div>
    //     </div>
    //     <script>
    //         insertButton("floating-btn", floatingBtn);
    //     </script>

    //     <br>
    //     <div id="custom-btn">
    //         <div class="fixed bottom-0 left-0 w-full flex text-white text-sm sm:text-base font-semibold z-40 mt-4">
    //             <div class="bg-red-800 w-1/2 text-center py-3">
    //                 <a href="tel:+917050223804">+91 7050223804</a>
    //             </div>
    //             <div class="w-[4px] bg-yellow-400"></div>
    //             <div class="bg-teal-800 w-1/2 text-center py-3">
    //                 <a href="https://wa.link/m12nsg" target="_blank">WhatsApp</a>
    //             </div>
    //         </div>
    //     </div>

    //     <script>
    //         insertButton("custom-btn", customDesign);
    //     </script>

    // </div>



    // <script>
    //     function toggleMenu() {
    //         const menu = document.getElementById('mobile-menu');
    //         const menuIcon = document.querySelector('.menu-icon');
    //         menu.classList.toggle('hidden');
    //         menuIcon.classList.toggle('open');
    //     }

    //     const words = ['LUXURY', 'ELITE', 'VIP', 'PREMIUM'];
    //     let index = 0;
    //     const randomWord = document.querySelector('.random-word');
    //     setInterval(() => {
    //         randomWord.textContent = words[index];
    //         index = (index + 1) % words.length;
    //     }, 4000);
    // </script>

    // <!-- ********** Additional for Do not copy ******** -->
    // <script id="allow-copy_script">(function agent() {
    //         let unlock = false
    //         document.addEventListener('allow_copy', (event) => {
    //             unlock = event.detail.unlock
    //         })

    //         const copyEvents = [
    //             'copy',
    //             'cut',
    //             'contextmenu',
    //             'selectstart',
    //             'mousedown',
    //             'mouseup',
    //             'mousemove',
    //             'keydown',
    //             'keypress',
    //             'keyup',
    //         ]
    //         const rejectOtherHandlers = (e) => {
    //             if (unlock) {
    //                 e.stopPropagation()
    //                 if (e.stopImmediatePropagation) e.stopImmediatePropagation()
    //             }
    //         }
    //         copyEvents.forEach((evt) => {
    //             document.documentElement.addEventListener(evt, rejectOtherHandlers, {
    //                 capture: true,
    //             })
    //         })
    //     })()</script>
    // <grammarly-desktop-integration data-grammarly-shadow-root="true"></grammarly-desktop-integration>



    // <!-- JavaScript for Lazy Loading and Menu Toggle -->
    // <script>
    //     // Lazy Loading Background Images
    //     document.addEventListener('DOMContentLoaded', () => {
    //         const lazyImages = document.querySelectorAll('.lazyload-bg');
    //         const observer = new IntersectionObserver((entries, observer) => {
    //             entries.forEach(entry => {
    //                 if (entry.isIntersecting) {
    //                     const element = entry.target;
    //                     const bgUrl = element.getAttribute('data-bg');
    //                     element.style.backgroundImage = url('${bgUrl}');
    //                     element.classList.add('loaded');
    //                     observer.unobserve(element);
    //                 }
    //             });
    //         }, { rootMargin: '0px 0px 100px 0px' });

    //         lazyImages.forEach(image => observer.observe(image));
    //     });

    //     // Toggle Mobile Menu
    //     function toggleMenu() {
    //         const menu = document.getElementById('mobile-menu');
    //         const menuIcon = document.querySelector('.menu-icon');
    //         menu.classList.toggle('hidden');
    //         menuIcon.classList.toggle('open');
    //     }
    // </script>