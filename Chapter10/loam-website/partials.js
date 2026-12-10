/* loam — shared partials (nav + footer)
   Drop two empty elements with data-partial="nav" / "footer" and this script fills them. */

(function () {
  const navHTML = (current) => `
    <header class="nav" data-screen-label="Nav">
      <div class="container nav-inner">
        <a href="index.html" class="wordmark" aria-label="loam home">loam<span class="dot">.</span></a>
        <nav class="nav-links" aria-label="Primary">
          <a href="shop.html" class="${current==='shop'?'current':''}">Shop</a>
          <a href="origins.html" class="${current==='origins'?'current':''}">Origins</a>
          <a href="index.html#rituals" class="${current==='rituals'?'current':''}">Rituals</a>
          <a href="journal.html" class="${current==='journal'?'current':''}">Journal</a>
          <a href="about.html" class="${current==='about'?'current':''}">About</a>
        </nav>
        <div class="nav-right">
          <a href="#" class="hide-mobile">Account</a>
          <a href="cart.html" class="cart-pill" aria-label="Cart"><span>Cart</span><span class="count">2</span></a>
        </div>
      </div>
    </header>
  `;

  const footerHTML = () => `
    <footer class="footer" data-screen-label="Footer">
      <div class="container">
        <div class="footer-grid">
          <div class="footer-brand">
            <a href="index.html" class="wordmark">loam<span class="dot">.</span></a>
            <div class="tagline">Rare leaves. Quiet rituals.</div>
            <div class="addr">
              14 Yanaka-naka<br>
              Taitō, Tokyo 110-0001<br>
              Japan
            </div>
          </div>
          <div class="footer-col">
            <h4>Shop</h4>
            <ul>
              <li><a href="shop.html?cat=green">Green tea</a></li>
              <li><a href="shop.html?cat=oolong">Oolong</a></li>
              <li><a href="shop.html?cat=black">Black tea</a></li>
              <li><a href="shop.html?cat=puerh">Pu-erh</a></li>
              <li><a href="shop.html">Gift sets</a></li>
              <li><a href="shop.html">Subscribe &amp; save</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>Learn</h4>
            <ul>
              <li><a href="origins.html">Origins</a></li>
              <li><a href="journal.html">Journal</a></li>
              <li><a href="index.html#rituals">Brewing guides</a></li>
              <li><a href="journal.html">First-flush calendar</a></li>
            </ul>
          </div>
          <div class="footer-col">
            <h4>loam</h4>
            <ul>
              <li><a href="about.html">About</a></li>
              <li><a href="#">Wholesale</a></li>
              <li><a href="#">Contact</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">YouTube</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <div>© 2026 loam, inc.</div>
          <div class="links">
            <a href="#">Shipping</a>
            <a href="#">Returns</a>
            <a href="#">Privacy</a>
            <a href="#">Terms</a>
          </div>
        </div>
      </div>
    </footer>
  `;

  function inject() {
    document.querySelectorAll('[data-partial="nav"]').forEach(el => {
      el.outerHTML = navHTML(el.dataset.current || '');
    });
    document.querySelectorAll('[data-partial="footer"]').forEach(el => {
      el.outerHTML = footerHTML();
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', inject);
  else inject();
})();
