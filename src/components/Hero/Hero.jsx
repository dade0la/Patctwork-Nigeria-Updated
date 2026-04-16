import "./Hero.css";

const Hero = () => {
  return (
    <section class="hero" id="home">
        <div class="Dede"></div>
        <div id="patchwork">
            <img src="patchwork.png"></img>
            </div>


        <div class="menu-trigger">
          <div class="bars">
            <span></span>
            <span></span>
            <span></span>
          </div>
          
          <p>MENU</p>
          
          <div class="menu">
            <ul>
              <li><p>Home</p></li>
              <li><p>Work</p></li>
              <li><p>Sales & Installation</p></li>
              <li><p>Contact</p></li>
              <li><p>Stores</p></li>
            </ul>
          </div>
        </div>

        <a class="dribbble-link" href="https://dribbble.com/shots/5290735-ARKK-Menu-and-Category-page" target="_blank">
  <i class="fab fa-dribbble"></i>
</a>




        <div class="hero-content">
          
            <h1>World Class Audio</h1>
            <p>A global audio rental and sales partner for the touring and live events industry</p>
        </div>
    </section>
  );
};

export default Hero;