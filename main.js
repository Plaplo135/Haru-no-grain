/* global bootstrap */
(function() {
	'use strict';
	// ==============================
	// Offcanvas + smooth anchor scroll https://getbootstrap.com/docs/5.0/components/offcanvas/
	// ==============================
	document.addEventListener('DOMContentLoaded', function() {
		var offcanvasElement = document.getElementById('offcanvasRight');
		if(!offcanvasElement) return;
		var hasBootstrap = window && window.bootstrap && window.bootstrap.Offcanvas;
		var pendingTarget = null;

		function smoothScrollTo(el) {
			if(!el) return;
			try {
				el.scrollIntoView({
					behavior: 'smooth',
					block: 'start'
				});
			} catch(e) {
				el.scrollIntoView(true);
			}
		}
		// One hidden listener (no per-click function in loop)
		offcanvasElement.addEventListener('hidden.bs.offcanvas', function() {
			if(!pendingTarget) return;
			var toScroll = pendingTarget;
			pendingTarget = null;
			setTimeout(function() {
				smoothScrollTo(toScroll);
			}, 50);
		});
		// Delegate clicks from the offcanvas container
		offcanvasElement.addEventListener('click', function(e) {
			var link = e.target;
			// Walk up to anchor if an inner element was clicked
			while(link && link !== offcanvasElement && !(link.tagName === 'A' && (link.classList.contains('nav-link-off') || link.classList.contains('nav-link')))) {
				link = link.parentNode;
			}
			if(!link || link === offcanvasElement) return;
			var href = link.getAttribute('href');
			if(!href || href.charAt(0) !== '#') return;
			e.preventDefault();
			var target = document.querySelector(href);
			if(!target) return;
			if(hasBootstrap) {
				var bs = bootstrap.Offcanvas.getInstance(offcanvasElement) || new bootstrap.Offcanvas(offcanvasElement);
				pendingTarget = target;
				bs.hide();
			} else {
				smoothScrollTo(target);
			}
		});
	});
	// =====================
	// Timeline reveal-once based on codingartistweb.com/2025/05/animate-on-scroll-timeline-using-html-css-and-javascript/
	// =====================
	document.addEventListener('DOMContentLoaded', function() {
		var items = document.querySelectorAll('.timeline-item');
		if(!('IntersectionObserver' in window) || items.length === 0) return;
		var observer = new IntersectionObserver(function(entries, obs) {
			var i, entry;
			for(i = 0; i < entries.length; i++) {
				entry = entries[i];
				if(entry.isIntersecting) {
					entry.target.classList.add('show');
					obs.unobserve(entry.target);
				}
			}
		}, {
			root: null,
			threshold: 0.1
		});
		var k;
		for(k = 0; k < items.length; k++) observer.observe(items[k]);
	});

	// ===========================
	// Timeline "scrolling horse"
	// ===========================
	document.addEventListener('DOMContentLoaded', function() {
		// Get key elements: the horse, the first item, and last item in the timeline
		var horse = document.getElementById('scrolling-horse');
		var firstItem = document.querySelector('.timeline-item');
		var lastItem = document.querySelector('.timeline-item:last-child');
		// If any required element is missing, stop the script
		if(!horse || !firstItem || !lastItem) return;

		function onScroll() {
			var r1 = firstItem.getBoundingClientRect(); // position of first item
			var r2 = lastItem.getBoundingClientRect(); // position of last item
			var mid = window.innerHeight / 2; // vertical midpoint of the screen
			// active if the timeline section is currently passing through screen 
			var active = (r1.top <= mid && r2.bottom >= mid);
			if(active) horse.classList.add('visible');
			else horse.classList.remove('visible');
		}
		// Run script on scroll
		window.addEventListener('scroll', onScroll, false);
		onScroll();
	});

	// =============
	// Button press based on https://codepen.io/vladracoare/pen/mdJworQ
	// =============
	document.addEventListener('DOMContentLoaded', function() {
		// Find the button 
		var btn = document.querySelector('.abt-button');
		if(!btn) return;
		// When the mouse button is released (mouseup),
		// add the "active" class to animate the press,
		// then remove it shortly after
		btn.addEventListener('mouseup', function() {
			var self = this;
			self.classList.add('active');
			// After a short delay, remove the new layer
			setTimeout(function() {
				self.classList.remove('active');
			}, 300);
		});
	});
	
	// ======================
	// Gallery Carousel Script based on https://codepen.io/RaduBratan/pen/dyGEzay
	// ======================
	document.addEventListener('DOMContentLoaded', function() {
		var wrapper = document.getElementById('galleryCarouselWrapper');
		var slides = document.querySelectorAll('.gallery-carousel-slide');
		var prevBtn = document.getElementById('galleryPrevBtn');
		var nextBtn = document.getElementById('galleryNextBtn');
		var indicatorsContainer = document.getElementById('galleryIndicators');
		if(!wrapper || slides.length === 0 || !indicatorsContainer) return;
		var currentIndex = 0;
		var totalSlides = slides.length;

		function trimText(s) {
			return(s || '').replace(/^\s+|\s+$/g, '');
		}

		function getTextContentTrimmed(el, selector) {
			var node = el ? el.querySelector(selector) : null;
			return node ? trimText(node.textContent) : '';
		}

		function initCarousel() {
			while(wrapper.firstChild) wrapper.removeChild(wrapper.firstChild);
			var i, slide, item, img, imgSrc, title, description, parts;
			for(i = 0; i < slides.length; i++) {
				slide = slides[i];
				item = document.createElement('div');
				item.className = 'gallery-carousel-item';
				img = slide.querySelector('img');
				imgSrc = img ? img.src : '';
				title = getTextContentTrimmed(slide, '.gallery-slide-title');
				description = getTextContentTrimmed(slide, '.gallery-slide-description');
				// Build HTML via parts to avoid "misleading line break before +"
				parts = ['<div class="gallery-item-content">', '<div class="gallery-item-image" style="background-image:url(\'', imgSrc, '\'); cursor: pointer;" title="Click to expand"></div>', '<div class="gallery-item-info">', '<h2 class="gallery-item-title">', title, '</h2>', '<p class="gallery-item-description">', description, '</p>', '</div>', '</div>'];				item.innerHTML = parts.join('');
				wrapper.appendChild(item);
			}
			createIndicators();
			updateCarousel();
		}

		function createIndicators() {
			while(indicatorsContainer.firstChild) indicatorsContainer.removeChild(indicatorsContainer.firstChild);
			var i, dot;
			for(i = 0; i < totalSlides; i++) {
				dot = document.createElement('div');
				dot.className = 'gallery-indicator';
				if(i === 0) dot.classList.add('active');
				dot.setAttribute('data-index', String(i));
				indicatorsContainer.appendChild(dot);
			}
		}

		function updateCarousel() {
			var items = wrapper.querySelectorAll('.gallery-carousel-item');
			var indicators = indicatorsContainer.querySelectorAll('.gallery-indicator');
			var i, item, diff, dot;
			for(i = 0; i < items.length; i++) {
				item = items[i];
				item.classList.remove('active', 'next', 'prev', 'hidden');
				diff = i - currentIndex;
				if(diff === 0) item.classList.add('active');
				else if(diff === 1 || (currentIndex === totalSlides - 1 && i === 0)) item.classList.add('next');
				else if(diff === -1 || (currentIndex === 0 && i === totalSlides - 1)) item.classList.add('prev');
				else item.classList.add('hidden');
			}
			for(i = 0; i < indicators.length; i++) {
				dot = indicators[i];
				if(i === currentIndex) dot.classList.add('active');
				else dot.classList.remove('active');
			}
		}

		function nextSlide() {
			currentIndex = (currentIndex + 1) % totalSlides;
			updateCarousel();
		}

		function prevSlide() {
			currentIndex = (currentIndex - 1 + totalSlides) % totalSlides;
			updateCarousel();
		}
		// Arrow buttons
		if(nextBtn) nextBtn.addEventListener('click', nextSlide);
		if(prevBtn) prevBtn.addEventListener('click', prevSlide);
		// Indicator click delegation (no per-dot function in loop)
		indicatorsContainer.addEventListener('click', function(e) {
			var t = e.target;
			if(!t || !t.classList || !t.classList.contains('gallery-indicator')) return;
			var idx = parseInt(t.getAttribute('data-index'), 10);
			if(isNaN(idx)) return;
			currentIndex = idx;
			updateCarousel();
		});
		// Keyboard
		document.addEventListener('keydown', function(e) {
			var key = e.key || e.keyCode;
			if(key === 'ArrowLeft' || key === 37) prevSlide();
			if(key === 'ArrowRight' || key === 39) nextSlide();
		});
		initCarousel();
		// Lightbox functionality based on https://lokeshdhakar.com/projects/lightbox2/
		// Create the lightbox container and its inner structure
		var lightbox = document.createElement('div');
		lightbox.className = 'gallery-lightbox';
		lightbox.innerHTML = '<div class="gallery-lightbox-content"><button class="gallery-lightbox-close">&times;</button><img class="gallery-lightbox-image" src="" alt=""></div>';
		// Add the lightbox to the end of the <body>
		document.body.appendChild(lightbox);
		// references to the image and close button inside the lightbox
		var lightboxImg = lightbox.querySelector('.gallery-lightbox-image');
		var lightboxClose = lightbox.querySelector('.gallery-lightbox-close');
		function openLightbox(imgSrc) {
			 // Set the image source
			lightboxImg.src = imgSrc;
			// Show the lightbox
			lightbox.classList.add('active');
			// Prevent background scrolling
			document.body.style.overflow = 'hidden';
		}
		function closeLightbox() {
			// Hide the lightbox
			lightbox.classList.remove('active');
			  // Restore scrolling
			document.body.style.overflow = '';
		}
		// Click on image backgrounds to open lightbox
		wrapper.addEventListener('click', function(e) {
			var imageDiv = e.target.closest('.gallery-item-image');
			if(imageDiv && imageDiv.classList.contains('gallery-item-image')) {
				var bgImage = imageDiv.style.backgroundImage;
				var urlMatch = bgImage.match(/url\(['"]?(.+?)['"]?\)/);
				if(urlMatch && urlMatch[1]) {
					openLightbox(urlMatch[1]);
				}
			}
		});
		// Close lightbox on click
		lightboxClose.addEventListener('click', function(e) {
			e.stopPropagation();
			closeLightbox();
		});
		//close when clicking outside the content
		lightbox.addEventListener('click', closeLightbox);
		// Prevent background-click closing when user clicks the image itself
		lightbox.querySelector('.gallery-lightbox-content').addEventListener('click', function(e) {
			e.stopPropagation();
		});
		// Close on Escape key
		document.addEventListener('keydown', function(e) {
			if((e.key === 'Escape' || e.keyCode === 27) && lightbox.classList.contains('active')) {
				closeLightbox();
			}
		});
	});

	// ==================
	// Fade-in on scroll baased on https://codepen.io/bstonedev/pen/MWWZgKz
	// ==================
	document.addEventListener('DOMContentLoaded', function() {
		  // Find all elements that should fade in
		var els = document.querySelectorAll('.scroll-fade-up');
		if(els.length === 0) return;

	// Check if an element is in the viewport
		function elementInView(el, offset) {
			//how early it triggers 
			var off = typeof offset === 'number' ? offset : 100;
			var top = el.getBoundingClientRect().top;
			var h = window.innerHeight || document.documentElement.clientHeight;
			return top <= h - off;
		}

		function handleScrollAnimation() {
			var i, el;
			for(i = 0; i < els.length; i++) {
				el = els[i];
				if(elementInView(el, 100)) el.classList.add('animate');
			}
		}
		  // Run animation check whenever user scrolls
		window.addEventListener('scroll', handleScrollAnimation, false);
		  // Run once immediately (for elements already in view on load)
		handleScrollAnimation();
	});
})();

//horse neighing
document.addEventListener('DOMContentLoaded', function() {var haruPara = document.getElementById('haru-para');
	//if the user rpesses the haru element, a neighing sound will play
if (haruPara) {
	//Upon clicking
    haruPara.addEventListener('click', function() {
	//plays sound
    var neigh = new Audio('sounds/horse-neigh.wav'); 
    neigh.play();
    });
}
});