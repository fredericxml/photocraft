const renderers = {};
renderers[""] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <nav class=\"navbar navbar-expand-lg navbar-dark fixed-top py-3\">\n      <div class=\"container-fluid\">\n        <a class=\"navbar-brand me-5\" href=\"#\">\n          <i class=\"fas fa-camera me-1\"></i>\n          ";
out += esc(admin.first_name);
out += "<span>";
out += esc(admin.last_name);
out += "</span>\n        </a>\n        <button class=\"navbar-toggler\" type=\"button\" data-bs-toggle=\"collapse\" data-bs-target=\"#navbarNav\" aria-controls=\"navbarNav\" aria-expanded=\"false\" aria-label=\"Toggle navigation\">\n          <span class=\"navbar-toggler-icon\"></span>\n        </button>\n        <div class=\"collapse navbar-collapse\" id=\"navbarNav\">\n          <div class=\"navbar-nav ms-auto\">\n            <a class=\"nav-link px-4 active\" href=\"#home\">Home</a>\n            <a class=\"nav-link px-4\" href=\"#portfolio\">Portfolio</a>\n            <a class=\"nav-link px-4\" href=\"#about\">About</a>\n            <a class=\"nav-link px-4\" href=\"#contact\">Contact</a>\n          </div>\n        </div>\n      </div>\n    </nav>\n\n    <div class=\"section py-0\" id=\"home\">\n      <div id=\"carouselIndicators\" class=\"carousel slide carousel-fade\" data-bs-ride=\"carousel\">\n        <div class=\"carousel-indicators\">\n          ";
for (let i = 0; i < count(carousel); i++) {
out += "\n            <button type=\"button\" class=\"";
out += esc(i == 0 ? 'active' : '');
out += "\" data-bs-target=\"#carouselIndicators\" data-bs-slide-to=\"";
out += esc(i);
out += "\" aria-current=\"true\" aria-label=\"Slide ";
out += esc(i + 1);
out += "\"></button>\n          ";
}
out += "\n        </div>\n\n        <div class=\"carousel-inner\">\n          ";
let i = 0;
out += "\n          ";
for (const item of carousel) {
out += "\n            <div class=\"carousel-item ";
out += esc(i == 0 ? 'active' : '');
out += "\" data-bs-interval=\"10000\">\n              <img class=\"lazy d-block w-100\" data-src=\"";
out += esc(photoAsset(item.filename, 1200));
out += "\" alt=\"";
out += esc(item.caption);
out += "\">\n              <div class=\"carousel-caption\">\n                <p class=\"text-break-spaces\">";
out += esc(item.caption);
out += "</p>\n              </div>\n            </div>\n            ";
i++;
out += "\n          ";
}
out += "\n        </div>\n\n        <button class=\"carousel-control-prev\" type=\"button\" data-bs-target=\"#carouselIndicators\" data-bs-slide=\"prev\">\n          <span class=\"carousel-control-prev-icon\" aria-hidden=\"true\"></span>\n          <span class=\"visually-hidden\">Previous</span>\n        </button>\n        <button class=\"carousel-control-next\" type=\"button\" data-bs-target=\"#carouselIndicators\" data-bs-slide=\"next\">\n          <span class=\"carousel-control-next-icon\" aria-hidden=\"true\"></span>\n          <span class=\"visually-hidden\">Next</span>\n        </button>\n      </div>\n    </div>\n\n    <div class=\"section\" id=\"portfolio\">\n      <div class=\"container-fluid\">\n        <div class=\"row text-center mb-5\">\n          <h1 class=\"text-uppercase underline\">Portfolio</h1>\n        </div>\n        <div class=\"row justify-content-center bg-dark\">\n          ";
for (const item of portfolio) {
out += "\n            <div class=\"photo col-4 p-0\">\n              <a class=\"lightbox\" data-lightbox-gallery=\"portfolio\" href=\"";
out += esc(photoAsset(item.filename, 800, true));
out += "\" title=\"";
out += esc(item.caption);
out += "\">\n                <div class=\"lazy lightbox-img w-100\" data-bg=\"";
out += esc(photoAsset(item.filename, 400));
out += "\"></div>\n              </a>\n            </div>\n          ";
}
out += "\n        </div>\n      </div>\n    </div>\n\n    <div class=\"section\" id=\"about\">\n      <div class=\"container\">\n        <div class=\"row text-center\">\n          <h1 class=\"d-md-none text-uppercase underline\">About Me</h1>\n        </div>\n        <div class=\"row align-items-center justify-content-center\">\n          <div class=\"col-md-4 text-center\">\n            <img class=\"w-100 mt-5 mb-3\" src=\"";
out += esc(profileAsset(admin.photo));
out += "\" alt=\"";
out += esc(admin.first_name + admin.last_name);
out += "\">\n            <h4 class=\"mb-4\">";
out += esc(admin.first_name + ' ' + admin.last_name);
out += "</h4>\n          </div>\n          <div class=\"col-md-8\">\n            <h2 class=\"d-none d-md-block text-uppercase underline mb-5\">About Me</h2>\n            <p class=\"text-break-spaces mb-4\" id=\"bio\">";
out += esc(admin.bio);
out += "</p>\n            <div id=\"skills-container\">\n              ";
for (const item of JSON.parse(admin.skills)) {
out += "\n                <p class=\"mb-1\">";
out += esc(item.name);
out += " <span class=\"percentage ms-3\">";
out += esc(item.percentage);
out += "</span></p>\n                <div class=\"progress mb-3\">\n                  <div class=\"progress-bar\" role=\"progressbar\" aria-valuenow=\"";
out += esc(item.percentage);
out += "\" aria-valuemin=\"0\" aria-valuemax=\"100\"></div>\n                </div>                \n              ";
}
out += "\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <div class=\"section\" id=\"contact\">\n      <div class=\"container\">\n        <div class=\"row text-center mb-5\">\n          <h1 class=\"text-uppercase underline\">Contact Me</h1>\n        </div>\n        <div class=\"row align-items-center justify-content-center\">\n          <div class=\"col-md-5\">\n            <div class=\"card mb-5\">\n              <div class=\"card-body\">\n                <h5 class=\"card-title mb-0\">Let's Contact!</h5>\n                <p class=\"card-text text-break-spaces mt-2\">";
out += esc(admin.greetings);
out += "</p>\n              </div>\n              <ul class=\"list-group list-group-flush border-bottom-0\">\n                ";
if (admin.email) {
out += "\n                  <li class=\"list-group-item border-0\"><i class=\"fas fa-envelope\"></i>";
out += esc(admin.email);
out += "</li>\n                ";
}
out += "\n                ";
if (admin.phone) {
out += "\n                  <li class=\"list-group-item border-0\"><i class=\"fas fa-phone\"></i>";
out += esc(admin.phone);
out += "</li>\n                ";
}
out += "\n                ";
if (admin.location) {
out += "\n                  <li class=\"list-group-item border-0\"><i class=\"fas fa-map-marker-alt me-3\"></i>";
out += esc(admin.location);
out += "</li>\n                ";
}
out += "\n              </ul>\n              <div class=\"d-flex justify-content-evenly\">\n                ";
if (admin.facebook) {
out += "\n                  <a href=\"https://facebook.com/";
out += esc(admin.facebook);
out += "\" class=\"card-link\"><i class=\"fab fa-facebook-f\"></i></a>  \n                ";
}
out += "\n                ";
if (admin.twitter) {
out += "\n                  <a href=\"https://twitter.com/";
out += esc(admin.twitter);
out += "\" class=\"card-link\"><i class=\"fab fa-twitter\"></i></a>  \n                ";
}
out += "\n                ";
if (admin.telegram) {
out += "\n                  <a href=\"https://t.me/";
out += esc(admin.telegram);
out += "\" class=\"card-link\"><i class=\"fab fa-telegram-plane\"></i></a>  \n                ";
}
out += "\n                ";
if (admin.instagram) {
out += "\n                  <a href=\"https://www.instagram.com/";
out += esc(admin.instagram);
out += "\" class=\"card-link\"><i class=\"fab fa-instagram\"></i></a>\n                ";
}
out += "\n                ";
if (admin.whatsapp) {
out += "\n                  <a href=\"https://wa.me/";
out += esc(admin.whatsapp);
out += "?text=Hello%2C+...\" class=\"card-link\"><i class=\"fab fa-whatsapp\"></i></a>\n                ";
}
out += "\n              </div>\n            </div>\n          </div>\n          <div class=\"col-md-7\">\n            <form>\n              <p class=\"small text-muted\">Demo only: use sample details. Messages stay in this tab.</p>\n              <div class=\"mb-3\">\n                <label for=\"name\" class=\"form-label\">Name</label>\n                <input type=\"text\" class=\"form-control\" id=\"name\">\n                <div class=\"form-text text-danger\"></div>  \n              </div>\n\n              <div class=\"mb-3\">\n                <label for=\"email\" class=\"form-label\">Email</label>\n                <input type=\"text\" class=\"form-control\" id=\"email\">\n                <div class=\"form-text text-danger\"></div>  \n              </div>\n\n              <div class=\"mb-3\">\n                <label for=\"message\" class=\"form-label\">Message</label>\n                <div class=\"position-relative\">\n                  <textarea class=\"form-control\" id=\"message\" maxlength=\"1000\" rows=\"5\"></textarea>\n                  <span class=\"limit text-muted small\">1000</span>\n                  <div class=\"form-text text-danger\"></div>\n                </div>\n              </div>\n\n              <div class=\"alert alert-warning d-none\" role=\"alert\"></div>\n\n              <div class=\"d-grid gap-2 mt-5\">\n                <button type=\"submit\" class=\"btn btn-dark\">Send</button>\n                <button type=\"button\" class=\"btn btn-dark d-none\" disabled>\n                  <span class=\"spinner-border spinner-border-sm\" role=\"status\" aria-hidden=\"true\"></span>\n                  Loading...\n                </button>\n              </div>\n            </form>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <footer class=\"bg-dark text-light small p-3\">\n      Developed by <a href=\"https://github.com/fredericxml\">FredericD</a>\n      <a class=\"float-end\" href=\"admin/\">Admin</a>\n    </footer>\n    \n\n    \n    \n    \n    \n    \n    \n  ";
return out;
};
renderers["admin"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <nav class=\"navbar navbar-dark bg-dark shadow-sm fixed-top\">\n      <div class=\"container-fluid\">\n        <button class=\"navbar-toggler px-2\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#sidebar\">\n          <i class=\"fas fa-bars mx-1\"></i>\n          <span class=\"d-none d-md-inline me-1\">Menu</span>\n        </button>\n        <h6 class=\"title fw-bold mb-0\">Dashboard</h6>\n        <form action=\"/logout\" method=\"POST\" class=\"d-flex\">\n          ";
out += "\n          <button type=\"submit\" class=\"btn btn-sm btn-outline-success\">Logout</button>\n        </form>\n      </div>\n    </nav>\n\n    <main class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6\">\n          <div class=\"card border-0\">\n            <div class=\"card-body\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n\n              ";
out += "\n              \n  <div id=\"dashboard\">\n    <a href=\"admin/core/message/\" class=\"card border-start-primary text-decoration-none mb-3\">\n      <div class=\"card-body\">\n        <div class=\"row align-items-center px-1\">\n          <div class=\"col\">\n            <h6 class=\"fw-bold text-primary text-uppercase mb-1\">Unread Messages</h6>\n            <h5 class=\"fw-bold mb-0\">";
out += esc(unread_count);
out += "</h5>\n          </div>\n          <div class=\"col-auto\">\n            <i class=\"fas fa-envelope-open\"></i>\n          </div>\n        </div>\n      </div>\n    </a>\n\n    <div class=\"card border-start-secondary mb-3\">\n      <div class=\"card-body\">\n        <div class=\"row align-items-center px-1\">\n          <div class=\"col\">\n            <h6 class=\"fw-bold text-secondary text-uppercase mb-1\">Today's Visitors</h6>\n            <h5 class=\"fw-bold mb-0\">";
out += esc(today_visitors);
out += "</h5>\n          </div>\n          <div class=\"col-auto\">\n            <i class=\"fas fa-user-tie\"></i>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <div class=\"card border-start-success mb-3\">\n      <div class=\"card-body\">\n        <div class=\"row align-items-center px-1\">\n          <div class=\"col\">\n            <h6 class=\"fw-bold text-success text-uppercase mb-1\">Total Unique Visitors</h6>\n            <h5 class=\"fw-bold mb-0\">";
out += esc(unique_visitors);
out += "</h5>\n          </div>\n          <div class=\"col-auto\">\n            <i class=\"fas fa-user-secret\"></i>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    <div class=\"card border-start-warning mb-3\">\n      <div class=\"card-body\">\n        <div class=\"row align-items-center px-1\">\n          <div class=\"col\">\n            <h6 class=\"fw-bold text-warning text-uppercase mb-1\">Total Visitors</h6>\n            <h5 class=\"fw-bold mb-0\">";
out += esc(total_visitors);
out += "</h5>\n          </div>\n          <div class=\"col-auto\">\n            <i class=\"fas fa-users\"></i>\n          </div>\n        </div>\n      </div>\n    </div>\n  </div>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </main>\n    \n    ";
out += "\n    <div class=\"offcanvas offcanvas-start bg-dark\" tabindex=\"-1\" id=\"sidebar\" aria-labelledby=\"sidebarLabel\">\n  <div class=\"offcanvas-header\">\n    <div class=\"d-flex align-middle mx-auto\">\n      <i class=\"fas fa-tools fs-1 me-3\"></i>\n      <h5 class=\"offcanvas-title d-inline-block\" id=\"sidebarLabel\">\n        Admin Panel\n      </h5>\n    </div>\n    <button type=\"button\" class=\"btn\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\">\n      <i class=\"fas fa-times\"></i>\n    </button>\n  </div>\n  <div class=\"divider ms-3 mb-0\"></div>\n  <div class=\"offcanvas-body pt-0 pb-5\">\n    <a class=\"section-item ms-0 pt-3\" href=\"./\">\n      <i class=\"fas fa-home me-2\"></i>\n      Home\n    </a>\n    \n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Core</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin') ? 'active' : '');
out += "\" href=\"admin/\">\n      <i class=\"fas fa-tachometer-alt me-2\"></i>\n      Dashboard\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/core/message') ? 'active' : '');
out += "\" href=\"admin/core/message/\">\n      <i class=\"fas fa-envelope me-2\"></i>\n      Message\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Photo</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/carousel') ? 'active' : '');
out += "\" href=\"admin/photo/carousel/\">\n      <i class=\"fas fa-images me-2\"></i>\n      Carousel\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/portfolio') ? 'active' : '');
out += "\" href=\"admin/photo/portfolio/\">\n      <i class=\"fas fa-image me-2\"></i>\n      Portfolio\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Interface</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/about') ? 'active' : '');
out += "\" href=\"admin/interface/about/\">\n      <i class=\"fas fa-id-card me-2\"></i>\n      About me\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/contact') ? 'active' : '');
out += "\" href=\"admin/interface/contact/\">\n      <i class=\"fas fa-address-book me-2\"></i>\n      My contact\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Account</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-username') ? 'active' : '');
out += "\" href=\"admin/account/change-username/\">\n      <i class=\"fas fa-user me-2\"></i>\n      Change username\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-password') ? 'active' : '');
out += "\" href=\"admin/account/change-password/\">\n      <i class=\"fas fa-key me-2\"></i>\n      Change password\n    </a>\n  </div>\n</div>\n    \n\n\n    \n    \n    \n\n    \n    \n    \n    \n  ";
return out;
};
renderers["admin/core/message"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <nav class=\"navbar navbar-dark bg-dark shadow-sm fixed-top\">\n      <div class=\"container-fluid\">\n        <button class=\"navbar-toggler px-2\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#sidebar\">\n          <i class=\"fas fa-bars mx-1\"></i>\n          <span class=\"d-none d-md-inline me-1\">Menu</span>\n        </button>\n        <h6 class=\"title fw-bold mb-0\">Message</h6>\n        <form action=\"/logout\" method=\"POST\" class=\"d-flex\">\n          ";
out += "\n          <button type=\"submit\" class=\"btn btn-sm btn-outline-success\">Logout</button>\n        </form>\n      </div>\n    </nav>\n\n    <main class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6\">\n          <div class=\"card border-0\">\n            <div class=\"card-body\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n\n              ";
out += "\n              \n  <div id=\"message\">\n    <div class=\"d-flex justify-content-end\">\n      <button type=\"button\" class=\"btn btn-light position-relative me-2\" id=\"read\" data-bs-toggle=\"tooltip\" data-bs-placement=\"bottom\" title=\"Mark all as read\">\n        <i class=\"fas fa-envelope-open text-secondary\"></i>\n        <span class=\"badge bg-danger rounded-circle p-1 ms-1\">";
out += esc(unread_count != 0 ? unread_count : '');
out += "</span>\n      </button>\n\n      <div class=\"notification-container\">\n        <button type=\"button\" class=\"btn btn-light\" id=\"notification\" data-bs-toggle=\"tooltip\" data-bs-placement=\"bottom\" title=\"Turn on/off email notifications for new messages\">\n          <i class=\"fas ";
out += esc(setting.email_notification == 1 ? 'fa-bell' : 'fa-bell-slash text-secondary');
out += "\"></i>\n        </button>\n        <button class=\"btn btn-light d-none\" type=\"button\" disabled>\n          <span class=\"spinner-border spinner-border-sm text-muted\" role=\"status\" aria-hidden=\"true\"></span>\n          <span class=\"visually-hidden\">Loading...</span>\n        </button>\n      </div>\n    </div>\n\n    <div class=\"d-flex\">\n      <input class=\"form-control\" type=\"search\" placeholder=\"Search\" aria-label=\"Search\">\n    </div>\n    \n    ";
for (const item of message) {
out += "\n      <div class=\"card mb-3 ";
out += esc(item.seen == 0 ? 'border-warning' : '');
out += "\" id=\"message-";
out += esc(item.id);
out += "\" data-id=\"";
out += esc(item.id);
out += "\" data-search=\"";
out += esc(item.name + ' ' + item.email + ' ' + item.message);
out += "\">\n        <div class=\"card-header\">\n          <div class=\"row align-items-center\">\n            <div class=\"col-auto\">\n              <div class=\"user-icon bg-dark text-center\">\n                <i class=\"fas fa-user\"></i>\n              </div>\n            </div>\n            <div class=\"col px-0\">\n              <h6 class=\"mb-0\">";
out += esc(item.name);
out += "</h6>\n              <small>";
out += esc(item.email);
out += "</small>\n            </div>\n            <div class=\"col-auto ps-1\">\n              ";
out += esc(item.received_at);
out += "\n            </div>\n          </div>\n        </div>\n        <div class=\"card-body\">\n          <p class=\"card-text\">";
out += esc(item.message);
out += "</p>\n          <i class=\"fas fa-trash-alt delete\" data-id=\"";
out += esc(item.id);
out += "\"></i>\n        </div> \n      </div>\n    ";
}
out += "\n  </div>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </main>\n    \n    ";
out += "\n    <div class=\"offcanvas offcanvas-start bg-dark\" tabindex=\"-1\" id=\"sidebar\" aria-labelledby=\"sidebarLabel\">\n  <div class=\"offcanvas-header\">\n    <div class=\"d-flex align-middle mx-auto\">\n      <i class=\"fas fa-tools fs-1 me-3\"></i>\n      <h5 class=\"offcanvas-title d-inline-block\" id=\"sidebarLabel\">\n        Admin Panel\n      </h5>\n    </div>\n    <button type=\"button\" class=\"btn\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\">\n      <i class=\"fas fa-times\"></i>\n    </button>\n  </div>\n  <div class=\"divider ms-3 mb-0\"></div>\n  <div class=\"offcanvas-body pt-0 pb-5\">\n    <a class=\"section-item ms-0 pt-3\" href=\"./\">\n      <i class=\"fas fa-home me-2\"></i>\n      Home\n    </a>\n    \n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Core</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin') ? 'active' : '');
out += "\" href=\"admin/\">\n      <i class=\"fas fa-tachometer-alt me-2\"></i>\n      Dashboard\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/core/message') ? 'active' : '');
out += "\" href=\"admin/core/message/\">\n      <i class=\"fas fa-envelope me-2\"></i>\n      Message\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Photo</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/carousel') ? 'active' : '');
out += "\" href=\"admin/photo/carousel/\">\n      <i class=\"fas fa-images me-2\"></i>\n      Carousel\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/portfolio') ? 'active' : '');
out += "\" href=\"admin/photo/portfolio/\">\n      <i class=\"fas fa-image me-2\"></i>\n      Portfolio\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Interface</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/about') ? 'active' : '');
out += "\" href=\"admin/interface/about/\">\n      <i class=\"fas fa-id-card me-2\"></i>\n      About me\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/contact') ? 'active' : '');
out += "\" href=\"admin/interface/contact/\">\n      <i class=\"fas fa-address-book me-2\"></i>\n      My contact\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Account</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-username') ? 'active' : '');
out += "\" href=\"admin/account/change-username/\">\n      <i class=\"fas fa-user me-2\"></i>\n      Change username\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-password') ? 'active' : '');
out += "\" href=\"admin/account/change-password/\">\n      <i class=\"fas fa-key me-2\"></i>\n      Change password\n    </a>\n  </div>\n</div>\n    \n\n\n    \n    \n    \n\n    \n    \n    \n    \n  ";
return out;
};
renderers["admin/photo/carousel"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <nav class=\"navbar navbar-dark bg-dark shadow-sm fixed-top\">\n      <div class=\"container-fluid\">\n        <button class=\"navbar-toggler px-2\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#sidebar\">\n          <i class=\"fas fa-bars mx-1\"></i>\n          <span class=\"d-none d-md-inline me-1\">Menu</span>\n        </button>\n        <h6 class=\"title fw-bold mb-0\">Carousel</h6>\n        <form action=\"/logout\" method=\"POST\" class=\"d-flex\">\n          ";
out += "\n          <button type=\"submit\" class=\"btn btn-sm btn-outline-success\">Logout</button>\n        </form>\n      </div>\n    </nav>\n\n    <main class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6\">\n          <div class=\"card border-0\">\n            <div class=\"card-body\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n\n              ";
out += "\n              \n  <div id=\"photo-list\">\n    <button class=\"btn btn-primary mb-2\" data-bs-toggle=\"modal\" data-bs-target=\"#newPhotoModal\"><i class=\"fas fa-plus me-1\"></i> New photo</button>\n\n    <table class=\"table text-center\">\n      <thead>\n        <tr>\n          <th scope=\"col\">Photo</th>\n          <th scope=\"col\">Action</th>\n        </tr>\n      </thead>\n      <tbody>\n        ";
for (const photo of photos) {
out += "\n          <tr>\n            <td class=\"w-50\">\n              <img loading=\"lazy\" decoding=\"async\" src=\"";
out += esc(photoAsset(photo.filename, 400));
out += "\" alt=\"";
out += esc(photo.caption);
out += "\">\n            </td>\n            <td class=\"align-middle w-50\">\n              <button class=\"btn btn-sm btn-warning\" data-bs-toggle=\"modal\" data-bs-target=\"#editPhotoModal-";
out += esc(photo.id);
out += "\"><i class=\"fas fa-pencil-alt me-1\"></i> Edit</button>\n              <button class=\"btn btn-sm btn-danger delete\" data-id=\"";
out += esc(photo.id);
out += "\"><i class=\"fas fa-trash-alt me-1\"></i> Delete</button>\n            </td>\n          </tr>\n        ";
}
out += "\n      </tbody>\n    </table>\n\n    ";
out += "\n    <div class=\"modal fade\" id=\"newPhotoModal\" tabindex=\"-1\" aria-hidden=\"true\">\n      <div class=\"modal-dialog modal-dialog-centered\">\n        <div class=\"modal-content\">\n          <div class=\"modal-header border-0\">\n            <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"modal\" aria-label=\"Close\"></button>\n          </div>\n          <form>\n            <input type=\"hidden\" name=\"section\" value=\"";
out += esc(section);
out += "\">\n\n            <div class=\"modal-body py-0\">           \n              <div class=\"mb-1\">\n                <label for=\"new-photo\" class=\"form-label\">Upload photo</label>\n                <input type=\"file\" class=\"form-control\" id=\"new-photo\" name=\"photo\">\n                <div class=\"form-text text-danger mb-3\"></div>\n              </div>\n\n              <div class=\"mb-4\">\n                <label for=\"new-caption\" class=\"form-label\">Caption</label>\n                <textarea class=\"form-control\" id=\"new-caption\" name=\"caption\" maxlength=\"1000\" rows=\"5\"></textarea>\n                <div class=\"form-text text-danger\"></div>\n              </div>\n            </div>\n\n            <div class=\"modal-footer border-0\">\n              <button type=\"button\" class=\"btn btn-secondary\" data-bs-dismiss=\"modal\">Close</button>\n              <button type=\"submit\" class=\"btn btn-primary\">Post</button>\n              <button type=\"button\" class=\"btn btn-primary d-none\" disabled>\n                <span class=\"spinner-border spinner-border-sm\" role=\"status\" aria-hidden=\"true\"></span>\n                Loading...\n              </button>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n\n    ";
out += "\n    ";
for (const photo of photos) {
out += "\n      <div class=\"edit modal fade\" id=\"editPhotoModal-";
out += esc(photo.id);
out += "\" tabindex=\"-1\" aria-hidden=\"true\">\n        <div class=\"modal-dialog\">\n          <div class=\"modal-content\">\n            <div class=\"modal-header border-0\">\n              <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"modal\" aria-label=\"Close\"></button>\n            </div>\n            <form>\n              <input type=\"hidden\" name=\"_method\" value=\"PUT\">\n              <input type=\"hidden\" name=\"id\" value=\"";
out += esc(photo.id);
out += "\">\n\n              <div class=\"modal-body py-0\">\n                <div class=\"text-center mb-5\">\n                  <img class=\"shadow\" loading=\"lazy\" decoding=\"async\" src=\"";
out += esc(photoAsset(photo.filename, 800));
out += "\" alt=\"";
out += esc(photo.caption);
out += "\">\n                </div>\n                \n                <div class=\"mb-1\">\n                  <label for=\"edit-photo-";
out += esc(photo.id);
out += "\" class=\"form-label\">Update photo</label>\n                  <input type=\"file\" class=\"form-control\" id=\"edit-photo-";
out += esc(photo.id);
out += "\" name=\"photo\">\n                  <div class=\"form-text text-danger mb-3\"></div>\n                </div>\n\n                <div class=\"mb-4\">\n                  <label for=\"edit-caption-";
out += esc(photo.id);
out += "\" class=\"form-label\">Caption</label>\n                  <textarea class=\"form-control\" id=\"edit-caption-";
out += esc(photo.id);
out += "\" name=\"caption\" maxlength=\"1000\" rows=\"5\">";
out += esc(photo.caption);
out += "</textarea>\n                  <div class=\"form-text text-danger\"></div>\n                </div>\n              </div>\n              \n              <div class=\"modal-footer border-0\">\n                <button type=\"button\" class=\"btn btn-secondary\" data-bs-dismiss=\"modal\">Close</button>\n                <button type=\"submit\" class=\"btn btn-primary\">Update</button>\n                <button type=\"button\" class=\"btn btn-primary d-none\" disabled>\n                  <span class=\"spinner-border spinner-border-sm\" role=\"status\" aria-hidden=\"true\"></span>\n                  Loading...\n                </button>\n              </div>\n            </form>\n          </div>\n        </div>\n      </div>\n    ";
}
out += "\n  </div>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </main>\n    \n    ";
out += "\n    <div class=\"offcanvas offcanvas-start bg-dark\" tabindex=\"-1\" id=\"sidebar\" aria-labelledby=\"sidebarLabel\">\n  <div class=\"offcanvas-header\">\n    <div class=\"d-flex align-middle mx-auto\">\n      <i class=\"fas fa-tools fs-1 me-3\"></i>\n      <h5 class=\"offcanvas-title d-inline-block\" id=\"sidebarLabel\">\n        Admin Panel\n      </h5>\n    </div>\n    <button type=\"button\" class=\"btn\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\">\n      <i class=\"fas fa-times\"></i>\n    </button>\n  </div>\n  <div class=\"divider ms-3 mb-0\"></div>\n  <div class=\"offcanvas-body pt-0 pb-5\">\n    <a class=\"section-item ms-0 pt-3\" href=\"./\">\n      <i class=\"fas fa-home me-2\"></i>\n      Home\n    </a>\n    \n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Core</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin') ? 'active' : '');
out += "\" href=\"admin/\">\n      <i class=\"fas fa-tachometer-alt me-2\"></i>\n      Dashboard\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/core/message') ? 'active' : '');
out += "\" href=\"admin/core/message/\">\n      <i class=\"fas fa-envelope me-2\"></i>\n      Message\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Photo</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/carousel') ? 'active' : '');
out += "\" href=\"admin/photo/carousel/\">\n      <i class=\"fas fa-images me-2\"></i>\n      Carousel\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/portfolio') ? 'active' : '');
out += "\" href=\"admin/photo/portfolio/\">\n      <i class=\"fas fa-image me-2\"></i>\n      Portfolio\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Interface</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/about') ? 'active' : '');
out += "\" href=\"admin/interface/about/\">\n      <i class=\"fas fa-id-card me-2\"></i>\n      About me\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/contact') ? 'active' : '');
out += "\" href=\"admin/interface/contact/\">\n      <i class=\"fas fa-address-book me-2\"></i>\n      My contact\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Account</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-username') ? 'active' : '');
out += "\" href=\"admin/account/change-username/\">\n      <i class=\"fas fa-user me-2\"></i>\n      Change username\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-password') ? 'active' : '');
out += "\" href=\"admin/account/change-password/\">\n      <i class=\"fas fa-key me-2\"></i>\n      Change password\n    </a>\n  </div>\n</div>\n    \n\n\n    \n    \n    \n\n    \n    \n    \n    \n  ";
return out;
};
renderers["admin/photo/portfolio"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <nav class=\"navbar navbar-dark bg-dark shadow-sm fixed-top\">\n      <div class=\"container-fluid\">\n        <button class=\"navbar-toggler px-2\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#sidebar\">\n          <i class=\"fas fa-bars mx-1\"></i>\n          <span class=\"d-none d-md-inline me-1\">Menu</span>\n        </button>\n        <h6 class=\"title fw-bold mb-0\">Portfolio</h6>\n        <form action=\"/logout\" method=\"POST\" class=\"d-flex\">\n          ";
out += "\n          <button type=\"submit\" class=\"btn btn-sm btn-outline-success\">Logout</button>\n        </form>\n      </div>\n    </nav>\n\n    <main class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6\">\n          <div class=\"card border-0\">\n            <div class=\"card-body\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n\n              ";
out += "\n              \n  <div id=\"photo-list\">\n    <button class=\"btn btn-primary mb-2\" data-bs-toggle=\"modal\" data-bs-target=\"#newPhotoModal\"><i class=\"fas fa-plus me-1\"></i> New photo</button>\n\n    <table class=\"table text-center\">\n      <thead>\n        <tr>\n          <th scope=\"col\">Photo</th>\n          <th scope=\"col\">Action</th>\n        </tr>\n      </thead>\n      <tbody>\n        ";
for (const photo of photos) {
out += "\n          <tr>\n            <td class=\"w-50\">\n              <img loading=\"lazy\" decoding=\"async\" src=\"";
out += esc(photoAsset(photo.filename, 400));
out += "\" alt=\"";
out += esc(photo.caption);
out += "\">\n            </td>\n            <td class=\"align-middle w-50\">\n              <button class=\"btn btn-sm btn-warning\" data-bs-toggle=\"modal\" data-bs-target=\"#editPhotoModal-";
out += esc(photo.id);
out += "\"><i class=\"fas fa-pencil-alt me-1\"></i> Edit</button>\n              <button class=\"btn btn-sm btn-danger delete\" data-id=\"";
out += esc(photo.id);
out += "\"><i class=\"fas fa-trash-alt me-1\"></i> Delete</button>\n            </td>\n          </tr>\n        ";
}
out += "\n      </tbody>\n    </table>\n\n    ";
out += "\n    <div class=\"modal fade\" id=\"newPhotoModal\" tabindex=\"-1\" aria-hidden=\"true\">\n      <div class=\"modal-dialog modal-dialog-centered\">\n        <div class=\"modal-content\">\n          <div class=\"modal-header border-0\">\n            <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"modal\" aria-label=\"Close\"></button>\n          </div>\n          <form>\n            <input type=\"hidden\" name=\"section\" value=\"";
out += esc(section);
out += "\">\n\n            <div class=\"modal-body py-0\">           \n              <div class=\"mb-1\">\n                <label for=\"new-photo\" class=\"form-label\">Upload photo</label>\n                <input type=\"file\" class=\"form-control\" id=\"new-photo\" name=\"photo\">\n                <div class=\"form-text text-danger mb-3\"></div>\n              </div>\n\n              <div class=\"mb-4\">\n                <label for=\"new-caption\" class=\"form-label\">Caption</label>\n                <textarea class=\"form-control\" id=\"new-caption\" name=\"caption\" maxlength=\"1000\" rows=\"5\"></textarea>\n                <div class=\"form-text text-danger\"></div>\n              </div>\n            </div>\n\n            <div class=\"modal-footer border-0\">\n              <button type=\"button\" class=\"btn btn-secondary\" data-bs-dismiss=\"modal\">Close</button>\n              <button type=\"submit\" class=\"btn btn-primary\">Post</button>\n              <button type=\"button\" class=\"btn btn-primary d-none\" disabled>\n                <span class=\"spinner-border spinner-border-sm\" role=\"status\" aria-hidden=\"true\"></span>\n                Loading...\n              </button>\n            </div>\n          </form>\n        </div>\n      </div>\n    </div>\n\n    ";
out += "\n    ";
for (const photo of photos) {
out += "\n      <div class=\"edit modal fade\" id=\"editPhotoModal-";
out += esc(photo.id);
out += "\" tabindex=\"-1\" aria-hidden=\"true\">\n        <div class=\"modal-dialog\">\n          <div class=\"modal-content\">\n            <div class=\"modal-header border-0\">\n              <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"modal\" aria-label=\"Close\"></button>\n            </div>\n            <form>\n              <input type=\"hidden\" name=\"_method\" value=\"PUT\">\n              <input type=\"hidden\" name=\"id\" value=\"";
out += esc(photo.id);
out += "\">\n\n              <div class=\"modal-body py-0\">\n                <div class=\"text-center mb-5\">\n                  <img class=\"shadow\" loading=\"lazy\" decoding=\"async\" src=\"";
out += esc(photoAsset(photo.filename, 800));
out += "\" alt=\"";
out += esc(photo.caption);
out += "\">\n                </div>\n                \n                <div class=\"mb-1\">\n                  <label for=\"edit-photo-";
out += esc(photo.id);
out += "\" class=\"form-label\">Update photo</label>\n                  <input type=\"file\" class=\"form-control\" id=\"edit-photo-";
out += esc(photo.id);
out += "\" name=\"photo\">\n                  <div class=\"form-text text-danger mb-3\"></div>\n                </div>\n\n                <div class=\"mb-4\">\n                  <label for=\"edit-caption-";
out += esc(photo.id);
out += "\" class=\"form-label\">Caption</label>\n                  <textarea class=\"form-control\" id=\"edit-caption-";
out += esc(photo.id);
out += "\" name=\"caption\" maxlength=\"1000\" rows=\"5\">";
out += esc(photo.caption);
out += "</textarea>\n                  <div class=\"form-text text-danger\"></div>\n                </div>\n              </div>\n              \n              <div class=\"modal-footer border-0\">\n                <button type=\"button\" class=\"btn btn-secondary\" data-bs-dismiss=\"modal\">Close</button>\n                <button type=\"submit\" class=\"btn btn-primary\">Update</button>\n                <button type=\"button\" class=\"btn btn-primary d-none\" disabled>\n                  <span class=\"spinner-border spinner-border-sm\" role=\"status\" aria-hidden=\"true\"></span>\n                  Loading...\n                </button>\n              </div>\n            </form>\n          </div>\n        </div>\n      </div>\n    ";
}
out += "\n  </div>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </main>\n    \n    ";
out += "\n    <div class=\"offcanvas offcanvas-start bg-dark\" tabindex=\"-1\" id=\"sidebar\" aria-labelledby=\"sidebarLabel\">\n  <div class=\"offcanvas-header\">\n    <div class=\"d-flex align-middle mx-auto\">\n      <i class=\"fas fa-tools fs-1 me-3\"></i>\n      <h5 class=\"offcanvas-title d-inline-block\" id=\"sidebarLabel\">\n        Admin Panel\n      </h5>\n    </div>\n    <button type=\"button\" class=\"btn\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\">\n      <i class=\"fas fa-times\"></i>\n    </button>\n  </div>\n  <div class=\"divider ms-3 mb-0\"></div>\n  <div class=\"offcanvas-body pt-0 pb-5\">\n    <a class=\"section-item ms-0 pt-3\" href=\"./\">\n      <i class=\"fas fa-home me-2\"></i>\n      Home\n    </a>\n    \n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Core</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin') ? 'active' : '');
out += "\" href=\"admin/\">\n      <i class=\"fas fa-tachometer-alt me-2\"></i>\n      Dashboard\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/core/message') ? 'active' : '');
out += "\" href=\"admin/core/message/\">\n      <i class=\"fas fa-envelope me-2\"></i>\n      Message\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Photo</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/carousel') ? 'active' : '');
out += "\" href=\"admin/photo/carousel/\">\n      <i class=\"fas fa-images me-2\"></i>\n      Carousel\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/portfolio') ? 'active' : '');
out += "\" href=\"admin/photo/portfolio/\">\n      <i class=\"fas fa-image me-2\"></i>\n      Portfolio\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Interface</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/about') ? 'active' : '');
out += "\" href=\"admin/interface/about/\">\n      <i class=\"fas fa-id-card me-2\"></i>\n      About me\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/contact') ? 'active' : '');
out += "\" href=\"admin/interface/contact/\">\n      <i class=\"fas fa-address-book me-2\"></i>\n      My contact\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Account</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-username') ? 'active' : '');
out += "\" href=\"admin/account/change-username/\">\n      <i class=\"fas fa-user me-2\"></i>\n      Change username\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-password') ? 'active' : '');
out += "\" href=\"admin/account/change-password/\">\n      <i class=\"fas fa-key me-2\"></i>\n      Change password\n    </a>\n  </div>\n</div>\n    \n\n\n    \n    \n    \n\n    \n    \n    \n    \n  ";
return out;
};
renderers["admin/interface/about"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <nav class=\"navbar navbar-dark bg-dark shadow-sm fixed-top\">\n      <div class=\"container-fluid\">\n        <button class=\"navbar-toggler px-2\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#sidebar\">\n          <i class=\"fas fa-bars mx-1\"></i>\n          <span class=\"d-none d-md-inline me-1\">Menu</span>\n        </button>\n        <h6 class=\"title fw-bold mb-0\">About Me</h6>\n        <form action=\"/logout\" method=\"POST\" class=\"d-flex\">\n          ";
out += "\n          <button type=\"submit\" class=\"btn btn-sm btn-outline-success\">Logout</button>\n        </form>\n      </div>\n    </nav>\n\n    <main class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6\">\n          <div class=\"card border-0\">\n            <div class=\"card-body\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n\n              ";
out += "\n              \n  <div id=\"about-me\">\n    <div class=\"text-center\">\n      <img class=\"admin-photo shadow mb-4\" src=\"";
out += esc(profileAsset(admin.photo));
out += "\" alt=\"";
out += esc(admin.first_name + admin.last_name);
out += "\">\n    </div>\n\n    <form action=\"/admin/interface/about/update\" enctype=\"multipart/form-data\" method=\"POST\">\n      ";
out += "\n      <input type=\"hidden\" id=\"skill-list\" name=\"skill\" value=\"";
out += esc(admin.skills);
out += "\">\n\n      <div class=\"mb-3\">\n        <label for=\"photo\" class=\"form-label\">Update photo</label>\n        <input class=\"form-control ";
if (errors['photo']) { const message = errors['photo'];
out += " is-invalid ";
}
out += "\" type=\"file\" id=\"photo\" name=\"photo\">\n        ";
if (errors['photo']) { const message = errors['photo'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n\n      <div class=\"mb-3\">\n        <div class=\"row\">\n          <div class=\"col\">\n            <label for=\"first-name\" class=\"form-label\">First name</label>\n            <input type=\"text\" class=\"form-control ";
if (errors['first_name']) { const message = errors['first_name'];
out += " is-invalid ";
}
out += "\" id=\"first-name\" name=\"first_name\" value=\"";
out += esc(admin.first_name);
out += "\">\n            ";
if (errors['first_name']) { const message = errors['first_name'];
out += "\n              <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n            ";
}
out += "\n          </div>\n          <div class=\"col\">\n            <label for=\"last-name\" class=\"form-label\">Last name</label>\n            <input type=\"text\" class=\"form-control ";
if (errors['last_name']) { const message = errors['last_name'];
out += " is-invalid ";
}
out += "\" id=\"last-name\" name=\"last_name\" value=\"";
out += esc(admin.last_name);
out += "\">\n            ";
if (errors['last_name']) { const message = errors['last_name'];
out += "\n              <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n            ";
}
out += "\n          </div>\n        </div>\n      </div>\n\n      <div class=\"mb-4\">\n        <label for=\"bio\" class=\"form-label\">Bio</label>\n        <textarea class=\"form-control ";
if (errors['bio']) { const message = errors['bio'];
out += " is-invalid ";
}
out += "\" id=\"bio\" name=\"bio\" maxlength=\"1000\" rows=\"5\">";
out += esc(admin.bio);
out += "</textarea>\n        ";
if (errors['bio']) { const message = errors['bio'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n\n      <p class=\"d-inline-block form-label me-2 my-auto\">Skill</p>\n      <button type=\"button\" class=\"btn btn-sm btn-success\" data-bs-toggle=\"modal\" data-bs-target=\"#newSkillModal\"><i class=\"fas fa-plus\"></i></button>\n\n      <div class=\"card mt-2 mb-5\">\n        <div class=\"card-body\" id=\"skill-container\">\n          ";
for (const skill of JSON.parse(admin.skills)) {
out += "\n            <div class=\"row align-items-end mb-3\" id=\"skill-";
out += esc(skill.id);
out += "\">\n              <div class=\"col\">\n                <p class=\"mb-1\">\n                  <span class=\"name\">";
out += esc(skill.name);
out += "</span>\n                  <span class=\"percentage ms-3\">";
out += esc(skill.percentage);
out += "</span>\n                </p>\n                <div class=\"progress\">\n                  <div class=\"progress-bar\" role=\"progressbar\" style=\"width: ";
out += esc(skill.percentage);
out += "%\"></div>\n                </div>\n              </div>\n              <div class=\"col-auto\">\n                <button type=\"button\" class=\"btn btn-sm btn-warning\" data-bs-toggle=\"modal\" data-bs-target=\"#editSkillModal-";
out += esc(skill.id);
out += "\"><i class=\"fas fa-pencil-alt\"></i></button>\n                <button type=\"button\" class=\"btn btn-sm btn-danger delete\" data-id=\"";
out += esc(skill.id);
out += "\"><i class=\"fas fa-trash-alt\"></i></button>\n              </div>\n            </div>\n          ";
}
out += "\n        </div>\n      </div>\n\n      <button type=\"submit\" class=\"btn btn-primary float-end\"><i class=\"fas fa-save me-1\"></i> Save</button>\n    </form>\n\n\n\n    ";
out += "\n    <div class=\"modal fade\" id=\"newSkillModal\" tabindex=\"-1\" aria-hidden=\"true\">\n      <div class=\"modal-dialog modal-dialog-centered\">\n        <div class=\"modal-content\">\n          <div class=\"modal-header border-0\">\n            <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"modal\" aria-label=\"Close\"></button>\n          </div>\n          <div class=\"modal-body py-0\">           \n            <div class=\"mb-3\">\n              <label for=\"new-skill-name\" class=\"form-label\">Name</label>\n              <input type=\"text\" class=\"form-control\" id=\"new-skill-name\" placeholder=\"Photography\">\n            </div>\n            \n            <div class=\"mb-3\">\n              <label for=\"new-skill-percentage\" class=\"form-label mb-0\">Percentage (%)</label>\n              <div class=\"row align-items-center\">\n                <div class=\"col\">\n                  <input type=\"range\" class=\"skill-percentage-slider form-range h-auto w-100\" id=\"new-skill-percentage-slider\" min=\"0\" max=\"100\" step=\"5\">\n                </div>\n                <div class=\"col-auto\">\n                  <input type=\"number\" class=\"skill-percentage form-control w-auto ms-auto\" id=\"new-skill-percentage\" min=\"0\" max=\"100\" value=\"50\">\n                </div>\n              </div>\n            </div>\n          </div>\n\n          <div class=\"modal-footer border-0\">\n            <button class=\"btn btn-secondary\" data-bs-dismiss=\"modal\">Close</button>\n            <button class=\"btn btn-primary\" id=\"new-skill-submit\">Add</button>\n          </div>\n        </div>\n      </div>\n    </div>\n\n    ";
out += "\n    ";
for (const skill of JSON.parse(admin.skills)) {
out += "\n      <div class=\"edit modal fade\" id=\"editSkillModal-";
out += esc(skill.id);
out += "\" tabindex=\"-1\" aria-hidden=\"true\">\n        <div class=\"modal-dialog modal-dialog-centered\">\n          <div class=\"modal-content\">\n            <div class=\"modal-header border-0\">\n              <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"modal\" aria-label=\"Close\"></button>\n            </div>\n            <div class=\"modal-body py-0\">           \n              <div class=\"mb-3\">\n                <label for=\"edit-skill-name\" class=\"form-label\">Name</label>\n                <input type=\"text\" class=\"form-control\" id=\"edit-skill-name-";
out += esc(skill.id);
out += "\" value=\"";
out += esc(skill.name);
out += "\">\n              </div>\n              \n              <div class=\"mb-3\">\n                <label for=\"edit-skill-percentage-";
out += esc(skill.id);
out += "\" class=\"form-label mb-0\">Percentage (%)</label>\n                <div class=\"row align-items-center\">\n                  <div class=\"col\">\n                    <input type=\"range\" class=\"skill-percentage-slider form-range h-auto w-100\" id=\"edit-skill-percentage-slider-";
out += esc(skill.id);
out += "\" min=\"0\" max=\"100\" step=\"5\" value=\"";
out += esc(skill.percentage);
out += "\">\n                  </div>\n                  <div class=\"col-auto\">\n                    <input type=\"number\" class=\"skill-percentage form-control w-auto ms-auto\" id=\"edit-skill-percentage-";
out += esc(skill.id);
out += "\" min=\"0\" max=\"100\" value=\"";
out += esc(skill.percentage);
out += "\">\n                  </div>\n                </div>\n              </div>\n            </div>\n\n            <div class=\"modal-footer border-0\">\n              <button class=\"btn btn-secondary\" data-bs-dismiss=\"modal\">Close</button>\n              <button class=\"btn btn-primary edit-skill-submit\" data-id=\"";
out += esc(skill.id);
out += "\">Update</button>\n            </div>\n          </div>\n        </div>\n      </div>\n    ";
}
out += "\n\n    ";
out += "\n    <div id=\"temp-edit-modal-container\"></div>\n  </div>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </main>\n    \n    ";
out += "\n    <div class=\"offcanvas offcanvas-start bg-dark\" tabindex=\"-1\" id=\"sidebar\" aria-labelledby=\"sidebarLabel\">\n  <div class=\"offcanvas-header\">\n    <div class=\"d-flex align-middle mx-auto\">\n      <i class=\"fas fa-tools fs-1 me-3\"></i>\n      <h5 class=\"offcanvas-title d-inline-block\" id=\"sidebarLabel\">\n        Admin Panel\n      </h5>\n    </div>\n    <button type=\"button\" class=\"btn\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\">\n      <i class=\"fas fa-times\"></i>\n    </button>\n  </div>\n  <div class=\"divider ms-3 mb-0\"></div>\n  <div class=\"offcanvas-body pt-0 pb-5\">\n    <a class=\"section-item ms-0 pt-3\" href=\"./\">\n      <i class=\"fas fa-home me-2\"></i>\n      Home\n    </a>\n    \n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Core</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin') ? 'active' : '');
out += "\" href=\"admin/\">\n      <i class=\"fas fa-tachometer-alt me-2\"></i>\n      Dashboard\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/core/message') ? 'active' : '');
out += "\" href=\"admin/core/message/\">\n      <i class=\"fas fa-envelope me-2\"></i>\n      Message\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Photo</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/carousel') ? 'active' : '');
out += "\" href=\"admin/photo/carousel/\">\n      <i class=\"fas fa-images me-2\"></i>\n      Carousel\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/portfolio') ? 'active' : '');
out += "\" href=\"admin/photo/portfolio/\">\n      <i class=\"fas fa-image me-2\"></i>\n      Portfolio\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Interface</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/about') ? 'active' : '');
out += "\" href=\"admin/interface/about/\">\n      <i class=\"fas fa-id-card me-2\"></i>\n      About me\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/contact') ? 'active' : '');
out += "\" href=\"admin/interface/contact/\">\n      <i class=\"fas fa-address-book me-2\"></i>\n      My contact\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Account</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-username') ? 'active' : '');
out += "\" href=\"admin/account/change-username/\">\n      <i class=\"fas fa-user me-2\"></i>\n      Change username\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-password') ? 'active' : '');
out += "\" href=\"admin/account/change-password/\">\n      <i class=\"fas fa-key me-2\"></i>\n      Change password\n    </a>\n  </div>\n</div>\n    \n\n\n    \n    \n    \n\n    \n    \n    \n    \n  ";
return out;
};
renderers["admin/interface/contact"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <nav class=\"navbar navbar-dark bg-dark shadow-sm fixed-top\">\n      <div class=\"container-fluid\">\n        <button class=\"navbar-toggler px-2\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#sidebar\">\n          <i class=\"fas fa-bars mx-1\"></i>\n          <span class=\"d-none d-md-inline me-1\">Menu</span>\n        </button>\n        <h6 class=\"title fw-bold mb-0\">My Contact</h6>\n        <form action=\"/logout\" method=\"POST\" class=\"d-flex\">\n          ";
out += "\n          <button type=\"submit\" class=\"btn btn-sm btn-outline-success\">Logout</button>\n        </form>\n      </div>\n    </nav>\n\n    <main class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6\">\n          <div class=\"card border-0\">\n            <div class=\"card-body\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n\n              ";
out += "\n              \n  <div id=\"my-contact\">\n    <form action=\"/admin/interface/contact/update\" method=\"POST\">\n      ";
out += "\n\n      <div class=\"mb-4\">\n        <label for=\"greetings\" class=\"form-label\">\n          <i class=\"fas fa-smile me-1\"></i>\n          Greetings\n        </label>\n        <textarea class=\"form-control ";
if (errors['greetings']) { const message = errors['greetings'];
out += " is-invalid ";
}
out += "\" id=\"greetings\" name=\"greetings\" maxlength=\"1000\" rows=\"5\">";
out += esc(admin.greetings);
out += "</textarea>\n        ";
if (errors['greetings']) { const message = errors['greetings'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n\n      <div class=\"mb-3\">\n        <label for=\"email\" class=\"form-label\">\n          <i class=\"fas fa-envelope me-1\"></i>\n          Email\n        </label>\n        <input type=\"text\" class=\"form-control ";
if (errors['email']) { const message = errors['email'];
out += " is-invalid ";
}
out += "\" id=\"email\" name=\"email\" placeholder=\"photocraft8@gmail.com\" value=\"";
out += esc(admin.email);
out += "\">\n        ";
if (errors['email']) { const message = errors['email'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n      \n      <div class=\"mb-3\">\n        <label for=\"phone\" class=\"form-label\">\n          <i class=\"fas fa-phone me-1\"></i>\n          Phone\n        </label>\n        <input type=\"text\" class=\"form-control ";
if (errors['phone']) { const message = errors['phone'];
out += " is-invalid ";
}
out += "\" id=\"phone\" name=\"phone\" placeholder=\"081234567890\" value=\"";
out += esc(admin.phone);
out += "\">\n        ";
if (errors['phone']) { const message = errors['phone'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n      \n      <div class=\"mb-3\">\n        <label for=\"location\" class=\"form-label\">\n          <i class=\"fas fa-map-marker-alt me-1\"></i>\n          Location\n        </label>\n        <input type=\"text\" class=\"form-control ";
if (errors['location']) { const message = errors['location'];
out += " is-invalid ";
}
out += "\" id=\"location\" name=\"location\" placeholder=\"Medan, ID\" value=\"";
out += esc(admin.location);
out += "\">\n        ";
if (errors['location']) { const message = errors['location'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n      \n      <div class=\"mb-3\">\n        <label for=\"facebook\" class=\"form-label\">\n          <i class=\"fab fa-facebook-f me-1\"></i>\n          Facebook\n        </label>\n        <input type=\"text\" class=\"form-control ";
if (errors['facebook']) { const message = errors['facebook'];
out += " is-invalid ";
}
out += "\" id=\"facebook\" name=\"facebook\" placeholder=\"Facebook username\" value=\"";
out += esc(admin.facebook);
out += "\">\n        ";
if (errors['facebook']) { const message = errors['facebook'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n\n      <div class=\"mb-3\">\n        <label for=\"twitter\" class=\"form-label\">\n          <i class=\"fab fa-twitter me-1\"></i>\n          Twitter\n        </label>\n        <input type=\"text\" class=\"form-control ";
if (errors['twitter']) { const message = errors['twitter'];
out += " is-invalid ";
}
out += "\" id=\"twitter\" name=\"twitter\" placeholder=\"Twitter username\" value=\"";
out += esc(admin.twitter);
out += "\">\n        ";
if (errors['twitter']) { const message = errors['twitter'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n\n      <div class=\"mb-3\">\n        <label for=\"telegram\" class=\"form-label\">\n          <i class=\"fab fa-telegram-plane me-1\"></i>\n          Telegram\n        </label>\n        <input type=\"text\" class=\"form-control ";
if (errors['telegram']) { const message = errors['telegram'];
out += " is-invalid ";
}
out += "\" id=\"telegram\" name=\"telegram\" placeholder=\"Telegram username\" value=\"";
out += esc(admin.telegram);
out += "\">\n        ";
if (errors['telegram']) { const message = errors['telegram'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n\n      <div class=\"mb-3\">\n        <label for=\"instagram\" class=\"form-label\">\n          <i class=\"fab fa-instagram me-1\"></i>\n          Instagram\n        </label>\n        <input type=\"text\" class=\"form-control ";
if (errors['instagram']) { const message = errors['instagram'];
out += " is-invalid ";
}
out += "\" id=\"instagram\" name=\"instagram\" placeholder=\"Instagram username\" value=\"";
out += esc(admin.instagram);
out += "\">\n        ";
if (errors['instagram']) { const message = errors['instagram'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n\n      <div class=\"mb-5\">\n        <label for=\"whatsapp\" class=\"form-label\">\n          <i class=\"fab fa-whatsapp me-1\"></i>\n          WhatsApp\n        </label>\n        <input type=\"text\" class=\"form-control ";
if (errors['whatsapp']) { const message = errors['whatsapp'];
out += " is-invalid ";
}
out += "\" id=\"whatsapp\" name=\"whatsapp\" placeholder=\"+6281234567890\" value=\"";
out += esc(admin.whatsapp);
out += "\">\n        ";
if (errors['whatsapp']) { const message = errors['whatsapp'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n\n      <button type=\"submit\" class=\"btn btn-primary float-end\"><i class=\"fas fa-save text-white me-1\"></i> Save</button>\n    </form>\n  </div>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </main>\n    \n    ";
out += "\n    <div class=\"offcanvas offcanvas-start bg-dark\" tabindex=\"-1\" id=\"sidebar\" aria-labelledby=\"sidebarLabel\">\n  <div class=\"offcanvas-header\">\n    <div class=\"d-flex align-middle mx-auto\">\n      <i class=\"fas fa-tools fs-1 me-3\"></i>\n      <h5 class=\"offcanvas-title d-inline-block\" id=\"sidebarLabel\">\n        Admin Panel\n      </h5>\n    </div>\n    <button type=\"button\" class=\"btn\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\">\n      <i class=\"fas fa-times\"></i>\n    </button>\n  </div>\n  <div class=\"divider ms-3 mb-0\"></div>\n  <div class=\"offcanvas-body pt-0 pb-5\">\n    <a class=\"section-item ms-0 pt-3\" href=\"./\">\n      <i class=\"fas fa-home me-2\"></i>\n      Home\n    </a>\n    \n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Core</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin') ? 'active' : '');
out += "\" href=\"admin/\">\n      <i class=\"fas fa-tachometer-alt me-2\"></i>\n      Dashboard\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/core/message') ? 'active' : '');
out += "\" href=\"admin/core/message/\">\n      <i class=\"fas fa-envelope me-2\"></i>\n      Message\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Photo</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/carousel') ? 'active' : '');
out += "\" href=\"admin/photo/carousel/\">\n      <i class=\"fas fa-images me-2\"></i>\n      Carousel\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/portfolio') ? 'active' : '');
out += "\" href=\"admin/photo/portfolio/\">\n      <i class=\"fas fa-image me-2\"></i>\n      Portfolio\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Interface</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/about') ? 'active' : '');
out += "\" href=\"admin/interface/about/\">\n      <i class=\"fas fa-id-card me-2\"></i>\n      About me\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/contact') ? 'active' : '');
out += "\" href=\"admin/interface/contact/\">\n      <i class=\"fas fa-address-book me-2\"></i>\n      My contact\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Account</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-username') ? 'active' : '');
out += "\" href=\"admin/account/change-username/\">\n      <i class=\"fas fa-user me-2\"></i>\n      Change username\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-password') ? 'active' : '');
out += "\" href=\"admin/account/change-password/\">\n      <i class=\"fas fa-key me-2\"></i>\n      Change password\n    </a>\n  </div>\n</div>\n    \n\n\n    \n    \n    \n\n    \n    \n    \n    \n  ";
return out;
};
renderers["admin/account/change-username"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <nav class=\"navbar navbar-dark bg-dark shadow-sm fixed-top\">\n      <div class=\"container-fluid\">\n        <button class=\"navbar-toggler px-2\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#sidebar\">\n          <i class=\"fas fa-bars mx-1\"></i>\n          <span class=\"d-none d-md-inline me-1\">Menu</span>\n        </button>\n        <h6 class=\"title fw-bold mb-0\">Change Username</h6>\n        <form action=\"/logout\" method=\"POST\" class=\"d-flex\">\n          ";
out += "\n          <button type=\"submit\" class=\"btn btn-sm btn-outline-success\">Logout</button>\n        </form>\n      </div>\n    </nav>\n\n    <main class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6\">\n          <div class=\"card border-0\">\n            <div class=\"card-body\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n\n              ";
out += "\n              \n  <div id=\"change-username\">\n    <form action=\"/admin/account/change-username\" method=\"POST\">\n      ";
out += "\n\n      <div class=\"mb-5\">\n        <label for=\"username\" class=\"form-label\">New username</label>\n        <input type=\"text\" class=\"form-control ";
if (errors['username']) { const message = errors['username'];
out += " is-invalid ";
}
out += "\" id=\"username\" name=\"username\" value=\"";
out += esc(old('username'));
out += "\" autofocus>\n        ";
if (errors['username']) { const message = errors['username'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n\n      <button type=\"submit\" class=\"btn btn-primary float-end\">Change my username</button>\n    </form>\n  </div>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </main>\n    \n    ";
out += "\n    <div class=\"offcanvas offcanvas-start bg-dark\" tabindex=\"-1\" id=\"sidebar\" aria-labelledby=\"sidebarLabel\">\n  <div class=\"offcanvas-header\">\n    <div class=\"d-flex align-middle mx-auto\">\n      <i class=\"fas fa-tools fs-1 me-3\"></i>\n      <h5 class=\"offcanvas-title d-inline-block\" id=\"sidebarLabel\">\n        Admin Panel\n      </h5>\n    </div>\n    <button type=\"button\" class=\"btn\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\">\n      <i class=\"fas fa-times\"></i>\n    </button>\n  </div>\n  <div class=\"divider ms-3 mb-0\"></div>\n  <div class=\"offcanvas-body pt-0 pb-5\">\n    <a class=\"section-item ms-0 pt-3\" href=\"./\">\n      <i class=\"fas fa-home me-2\"></i>\n      Home\n    </a>\n    \n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Core</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin') ? 'active' : '');
out += "\" href=\"admin/\">\n      <i class=\"fas fa-tachometer-alt me-2\"></i>\n      Dashboard\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/core/message') ? 'active' : '');
out += "\" href=\"admin/core/message/\">\n      <i class=\"fas fa-envelope me-2\"></i>\n      Message\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Photo</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/carousel') ? 'active' : '');
out += "\" href=\"admin/photo/carousel/\">\n      <i class=\"fas fa-images me-2\"></i>\n      Carousel\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/portfolio') ? 'active' : '');
out += "\" href=\"admin/photo/portfolio/\">\n      <i class=\"fas fa-image me-2\"></i>\n      Portfolio\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Interface</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/about') ? 'active' : '');
out += "\" href=\"admin/interface/about/\">\n      <i class=\"fas fa-id-card me-2\"></i>\n      About me\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/contact') ? 'active' : '');
out += "\" href=\"admin/interface/contact/\">\n      <i class=\"fas fa-address-book me-2\"></i>\n      My contact\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Account</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-username') ? 'active' : '');
out += "\" href=\"admin/account/change-username/\">\n      <i class=\"fas fa-user me-2\"></i>\n      Change username\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-password') ? 'active' : '');
out += "\" href=\"admin/account/change-password/\">\n      <i class=\"fas fa-key me-2\"></i>\n      Change password\n    </a>\n  </div>\n</div>\n    \n\n\n    \n    \n    \n\n    \n    \n    \n    \n  ";
return out;
};
renderers["admin/account/change-password"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <nav class=\"navbar navbar-dark bg-dark shadow-sm fixed-top\">\n      <div class=\"container-fluid\">\n        <button class=\"navbar-toggler px-2\" type=\"button\" data-bs-toggle=\"offcanvas\" data-bs-target=\"#sidebar\">\n          <i class=\"fas fa-bars mx-1\"></i>\n          <span class=\"d-none d-md-inline me-1\">Menu</span>\n        </button>\n        <h6 class=\"title fw-bold mb-0\">Change Password</h6>\n        <form action=\"/logout\" method=\"POST\" class=\"d-flex\">\n          ";
out += "\n          <button type=\"submit\" class=\"btn btn-sm btn-outline-success\">Logout</button>\n        </form>\n      </div>\n    </nav>\n\n    <main class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6\">\n          <div class=\"card border-0\">\n            <div class=\"card-body\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n\n              ";
out += "\n              \n  <div id=\"change-password\">\n    <form action=\"/admin/account/change-password\" method=\"POST\">\n      ";
out += "\n\n      <div class=\"mb-3\">\n        <label for=\"old-password\" class=\"form-label\">Old password</label>\n        <input type=\"password\" class=\"form-control ";
if (errors['old_password']) { const message = errors['old_password'];
out += " is-invalid ";
}
out += "\" id=\"old-password\" name=\"old_password\" autocomplete=\"current-password\" autofocus>\n        ";
if (errors['old_password']) { const message = errors['old_password'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n\n      <div class=\"mb-3\">\n        <label for=\"new-password\" class=\"form-label\">New password</label>\n        <input type=\"password\" class=\"form-control ";
if (errors['new_password']) { const message = errors['new_password'];
out += " is-invalid ";
}
out += "\" id=\"new-password\" name=\"new_password\" autocomplete=\"new-password\">\n        ";
if (errors['new_password']) { const message = errors['new_password'];
out += "\n          <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n        ";
}
out += "\n      </div>\n\n      <div class=\"mb-5\">\n        <label for=\"new-password-confirm\" class=\"form-label\">Confirm new password</label>\n        <input type=\"password\" class=\"form-control\" id=\"new-password-confirm\" name=\"new_password_confirmation\" autocomplete=\"new-password\">\n      </div>\n\n      <button type=\"submit\" class=\"btn btn-primary float-end\">Update password</button>\n    </form>\n  </div>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </main>\n    \n    ";
out += "\n    <div class=\"offcanvas offcanvas-start bg-dark\" tabindex=\"-1\" id=\"sidebar\" aria-labelledby=\"sidebarLabel\">\n  <div class=\"offcanvas-header\">\n    <div class=\"d-flex align-middle mx-auto\">\n      <i class=\"fas fa-tools fs-1 me-3\"></i>\n      <h5 class=\"offcanvas-title d-inline-block\" id=\"sidebarLabel\">\n        Admin Panel\n      </h5>\n    </div>\n    <button type=\"button\" class=\"btn\" data-bs-dismiss=\"offcanvas\" aria-label=\"Close\">\n      <i class=\"fas fa-times\"></i>\n    </button>\n  </div>\n  <div class=\"divider ms-3 mb-0\"></div>\n  <div class=\"offcanvas-body pt-0 pb-5\">\n    <a class=\"section-item ms-0 pt-3\" href=\"./\">\n      <i class=\"fas fa-home me-2\"></i>\n      Home\n    </a>\n    \n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Core</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin') ? 'active' : '');
out += "\" href=\"admin/\">\n      <i class=\"fas fa-tachometer-alt me-2\"></i>\n      Dashboard\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/core/message') ? 'active' : '');
out += "\" href=\"admin/core/message/\">\n      <i class=\"fas fa-envelope me-2\"></i>\n      Message\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Photo</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/carousel') ? 'active' : '');
out += "\" href=\"admin/photo/carousel/\">\n      <i class=\"fas fa-images me-2\"></i>\n      Carousel\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/photo/portfolio') ? 'active' : '');
out += "\" href=\"admin/photo/portfolio/\">\n      <i class=\"fas fa-image me-2\"></i>\n      Portfolio\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Interface</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/about') ? 'active' : '');
out += "\" href=\"admin/interface/about/\">\n      <i class=\"fas fa-id-card me-2\"></i>\n      About me\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/interface/contact') ? 'active' : '');
out += "\" href=\"admin/interface/contact/\">\n      <i class=\"fas fa-address-book me-2\"></i>\n      My contact\n    </a>\n\n    <div class=\"divider w-100\"></div>\n    <p class=\"section-title\">Account</p>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-username') ? 'active' : '');
out += "\" href=\"admin/account/change-username/\">\n      <i class=\"fas fa-user me-2\"></i>\n      Change username\n    </a>\n    <a class=\"section-item ";
out += esc(isRoute('admin/account/change-password') ? 'active' : '');
out += "\" href=\"admin/account/change-password/\">\n      <i class=\"fas fa-key me-2\"></i>\n      Change password\n    </a>\n  </div>\n</div>\n    \n\n\n    \n    \n    \n\n    \n    \n    \n    \n  ";
return out;
};
renderers["login"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <div class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6 py-5\">\n          <div class=\"text-center mb-4\">\n            <a href=\"";
out += esc(isRoute('login') ? './' : 'login/');
out += "\" class=\"logo d-inline-block bg-dark p-3\">\n              <i class=\"fas fa-camera\"></i>\n            </a>\n            <h5>Login</h5>\n          </div>\n\n          <div class=\"card\">\n            <div class=\"card-body px-4 py-5\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n              \n              ";
out += "\n              \n  <p class=\"small text-muted mb-4\">Demo login: <strong>admin</strong> / <strong>smile</strong> (initial credentials). Changes stay in this browser tab.</p>\n  <form action=\"/login\" method=\"POST\">\n    ";
out += "\n\n    <div class=\"mb-3\">\n      <label for=\"username\" class=\"form-label\">Username</label>\n      <input type=\"text\" class=\"form-control ";
if (errors['username']) { const message = errors['username'];
out += " is-invalid ";
}
out += "\" id=\"username\" name=\"username\" value=\"";
out += esc(old('username'));
out += "\" autocomplete=\"username\" autofocus>\n      ";
if (errors['username']) { const message = errors['username'];
out += "\n        <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n      ";
}
out += "\n    </div>\n\n    <div class=\"mb-3\">\n      <label for=\"password\" class=\"form-label\">Password</label>\n      <a class=\"small text-decoration-none float-end\" href=\"forgot-password/\">Forgot password?</a>\n      <input type=\"password\" class=\"form-control ";
if (errors['password']) { const message = errors['password'];
out += " is-invalid ";
}
out += "\" name=\"password\" id=\"password\" autocomplete=\"current-password\">\n      ";
if (errors['password']) { const message = errors['password'];
out += "\n        <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n      ";
}
out += "\n    </div>\n\n    <div class=\"form-check mb-5\">\n      <input type=\"checkbox\" class=\"form-check-input\" id=\"remember\" name=\"remember\" ";
out += esc(old('remember') ? 'checked' : '');
out += ">\n      <label class=\"form-check-label\" for=\"remember\">Remember me</label>\n    </div>\n    <button type=\"submit\" class=\"btn btn-primary float-end\">Login</button>\n  </form>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n    \n    \n  ";
return out;
};
renderers["forgot-password"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <div class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6 py-5\">\n          <div class=\"text-center mb-4\">\n            <a href=\"";
out += esc(isRoute('login') ? './' : 'login/');
out += "\" class=\"logo d-inline-block bg-dark p-3\">\n              <i class=\"fas fa-camera\"></i>\n            </a>\n            <h5>Reset Password</h5>\n          </div>\n\n          <div class=\"card\">\n            <div class=\"card-body px-4 py-5\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n              \n              ";
out += "\n              \n  <p class=\"small text-muted\">Demo only: use admin@example.com. No email is sent.</p><form action=\"/forgot-password\" method=\"POST\">\n    ";
out += "\n\n    <div class=\"mb-5\">\n      <label for=\"email\" class=\"form-label\">Email address</label>\n      <input type=\"text\" class=\"form-control ";
if (errors['email']) { const message = errors['email'];
out += " is-invalid ";
}
out += "\" id=\"email\" name=\"email\" value=\"";
out += esc(old('email'));
out += "\" autofocus>\n      ";
if (errors['email']) { const message = errors['email'];
out += "\n        <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n      ";
}
out += "\n    </div>\n\n    <button type=\"submit\" class=\"btn btn-primary float-end\">Reset password</button>\n  </form>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n    \n    \n  ";
return out;
};
renderers["reset-password/demo"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <div class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6 py-5\">\n          <div class=\"text-center mb-4\">\n            <a href=\"";
out += esc(isRoute('login') ? './' : 'login/');
out += "\" class=\"logo d-inline-block bg-dark p-3\">\n              <i class=\"fas fa-camera\"></i>\n            </a>\n            <h5>Reset Password</h5>\n          </div>\n\n          <div class=\"card\">\n            <div class=\"card-body px-4 py-5\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n              \n              ";
out += "\n              \n  <form action=\"/reset-password\" method=\"POST\">\n    ";
out += "\n    <input type=\"hidden\" name=\"token\" value=\"";
out += esc(token);
out += "\">\n\n    <div class=\"mb-3\">\n      <label for=\"email\" class=\"form-label\">Email address</label>\n      <input type=\"text\" class=\"form-control ";
if (errors['email']) { const message = errors['email'];
out += " is-invalid ";
}
out += "\" id=\"email\" name=\"email\" value=\"";
out += esc(old('email'));
out += "\" autofocus>\n      ";
if (errors['email']) { const message = errors['email'];
out += "\n        <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n      ";
}
out += "\n    </div>\n\n    <div class=\"mb-3\">\n      <label for=\"password\" class=\"form-label\">New password</label>\n      <input type=\"password\" class=\"form-control ";
if (errors['password']) { const message = errors['password'];
out += " is-invalid ";
}
out += "\" id=\"password\" name=\"password\">\n      ";
if (errors['password']) { const message = errors['password'];
out += "\n        <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n      ";
}
out += "\n    </div>\n\n    <div class=\"mb-5\">\n      <label for=\"password-confirm\" class=\"form-label\">Confirm new password</label>\n      <input type=\"password\" class=\"form-control\" id=\"password-confirm\" name=\"password_confirmation\">\n    </div>\n\n    <button type=\"submit\" class=\"btn btn-primary float-end\">Reset password</button>\n  </form>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n    \n    \n  ";
return out;
};
renderers["register"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <div class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6 py-5\">\n          <div class=\"text-center mb-4\">\n            <a href=\"";
out += esc(isRoute('login') ? './' : 'login/');
out += "\" class=\"logo d-inline-block bg-dark p-3\">\n              <i class=\"fas fa-camera\"></i>\n            </a>\n            <h5>Verify Registration</h5>\n          </div>\n\n          <div class=\"card\">\n            <div class=\"card-body px-4 py-5\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n              \n              ";
out += "\n              \n  <p class=\"small text-muted\">Demo registration password: smile. Use sample details only.</p><form action=\"/register/verify\" method=\"POST\">\n    ";
out += "\n    \n    <div class=\"mb-5\">\n      <label for=\"password\" class=\"form-label\">Password</label>\n      <input type=\"password\" class=\"form-control ";
if (errors['password']) { const message = errors['password'];
out += " is-invalid ";
}
out += "\" id=\"password\" name=\"password\" autocomplete=\"current-password\" autofocus>\n      ";
if (errors['password']) { const message = errors['password'];
out += "\n        <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n      ";
}
out += "\n    </div>\n    \n    <button type=\"submit\" class=\"btn btn-primary float-end\">Verify</button>\n  </form>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n    \n    \n  ";
return out;
};
renderers["register/verified"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <div class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6 py-5\">\n          <div class=\"text-center mb-4\">\n            <a href=\"";
out += esc(isRoute('login') ? './' : 'login/');
out += "\" class=\"logo d-inline-block bg-dark p-3\">\n              <i class=\"fas fa-camera\"></i>\n            </a>\n            <h5>Register</h5>\n          </div>\n\n          <div class=\"card\">\n            <div class=\"card-body px-4 py-5\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n              \n              ";
out += "\n              \n  <form action=\"/register/verified\" method=\"POST\">\n    ";
out += "\n\n    <div class=\"mb-3\">\n      <label for=\"username\" class=\"form-label\">Username</label>\n      <input type=\"text\" class=\"form-control ";
if (errors['username']) { const message = errors['username'];
out += " is-invalid ";
}
out += "\" id=\"username\" name=\"username\" value=\"";
out += esc(old('username'));
out += "\" autocomplete=\"username\" autofocus>\n      ";
if (errors['username']) { const message = errors['username'];
out += "\n        <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n      ";
}
out += "\n    </div>\n    \n    <div class=\"mb-3\">\n      <label for=\"email\" class=\"form-label\">Email address</label>\n      <input type=\"email\" class=\"form-control ";
if (errors['email']) { const message = errors['email'];
out += " is-invalid ";
}
out += "\" id=\"email\" name=\"email\" value=\"";
out += esc(old('email'));
out += "\">\n      ";
if (errors['email']) { const message = errors['email'];
out += "\n        <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n      ";
}
out += "\n    </div>\n    \n    <div class=\"mb-3\">\n      <label for=\"password\" class=\"form-label\">Password</label>\n      <input type=\"password\" class=\"form-control ";
if (errors['password']) { const message = errors['password'];
out += " is-invalid ";
}
out += "\" id=\"password\" name=\"password\" autocomplete=\"new-password\">\n      ";
if (errors['password']) { const message = errors['password'];
out += "\n        <div class=\"form-text text-danger\">";
out += esc(message);
out += "</div>  \n      ";
}
out += "\n    </div>\n    \n    <div class=\"mb-5\">\n      <label for=\"password-confirm\" class=\"form-label\">Confirm Password</label>\n      <input type=\"password\" class=\"form-control\" id=\"password-confirm\" name=\"password_confirmation\" autocomplete=\"new-password\">\n    </div>\n    \n    <button type=\"submit\" class=\"btn btn-primary float-end\">Register</button>\n  </form>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n    \n    \n  ";
return out;
};
renderers["email/verify"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <div class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6 py-5\">\n          <div class=\"text-center mb-4\">\n            <a href=\"";
out += esc(isRoute('login') ? './' : 'login/');
out += "\" class=\"logo d-inline-block bg-dark p-3\">\n              <i class=\"fas fa-camera\"></i>\n            </a>\n            <h5>Verify Email Address</h5>\n          </div>\n\n          <div class=\"card\">\n            <div class=\"card-body px-4 py-5\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n              \n              ";
out += "\n              \n  <p class=\"small text-muted\">Email delivery is simulated in this demo.</p><form action=\"/email/resend\" method=\"POST\" class=\"d-grid gap-2\">\n    ";
out += "\n    <button type=\"submit\" class=\"btn btn-primary\">Resend verification link</button>\n  </form>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n    \n    \n  ";
return out;
};
renderers["email/verified"] = function(ctx) {
const {admin,carousel,portfolio,photos,section,unread_count,today_visitors,unique_visitors,total_visitors,message,setting,token,errors} = ctx; let out = "";
out += "\n    <div class=\"container\">\n      <div class=\"row justify-content-center\">\n        <div class=\"col-md-6 py-5\">\n          <div class=\"text-center mb-4\">\n            <a href=\"";
out += esc(isRoute('login') ? './' : 'login/');
out += "\" class=\"logo d-inline-block bg-dark p-3\">\n              <i class=\"fas fa-camera\"></i>\n            </a>\n            <h5>Verified Email Address</h5>\n          </div>\n\n          <div class=\"card\">\n            <div class=\"card-body px-4 py-5\">\n              ";
out += "\n              ";
if (hasFlash('message')) {
out += "\n                <div class=\"alert alert-warning alert-dismissible fade show mb-4\" role=\"alert\">\n                  ";
out += esc(getFlash('message'));
out += "\n                  <button type=\"button\" class=\"btn-close\" data-bs-dismiss=\"alert\" aria-label=\"Close\"></button>\n                </div>\n              ";
}
out += "\n              \n              ";
out += "\n              \n  <div class=\"d-grid gap-2\">\n    <a href=\"admin/\" class=\"btn btn-primary\">Go to admin page</a>\n  </div>\n\n            </div>\n          </div>\n        </div>\n      </div>\n    </div>\n    \n    \n  ";
return out;
};
