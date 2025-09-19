// ticker list slider
class VerticalTicker {
    constructor(selector, options = {}) {
        this.instances = [];
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('ticker-active');
                } else {
                    entry.target.classList.remove('ticker-active');
                }
            });
        }, { threshold: 0.5 });

        document.querySelectorAll(selector).forEach(container => {
            console.log(`Ticker Container ${selector}:`, {
                containerHeight: container.offsetHeight,
                containerScrollHeight: container.scrollHeight,
                containerClientHeight: container.clientHeight
            });
            const instance = new TickerInstance(container, options);
            this.instances.push(instance);
            instance.items.forEach(item => {
                observer.observe(item);
            });
        });
    }
}

class TickerInstance {
    constructor(container, options) {
        this.container = container;
        this.list = container.querySelector('.ticker-list');
        this.items = container.querySelectorAll('.ticker-item');
        this.currentIndex = 0;
        
        this.itemHeight = Math.max(...Array.from(this.items).map(item => item.offsetHeight));
        console.log(`Ticker Items for ${container.className}:`, {
            itemCount: this.items.length,
            itemHeight: this.itemHeight,
            totalHeight: this.itemHeight * this.items.length,
            listActualHeight: this.list.offsetHeight,
            containerHeight: container.offsetHeight
        });

        this.delay = options.delay || 2000;
        this.tickerInterval = null;
        this.list.style.transition = 'transform 0.8s cubic-bezier(0.25, 0.8, 0.25, 1)';

        this.container.style.overflow = 'hidden';
        
        if (this.shouldStart()) {
            this.init();
        }
    }

    shouldStart() {
        const containerHeight = this.container.offsetHeight;
        const listHeight = this.itemHeight * this.items.length;
        console.log('Should Start Check:', {
            containerHeight,
            listHeight,
            shouldStart: listHeight > containerHeight
        });
        return listHeight > containerHeight;
    }

    checkAndStart() {
        if (this.shouldStart()) {
            this.startTicker();
        } else {
            this.stopTicker();
            this.list.style.transform = 'translateY(0)';
        }
    }

    init() {
        this.cloneItems();
        this.checkAndStart();
        window.addEventListener('resize', () => {
            console.log('Resize detected:', {
                containerHeight: this.container.offsetHeight,
                listHeight: this.list.offsetHeight,
                itemHeight: this.itemHeight
            });
            this.checkAndStart();
        });
    }

    cloneItems() {
        [...this.items].forEach(item => {
            this.list.appendChild(item.cloneNode(true));
        });
    }

    moveNext() {
        this.currentIndex++;
        const moveDistance = this.currentIndex * this.itemHeight;
        this.list.style.transform = `translateY(-${moveDistance}px)`;
    
        if (this.currentIndex >= this.items.length) {
            setTimeout(() => {
                this.list.style.transition = 'none';
                this.currentIndex = 0;
                this.list.style.transform = 'translateY(0)';
                this.list.offsetHeight;
                this.list.style.transition = 'transform 0.4s ease';
            }, 400);
        }
    }

    startTicker() {
        if (!this.tickerInterval) {
            this.tickerInterval = setInterval(() => this.moveNext(), this.delay);
        }
    }

    stopTicker() {
        if (this.tickerInterval) {
            clearInterval(this.tickerInterval);
            this.tickerInterval = null;
            this.list.style.transform = 'translateY(0)';
        }
    }
}

