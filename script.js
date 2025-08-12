// PG Data for details pages

const pgData = {
  1: {
    title: "UrbanNest Premium",
    type: "Unisex",
    location: "123 Green Avenue, Bangalore",
    description:
      "Located in the heart of Bangalore, UrbanNest Premium offers modern accommodation with premium amenities for students and professionals. Just 200m from Tech Hub Metro Station, this property provides easy access to major IT parks and educational institutions.",
    rooms: "Single, Double, Triple",
    mainImage:
      "https://images.unsplash.com/photo-1560448204-603b3fc33ddc?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    address: "123 Green Avenue, Tech Park Road, Bangalore - 560001",
    lat: 12.9716,
    lng: 77.5946,
  },
  2: {
    title: "Campus Comfort",
    type: "Girls",
    location: "456 College Road, Bangalore",
    description:
      "Exclusive girls PG near Bangalore University with 24/7 security and modern facilities. This property offers a safe and comfortable environment for female students pursuing higher education in the city.",
    rooms: "Single, Triple",
    mainImage:
      "https://images.unsplash.com/photo-1505691938895-1758d7feb511?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1170&q=80",
    address: "456 College Road, University Area, Bangalore - 560056",
    lat: 12.9816,
    lng: 77.5846,
  },
  3: {
    title: "Tech Hub Residency",
    type: "Boys",
    location: "789 Tech Park Road, Bangalore",
    description:
      "Premium boys PG near Infosys campus with AC rooms and high-speed internet. Perfect for working professionals in the IT industry who value convenience and modern amenities.",
    rooms: "Double, Triple",
    mainImage:
      "https://images.unsplash.com/photo-1580587771525-78b9dba3b914?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1074&q=80",
    address: "789 Tech Park Road, Electronics City, Bangalore - 560100",
    lat: 12.9616,
    lng: 77.6046,
  },
};

// Toggle mobile menu
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
  if (navLinks.classList.contains("active")) {
    menuToggle.innerHTML = '<i class="fas fa-times"></i>';
  } else {
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  }
});

// Close menu when clicking on a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.innerHTML = '<i class="fas fa-bars"></i>';
  });
});

// Show PG Details Page
function showPGDetails(pgId) {
  const pg = pgData[pgId];
  if (!pg) return;

  // Update details page content
  document.getElementById("detail-title").textContent = pg.title;
  document.getElementById("detail-location").textContent = pg.location;
  document.getElementById("detail-type").textContent = pg.type;
  document.getElementById("detail-rooms").textContent = pg.rooms;
  document.getElementById("detail-description").textContent = pg.description;
  document.getElementById("detail-main-img").src = pg.mainImage;
  document.getElementById("detail-full-address").textContent = pg.address;
  document.getElementById("detail-contact-address").textContent = pg.address;

  // Initialize map
  initMap(pg.lat, pg.lng);

  // Show details page, hide main content
  document.getElementById("main-content").style.display = "none";
  document.getElementById("pg-details").style.display = "block";

  // Scroll to top
  window.scrollTo(0, 0);
}

// Go back to properties listing
function goBack() {
  document.getElementById("pg-details").style.display = "none";
  document.getElementById("main-content").style.display = "block";
  window.scrollTo(0, 0);
}

// Initialize Google Map
function initMap(lat, lng) {
  const location = { lat: lat, lng: lng };
  const mapElement = document.getElementById("detail-map");

  // Clear previous map if any
  mapElement.innerHTML = "";

  const map = new google.maps.Map(mapElement, {
    zoom: 15,
    center: location,
    styles: [
      {
        featureType: "administrative",
        elementType: "labels.text.fill",
        stylers: [{ color: "#444444" }],
      },
      {
        featureType: "landscape",
        elementType: "all",
        stylers: [{ color: "#f2f2f2" }],
      },
      {
        featureType: "poi",
        elementType: "all",
        stylers: [{ visibility: "off" }],
      },
      {
        featureType: "road",
        elementType: "all",
        stylers: [{ saturation: -100 }, { lightness: 45 }],
      },
      {
        featureType: "road.highway",
        elementType: "all",
        stylers: [{ visibility: "simplified" }],
      },
      {
        featureType: "road.arterial",
        elementType: "labels.icon",
        stylers: [{ visibility: "off" }],
      },
      {
        featureType: "transit",
        elementType: "all",
        stylers: [{ visibility: "off" }],
      },
      {
        featureType: "water",
        elementType: "all",
        stylers: [{ color: "#cbd5e1" }, { visibility: "on" }],
      },
    ],
  });

  const marker = new google.maps.Marker({
    position: location,
    map: map,
    title: "PG Location",
  });
}

// Form submission
document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Thank you for your inquiry! We will contact you shortly.");
  this.reset();
});

// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    document.querySelector(this.getAttribute("href")).scrollIntoView({
      behavior: "smooth",
    });
  });
});

// Image Modal
function openModal(imgSrc) {
  const modal = document.getElementById("imageModal");
  const modalImg = document.getElementById("modalImg");
  modal.style.display = "block";
  modalImg.src = imgSrc;
}

function closeModal() {
  document.getElementById("imageModal").style.display = "none";
}

// Close modal when clicking outside the image
window.onclick = function (event) {
  const modal = document.getElementById("imageModal");
  if (event.target == modal) {
    closeModal();
  }
};

//<!-- Google Maps API (with callback) -->

// Load Google Maps API dynamically
function loadGoogleMaps() {
  const script = document.createElement("script");
  script.src =
    "https://maps.googleapis.com/maps/api/js?key=AIzaSyDkEJd1mE9Yw2F9nQcIx6i6Jc6y3GxKvXo&callback=initMap";
  script.async = true;
  script.defer = true;
  document.head.appendChild(script);
}

// Initialize the map when API is loaded
window.initMap = function (lat, lng) {
  // This function will be called by Google Maps API
  // The actual implementation is in our initMap function above
};

// Load Google Maps API when page is loaded
window.onload = loadGoogleMaps;

// slider functions
document.addEventListener("DOMContentLoaded", function () {
  const track = document.querySelector(".carousel-track");
  const slides = Array.from(track.children);
  const nextButton = document.querySelector(".carousel-btn.next");
  const prevButton = document.querySelector(".carousel-btn.prev");
  const dots = Array.from(document.querySelectorAll(".nav-dot"));

  const slideWidth = slides[0].getBoundingClientRect().width;
  let currentIndex = 0;

  // Arrange slides next to one another
  slides.forEach((slide, index) => {
    slide.style.left = `${slideWidth * index}px`;
  });

  // Move to slide function
  const moveToSlide = (index) => {
    track.style.transform = `translateX(-${slideWidth * index}px)`;
    currentIndex = index;

    // Update active dot
    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === index);
    });
  };

  // Next slide
  nextButton.addEventListener("click", () => {
    const nextIndex = (currentIndex + 1) % slides.length;
    moveToSlide(nextIndex);
  });

  // Previous slide
  prevButton.addEventListener("click", () => {
    const prevIndex = (currentIndex - 1 + slides.length) % slides.length;
    moveToSlide(prevIndex);
  });

  // Dot navigation
  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      moveToSlide(index);
    });
  });

  // Auto slide every 5 seconds
  setInterval(() => {
    const nextIndex = (currentIndex + 1) % slides.length;
    moveToSlide(nextIndex);
  }, 5000);
});
