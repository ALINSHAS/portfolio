document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  // =====================================
  // 1. 4-STEP MULTILINGUAL INTRO (NO BAR)
  //    1. ALINSHA S -> 2. അലിൻഷാ എസ്സ് -> 3. अलिन्शा एस -> 4. ALINSHA S
  // =====================================
  const introLoader = document.getElementById('intro-loader');
  const introWords = Array.from(document.querySelectorAll('.intro-word'));

  if (introLoader && introWords.length && !reducedMotion) {
    let step = 0;

    const timer = setInterval(() => {
      introWords[step].classList.remove('active');
      introWords[step].classList.add('exit');
      step += 1;

      if (step < introWords.length) {
        introWords[step].classList.add('active');
      } else {
        clearInterval(timer);
        introLoader.classList.add('done');
      }
    }, 620);
  } else if (introLoader) {
    introLoader.classList.add('done');
  }

  // =====================================
  // 2. SMOOTH AMBIENT PARALLAX + SLOW INTERACTIVE PARTICLE DOTS
  // =====================================
  const orbA = document.getElementById('orb-a');
  const orbB = document.getElementById('orb-b');
  const orbC = document.getElementById('orb-c');

  if (finePointer && !reducedMotion && orbA && orbB && orbC) {
    window.addEventListener('pointermove', (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 2;
      const ny = (e.clientY / window.innerHeight - 0.5) * 2;

      orbA.style.transform = `translate(${nx * 24}px, ${ny * 20}px)`;
      orbB.style.transform = `translate(${nx * -28}px, ${ny * 24}px)`;
      orbC.style.transform = `translate(${nx * 18}px, ${ny * -22}px)`;
    }, { passive: true });
  }

  const pCanvas = document.getElementById('particle-bg-canvas');
  const pCtx = pCanvas?.getContext('2d');

  if (pCanvas && pCtx) {
    let pWidth = 0;
    let pHeight = 0;
    let dots = [];
    let mouseX = -9999;
    let mouseY = -9999;
    let pAnimId = null;

    function initDots() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      pWidth = window.innerWidth;
      pHeight = window.innerHeight;
      pCanvas.width = Math.round(pWidth * dpr);
      pCanvas.height = Math.round(pHeight * dpr);
      pCanvas.style.width = `${pWidth}px`;
      pCanvas.style.height = `${pHeight}px`;
      pCtx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = pWidth < 768 ? 28 : 58;
      dots = Array.from({ length: count }, () => ({
        x: Math.random() * pWidth,
        y: Math.random() * pHeight,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        r: Math.random() * 1.8 + 1.2,
        color: Math.random() > 0.5 ? '79, 70, 229' : '2, 132, 199'
      }));
    }

    window.addEventListener('pointermove', (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    }, { passive: true });

    window.addEventListener('pointerleave', () => {
      mouseX = -9999;
      mouseY = -9999;
    });

    function renderDots() {
      pCtx.clearRect(0, 0, pWidth, pHeight);

      for (let i = 0; i < dots.length; i++) {
        const d = dots[i];
        d.x += d.vx;
        d.y += d.vy;

        if (d.x < 0 || d.x > pWidth) d.vx *= -1;
        if (d.y < 0 || d.y > pHeight) d.vy *= -1;

        // Smooth mouse pointer interaction
        const mdx = d.x - mouseX;
        const mdy = d.y - mouseY;
        const mDist = Math.hypot(mdx, mdy);
        if (mDist < 130 && mDist > 1) {
          const force = (130 - mDist) / 130;
          d.x += (mdx / mDist) * force * 1.15;
          d.y += (mdy / mDist) * force * 1.15;
        }

        // Draw dot
        pCtx.beginPath();
        pCtx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
        pCtx.fillStyle = `rgba(${d.color}, 0.36)`;
        pCtx.fill();

        // Subtle connecting lines near other dots or mouse
        if (mDist < 150) {
          pCtx.beginPath();
          pCtx.moveTo(d.x, d.y);
          pCtx.lineTo(mouseX, mouseY);
          pCtx.strokeStyle = `rgba(79, 70, 229, ${0.14 * (1 - mDist / 150)})`;
          pCtx.lineWidth = 0.8;
          pCtx.stroke();
        }
      }

      if (!reducedMotion && !document.hidden) {
        pAnimId = requestAnimationFrame(renderDots);
      } else {
        pAnimId = null;
      }
    }

    initDots();
    if (!reducedMotion) {
      pAnimId = requestAnimationFrame(renderDots);
    } else {
      renderDots();
    }

    window.addEventListener('resize', initDots);
    document.addEventListener('visibilitychange', () => {
      if (!document.hidden && !reducedMotion && pAnimId === null) {
        pAnimId = requestAnimationFrame(renderDots);
      }
    });
  }

  // =====================================
  // 3. RENDER 3D FLIP PROJECT CARDS (NO SUIT SYMBOLS)
  // =====================================
  const projectsGrid = document.getElementById('projects-grid');
  const modal = document.getElementById('project-modal');
  const pmNum = document.getElementById('pm-num');
  const pmTitle = document.getElementById('pm-title');
  const pmImg = document.getElementById('pm-img');
  const pmDesc = document.getElementById('pm-desc');
  const pmFeatures = document.getElementById('pm-features');
  const pmStack = document.getElementById('pm-stack');
  const pmLinks = document.getElementById('pm-links');
  const pmClose = document.getElementById('pm-close');

  const projects = Array.isArray(window.PORTFOLIO_PROJECTS) ? window.PORTFOLIO_PROJECTS : [];

  function openProjectModal(project) {
    if (!modal) return;
    pmNum.textContent = `${project.number} // ${project.shortName.toUpperCase()}`;
    pmTitle.textContent = project.title;
    pmImg.src = project.image;
    pmImg.alt = `${project.title} preview`;
    pmDesc.textContent = project.description;
    pmFeatures.innerHTML = project.features.map((f) => `<li>${f}</li>`).join('');
    pmStack.innerHTML = project.tech.map((t) => `<span>${t}</span>`).join('');
    pmLinks.innerHTML = (project.links || [])
      .map((l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="action-btn">${l.label}</a>`)
      .join('');

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
  }

  function closeProjectModal() {
    if (!modal) return;
    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
  }

  if (projectsGrid && projects.length) {
    projectsGrid.innerHTML = projects.map((p, idx) => {
      const frontLinks = (p.links || [])
        .map((l) => `<a href="${l.url}" target="_blank" rel="noopener noreferrer" class="front-link-btn">${l.label}</a>`)
        .join('');

      const backBullets = (p.features || [])
        .slice(0, 4)
        .map((f) => `<li>${f}</li>`)
        .join('');

      return `
        <article class="project-flip-card" tabindex="0" data-idx="${idx}" aria-label="${p.title} card">
          <div class="project-flip-inner">
            <!-- FRONT FACE -->
            <div class="card-face card-front">
              <div class="card-top-bar">
                <span class="card-num-pill">${p.number}</span>
                <span class="card-tag-label">${p.shortName}</span>
              </div>

              <div class="card-front-body">
                <h3>${p.title}</h3>
                <p>${p.shortNote || p.description}</p>
                <div class="card-front-tech">
                  ${p.tech.slice(0, 3).map((t) => `<span>${t}</span>`).join('')}
                  ${p.tech.length > 3 ? `<span>+${p.tech.length - 3}</span>` : ''}
                </div>
              </div>

              <div class="card-front-footer">
                ${frontLinks}
                <span class="flip-cue">${finePointer ? 'Hover to flip ↻' : 'Tap to flip ↻'}</span>
              </div>
            </div>

            <!-- BACK FACE (Bullet Details + Tech + Popup Button + Links) -->
            <div class="card-face card-back">
              <div>
                <div class="card-top-bar">
                  <span class="card-num-pill">${p.number} // DETAILS</span>
                  <span class="card-tag-label">${p.shortName}</span>
                </div>

                <h4 class="card-back-title">Key Highlights</h4>
                <ul class="card-back-bullets">
                  ${backBullets}
                </ul>

                <div class="card-back-tech">
                  ${p.tech.map((t) => `<span>${t}</span>`).join('')}
                </div>
              </div>

              <div class="card-back-actions">
                <button type="button" class="action-btn open-pm-btn" data-idx="${idx}">Details</button>
                ${(p.links || []).map((l) => `
                  <a href="${l.url}" target="_blank" rel="noopener noreferrer" class="action-btn ghost">${l.label}</a>
                `).join('')}
              </div>
            </div>
          </div>
        </article>
      `;
    }).join('');

    projectsGrid.addEventListener('click', (e) => {
      const detailBtn = e.target.closest('.open-pm-btn');
      if (detailBtn) {
        e.stopPropagation();
        const idx = Number(detailBtn.dataset.idx);
        if (projects[idx]) openProjectModal(projects[idx]);
        return;
      }

      if (e.target.closest('a')) return;

      const card = e.target.closest('.project-flip-card');
      if (card) {
        card.classList.toggle('is-flipped');
      }
    });
  }

  pmClose?.addEventListener('click', closeProjectModal);
  modal?.addEventListener('click', (e) => {
    if (e.target === modal) closeProjectModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeProjectModal();
  });

  // =====================================
  // 4. TOP NAVBAR + ANDROID TOUCH DOCK + 01 / 08 INDEXING
  // =====================================
  const sections = [...document.querySelectorAll('.snap-section')];
  const navItems = document.querySelectorAll('.nav-item');
  const touchPills = document.querySelectorAll('.touch-pill');
  const footerLinks = document.querySelectorAll('.footer-nav a[data-target]');
  const progressText = document.getElementById('scroll-progress');
  const snapContainer = document.getElementById('snap-container');

  function resetFlippedCards() {
    document.querySelectorAll('.project-flip-card.is-flipped').forEach((card) => {
      card.classList.remove('is-flipped');
    });
  }

  function updateActiveState(targetId) {
    const index = sections.findIndex((s) => s.id === targetId);
    if (index === -1) return;

    if (targetId !== 'projects') {
      resetFlippedCards();
    }

    if (progressText) {
      progressText.textContent = `${String(index + 1).padStart(2, '0')} / ${String(sections.length).padStart(2, '0')}`;
    }

    [...navItems, ...touchPills].forEach((item) => {
      const active = item.getAttribute('data-target') === targetId;
      item.classList.toggle('active', active);
      if (active) {
        item.setAttribute('aria-current', 'location');
        if (item.classList.contains('touch-pill')) {
          item.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        }
      } else {
        item.removeAttribute('aria-current');
      }
    });
  }

  if (sections.length) {
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length) {
          updateActiveState(visible[0].target.id);
        }
      },
      {
        root: window.innerWidth > 820 ? snapContainer : null,
        rootMargin: '-15% 0px -35% 0px',
        threshold: [0.1, 0.25, 0.5, 0.75]
      }
    );
    sections.forEach((s) => observer.observe(s));
  }

  function navigateTo(targetId) {
    const target = document.getElementById(targetId);
    if (!target) return;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
    updateActiveState(targetId);
  }

  [...navItems, ...touchPills, ...footerLinks].forEach((item) => {
    item.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(item.getAttribute('data-target'));
    });
  });

  document.querySelector('.logo')?.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('hero');
  });

  document.getElementById('scroll-explore-btn')?.addEventListener('click', (e) => {
    e.preventDefault();
    navigateTo('about');
  });

  // =====================================
  // 5. AUTO-COPY EMAIL ON CLICK (NO EXTRA BUTTON)
  // =====================================
  const emailLink = document.getElementById('email-copy-link');
  const emailStatus = document.getElementById('email-copy-status');
  const copyToast = document.getElementById('copy-toast');
  let toastTimer = null;

  function showCopyToast(msg) {
    if (!copyToast) return;
    copyToast.textContent = msg;
    copyToast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => copyToast.classList.remove('show'), 2500);
  }

  if (emailLink) {
    emailLink.addEventListener('click', async () => {
      const email = 'alinshaalinsha@gmail.com';
      try {
        await navigator.clipboard.writeText(email);
      } catch {
        const ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      if (emailStatus) {
        emailStatus.textContent = 'Copied to clipboard! ✓';
        setTimeout(() => {
          emailStatus.textContent = 'Click to copy & email ↗';
        }, 2500);
      }
      showCopyToast(`Email copied: ${email}`);
    });
  }

  updateActiveState('hero');
});