// swiper slider
class SwiperController {
	constructor() {
		this.swipers = {};
		this.tickers = {};
		this.syncMode = true;
		// delay 설정을 constructor에서 관리
		this.tickerDelays = {
				default: 1500,
				rainPanel3: 2000,  // rainPanel3 1.5초로 설정
				firePanel: 6000, // fire 6초
		};
		this.init();
}


initTickers() {
	// getTickerOptions 함수로 각 ticker의 delay 설정
	const getTickerOptions = (key) => ({
			delay: this.tickerDelays[key] || this.tickerDelays.default
	});

	this.tickers = {
			// main
			cold: new VerticalTicker('.disaster-content.-cold .ticker-wrap', getTickerOptions('cold')),
			snow: new VerticalTicker('.disaster-content.-snow .ticker-wrap', getTickerOptions('snow')),
			wind: new VerticalTicker('.disaster-content.-wind .ticker-wrap', getTickerOptions('wind')),
			heat: new VerticalTicker('.disaster-content.-heat .ticker-wrap', getTickerOptions('heat')),
			rain: new VerticalTicker('.disaster-content.-rain .ticker-wrap', getTickerOptions('rain')),
			tsunami: new VerticalTicker('.disaster-content.-tsunami .ticker-wrap', getTickerOptions('tsunami')),
			typoon: new VerticalTicker('.disaster-content.-typoon .ticker-wrap', getTickerOptions('typoon')),
			storm: new VerticalTicker('.disaster-content.-storm .ticker-wrap', getTickerOptions('storm')),
	
			// panels
			snowPanel: new VerticalTicker('.-snow .ticker-list-9.ticker-wrap', getTickerOptions('snowPanel')),
			coldPanel1: new VerticalTicker('.ticker-cold1.ticker-wrap', getTickerOptions('coldPanel1')),
			coldPanel2: new VerticalTicker('.ticker-cold2.ticker-wrap', getTickerOptions('coldPanel2')),
			earthquakePanel: new VerticalTicker('.-earthquake .ticker-list-3.ticker-wrap', getTickerOptions('earthquakePanel')),
			firePanel: new VerticalTicker('.-fire .ticker-list-detail', getTickerOptions('firePanel')),
			typoonPanel: new VerticalTicker('.-typoon .ticker-list-3', getTickerOptions('typoonPanel')),
			dustPanel1: new VerticalTicker('.-dust .left-panel .ticker-list-dust', getTickerOptions('dustPanel1')),
			dustPanel2: new VerticalTicker('.-dust .right-panel .ticker-list-dust', getTickerOptions('dustPanel2')),
			rainPanel1: new VerticalTicker('.-rain .ticker-list-rain1', getTickerOptions('rainPanel1')),
			rainPanel2: new VerticalTicker('.-rain .ticker-list-rain2', getTickerOptions('rainPanel2')),
			rainPanel3: new VerticalTicker('.-rain .ticker-list-3', getTickerOptions('rainPanel3')),
			heatPanel1: new VerticalTicker('.-heat .ticker-list-heat1', getTickerOptions('heatPanel1')),
			heatPanel2: new VerticalTicker('.-heat .ticker-list-heat2', getTickerOptions('heatPanel2')),
			dustPanel1: new VerticalTicker('.-dust .ticker-dust-fix1', getTickerOptions('dustPanel1')),
			firePanel2: new VerticalTicker('.-fire .ticker-list-6.ticker-wrap', getTickerOptions('firePanel2')),
			// 
	};
}

    // ticker의 delay를 동적으로 변경하는 메소드
    setTickerDelay(tickerKey, delay) {
			this.tickerDelays[tickerKey] = delay;
			if (this.tickers[tickerKey]) {
					this.tickers[tickerKey].instances.forEach(instance => {
							instance.stopTicker();
							instance.delay = delay;
							instance.startTicker();
					});
			}
	}

