(function () {
  "use strict";

  var mount = document.getElementById("site-footer");

  if (!mount) {
    return;
  }

  mount.innerHTML = [
    '<footer class="footer-section overflow-hidden">',
    '    <div class="bg-pattern" data-background="assets/img/shapes/bg-pattern.png"></div>',
    '    <div class="container">',
    '        <div class="footer-text text-center">',
    '            <h2 class="footer-header">conversemos <a href="contact.html" class="contact-btn"><i class="fa-regular fa-arrow-right"></i></a></h2>',
    "        </div>",
    '        <div class="row footer-wrap">',
    '            <div class="col-lg-3 col-md-6">',
    '                <div class="footer-widget">',
    '                    <div class="widget-header">',
    '                        <div class="footer-logo">',
    '                            <a href="index.html"><img src="assets/img/logo/logo-1.png" alt="Anglo Consultores"></a>',
    "                        </div>",
    "                    </div>",
    '                    <p class="mb-25">Estrategia, gesti&oacute;n y acompa&ntilde;amiento <br> para empresas que quieren crecer.</p>',
    '                    <ul class="social-list">',
    '                        <li class="facebook">',
    '                            <a href="https://www.facebook.com/profile.php?id=61597690558213" target="_blank" rel="noopener noreferrer" aria-label="Facebook Anglo Consultores"><i class="fab fa-facebook-f"></i></a>',
    "                        </li>",
    '                        <li class="instagram">',
    '                            <a href="https://www.instagram.com/angloconsultoresonline/" target="_blank" rel="noopener noreferrer" aria-label="Instagram Anglo Consultores"><i class="fab fa-instagram"></i></a>',
    "                        </li>",
    '                        <li class="linkedin">',
    '                            <a href="https://www.linkedin.com/in/anglo-consultores-636831456/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn Anglo Consultores"><i class="fab fa-linkedin-in"></i></a>',
    "                        </li>",
    '                        <li class="youtube">',
    '                            <a href="https://www.youtube.com/@AngloConsultoresOnline" target="_blank" rel="noopener noreferrer" aria-label="YouTube Anglo Consultores"><i class="fab fa-youtube"></i></a>',
    "                        </li>",
    '                        <li class="tiktok">',
    '                            <a href="https://www.tiktok.com/@angloconsultores" target="_blank" rel="noopener noreferrer" aria-label="TikTok Anglo Consultores"><i class="fab fa-tiktok"></i></a>',
    "                        </li>",
    "                    </ul>",
    "                </div>",
    "            </div>",
    '            <div class="col-lg-3 col-md-6">',
    '                <div class="footer-widget footer-col-2">',
    '                    <div class="widget-header">',
    '                        <h3 class="widget-title">Contacto legal</h3>',
    "                    </div>",
    '                    <ul class="address-list">',
    '                        <li class="footer-address"><span>1209 Mountain Road Pl NE, Ste&nbsp;N</span><span>Albuquerque, NM 87110</span></li>',
    '                        <li><a href="mailto:info@angloconsultores.com">info@angloconsultores.com</a></li>',
    '                        <li><a href="https://angloconsultores.com" target="_blank" rel="noopener">angloconsultores.com</a></li>',
    "                    </ul>",
    "                </div>",
    "            </div>",
    '            <div class="col-lg-3 col-md-6">',
    '                <div class="footer-widget footer-col-2">',
    '                    <div class="widget-header">',
    '                        <h3 class="widget-title">P&aacute;ginas</h3>',
    "                    </div>",
    '                    <ul class="footer-list">',
    '                        <li><a href="index.html">Inicio</a></li>',
    '                        <li><a href="about.html">Nosotros</a></li>',
    '                        <li><a href="service.html">Consultor&iacute;a</a></li>',
    '                        <li><a href="contact.html">Contacto</a></li>',
    '                        <li><a href="terminos.html">T&eacute;rminos</a></li>',
    '                        <li><a href="privacidad.html">Privacidad</a></li>',
    "                    </ul>",
    "                </div>",
    "            </div>",
    '            <div class="col-lg-3 col-md-6">',
    '                <div class="footer-widget">',
    '                    <div class="widget-header">',
    '                        <h3 class="widget-title">Suscr&iacute;base</h3>',
    "                    </div>",
    '                    <div class="footer-form mb-20">',
    '                        <form action="mail.php" method="post" id="footer-subscribe-form" class="ts-subscribe-form ajax-subscribe-form">',
    '                            <input class="form-control" type="email" name="email" placeholder="Correo electr&oacute;nico" autocomplete="email" required aria-label="Correo electr&oacute;nico"><input type="text" name="website" class="hp-field" tabindex="-1" autocomplete="off" aria-hidden="true">',
    '                            <input type="hidden" name="action" value="mailchimpsubscribe">',
    '                            <button class="submit" aria-label="Enviar suscripci&oacute;n"><i class="fa-light fa-paper-plane"></i></button>',
    "                        </form>",
    "                    </div>",
    '                    <div class="form-check form-item">',
    '                        <input class="form-check-input" type="checkbox" value="1" id="footer-terms" name="terms" form="footer-subscribe-form" required>',
    '                        <label class="form-check-label" for="footer-terms">Acepto los <a href="terminos.html">t&eacute;rminos</a> y la <a href="privacidad.html">pol&iacute;tica de privacidad</a></label>',
    "                    </div>",
    "                </div>",
    "            </div>",
    "        </div>",
    "    </div>",
    '    <div class="copyright-area">',
    '        <div class="container">',
    '            <div class="row copyright-content">',
    '                <div class="col-md-6">',
    "                    <p>&copy; 2026 Anglo Consultores. Todos los derechos reservados.</p>",
    "                </div>",
    '                <div class="col-md-6">',
    '                    <ul class="copyright-list">',
    '                        <li><a href="terminos.html">T&eacute;rminos y condiciones</a></li>',
    '                        <li><a href="privacidad.html">Pol&iacute;tica de privacidad</a></li>',
    "                    </ul>",
    "                </div>",
    "            </div>",
    "        </div>",
    "    </div>",
    "</footer>"
  ].join("");

  var backgroundNodes = mount.querySelectorAll("[data-background]");

  backgroundNodes.forEach(function (node) {
    var image = node.getAttribute("data-background");

    if (image) {
      node.style.backgroundImage = "url(" + image + ")";
    }
  });
})();
