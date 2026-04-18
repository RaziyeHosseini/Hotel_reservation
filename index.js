
/* first page's owl-carousel */
$(document).ready(function(){
    
    $('.first-slide').owlCarousel({
      items: 1, // Number of items to show at a time (can be adjusted)
      loop: true, // Loop the carousel
      autoplay: true, // Autoplay the carousel
      autoplayTimeout: 3000, // Autoplay interval in milliseconds (adjust as needed)
      autoplayHoverPause: true, // Pause autoplay when hovering over the carousel
      nav: true,
      dot: false
    });
  });

/* MIDDLE PAGE'S OWL CAROUSEL */

  $(document).ready(function(){
    // Initialize Owl Carousel
    $('.middlePage').owlCarousel({
      items: 4, // Number of items to show at a time (can be adjusted)
      loop: true, // Loop the carousel
      autoplay: true, // Autoplay the carousel
      autoplayTimeout: 3000, // Autoplay interval in milliseconds (adjust as needed)
      autoplayHoverPause: true, // Pause autoplay when hovering over the carousel
      nav: true,
      dot: false
    })
  });



  $(document).ready(function(){
    
    $('.main-carousel').owlCarousel({
      items: 1, // Number of items to show at a time (can be adjusted)
      loop: true, // Loop the carousel
      autoplay: true, // Autoplay the carousel
      autoplayTimeout: 3000, // Autoplay interval in milliseconds (adjust as needed)
      autoplayHoverPause: true, // Pause autoplay when hovering over the carousel
      nav: true,
      dot: false
    });
  });


/* CITY INPUT */
$(document).ready(function() {
    $('#toggleButton').click(function() {
      var inputValue = $('#searchInput').val().trim().toLowerCase();

      $('#samsun').hide();
      $('#ankara').hide();
      $('#istanbul').hide();

      if (inputValue === 'samsun') {
        $('#samsun').show();
   

      } else if (inputValue === 'ankara') {
        $('#ankara').show();
      

      } else if(inputValue === 'istanbul'){
        $('#istanbul').show();

      }else {
        alert("Invalid input.");

      };
    });
 
});

/* CLEARING WINDOW WHENEVER IT REFRESH */ 

function clearInputs() {
  const inputs = document.querySelectorAll('input[type="text"]');
  inputs.forEach(input => {
    input.value = '';
  });
};

// Clear inputs on page load
window.onload = clearInputs;

/* DATEPICKER */

$(document).ready(function() {


  $(document).on('click', '#CButton', function() {
    $('#CButton .ui-datepicker-inline').show();
    $('#datepicker').datepicker({
      onSelect: function(dateText, inst) {
        $('#CButton .dateSpan span').text(dateText);
        $('#CButton2 .dateSpan span').text(dateText);
        $('.ui-datepicker-inline').hide();
      }
    });
  });

  $(document).on('click', '#CButton2', function() {
    $('#CButton2 .ui-datepicker-inline').show();
    $('#datepickerr').datepicker({
      onSelect: function(dateText, inst) {
        $('#CButton2 .dateSpan span').text(dateText);
        $('.ui-datepicker-inline').hide();
      }
    });
  });



  

 
});

document.addEventListener("click",function(event){
  var datepicker = document.getElementById("CButton");
  var targetElement = event.target;
  var calendar = document.querySelector(".ui-datepicker-prev"); 

  if(targetElement !== datepicker && !datepicker.contains(targetElement) && !calendar.contains(targetElement)){
    $('.ui-datepicker-inline').hide();
  }
});

document.addEventListener("click",function(event){
  var datepicker = document.getElementById("CButton2");
  var targetElement = event.target;

  if(targetElement !== datepicker && !datepicker.contains(targetElement)){
    $('.ui-datepicker-inline').hide();
  }
});


var startDate;
var endDate;

$(document).on('change', '#CButton', function() {
  startDate = $(this).datepicker('getDate');
  $('#CButton2').datepicker('option', 'minDate', startDate);
});

$(document).on('change', '#CButton2', function() {
  endDate = $(this).datepicker('getDate');
  $('#CButton').datepicker('option', 'maxDate', endDate);
});




/* POPULAR OTELLER BUTTONS */
const buttonContainer = document.querySelector(".button-container");
const contentContainer = document.querySelector(".content-container");

const initialButton = buttonContainer.querySelector(".toggle-button");
initialButton.classList.add("active");
initialButton.style.backgroundColor = "white";
initialButton.style.color = "rgb(190, 1, 1)";

buttonContainer.addEventListener("click", (e) => {
  if (e.target.classList.contains("toggle-button") && !e.target.classList.contains("active")) {
    buttonContainer.querySelector(".active").classList.remove("active");
    e.target.classList.add("active");
    
    // Change background color of toggle buttons
    buttonContainer.querySelectorAll(".toggle-button").forEach(button => {
      button.style.backgroundColor = "transparent"; // Reset background color
      button.style.color = 'rgb(99, 99, 99)';
    });
    e.target.style.backgroundColor = "white"; 
    e.target.style.color = 'rgb(190, 1, 1)';
    
    const target = e.target.getAttribute("data-target");
    
    contentContainer.querySelector(".content.active").classList.remove("active");
    contentContainer.querySelector(target).classList.add("active");
  }
});



/* POPULAR OTELLER OWL-CAROUSEL */

$(document).ready(function(){
  // Initialize Owl Carousel
  $('.third-slide').owlCarousel({
    items: 4, // Number of items to show at a time (can be adjusted)
    loop: true, // Loop the carousel
    //autoplay: true, // Autoplay the carousel
    autoplayTimeout: 3000, // Autoplay interval in milliseconds (adjust as needed)
    autoplayHoverPause: true, // Pause autoplay when hovering over the carousel
    nav: false,
    dots: true
  });
   
  
});