	init() {
		// swiper는 각각 설정
		// 메인 뉴스 스와이퍼
		this.swipers.news = new Swiper('.news-swiper', {
				direction: 'vertical',
				loop: true,
				autoplay: {
						delay: 4600, //5000보다 4600이 딜레이 맞음
						disableOnInteraction: false
				},
				speed: 800
		});

		// 메인 CCTV 비디오 스와이퍼
		this.swipers.video = new Swiper('.video-swiper', {
				loop: true,
				effect: 'fade',
				fadeEffect: {
					crossFade: true 
				},
				spaceBetween: 16,
				autoplay: {
						delay: 10000,
						disableOnInteraction: false
				},
				speed: 800,
				on: {
						slideChange: function() {
								const videos = document.querySelectorAll('.video');
								videos.forEach(video => video.pause());
								
								const activeVideo = this.slides[this.activeIndex].querySelector('.video');
								if (activeVideo) {
										activeVideo.play();
								}
						}
				}
		});

		// 메인 날씨
		this.swipers.weather = new Swiper('.weather-swiper', {
				loop: true,
				autoplay: {
						delay: 10000,
						disableOnInteraction: false
				},
				speed: 800,
				effect: 'fade',
				fadeEffect: {
						crossFade: true
				}
		});

		// 메인 right 특보판
		this.swipers.disaster = new Swiper('.disaster-swiper', {
				effect: 'fade',  // 페이드 효과
				fadeEffect: {
						crossFade: true
				},
				loop: true,
				autoplay: {
						delay: 10000,
						disableOnInteraction: false
				},
				speed: 800
		});

		// 서브 CCTV 비디오
		this.swipers.subVideo = new Swiper('.sub-video-swiper', {
			loop: true,
			effect: 'fade',
			fadeEffect: {
				crossFade: true 
			},
			autoplay: {
					delay: 10000,  // news와 같은 딜레이
					disableOnInteraction: false
			},
			speed: 800,
			on: {
					slideChange: function() {
							const videos = document.querySelectorAll('.sub-video-swiper .video');
							videos.forEach(video => video.pause());
							
							const activeVideo = this.slides[this.activeIndex].querySelector('.video');
							if (activeVideo) {
									activeVideo.play();
							}
					}
			}
		});
	
		// 한파 기온
		this.swipers.compare = new Swiper('.compare-swiper', {
		loop: true,
		slidesPerView: 2, //250112 수정
		centeredSlides: false, // 250112 false 수정 
		spaceBetween: 2, //250112 추가
		speed: 800,
		watchOverflow: false,
		autoplay: {
			delay: 4500, 
			disableOnInteraction: false
		},
		});

		// 한줄짜리 
		this.swipers.compare = new Swiper('.detail-swiper', {
			effect: 'fade',
			fadeEffect: {
					crossFade: true
			},
			loop: true,
			autoplay: {
					delay: 1000,
					disableOnInteraction: false
			},
			speed: 800
		});

		this.initTickers();
	}

	toggleAllSync(isSync, excludes) {
		this.syncMode = isSync;

		Object.entries(this.swipers).forEach(([key, swiper]) => {
				swiper.params.speed = 800;
				if (!excludes.includes(key)) {
						swiper.params.autoplay.delay = 12000;
				}
		});

		setTimeout(() => {
				Object.values(this.swipers).forEach(swiper => {
						swiper.slideTo(0, 0);
						swiper.autoplay.start();
				});
		}, 0);
	}
}

document.addEventListener('DOMContentLoaded', () => {
	window.swiperController = new SwiperController();
	window.swiperController.toggleAllSync(true, ['news', 'compare']);
});

// 산불에 number count
function slotAnimate(targetNum) {
  const countBox = document.querySelector('#count');
  const targetStr = targetNum.toString();
  const digits = Math.min(targetStr.length, 5);
  let currentNumbers = new Array(digits).fill(0);
  let isComplete = new Array(digits).fill(false);
  
  function getRandomDigit(current, target) {
    const min = Math.max(0, current - 2);
    const max = Math.min(target, current + 2);
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }
  
  const startTime = Date.now();
  const TOTAL_DURATION = 3000; // 전체 3초
  
  function update() {
    let displayNumbers = targetStr.split('');
    const elapsed = Date.now() - startTime;
    
    for(let i = 0; i < digits; i++) {
      if(!isComplete[i]) {
        const targetDigit = parseInt(targetStr[i]);
        // 각 자릿수는 (i + 1) * 0.5초에 고정
        if(elapsed > (i + 1) * 500) {
          currentNumbers[i] = targetDigit;
          isComplete[i] = true;
        } else {
          currentNumbers[i] = getRandomDigit(currentNumbers[i], targetDigit);
        }
        displayNumbers[i] = currentNumbers[i];
      }
    }
    
    countBox.textContent = displayNumbers.join('');
    
    if(!isComplete.every(x => x) && elapsed < TOTAL_DURATION) {
      setTimeout(update, 100);
    }
  }
  
  update();
}

document.addEventListener('DOMContentLoaded', () => {
  const countElement = document.querySelector('#count');
  const targetNum = parseInt(countElement.textContent);
  slotAnimate(targetNum, 500);
});
