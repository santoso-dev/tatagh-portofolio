(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Lightweight intro transition.
  const loader = document.querySelector('.loader');
  const hideLoader = () => {
    if (loader) loader.classList.add('is-hidden');
  };
  window.addEventListener('load', () => window.setTimeout(hideLoader, reducedMotion ? 0 : 520), { once: true });
  window.setTimeout(hideLoader, 1800);

  // Scroll progress.
  const progress = document.querySelector('.scroll-progress span');
  let ticking = false;
  const updateProgress = () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    if (progress) progress.style.width = `${amount}%`;
    ticking = false;
  };
  window.addEventListener('scroll', () => {
    if (!ticking) {
      window.requestAnimationFrame(updateProgress);
      ticking = true;
    }
  }, { passive: true });
  updateProgress();

  // Mobile navigation.
  const menuButton = document.querySelector('.menu-toggle');
  const mobileNav = document.querySelector('.mobile-nav');
  const closeMenu = () => {
    if (!menuButton || !mobileNav) return;
    menuButton.setAttribute('aria-expanded', 'false');
    menuButton.setAttribute('aria-label', 'Open navigation');
    mobileNav.classList.remove('is-open');
    mobileNav.setAttribute('aria-hidden', 'true');
  };
  if (menuButton && mobileNav) {
    menuButton.addEventListener('click', () => {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', String(!isOpen));
      menuButton.setAttribute('aria-label', isOpen ? 'Open navigation' : 'Close navigation');
      mobileNav.classList.toggle('is-open', !isOpen);
      mobileNav.setAttribute('aria-hidden', String(isOpen));
    });
    mobileNav.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    window.addEventListener('resize', () => {
      if (window.innerWidth > 760) closeMenu();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeMenu();
    });
  }

  // Scroll reveals.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          revealObserver.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });
    revealItems.forEach(item => revealObserver.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('is-visible'));
  }

  // Active navigation state.
  const sections = document.querySelectorAll('main section[id]');
  const navLinks = document.querySelectorAll('.desktop-nav .nav-link');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute('href') === `#${entry.target.id}`;
          link.classList.toggle('is-active', active);
        });
      });
    }, { rootMargin: '-38% 0px -52% 0px', threshold: 0 });
    sections.forEach(section => sectionObserver.observe(section));
  }

  // Subtle portrait parallax on pointer-capable screens.
  const hero = document.querySelector('.hero');
  const portrait = document.querySelector('.hero-portrait');
  if (hero && portrait && window.matchMedia('(pointer: fine)').matches && !reducedMotion) {
    hero.addEventListener('pointermove', event => {
      const bounds = hero.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      portrait.style.setProperty('--portrait-x', `${x * 11}px`);
      portrait.style.setProperty('--portrait-y', `${y * 8}px`);
    });
    hero.addEventListener('pointerleave', () => {
      portrait.style.setProperty('--portrait-x', '0px');
      portrait.style.setProperty('--portrait-y', '0px');
    });
  }

  // Project detail dialogs — all project actions open a real, accessible detail panel.
  const projects = {
    'floating-cage': {
      index: 'PROJECT / 01',
      title: 'SMART FLOATING CAGE',
      description: 'A portable floating net cage concept that combines IoT-based water-quality monitoring with autonomous navigation using ROS 2. The project connects embedded sensing, telemetry, and mobility for an aquaculture application.',
      problem: 'Support water-quality monitoring for a portable floating net cage while exploring intelligent navigation for the platform.',
      approach: 'Combine an IoT monitoring layer using ESP32 with a ROS 2 navigation concept. The project received PKM-KC funding, advanced to PIMNAS 38, and received a PKM Award for Most Informative Output.',
      system: 'ESP32 · IoT · ROS 2 · Water-quality monitoring · Autonomous navigation',
      evidence: 'PKM-KC funding certificate (2025), PIMNAS 38 participant certificate (2025), and PKM Award — Most Informative Output (2025).',
      tags: ['ROS 2', 'ESP32', 'IoT', 'AUTONOMOUS NAVIGATION', 'WATER QUALITY']
    },
    'amr': {
      index: 'PROJECT / 02',
      title: 'AUTONOMOUS MOBILE ROBOT',
      description: 'Hands-on work involving AMR installation, configuration, calibration, deployment, and commissioning support in industrial environments.',
      problem: 'Prepare autonomous mobile robot systems for reliable operation in a real working environment.',
      approach: 'Support installation and deployment, configure ROS environments, verify electrical wiring, perform 3D LiDAR calibration and odometry checks, and assist with endurance testing and troubleshooting.',
      system: 'AMR · ROS / ROS 2 · 3D LiDAR · Odometry · Calibration · Commissioning',
      evidence: 'Professional experience provided for Botsync Pte. Ltd. The artwork is an AI-generated visual concept, not a photograph of a specific deployed robot.',
      tags: ['AMR', 'ROS', '3D LIDAR', 'CALIBRATION', 'COMMISSIONING']
    },
    'irrigation': {
      index: 'PROJECT / 03',
      title: 'SMART IRRIGATION SYSTEM',
      description: 'An intelligent irrigation concept combining embedded control, sensor inputs, and IoT connectivity to support automated watering.',
      problem: 'Make watering more responsive by combining sensor readings with automated control.',
      approach: 'Use an ESP32-based embedded controller, sensor integration, and IoT connectivity to coordinate an automated watering mechanism.',
      system: 'ESP32 · Sensors · IoT · Embedded systems · Automation',
      evidence: 'Project description supplied for this portfolio. Detailed implementation photographs and measurements can be added when available.',
      tags: ['ESP32', 'IOT', 'SENSORS', 'EMBEDDED SYSTEMS', 'AUTOMATION']
    },
    'industrial': {
      index: 'PROJECT / 04',
      title: 'INDUSTRIAL AUTOMATION',
      description: 'An industrial internship project involving Forklift Mobile Robot integration, PLC conveyor, and automation systems to optimize radiator production in the automotive industry.',
      problem: 'Support production optimization through the integration of mobile robotics, conveyor control, and automation.',
      approach: 'The internship work at PT Citra Langgeng Sentosa covered Forklift Mobile Robot integration, PLC conveyor, and an automation system for radiator production.',
      system: 'Forklift Mobile Robot · PLC Conveyor · Industrial automation · Control systems',
      evidence: 'PT Citra Langgeng Sentosa internship certificate and practice-work statement, February–July 2025.',
      tags: ['FMR', 'PLC CONVEYOR', 'AUTOMATION', 'CONTROL SYSTEMS']
    }
  };
  const dialog = document.querySelector('#project-dialog');
  const dialogTitle = document.querySelector('#dialog-title');
  const dialogKicker = document.querySelector('#dialog-kicker');
  const dialogDescription = document.querySelector('#dialog-description');
  const dialogTags = document.querySelector('#dialog-tags');
  const dialogProblem = document.querySelector('#dialog-problem');
  const dialogApproach = document.querySelector('#dialog-approach');
  const dialogSystem = document.querySelector('#dialog-system');
  const dialogEvidence = document.querySelector('#dialog-evidence');

  document.querySelectorAll('[data-project]').forEach(button => {
    button.addEventListener('click', () => {
      const project = projects[button.dataset.project];
      if (!project || !dialog) return;
      dialogKicker.textContent = project.index;
      dialogTitle.textContent = project.title;
      dialogDescription.textContent = project.description;
      if (dialogProblem) dialogProblem.textContent = project.problem;
      if (dialogApproach) dialogApproach.textContent = project.approach;
      if (dialogSystem) dialogSystem.textContent = project.system;
      if (dialogEvidence) dialogEvidence.textContent = project.evidence;
      dialogTags.replaceChildren(...project.tags.map(tag => {
        const chip = document.createElement('span');
        chip.textContent = tag;
        return chip;
      }));
      if (typeof dialog.showModal === 'function') dialog.showModal();
      else dialog.setAttribute('open', '');
    });
  });
  if (dialog) {
    dialog.addEventListener('click', event => {
      if (event.target === dialog) dialog.close();
    });
  }

  // Interactive AMR simulator. All telemetry and movement are local demo data.
  const simSvg = document.querySelector('#amr-sim-svg');
  const routePath = document.querySelector('#route-path');
  const routeGlow = document.querySelector('#route-glow');
  const robotMarker = document.querySelector('#robot-marker');
  const lidarRings = document.querySelector('#lidar-rings');
  const waypointLayer = document.querySelector('#waypoint-layer');
  const obstacleLayer = document.querySelector('#obstacle-layer');
  const dashboardToggle = document.querySelector('#dashboard-toggle');
  const resetButton = document.querySelector('#sim-reset');
  const clearButton = document.querySelector('#sim-clear');
  const robotStatus = document.querySelector('#robot-status');
  const simulatorHint = document.querySelector('#simulator-hint');
  const simModeLabel = document.querySelector('#sim-mode-label');
  const simMapCoordinate = document.querySelector('#sim-map-coordinate');
  const modeButtons = document.querySelectorAll('[data-sim-mode]');
  const dashboardVisuals = document.querySelectorAll('.dashboard-visual');

  if (simSvg && routePath && routeGlow && robotMarker && dashboardToggle) {
    const defaultWaypoints = [
      { x: 84, y: 290 }, { x: 182, y: 196 }, { x: 256, y: 82 },
      { x: 388, y: 196 }, { x: 540, y: 290 }, { x: 638, y: 94 }
    ];
    let waypoints = defaultWaypoints.map(point => ({ ...point }));
    let obstacles = [];
    let plannedRoute = [];
    let mode = 'waypoint';
    let running = !reducedMotion;
    let missionDistance = 0;
    let missionLength = 0;
    let lastFrameTime = 0;
    let animationFrame = 0;
    let currentPoint = { ...defaultWaypoints[0] };
    let currentHeading = 0;
    let isAvoiding = false;
    let battery = 86;

    const clamp = (value, min, max) => Math.max(min, Math.min(max, value));
    const distance = (a, b) => Math.hypot(b.x - a.x, b.y - a.y);
    const distanceToSegment = (point, start, end) => {
      const dx = end.x - start.x;
      const dy = end.y - start.y;
      const lengthSquared = dx * dx + dy * dy || 1;
      const t = clamp(((point.x - start.x) * dx + (point.y - start.y) * dy) / lengthSquared, 0, 1);
      const projection = { x: start.x + t * dx, y: start.y + t * dy };
      return { distance: distance(point, projection), projection, t, dx, dy };
    };
    const makeSafeRoute = () => {
      let route = waypoints.map(point => ({ ...point }));
      obstacles.forEach(obstacle => {
        const next = [route[0]];
        for (let index = 0; index < route.length - 1; index += 1) {
          const start = route[index];
          const end = route[index + 1];
          const hit = distanceToSegment(obstacle, start, end);
          const clearance = obstacle.radius + 34;
          if (hit.distance < clearance) {
            const length = Math.hypot(hit.dx, hit.dy) || 1;
            const normal = { x: -hit.dy / length, y: hit.dx / length };
            const direction = { x: hit.dx / length, y: hit.dy / length };
            const side = ((index + obstacles.indexOf(obstacle)) % 2 === 0) ? 1 : -1;
            const detourA = {
              x: clamp(obstacle.x - direction.x * clearance * .72 + normal.x * clearance * side, 34, 686),
              y: clamp(obstacle.y - direction.y * clearance * .72 + normal.y * clearance * side, 34, 326)
            };
            const detourB = {
              x: clamp(obstacle.x + direction.x * clearance * .72 + normal.x * clearance * side, 34, 686),
              y: clamp(obstacle.y + direction.y * clearance * .72 + normal.y * clearance * side, 34, 326)
            };
            next.push(detourA, detourB);
          }
          next.push(end);
        }
        route = next;
      });
      return route;
    };
    const pathData = points => points.map((point, index) => `${index ? 'L' : 'M'} ${point.x.toFixed(1)} ${point.y.toFixed(1)}`).join(' ');

    const renderWaypoints = () => {
      waypointLayer.replaceChildren();
      waypoints.forEach((point, index) => {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        const label = document.createElementNS('http://www.w3.org/2000/svg', 'text');
        circle.setAttribute('cx', point.x); circle.setAttribute('cy', point.y); circle.setAttribute('r', index === 0 || index === waypoints.length - 1 ? '7' : '5');
        circle.setAttribute('fill', index === waypoints.length - 1 ? '#63d8ff' : '#328dff');
        circle.setAttribute('stroke', '#d9f6ff'); circle.setAttribute('stroke-width', '1.5');
        label.setAttribute('x', point.x + 10); label.setAttribute('y', point.y - 10);
        label.setAttribute('fill', '#8fcfff'); label.setAttribute('font-size', '9'); label.setAttribute('font-family', 'monospace');
        label.textContent = `WP${String(index + 1).padStart(2, '0')}`;
        group.append(circle, label); waypointLayer.append(group);
      });
    };
    const renderObstacles = () => {
      obstacleLayer.replaceChildren();
      obstacles.forEach((obstacle, index) => {
        const group = document.createElementNS('http://www.w3.org/2000/svg', 'g');
        const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
        const cross = document.createElementNS('http://www.w3.org/2000/svg', 'path');
        circle.setAttribute('cx', obstacle.x); circle.setAttribute('cy', obstacle.y); circle.setAttribute('r', obstacle.radius);
        circle.setAttribute('fill', 'rgba(255,176,92,.11)'); circle.setAttribute('stroke', '#ffb05c');
        circle.setAttribute('stroke-width', '1.5'); circle.setAttribute('stroke-dasharray', '4 4');
        cross.setAttribute('d', `M ${obstacle.x - 5} ${obstacle.y - 5} L ${obstacle.x + 5} ${obstacle.y + 5} M ${obstacle.x + 5} ${obstacle.y - 5} L ${obstacle.x - 5} ${obstacle.y + 5}`);
        cross.setAttribute('stroke', '#ffd09b'); cross.setAttribute('stroke-width', '1.5');
        group.append(circle, cross); obstacleLayer.append(group);
      });
    };
    const updateTelemetry = () => {
      const batteryValue = Math.max(20, Math.round(battery));
      const xValue = (currentPoint.x / 40).toFixed(1);
      const yValue = ((360 - currentPoint.y) / 40).toFixed(1);
      const batteryNode = document.querySelector('#metric-battery');
      const velocityNode = document.querySelector('#metric-velocity');
      const xNode = document.querySelector('#metric-position-x');
      const yNode = document.querySelector('#metric-position-y');
      const batteryBar = document.querySelector('#metric-battery-bar');
      const velocityBar = document.querySelector('#metric-velocity-bar');
      if (batteryNode) batteryNode.innerHTML = `${batteryValue}<span>%</span>`;
      if (velocityNode) velocityNode.innerHTML = `${running ? '0.68' : '0.00'} <small>m/s</small>`;
      if (xNode) xNode.innerHTML = `${xValue} <small>m</small>`;
      if (yNode) yNode.innerHTML = `${yValue} <small>m</small>`;
      if (batteryBar) batteryBar.style.width = `${batteryValue}%`;
      if (velocityBar) velocityBar.style.width = running ? '68%' : '0%';
      if (simMapCoordinate) simMapCoordinate.textContent = `MAP / X:${xValue}m  Y:${yValue}m`;
    };
    const updateStatus = status => {
      if (robotStatus) {
        robotStatus.textContent = status;
        robotStatus.classList.toggle('is-standby', status !== 'NAVIGATING' && status !== 'AVOIDING');
      }
    };
    const setRunning = nextRunning => {
      running = nextRunning;
      dashboardToggle.setAttribute('aria-pressed', String(running));
      dashboardToggle.innerHTML = running ? 'PAUSE MISSION <span aria-hidden="true">Ⅱ</span>' : 'RUN MISSION <span aria-hidden="true">▶</span>';
      dashboardVisuals.forEach(visual => visual.classList.toggle('is-paused', !running));
      updateStatus(running ? (isAvoiding ? 'AVOIDING' : 'NAVIGATING') : 'PAUSED');
      updateTelemetry();
      if (running) startAnimation();
      else if (animationFrame) { cancelAnimationFrame(animationFrame); animationFrame = 0; lastFrameTime = 0; }
    };
    const placeRobot = (point, nextPoint = point) => {
      currentPoint = { x: point.x, y: point.y };
      const dx = nextPoint.x - point.x;
      const dy = nextPoint.y - point.y;
      currentHeading = Math.atan2(dy, dx) * 180 / Math.PI + 90;
      const transform = `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)}) rotate(${currentHeading.toFixed(2)})`;
      robotMarker.setAttribute('transform', transform);
      lidarRings.setAttribute('transform', `translate(${point.x.toFixed(2)} ${point.y.toFixed(2)})`);
      updateTelemetry();
    };
    const resetMission = (shouldRun = true) => {
      missionDistance = 0;
      battery = 86;
      const startPoint = routePath.getPointAtLength(0);
      const nextPoint = routePath.getPointAtLength(Math.min(10, missionLength));
      placeRobot(startPoint, nextPoint);
      setRunning(shouldRun);
    };
    const rebuildRoute = (message = 'ROUTE UPDATED / MISSION RESET TO START.') => {
      plannedRoute = makeSafeRoute();
      isAvoiding = plannedRoute.length > waypoints.length;
      const d = pathData(plannedRoute);
      routePath.setAttribute('d', d);
      routeGlow.setAttribute('d', d);
      missionLength = routePath.getTotalLength();
      renderWaypoints();
      renderObstacles();
      if (simulatorHint) simulatorHint.textContent = `${message} ${waypoints.length} WAYPOINTS / ${obstacles.length} OBSTACLES.`;
      resetMission(!reducedMotion);
    };
    const startAnimation = () => {
      if (animationFrame || !running) return;
      const tick = timestamp => {
        animationFrame = 0;
        if (!running) return;
        if (!lastFrameTime) lastFrameTime = timestamp;
        const delta = Math.min(.05, (timestamp - lastFrameTime) / 1000);
        lastFrameTime = timestamp;
        missionDistance += 42 * delta;
        if (missionDistance >= missionLength) {
          missionDistance = missionLength;
          const endPoint = routePath.getPointAtLength(missionLength);
          placeRobot(endPoint);
          battery = Math.max(20, battery - .8);
          running = false;
          dashboardToggle.setAttribute('aria-pressed', 'false');
          dashboardToggle.innerHTML = 'RESTART MISSION <span aria-hidden="true">↻</span>';
          dashboardVisuals.forEach(visual => visual.classList.add('is-paused'));
          updateStatus('MISSION COMPLETE');
          updateTelemetry();
          lastFrameTime = 0;
          return;
        }
        const point = routePath.getPointAtLength(missionDistance);
        const next = routePath.getPointAtLength(Math.min(missionLength, missionDistance + 3));
        placeRobot(point, next);
        battery = Math.max(20, 86 - (missionDistance / Math.max(1, missionLength)) * 4);
        updateTelemetry();
        animationFrame = requestAnimationFrame(tick);
      };
      animationFrame = requestAnimationFrame(tick);
    };
    const setMode = nextMode => {
      mode = nextMode;
      modeButtons.forEach(button => {
        const active = button.dataset.simMode === mode;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      simSvg.classList.toggle('is-obstacle-mode', mode === 'obstacle');
      simSvg.classList.toggle('is-waypoint-mode', mode === 'waypoint');
      if (simModeLabel) simModeLabel.textContent = `MODE: ${mode.toUpperCase()}`;
      if (simulatorHint) simulatorHint.textContent = mode === 'waypoint'
        ? 'WAYPOINT MODE / CLICK THE MAP TO ADD A STOP BEFORE THE FINAL DESTINATION.'
        : 'OBSTACLE MODE / CLICK THE MAP TO PLACE AN OBSTACLE. THE ROUTE WILL REPLAN AROUND IT.';
    };
    const pointerToMap = event => {
      const point = simSvg.createSVGPoint();
      point.x = event.clientX; point.y = event.clientY;
      const matrix = simSvg.getScreenCTM();
      if (!matrix) return null;
      const local = point.matrixTransform(matrix.inverse());
      return { x: clamp(local.x, 34, 686), y: clamp(local.y, 34, 326) };
    };

    modeButtons.forEach(button => button.addEventListener('click', () => setMode(button.dataset.simMode)));
    simSvg.addEventListener('click', event => {
      const point = pointerToMap(event);
      if (!point) return;
      if (mode === 'waypoint') {
        if (waypoints.length >= 12) {
          if (simulatorHint) simulatorHint.textContent = 'WAYPOINT LIMIT REACHED / CLEAR THE MAP TO START A NEW ROUTE.';
          return;
        }
        waypoints.splice(Math.max(1, waypoints.length - 1), 0, point);
        rebuildRoute('WAYPOINT ADDED / ROUTE UPDATED.');
      } else {
        obstacles.push({ ...point, radius: 17 });
        rebuildRoute('OBSTACLE ADDED / ROUTE REPLANNED.');
      }
    });
    dashboardToggle.addEventListener('click', () => {
      if (missionDistance >= missionLength) resetMission(true);
      else setRunning(!running);
    });
    if (resetButton) resetButton.addEventListener('click', () => resetMission(!reducedMotion));
    if (clearButton) clearButton.addEventListener('click', () => {
      waypoints = defaultWaypoints.map(point => ({ ...point }));
      obstacles = [];
      rebuildRoute('MAP CLEARED / DEFAULT ROUTE RESTORED.');
    });

    plannedRoute = makeSafeRoute();
    const initialPath = pathData(plannedRoute);
    routePath.setAttribute('d', initialPath);
    routeGlow.setAttribute('d', initialPath);
    missionLength = routePath.getTotalLength();
    renderWaypoints(); renderObstacles();
    setMode('waypoint');
    resetMission(running);
  }

  // Interactive career timeline: filters milestones and updates a focused detail panel.
  const careerEvents = [...document.querySelectorAll('[data-career-event]')];
  const careerFilters = document.querySelectorAll('[data-career-filter]');
  const careerDetailPeriod = document.querySelector('#career-detail-period');
  const careerDetailTitle = document.querySelector('#career-detail-title');
  const careerDetailOrganization = document.querySelector('#career-detail-organization');
  const careerDetailSummary = document.querySelector('#career-detail-summary');
  const careerDetailPoints = document.querySelector('#career-detail-points');
  const selectCareerEvent = eventButton => {
    if (!eventButton) return;
    careerEvents.forEach(button => {
      const selected = button === eventButton;
      button.classList.toggle('is-active', selected);
      button.setAttribute('aria-pressed', String(selected));
    });
    if (careerDetailPeriod) careerDetailPeriod.textContent = eventButton.dataset.period || '';
    if (careerDetailTitle) careerDetailTitle.textContent = eventButton.dataset.title || '';
    if (careerDetailOrganization) careerDetailOrganization.textContent = eventButton.dataset.organization || '';
    if (careerDetailSummary) careerDetailSummary.textContent = eventButton.dataset.summary || '';
    if (careerDetailPoints) {
      careerDetailPoints.replaceChildren();
      (eventButton.dataset.details || '').split('|').filter(Boolean).forEach(detail => {
        const item = document.createElement('li');
        item.textContent = detail;
        careerDetailPoints.append(item);
      });
    }
  };
  careerEvents.forEach(button => button.addEventListener('click', () => selectCareerEvent(button)));
  careerFilters.forEach(filter => filter.addEventListener('click', () => {
    const category = filter.dataset.careerFilter;
    careerFilters.forEach(button => {
      const active = button === filter;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    careerEvents.forEach(button => {
      button.hidden = category !== 'all' && button.dataset.careerCategory !== category;
    });
    const selected = careerEvents.find(button => !button.hidden && button.classList.contains('is-active'))
      || careerEvents.find(button => !button.hidden);
    selectCareerEvent(selected);
  }));
  selectCareerEvent(careerEvents.find(button => button.classList.contains('is-active')));

  // Recruiter view is a compact, accessible snapshot for hiring teams.
  const recruiterDialog = document.querySelector('#recruiter-dialog');
  const recruiterOpen = document.querySelector('#recruiter-view-open');
  if (recruiterDialog && recruiterOpen) {
    recruiterOpen.addEventListener('click', () => {
      if (typeof recruiterDialog.showModal === 'function') recruiterDialog.showModal();
      else recruiterDialog.setAttribute('open', '');
    });
    recruiterDialog.addEventListener('click', event => {
      if (event.target === recruiterDialog && typeof recruiterDialog.close === 'function') recruiterDialog.close();
    });
  }

  // Certificate gallery filters.
  const certificateFilters = document.querySelectorAll('[data-cert-filter]');
  const certificateCards = document.querySelectorAll('[data-cert-category]');
  certificateFilters.forEach(filter => {
    filter.addEventListener('click', () => {
      const category = filter.dataset.certFilter;
      certificateFilters.forEach(button => {
        const active = button === filter;
        button.classList.toggle('is-active', active);
        button.setAttribute('aria-pressed', String(active));
      });
      certificateCards.forEach(card => {
        const visible = category === 'all' || card.dataset.certCategory === category;
        card.classList.toggle('is-filtered-out', !visible);
      });
    });
  });

  // Footer year.
  const year = document.querySelector('#year');
  if (year) year.textContent = String(new Date().getFullYear());
})();

// Electric-blue proximity spotlight and subtle magnetic tilt.
(() => {
  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reducedMotion) return;

  const targets = document.querySelectorAll([
    '.hero-index > div',
    '.timeline-row',
    '.career-event',
    '.career-detail-panel',
    '.recruiter-block',
    '.project-card',
    '.skill-group',
    '.about-quote',
    '.education-block',
    '.award-row',
    '.contact-card',
    '.workflow-step',
    '.org-card',
    '.dashboard-panel',
    '.cert-card',
    '.note-card'
  ].join(','));

  targets.forEach(card => {
    card.classList.add('magnetic-card');
    const spotlight = document.createElement('span');
    spotlight.className = 'card-spotlight';
    spotlight.setAttribute('aria-hidden', 'true');
    card.prepend(spotlight);
    let frame = 0;
    let latestEvent = null;

    const move = event => {
      latestEvent = event;
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        if (!latestEvent) return;
        const rect = card.getBoundingClientRect();
        const localX = latestEvent.clientX - rect.left;
        const localY = latestEvent.clientY - rect.top;
        const normalizedX = (localX / rect.width) - .5;
        const normalizedY = (localY / rect.height) - .5;
        const tilt = card.matches('.timeline-row') ? 1.1 : card.matches('.skill-tags span, .hero-index > div') ? 5 : 3.2;

        card.style.setProperty('--spot-x', `${localX}px`);
        card.style.setProperty('--spot-y', `${localY}px`);
        card.style.setProperty('--tilt-x', `${-normalizedY * tilt}deg`);
        card.style.setProperty('--tilt-y', `${normalizedX * tilt}deg`);
        latestEvent = null;
      });
    };

    const reset = () => {
      card.classList.remove('is-spotlit');
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      latestEvent = null;
    };

    card.addEventListener('pointerenter', event => {
      card.classList.add('is-spotlit');
      move(event);
    });
    card.addEventListener('pointermove', move, { passive: true });
    card.addEventListener('pointerleave', reset);
    card.addEventListener('blur', reset, true);
  });

  // A soft glow starts before the pointer actually reaches a card.
  let proximityFrame = 0;
  let pointerPosition = null;
  const updateProximity = () => {
    proximityFrame = 0;
    if (!pointerPosition) return;
    const { x, y } = pointerPosition;
    targets.forEach(card => {
      const rect = card.getBoundingClientRect();
      if (!rect.width || !rect.height) {
        card.classList.remove('is-near');
        return;
      }
      const nearestX = Math.max(rect.left, Math.min(x, rect.right));
      const nearestY = Math.max(rect.top, Math.min(y, rect.bottom));
      const distance = Math.hypot(x - nearestX, y - nearestY);
      const radius = 96;
      if (distance <= radius) {
        const intensity = 1 - (distance / radius);
        card.classList.add('is-near');
        card.style.setProperty('--proximity', intensity.toFixed(2));
        card.style.setProperty('--spot-x', `${x - rect.left}px`);
        card.style.setProperty('--spot-y', `${y - rect.top}px`);
      } else {
        card.classList.remove('is-near');
        card.style.setProperty('--proximity', '0');
      }
    });
  };

  window.addEventListener('pointermove', event => {
    pointerPosition = { x: event.clientX, y: event.clientY };
    if (!proximityFrame) proximityFrame = window.requestAnimationFrame(updateProximity);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    pointerPosition = null;
    targets.forEach(card => {
      card.classList.remove('is-near', 'is-spotlit');
      card.style.setProperty('--proximity', '0');
      card.style.setProperty('--tilt-x', '0deg');
      card.style.setProperty('--tilt-y', '0deg');
    });
  });
})();


