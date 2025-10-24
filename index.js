 const backToTop = document.getElementById("backToTop"); 
  
  window.onscroll = function () {
    const isMobile = window.innerWidth <= 768; // treat ≤768px as mobile
    if (!isMobile && (document.body.scrollTop > 200 || document.documentElement.scrollTop > 200)) {
      backToTop.style.display = "block";
    } else {
      backToTop.style.display = "none";
    }
  };


  backToTop.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });
