export const BeforeAfter = () => {
  return `
    <section id="before-after" class="section before-after-section">
      <div class="container">

        <div class="ba-section-header fade-up">
          <h2 class="ba-section-title">施工事例</h2>
          <div class="ba-section-line"></div>
          <p class="ba-section-desc">施工前後の変化をご覧ください</p>
        </div>
        
        <div class="ba-cases-wrapper fade-up delay-200">

          <!-- Case 1: B様邸 和室 -->
          <div class="ba-case">
            <div class="ba-case-header">
              <h3 class="ba-case-title">B様邸 和室リフォーム</h3>
            </div>
            <div class="ba-compare-wrapper">
              <div class="ba-bg-blur" style="background-image: url('/ribinngu/B様邸　和室　後.jpg')"></div>
              <img src="/ribinngu/B様邸　和室　後.jpg" alt="B様邸 和室 施工後" class="ba-img-after" loading="lazy" />
              <img src="/ribinngu/B様邸　和室　前.jpg" alt="B様邸 和室 施工前" class="ba-img-before" loading="lazy" />
              <div class="ba-label ba-label-before">Before</div>
              <div class="ba-label ba-label-after">After</div>
              <div class="ba-compare-handle">
                <div class="ba-handle-line"></div>
                <div class="ba-handle-button">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l-3 3 3 3m8-6l3 3-3 3"></path></svg>
                </div>
              </div>
              <input type="range" min="0" max="100" value="50" class="ba-compare-range" aria-label="Before/After Image Comparison Slider">
            </div>
          </div>

          <!-- Case 2: S様邸 浴室 -->
          <div class="ba-case">
            <div class="ba-case-header">
              <h3 class="ba-case-title">S様邸 浴室リフォーム</h3>
            </div>
            <div class="ba-compare-wrapper">
              <div class="ba-bg-blur" style="background-image: url('/施工事例/S様邸　浴室　後.jpg')"></div>
              <img src="/施工事例/S様邸　浴室　後.jpg" alt="S様邸 浴室 施工後" class="ba-img-after brighten-img" loading="lazy" />
              <img src="/施工事例/S様邸　浴室　前.jpg" alt="S様邸 浴室 施工前" class="ba-img-before" loading="lazy" />
              <div class="ba-label ba-label-before">Before</div>
              <div class="ba-label ba-label-after">After</div>
              <div class="ba-compare-handle">
                <div class="ba-handle-line"></div>
                <div class="ba-handle-button">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l-3 3 3 3m8-6l3 3-3 3"></path></svg>
                </div>
              </div>
              <input type="range" min="0" max="100" value="50" class="ba-compare-range" aria-label="Before/After Image Comparison Slider">
            </div>
          </div>

          <!-- Case 3: KS様邸 トイレ -->
          <div id="ks-toilet-reform" class="ba-case">
            <div class="ba-case-header">
              <h3 class="ba-case-title">KS様邸 トイレリフォーム</h3>
            </div>
            <div class="ba-compare-wrapper">
              <div class="ba-bg-blur" style="background-image: url('/施工事例/KS様邸　トイレ　後.jpg')"></div>
              <img src="/施工事例/KS様邸　トイレ　後.jpg" alt="KS様邸 トイレ 施工後" class="ba-img-after" loading="lazy" />
              <img src="/施工事例/KS様邸　トイレ　前.jpg" alt="KS様邸 トイレ 施工前" class="ba-img-before" loading="lazy" />
              <div class="ba-label ba-label-before">Before</div>
              <div class="ba-label ba-label-after">After</div>
              <div class="ba-compare-handle">
                <div class="ba-handle-line"></div>
                <div class="ba-handle-button">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l-3 3 3 3m8-6l3 3-3 3"></path></svg>
                </div>
              </div>
              <input type="range" min="0" max="100" value="50" class="ba-compare-range" aria-label="Before/After Image Comparison Slider">
            </div>
          </div>

          <!-- Case 4: SH様邸 キッチン -->
          <div id="sh-kitchen-reform" class="ba-case">
            <div class="ba-case-header">
              <h3 class="ba-case-title">SH様邸 キッチンリフォーム</h3>
            </div>
            <div class="ba-compare-wrapper">
              <div class="ba-bg-blur" style="background-image: url('/施工事例/キッチン交換　後.jpg')"></div>
              <img src="/施工事例/キッチン交換　後.jpg" alt="SH様邸 キッチン 施工後" class="ba-img-after" loading="lazy" />
              <img src="/施工事例/キッチン交換　前.jpg" alt="SH様邸 キッチン 施工前" class="ba-img-before" loading="lazy" />
              <div class="ba-label ba-label-before">Before</div>
              <div class="ba-label ba-label-after">After</div>
              <div class="ba-compare-handle">
                <div class="ba-handle-line"></div>
                <div class="ba-handle-button">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l-3 3 3 3m8-6l3 3-3 3"></path></svg>
                </div>
              </div>
              <input type="range" min="0" max="100" value="50" class="ba-compare-range" aria-label="Before/After Image Comparison Slider">
            </div>
          </div>

          <!-- Case 5: KS様邸 小屋裏 -->
          <div id="ks-attic-reform" class="ba-case">
            <div class="ba-case-header">
              <h3 class="ba-case-title">KS様邸 小屋裏リフォーム</h3>
            </div>
            <div class="ba-compare-wrapper">
              <div class="ba-bg-blur" style="background-image: url('/施工事例/ks-attic-after.jpg')"></div>
              <img src="/施工事例/ks-attic-after.jpg" alt="KS様邸 小屋裏 施工後" class="ba-img-after" loading="lazy" />
              <img src="/施工事例/ks-attic-before.jpg" alt="KS様邸 小屋裏 施工前" class="ba-img-before" loading="lazy" />
              <div class="ba-label ba-label-before">Before</div>
              <div class="ba-label ba-label-after">After</div>
              <div class="ba-compare-handle">
                <div class="ba-handle-line"></div>
                <div class="ba-handle-button">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l-3 3 3 3m8-6l3 3-3 3"></path></svg>
                </div>
              </div>
              <input type="range" min="0" max="100" value="50" class="ba-compare-range" aria-label="Before/After Image Comparison Slider">
            </div>
          </div>

          <!-- Case 6: KS様邸 浴室 -->
          <div id="ks-bath-reform" class="ba-case">
            <div class="ba-case-header">
              <h3 class="ba-case-title">KS様邸 浴室リフォーム</h3>
            </div>
            <div class="ba-compare-wrapper">
              <div class="ba-bg-blur" style="background-image: url('/施工事例/ks-bath-after.jpg')"></div>
              <img src="/施工事例/ks-bath-after.jpg" alt="KS様邸 浴室 施工後" class="ba-img-after" loading="lazy" />
              <img src="/施工事例/ks-bath-before.jpg" alt="KS様邸 浴室 施工前" class="ba-img-before" loading="lazy" />
              <div class="ba-label ba-label-before">Before</div>
              <div class="ba-label ba-label-after">After</div>
              <div class="ba-compare-handle">
                <div class="ba-handle-line"></div>
                <div class="ba-handle-button">
                  <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 9l-3 3 3 3m8-6l3 3-3 3"></path></svg>
                </div>
              </div>
              <input type="range" min="0" max="100" value="50" class="ba-compare-range" aria-label="Before/After Image Comparison Slider">
            </div>
          </div>

        </div>

        <div class="ba-more-wrapper fade-up delay-300">
          <a href="/gallery.html" class="ba-more-btn">
            施工事例をもっと見る →
          </a>
        </div>
      </div>
    </section>
    <style>
      .before-after-section {
        padding: var(--spacing-xl) 0;
        background: linear-gradient(180deg, var(--color-bg-secondary) 0%, #f8f6f3 100%);
      }


      .ba-section-header {
        text-align: center;
        margin-bottom: 3rem;
      }

      .ba-section-title {
        font-family: var(--font-serif);
        font-size: clamp(2rem, 5vw, 2.8rem);
        font-weight: 600;
        letter-spacing: 0.15em;
        color: var(--color-text-primary);
        margin: 0 0 1.5rem 0;
      }

      .ba-section-line {
        width: 80px;
        height: 2px;
        background: linear-gradient(90deg, transparent, var(--color-primary), transparent);
        margin: 0 auto 1.5rem;
      }

      .ba-section-desc {
        font-size: 1rem;
        color: var(--color-text-secondary);
        line-height: 1.8;
        margin: 0;
      }

      /* ===== Slider Layout ===== */
      .ba-cases-wrapper {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
        gap: 2rem;
      }

      .ba-case {
        display: flex;
        flex-direction: column;
        background: var(--color-bg-white);
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 4px 24px rgba(0,0,0,0.06);
        transition: transform 0.3s ease, box-shadow 0.3s ease;
        scroll-margin-top: 120px;
      }

      .ba-case-header {
        padding: 1.2rem 1.5rem;
        border-bottom: 1px solid var(--color-border);
      }

      .ba-case-title {
        font-size: 1.1rem;
        font-weight: 600;
        letter-spacing: 0.05em;
        margin: 0;
      }

      /* Image Comparison Slider core */
      .ba-compare-wrapper {
        position: relative;
        width: 100%;
        aspect-ratio: 3 / 4;
        overflow: hidden;
        background-color: #1a1a1a;
        flex-grow: 1;
      }

      .ba-bg-blur {
        display: none;
      }

      /* After image is static — it defines the container height */
      .ba-img-after {
        display: block;
        width: 100%;
        height: 100%;
        object-fit: cover;
        pointer-events: none;
        z-index: 1;
        position: relative;
      }

      /* Before image overlays and matches position/size exactly */
      .ba-img-before {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        object-fit: cover;
        pointer-events: none;
        z-index: 2;
        clip-path: polygon(0 0, 50% 0, 50% 100%, 0 100%);
      }
      
      .brighten-img {
        filter: brightness(1.08) contrast(1.05);
      }

      /* Labels */
      .ba-label {
        position: absolute;
        top: 20px;
        z-index: 4;
        background: rgba(0,0,0,0.6);
        color: white;
        padding: 6px 16px;
        border-radius: 20px;
        font-size: 0.9rem;
        font-weight: bold;
        pointer-events: none;
        letter-spacing: 0.1em;
        backdrop-filter: blur(4px);
      }

      .ba-label-before { left: 20px; }
      .ba-label-after { right: 20px; }

      /* Invisible Range Input */
      .ba-compare-range {
        position: absolute;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        z-index: 10;
        opacity: 0;
        cursor: ew-resize;
        margin: 0;
      }

      /* Handle UI */
      .ba-compare-handle {
        position: absolute;
        top: 0;
        left: 50%;
        width: 4px;
        height: 100%;
        background-color: white;
        transform: translateX(-50%);
        z-index: 5;
        pointer-events: none;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 0 10px rgba(0,0,0,0.3);
      }

      .ba-handle-button {
        width: 48px;
        height: 48px;
        background-color: white;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        color: var(--color-accent);
        z-index: 6;
      }

      .ba-handle-button svg {
        width: 24px;
        height: 24px;
      }

      /* More Button Styles */
      .ba-more-wrapper {
        text-align: center;
        margin-top: 3rem;
      }

      .ba-more-btn {
        display: inline-block;
        padding: 1.2rem 3rem;
        border: 2px solid #e67e22;
        color: #e67e22;
        text-decoration: none;
        font-size: 1.1rem;
        font-weight: 600;
        letter-spacing: 0.08em;
        transition: all 0.3s ease;
      }

      .ba-more-btn:hover {
        background: #e67e22;
        color: white;
      }

      /* --- Mobile & Tablet --- */
      @media (max-width: 1024px) {
        .before-after-section {
          padding: var(--spacing-md) 0;
        }


        .ba-section-header {
          margin-bottom: 2rem;
        }

        .ba-section-title {
          font-size: 1.8rem;
        }

        .ba-case-header {
          padding: 1rem 1.2rem;
        }

        .ba-case-title {
          font-size: 1.05rem;
        }

        .ba-cases-wrapper {
          grid-template-columns: 1fr;
          gap: 1.5rem;
        }

        
        .ba-label {
          padding: 4px 12px;
          font-size: 0.8rem;
          top: 10px;
        }

        .ba-label-before { left: 10px; }
        .ba-label-after { right: 10px; }

        .ba-handle-button {
          width: 36px;
          height: 36px;
        }

        .ba-handle-button svg {
          width: 18px;
          height: 18px;
        }

        .ba-more-btn {
          width: 100%;
          padding: 1rem;
          font-size: 0.95rem;
          text-align: center;
          box-sizing: border-box;
        }
      }
    </style>
  `;
};

export const initBeforeAfterSliders = () => {
  const sliders = document.querySelectorAll('.ba-compare-wrapper');

  sliders.forEach((slider, index) => {
    const range = slider.querySelector('.ba-compare-range');
    const beforeImg = slider.querySelector('.ba-img-before');
    const handle = slider.querySelector('.ba-compare-handle');

    if (range && beforeImg && handle) {
      let isAnimating = true;
      let animationDirection = 1; // 1 for right, -1 for left
      let currentValue = 50;
      const speed = 0.2; // アニメーションの速度

      const updateSlider = () => {
        beforeImg.style.clipPath = `polygon(0 0, ${currentValue}% 0, ${currentValue}% 100%, 0 100%)`;
        handle.style.left = `${currentValue}%`;
        range.value = Math.round(currentValue); // Inputのvalueも合わせて更新
      };

      const animate = () => {
        if (!isAnimating) return;

        currentValue += speed * animationDirection;

        // 0% - 100% の間で反復させる
        if (currentValue >= 100) {
          currentValue = 100;
          animationDirection = -1;
        } else if (currentValue <= 0) {
          currentValue = 0;
          animationDirection = 1;
        }

        updateSlider();
        requestAnimationFrame(animate);
      };

      // ユーザーが触ったら自動アニメーションを完全に停止
      const stopAnimation = () => {
        isAnimating = false;
      };

      range.addEventListener('input', (e) => {
        stopAnimation();
        currentValue = parseFloat(e.target.value);
        updateSlider();
      });

      // マウスダウン・タッチでも確実に停止させる
      range.addEventListener('mousedown', stopAnimation);
      range.addEventListener('touchstart', stopAnimation, { passive: true });

      updateSlider();

      // IntersectionObserverで画面に入った時だけアニメーションする
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            if (isAnimating) {
              requestAnimationFrame(animate);
            }
          }
        });
      }, { threshold: 0.1 });

      observer.observe(slider);
    }
  });
};