// Proximity-triggered signal glitch beside the portrait (never over the person).
(() => {
  const zone = document.querySelector('[data-glitch-zone]');
  const picture = zone?.querySelector('.portrait-picture');
  if (!zone || !picture) return;

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!finePointer || reducedMotion) return;

  let pointer = null;
  let frame = 0;
  const radius = 170;
  const update = () => {
    frame = 0;
    if (!pointer) return;
    const rect = picture.getBoundingClientRect();
    const nearestX = Math.max(rect.left, Math.min(pointer.x, rect.right));
    const nearestY = Math.max(rect.top, Math.min(pointer.y, rect.bottom));
    const distance = Math.hypot(pointer.x - nearestX, pointer.y - nearestY);
    const intensity = Math.max(0, 1 - distance / radius);
    zone.style.setProperty('--glitch-opacity', (intensity > 0 ? .18 + intensity * .82 : 0).toFixed(2));
    zone.style.setProperty('--glitch-offset', `${(intensity * 8).toFixed(1)}px`);
    zone.classList.toggle('is-glitch-active', intensity > 0.02);
  };
  window.addEventListener('pointermove', event => {
    pointer = { x: event.clientX, y: event.clientY };
    if (!frame) frame = requestAnimationFrame(update);
  }, { passive: true });
  document.documentElement.addEventListener('pointerleave', () => {
    pointer = null;
    zone.classList.remove('is-glitch-active');
    zone.style.setProperty('--glitch-opacity', '0');
    zone.style.setProperty('--glitch-offset', '0px');
    if (frame) { cancelAnimationFrame(frame); frame = 0; }
  });
  window.addEventListener('scroll', () => {
    if (pointer && !frame) frame = requestAnimationFrame(update);
  }, { passive: true });
  window.addEventListener('resize', () => {
    if (pointer && !frame) frame = requestAnimationFrame(update);
  }, { passive: true });
})();
