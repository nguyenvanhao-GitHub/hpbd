$(window).load(function(){
	$('.loading').fadeOut('fast');
	$('.container').fadeIn('fast');
});
$('document').ready(function(){
	function positionHappyBalloons() {
		if ($('#b11').length === 0) return;
		var winW = $(window).width();
		var vw = winW / 2;
		var isMobile = winW < 768;
		var step = isMobile ? Math.min(44, (winW - 30) / 7) : 95;
		var topPos = isMobile ? 180 : 240;
		var bOffset = isMobile ? (step / 2) : 50;

		$('#b11').stop().animate({top: topPos, left: vw - 3 * step - bOffset}, 400);
		$('#b22').stop().animate({top: topPos, left: vw - 2 * step - bOffset}, 400);
		$('#b33').stop().animate({top: topPos, left: vw - 1 * step - bOffset}, 400);
		$('#b44').stop().animate({top: topPos, left: vw - 0 * step - bOffset}, 400);
		$('#b55').stop().animate({top: topPos, left: vw + 1 * step - bOffset}, 400);
		$('#b66').stop().animate({top: topPos, left: vw + 2 * step - bOffset}, 400);
		$('#b77').stop().animate({top: topPos, left: vw + 3 * step - bOffset}, 400);
	}

	$(window).resize(function(){
		positionHappyBalloons();
		const canvas = document.getElementById('fireworksCanvas');
		if (canvas && $('#fireworksCanvas').is(':visible')) {
			canvas.width = window.innerWidth;
			canvas.height = window.innerHeight;
		}
	});

	$('#turn_on').click(function(){
		$('#bulb_yellow').addClass('bulb-glow-yellow');
		$('#bulb_red').addClass('bulb-glow-red');
		$('#bulb_blue').addClass('bulb-glow-blue');
		$('#bulb_green').addClass('bulb-glow-green');
		$('#bulb_pink').addClass('bulb-glow-pink');
		$('#bulb_orange').addClass('bulb-glow-orange');
		$('body').addClass('peach');
		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#play').fadeIn('slow');
		});
	});
	$('#play').click(function(){
		var audio = $('.song')[0];
        audio.play();
        $('#bulb_yellow').addClass('bulb-glow-yellow-after');
		$('#bulb_red').addClass('bulb-glow-red-after');
		$('#bulb_blue').addClass('bulb-glow-blue-after');
		$('#bulb_green').addClass('bulb-glow-green-after');
		$('#bulb_pink').addClass('bulb-glow-pink-after');
		$('#bulb_orange').addClass('bulb-glow-orange-after');
		$('body').css('backgroud-color','#FFF');
		$('body').addClass('peach-after');
		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#bannar_coming').fadeIn('slow');
		});
	});

	$('#bannar_coming').click(function(){
		$('.bannar').addClass('bannar-come');

		$(this).fadeOut('slow').delay(6000).promise().done(function(){
			$('#balloons_flying').fadeIn('slow');

		// Show the album photos
		$('.album-photo').fadeIn('slow');

		$('.can-zoom').fadeIn('slow');

		// Start gentle floating flower petals decoration
		startFloatingPetals();

		});
	});

	function startFloatingPetals() {
		var container = document.getElementById('petalContainer');
		if (!container || container.childElementCount > 0) return;
		var flowers = [
			'assets/images/petals/carnation_pink.png',
			'assets/images/petals/carnation_rose.png',
			'assets/images/petals/carnation_red.png',
			'assets/images/petals/carnation_orange.png',
			'assets/images/petals/carnation_green.png'
		];
		for (var i = 0; i < 20; i++) {
			var el = document.createElement('img');
			el.className = 'floating-petal';
			el.src = flowers[i % flowers.length];
			el.alt = '';
			var size = Math.round(24 + Math.random() * 18);
			el.style.width = size + 'px';
			el.style.height = 'auto';
			el.style.left = (Math.random() * 94 + 2) + '%';
			el.style.animationDuration = (9 + Math.random() * 8) + 's';
			el.style.animationDelay = (-Math.random() * 8) + 's';
			container.appendChild(el);
		}
	}

	function getRandFlight() {
		var maxW = Math.max(260, $(window).width() - 80);
		var maxH = Math.max(250, $(window).height() - 200);
		return {
			left: maxW * Math.random(),
			bottom: maxH * Math.random()
		};
	}

	function loopOne() {
		var pos = getRandFlight();
		$('#b1').animate({left:pos.left,bottom:pos.bottom},10000,function(){
			loopOne();
		});
	}
	function loopTwo() {
		var pos = getRandFlight();
		$('#b2').animate({left:pos.left,bottom:pos.bottom},10000,function(){
			loopTwo();
		});
	}
	function loopThree() {
		var pos = getRandFlight();
		$('#b3').animate({left:pos.left,bottom:pos.bottom},10000,function(){
			loopThree();
		});
	}
	function loopFour() {
		var pos = getRandFlight();
		$('#b4').animate({left:pos.left,bottom:pos.bottom},10000,function(){
			loopFour();
		});
	}
	function loopFive() {
		var pos = getRandFlight();
		$('#b5').animate({left:pos.left,bottom:pos.bottom},10000,function(){
			loopFive();
		});
	}
	function loopSix() {
		var pos = getRandFlight();
		$('#b6').animate({left:pos.left,bottom:pos.bottom},10000,function(){
			loopSix();
		});
	}
	function loopSeven() {
		var pos = getRandFlight();
		$('#b7').animate({left:pos.left,bottom:pos.bottom},10000,function(){
			loopSeven();
		});
	}

	$('#balloons_flying').click(function(){
		$('.balloon-border').animate({top:-500},8000);
		$('#b1,#b4,#b5,#b7').addClass('balloons-rotate-behaviour-one');
		$('#b2,#b3,#b6').addClass('balloons-rotate-behaviour-two');
		loopOne();
		loopTwo();
		loopThree();
		loopFour();
		loopFive();
		loopSix();
		loopSeven();

		$(this).fadeOut('slow').delay(5000).promise().done(function(){
			$('#cake_fadein').fadeIn('slow');
		});
	});	

	$('#cake_fadein').click(function(){
		$('.cake').fadeIn('slow');
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#light_candle').fadeIn('slow');
		});
	});

	$('#light_candle').click(function(){
		$('.fuego').fadeIn('slow');
        $('#blow_instruction').fadeIn('slow');
		$(this).fadeOut('slow').promise().done(function(){
			$('#wish_message').fadeIn('slow');
		});
	});

	$('#wish_message').click(function(){
		$('#b1,#b2,#b3,#b4,#b5,#b6,#b7').stop();
		$('#b1').attr('id','b11');
		$('#b2').attr('id','b22');
		$('#b3').attr('id','b33');
		$('#b4').attr('id','b44');
		$('#b5').attr('id','b55');
		$('#b6').attr('id','b66');
		$('#b7').attr('id','b77');
		positionHappyBalloons();
		$('.balloons').css('opacity','0.9');
		$('.balloons h2').fadeIn(3000);
		$(this).fadeOut('slow').delay(3000).promise().done(function(){
			$('#story').fadeIn('slow');
		});
	});
	
	$('#story').click(function(){
		$(this).fadeOut('slow');
		$('.cake').fadeOut('fast').promise().done(function(){
			$('.message').fadeIn('slow');
		});

		var $messages = $(".message p");   // only inside .message
		var totalMessages = $messages.length;

		function msgLoop(i) {
			if (i < totalMessages - 1) {
				$messages.eq(i).fadeIn('slow').delay(1900).fadeOut('slow').promise().done(function(){
					msgLoop(i + 1);
				});
			} else {
				// Last message stays + cake comes back
				$messages.eq(i).fadeIn('slow').promise().done(function(){
					$('.cake').fadeIn('fast');
				});
			}
		}

		msgLoop(0);
	});

	// SỰ KIỆN CLICK VÀO NẾN ĐỂ THỔI
	$('.velas').click(function() {
		if ($('.fuego').is(':visible')) {
			// 1. Tắt lửa và ẩn chữ gợi ý
			$('.fuego').fadeOut('fast');
			$('#blow_instruction').fadeOut('fast');
			
			// 2. Chuyển sang nền lãng mạn (không dùng màu đen nữa)
			$('body').addClass('romantic-mode');
			
			// 3. Tắt nhạc cũ (tuỳ chọn) hoặc làm nhỏ đi
			// $('.song')[0].volume = 0.5; 

			// 4. Kích hoạt pháo hoa
			$('#fireworksCanvas').fadeIn();
			startFireworks();
			
			// 5. Hiện dòng chữ siêu to sau 1 giây
			setTimeout(function() {
				$('#big_hbd_text').addClass('show');
			}, 1000);
		}
	});

	// HÀM TẠO HIỆU ỨNG PHÁO HOA (HTML5 Canvas)
	function startFireworks() {
		const canvas = document.getElementById('fireworksCanvas');
		const ctx = canvas.getContext('2d');
		canvas.width = window.innerWidth;
		canvas.height = window.innerHeight;
		
		let particles = [];
		
		function createFirework(x, y) {
			const colors = ['#ff0055', '#00ff66', '#33ccff', '#ffcc00', '#ff00ff', '#ffffff'];
			for (let i = 0; i < 150; i++) {
				particles.push({
					x: x,
					y: y,
					vx: (Math.random() - 0.5) * (Math.random() * 15 + 5),
					vy: (Math.random() - 0.5) * (Math.random() * 15 + 5),
					color: colors[Math.floor(Math.random() * colors.length)],
					alpha: 1,
					size: Math.random() * 3 + 1.5
				});
			}
		}

		function animate() {
			requestAnimationFrame(animate);
			ctx.clearRect(0, 0, canvas.width, canvas.height);
			
			particles.forEach((p, index) => {
				p.x += p.vx;
				p.y += p.vy;
				p.vy += 0.15; // Lực hút trái đất (trọng lực)
				p.alpha -= 0.015; // Tốc độ mờ dần
				
				ctx.globalAlpha = Math.max(0, p.alpha);
				ctx.fillStyle = p.color;
				ctx.beginPath();
				ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
				ctx.fill();
				
				// Xoá hạt khi mờ hẳn
				if (p.alpha <= 0) particles.splice(index, 1);
			});
		}
		
		animate();
		
		// Tự động bắn pháo hoa ở các vị trí ngẫu nhiên nhiều lần
		let times = 0;
		let interval = setInterval(() => {
			createFirework(
				Math.random() * canvas.width, 
				(Math.random() * canvas.height) / 2 // Bắn ở nửa trên màn hình
			);
			times++;
			if (times > 15) clearInterval(interval); // Dừng lại sau 15 quả
		}, 600);
	}

});

// Zoom (lightbox) feature
$('.album-photo, .profile-img, .love-flower-img').click(function() {
    var src = $(this).attr('src');
    $('#lightbox img').attr('src', src);

    // Force flex only when showing
    $('#lightbox').css('display', 'flex').hide().fadeIn('fast');
});

// Close when clicking outside image
$('#lightbox').click(function(e) {
    if (e.target !== this) return; // only close if background clicked
    $('#lightbox').fadeOut('fast');
});




