/**
 * Krisha Tech - Interactive WebGL 3D Engine & 3D Tilt Controller
 * High-performance, zero-dependency, hardware-accelerated 3D graphics & interactions.
 */

(function () {
  'use strict';

  // Check user preference for reduced motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ==========================================================================
     1. WebGL 3D Holographic Hero Scene
     ========================================================================== */
  class WebGL3DScene {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;

      this.gl = this.canvas.getContext('webgl', { alpha: true, antialias: true }) ||
                this.canvas.getContext('experimental-webgl', { alpha: true, antialias: true });

      if (!this.gl) {
        console.warn('WebGL not supported, falling back to 2D canvas.');
        this.fallback2D();
        return;
      }

      this.mouse = { x: 0, y: 0, targetX: 0, targetY: 0 };
      this.time = 0;
      this.initShaders();
      this.initBuffers();
      this.resize();
      this.bindEvents();
      this.animate();
    }

    initShaders() {
      const gl = this.gl;

      const vsSource = `
        attribute vec3 aPosition;
        attribute vec3 aColor;
        attribute float aSize;

        uniform mat4 uProjectionMatrix;
        uniform mat4 uModelViewMatrix;
        uniform float uTime;

        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          vec3 pos = aPosition;
          // Organic 3D wave distortion
          pos.y += sin(uTime * 1.5 + pos.x * 0.08) * 0.15;
          pos.z += cos(uTime * 1.2 + pos.y * 0.08) * 0.15;

          vec4 mvPosition = uModelViewMatrix * vec4(pos, 1.0);
          gl_Position = uProjectionMatrix * mvPosition;

          // Depth-based point attenuation
          gl_PointSize = aSize * (150.0 / -mvPosition.z);
          vColor = aColor;
          vAlpha = clamp(1.0 - (-mvPosition.z / 18.0), 0.15, 0.95);
        }
      `;

      const fsSource = `
        precision mediump float;
        varying vec3 vColor;
        varying float vAlpha;

        void main() {
          // Circular point sprite with soft radial glow
          vec2 coord = gl_PointCoord - vec2(0.5);
          float dist = length(coord);
          if (dist > 0.5) {
            discard;
          }
          float glow = smoothstep(0.5, 0.0, dist);
          gl_FragColor = vec4(vColor, vAlpha * glow);
        }
      `;

      const vertexShader = this.compileShader(gl.VERTEX_SHADER, vsSource);
      const fragmentShader = this.compileShader(gl.FRAGMENT_SHADER, fsSource);

      this.program = gl.createProgram();
      gl.attachShader(this.program, vertexShader);
      gl.attachShader(this.program, fragmentShader);
      gl.linkProgram(this.program);

      if (!gl.getProgramParameter(this.program, gl.LINK_STATUS)) {
        console.error('Shader link failed:', gl.getProgramInfoLog(this.program));
        return;
      }

      this.attribs = {
        position: gl.getAttribLocation(this.program, 'aPosition'),
        color: gl.getAttribLocation(this.program, 'aColor'),
        size: gl.getAttribLocation(this.program, 'aSize')
      };

      this.uniforms = {
        projection: gl.getUniformLocation(this.program, 'uProjectionMatrix'),
        modelView: gl.getUniformLocation(this.program, 'uModelViewMatrix'),
        time: gl.getUniformLocation(this.program, 'uTime')
      };
    }

    compileShader(type, source) {
      const gl = this.gl;
      const shader = gl.createShader(type);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        console.error('Shader compile error:', gl.getShaderInfoLog(shader));
        gl.deleteShader(shader);
        return null;
      }
      return shader;
    }

    initBuffers() {
      const gl = this.gl;
      const numParticles = 450;
      const positions = [];
      const colors = [];
      const sizes = [];

      // Palette: Indigo (#6366f1), Cyan (#06b6d4), Magenta/Violet (#a855f7), Warm Gold (#f59e0b)
      const palette = [
        [0.388, 0.4, 0.945],   // #6366f1 Electric Indigo
        [0.024, 0.714, 0.831], // #06b6d4 Cyan
        [0.659, 0.333, 0.969], // #a855f7 Violet
        [0.961, 0.62, 0.043]   // #f59e0b Gold
      ];

      for (let i = 0; i < numParticles; i++) {
        // Distribute in a 3D torus/spiral galaxy shape
        const angle = Math.random() * Math.PI * 2;
        const radius = 2.5 + Math.random() * 5.5;
        const x = Math.cos(angle) * radius;
        const y = (Math.random() - 0.5) * 5.0;
        const z = Math.sin(angle) * radius;

        positions.push(x, y, z);

        const col = palette[Math.floor(Math.random() * palette.length)];
        colors.push(col[0], col[1], col[2]);

        sizes.push(Math.random() * 4.0 + 2.0);
      }

      this.particleCount = numParticles;

      // Position buffer
      this.posBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.posBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(positions), gl.STATIC_DRAW);

      // Color buffer
      this.colBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.colBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(colors), gl.STATIC_DRAW);

      // Size buffer
      this.sizeBuffer = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, this.sizeBuffer);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(sizes), gl.STATIC_DRAW);
    }

    resize() {
      if (!this.canvas) return;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const width = this.canvas.parentElement ? this.canvas.parentElement.clientWidth : window.innerWidth;
      const height = this.canvas.parentElement ? this.canvas.parentElement.clientHeight : window.innerHeight;

      this.canvas.width = width * dpr;
      this.canvas.height = height * dpr;
      this.canvas.style.width = width + 'px';
      this.canvas.style.height = height + 'px';

      this.gl.viewport(0, 0, this.canvas.width, this.canvas.height);
      this.aspect = width / height;
    }

    bindEvents() {
      window.addEventListener('resize', () => this.resize(), { passive: true });

      const target = this.canvas.parentElement || window;
      target.addEventListener('mousemove', (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const clientX = e.clientX - rect.left;
        const clientY = e.clientY - rect.top;
        this.mouse.targetX = (clientX / rect.width - 0.5) * 2;
        this.mouse.targetY = (clientY / rect.height - 0.5) * 2;
      }, { passive: true });

      // Mobile touch motion
      target.addEventListener('touchmove', (e) => {
        if (e.touches.length > 0) {
          const rect = this.canvas.getBoundingClientRect();
          const clientX = e.touches[0].clientX - rect.left;
          const clientY = e.touches[0].clientY - rect.top;
          this.mouse.targetX = (clientX / rect.width - 0.5) * 2;
          this.mouse.targetY = (clientY / rect.height - 0.5) * 2;
        }
      }, { passive: true });
    }

    animate() {
      requestAnimationFrame(() => this.animate());

      const gl = this.gl;
      this.time += 0.01;

      // Smooth mouse lerp
      this.mouse.x += (this.mouse.targetX - this.mouse.x) * 0.06;
      this.mouse.y += (this.mouse.targetY - this.mouse.y) * 0.06;

      gl.clearColor(0.0, 0.0, 0.0, 0.0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

      gl.enable(gl.BLEND);
      gl.blendFunc(gl.SRC_ALPHA, gl.ONE);
      gl.disable(gl.DEPTH_TEST);

      gl.useProgram(this.program);

      // Perspective Projection Matrix
      const fov = 45 * Math.PI / 180;
      const near = 0.1;
      const far = 100.0;
      const f = 1.0 / Math.tan(fov / 2);
      const proj = [
        f / this.aspect, 0, 0, 0,
        0, f, 0, 0,
        0, 0, (far + near) / (near - far), -1,
        0, 0, (2 * far * near) / (near - far), 0
      ];

      // ModelView Matrix with Camera Orbit
      const rotY = this.time * 0.2 + this.mouse.x * 0.5;
      const rotX = Math.sin(this.time * 0.15) * 0.15 + this.mouse.y * 0.4;
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

      const camZ = -9.0;
      const mv = [
        cosY, sinY * sinX, -sinY * cosX, 0,
        0, cosX, sinX, 0,
        sinY, -cosY * sinX, cosY * cosX, 0,
        0, 0, camZ, 1
      ];

      gl.uniformMatrix4fv(this.uniforms.projection, false, new Float32Array(proj));
      gl.uniformMatrix4fv(this.uniforms.modelView, false, new Float32Array(mv));
      gl.uniform1f(this.uniforms.time, this.time);

      // Bind attributes
      gl.bindBuffer(gl.ARRAY_BUFFER, this.posBuffer);
      gl.vertexAttribPointer(this.attribs.position, 3, gl.FLOAT, false, 0, 0);
      gl.enableVertexAttribArray(this.attribs.position);

      gl.bindBuffer(gl.ARRAY_BUFFER, this.colBuffer);
      gl.vertexAttribPointer(this.attribs.color, 3, gl.FLOAT, false, 0, 0);
      gl.enableVertexAttribArray(this.attribs.color);

      gl.bindBuffer(gl.ARRAY_BUFFER, this.sizeBuffer);
      gl.vertexAttribPointer(this.attribs.size, 1, gl.FLOAT, false, 0, 0);
      gl.enableVertexAttribArray(this.attribs.size);

      gl.drawArrays(gl.POINTS, 0, this.particleCount);
    }

    fallback2D() {
      const ctx = this.canvas.getContext('2d');
      if (!ctx) return;
      let w = this.canvas.width = this.canvas.offsetWidth || window.innerWidth;
      let h = this.canvas.height = this.canvas.offsetHeight || 600;

      const dots = Array.from({ length: 60 }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: Math.random() * 2 + 1,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5
      }));

      const draw = () => {
        ctx.clearRect(0, 0, w, h);
        dots.forEach(d => {
          d.x += d.vx;
          d.y += d.vy;
          if (d.x < 0) d.x = w;
          if (d.x > w) d.x = 0;
          if (d.y < 0) d.y = h;
          if (d.y > h) d.y = 0;
          ctx.beginPath();
          ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(99, 102, 241, 0.4)';
          ctx.fill();
        });
        requestAnimationFrame(draw);
      };
      draw();
    }
  }

  /* ==========================================================================
     2. Interactive 3D Card Tilt with Specular Glare & Depth
     ========================================================================== */
  function init3DCardTilt() {
    if (prefersReducedMotion) return;

    const cards = document.querySelectorAll('[data-3d-card], .card-3d');

    cards.forEach(card => {
      // Ensure glare element exists
      let glare = card.querySelector('.card-3d-glare');
      if (!glare) {
        glare = document.createElement('div');
        glare.className = 'card-3d-glare';
        card.appendChild(glare);
      }

      let bounds = null;
      let mouseX = 0;
      let mouseY = 0;
      let isHovered = false;
      let currentX = 0;
      let currentY = 0;

      const updateCardBounds = () => {
        bounds = card.getBoundingClientRect();
      };

      card.addEventListener('mouseenter', () => {
        updateCardBounds();
        isHovered = true;
        card.style.transition = 'transform 0.12s ease-out, box-shadow 0.25s ease';
      });

      card.addEventListener('mousemove', (e) => {
        if (!bounds) updateCardBounds();
        const clientX = e.clientX - bounds.left;
        const clientY = e.clientY - bounds.top;

        // Normalized: -1 to 1
        mouseX = (clientX / bounds.width) * 2 - 1;
        mouseY = (clientY / bounds.height) * 2 - 1;

        // Glare percentage
        const glareX = (clientX / bounds.width) * 100;
        const glareY = (clientY / bounds.height) * 100;
        glare.style.background = `radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 255, 255, 0.18) 0%, rgba(99, 102, 241, 0.08) 45%, transparent 70%)`;
        glare.style.opacity = '1';
      });

      card.addEventListener('mouseleave', () => {
        isHovered = false;
        card.style.transition = 'transform 0.5s cubic-bezier(0.23, 1, 0.32, 1), box-shadow 0.5s ease';
        card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1) translateZ(0px)';
        glare.style.opacity = '0';
      });

      // Physics loop for smooth interpolation
      function loop() {
        if (isHovered) {
          const maxRotation = parseFloat(card.dataset.tiltMax) || 12;
          const targetRotY = mouseX * maxRotation;
          const targetRotX = -mouseY * maxRotation;

          currentX += (targetRotX - currentX) * 0.15;
          currentY += (targetRotY - currentY) * 0.15;

          card.style.transform = `perspective(1000px) rotateX(${currentX.toFixed(2)}deg) rotateY(${currentY.toFixed(2)}deg) scale3d(1.025, 1.025, 1.025) translateZ(12px)`;
        }
        requestAnimationFrame(loop);
      }
      loop();
    });
  }

  /* ==========================================================================
     3. 3D Floating Isometric Canvas Badge / Cube
     ========================================================================== */
  class Isometric3DCube {
    constructor(canvasId) {
      this.canvas = document.getElementById(canvasId);
      if (!this.canvas) return;
      this.ctx = this.canvas.getContext('2d');
      this.angle = 0;
      this.rotX = 0.5;
      this.rotY = 0.6;
      this.targetRotX = 0.5;
      this.targetRotY = 0.6;
      this.size = 54;
      this.initEvents();
      this.render();
    }

    initEvents() {
      const container = this.canvas.parentElement || window;
      container.addEventListener('mousemove', (e) => {
        const rect = this.canvas.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        this.targetRotY = x * 1.5;
        this.targetRotX = y * 1.5;
      }, { passive: true });
    }

    project(x, y, z) {
      // 3D rotation around Y and X
      const radY = this.rotY;
      const radX = this.rotX;

      const cosY = Math.cos(radY), sinY = Math.sin(radY);
      const x1 = x * cosY - z * sinY;
      const z1 = z * cosY + x * sinY;

      const cosX = Math.cos(radX), sinX = Math.sin(radX);
      const y2 = y * cosX - z1 * sinX;
      const z2 = z1 * cosX + y * sinX;

      const d = 240;
      const fov = d / (d + z2);
      const cx = this.canvas.width / 2;
      const cy = this.canvas.height / 2;

      return {
        x: cx + x1 * fov,
        y: cy + y2 * fov,
        z: z2
      };
    }

    drawFace(v1, v2, v3, v4, fillStyle, strokeStyle) {
      const p1 = this.project(...v1);
      const p2 = this.project(...v2);
      const p3 = this.project(...v3);
      const p4 = this.project(...v4);

      // Normal test (backface culling)
      const ax = p2.x - p1.x, ay = p2.y - p1.y;
      const bx = p4.x - p1.x, by = p4.y - p1.y;
      const cross = ax * by - ay * bx;

      if (cross > 0) return; // Facing away

      const ctx = this.ctx;
      ctx.beginPath();
      ctx.moveTo(p1.x, p1.y);
      ctx.lineTo(p2.x, p2.y);
      ctx.lineTo(p3.x, p3.y);
      ctx.lineTo(p4.x, p4.y);
      ctx.closePath();

      ctx.fillStyle = fillStyle;
      ctx.fill();

      if (strokeStyle) {
        ctx.strokeStyle = strokeStyle;
        ctx.lineWidth = 1.5;
        ctx.stroke();
      }
    }

    render() {
      requestAnimationFrame(() => this.render());
      const ctx = this.ctx;
      const w = this.canvas.width;
      const h = this.canvas.height;
      ctx.clearRect(0, 0, w, h);

      this.rotX += (this.targetRotX - this.rotX) * 0.05;
      this.rotY += 0.012 + (this.targetRotY - this.rotY) * 0.05;

      const s = this.size;
      const v = [
        [-s, -s, -s], [ s, -s, -s], [ s,  s, -s], [-s,  s, -s],
        [-s, -s,  s], [ s, -s,  s], [ s,  s,  s], [-s,  s,  s]
      ];

      // Hologram faces with glowing translucent colors
      this.drawFace(v[0], v[1], v[2], v[3], 'rgba(99, 102, 241, 0.25)', '#818cf8');
      this.drawFace(v[5], v[4], v[7], v[6], 'rgba(6, 182, 212, 0.3)', '#22d3ee');
      this.drawFace(v[4], v[0], v[3], v[7], 'rgba(168, 85, 247, 0.25)', '#c084fc');
      this.drawFace(v[1], v[5], v[6], v[2], 'rgba(16, 185, 129, 0.25)', '#34d399');
      this.drawFace(v[4], v[5], v[1], v[0], 'rgba(245, 158, 11, 0.25)', '#fbbf24');
      this.drawFace(v[3], v[2], v[6], v[7], 'rgba(236, 72, 153, 0.25)', '#f472b6');
    }
  }

  /* ==========================================================================
     4. Initialize on DOM Load
     ========================================================================== */
  document.addEventListener('DOMContentLoaded', () => {
    // 1. Initialize WebGL Hero
    new WebGL3DScene('hero-webgl-canvas');

    // 2. Initialize 3D Card Tilts
    init3DCardTilt();

    // 3. Initialize Isometric Cube if canvas exists
    if (document.getElementById('isometric-cube-canvas')) {
      new Isometric3DCube('isometric-cube-canvas');
    }
  });

  // Export to window for global access
  window.Krisha3D = {
    WebGL3DScene,
    init3DCardTilt,
    Isometric3DCube
  };
})();
