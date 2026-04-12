$(document).ready(function() {
    
    // Smooth scrolling for specific internal links
    $("a.nav-link").on('click', function(event) {
        if (this.hash !== "") {
          event.preventDefault();
          var hash = this.hash;
          $('html, body').animate({
            scrollTop: $(hash).offset().top - 80 
          }, 400, function(){
            window.location.hash = hash;
          });
        }
    });

    // Dynamic Modal Content Update
    $('.project-btn').on('click', function() {
        var title = $(this).data('title');
        var desc = $(this).data('desc');
        $('#projectModalLabel').text(title);
        $('#projectModalDesc').text(desc);
    });

    // jQuery SlideToggle Interaction 
    $('#collapseToggleBtn').on('click', function() {
        $('#secretPanel').slideToggle(300);
        $(this).find('i').toggleClass('bi-chevron-down bi-chevron-up');
    });

    // jQuery Form Validation Override
    $('#contactForm').on('submit', function(event) {
        if (!this.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
            $(this).addClass('was-validated');
            // Shake effect
            for(var i=0; i<3; i++) {
                $(this).animate({marginLeft: '-10px'}, 50)
                       .animate({marginLeft: '10px'}, 50);
            }
            $(this).animate({marginLeft: '0px'}, 50);
        } else {
            event.preventDefault();
            var submitBtn = $(this).find('button[type="submit"]');
            var origText = submitBtn.text();
            
            submitBtn.html('<span class="spinner-border spinner-border-sm"></span> Sending...');
            submitBtn.prop('disabled', true);
            
            setTimeout(function() {
                $('#contactForm').removeClass('was-validated');
                $('#contactForm')[0].reset();
                submitBtn.text('Sent Successfully').removeClass('btn-primary').addClass('btn-success');
                
                setTimeout(function(){
                    submitBtn.text(origText).removeClass('btn-success').addClass('btn-primary').prop('disabled', false);
                }, 3000);
            }, 1500);
        }
    });

    // Tooltips from Bootstrap (initialized via JavaScript logic)
    var tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
    tooltipTriggerList.map(function (tooltipTriggerEl) {
      return new bootstrap.Tooltip(tooltipTriggerEl);
    });
});
