$(function () {
  function setPortfolioImgHeight() {
    const portfolioImg = $('.lightbox-img');
    if (portfolioImg.length) {
      portfolioImg.height(portfolioImg.width());
      $('.last-img').height(portfolioImg.width());
    }
  }

  const portfolioColumns = $(window).width() >= 768 ? 'col-3' : 'col-4';

  $.ajax({
    url: 'assets/json/portfolio.json',
    method: 'GET',
    dataType: 'JSON',
    success: function (result) {
      let content = '';
      result.forEach(function (item) {
        content += `
          <div class="${portfolioColumns} p-0">
            <a class="lightbox" data-lightbox-gallery="portfolio" href="${item.full}" title="${item.caption}">
              <div class="lightbox-img w-100" role="img" aria-label="${item.title}" style="background-image: url(${item.thumb})"></div>
            </a>
          </div>
        `;
      });

      $('#portfolio-container').html(content);
      $('.lightbox').topbox({ skin: 'zest' });
      setPortfolioImgHeight();
    },
    error: function () {
      $('#portfolio-container').html('<p class="text-center">Unable to load portfolio items.</p>');
    }
  });

  $(window).on('resize', function () {
    setPortfolioImgHeight();
  });

  $(window).on('scroll', function () {
    if ($('.navbar').offset().top > 100) {
      $('.navbar').addClass('bg-dark navbar-shadow').removeClass('py-3');
    } else {
      $('.navbar').removeClass('bg-dark navbar-shadow').addClass('py-3');
    }
  });

  $(window).on('load scroll', function () {
    const bottomOfWindow = $(window).scrollTop() + $(window).height();

    const imageBottom = $('#about img').offset().top;
    if (bottomOfWindow > imageBottom) {
      $('#about img').css('opacity', 1);
    }

    $('.progress-bar').each(function () {
      const bottomOfObject = $(this).offset().top;
      const percentage = $(this).attr('aria-valuenow');
      if (bottomOfWindow > bottomOfObject) {
        $(this).css('width', percentage + '%');
      }
    });
  });

  $('#contact-form').on('submit', function (event) {
    event.preventDefault();
    $('#form-status')
      .text('This GitHub Pages site is a static demo, so the contact form is disabled here. Please use the repository link below to view the full project.')
      .show();
  });
});
