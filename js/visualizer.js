/* ==========================================================================
   DOBLENET MUSIC STUDIO — AUDIO VISUALIZER ENGINE (MATERIAL DESIGN 3D)
   12 Audio Visualizer Modes with 3D Canvas Perspective & Holographic FX
   ========================================================================== */

class DoblenetVisualizer {
    constructor(canvasId, audioElement) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.audio = audioElement;
        
        this.audioCtx = null;
        this.analyser = null;
        this.source = null;
        this.isInitialized = false;
        
        this.rotationAngle = 0;
        this.rx = 0.4;
        this.ry = 0.6;
        this.rz = 0.2;

        this.modes = [
            'arc_reactor',
            'spectrum',
            'cyber_wave',
            'orbital',
            'ascii_synth',
            'retro_tunnel',
            'circular_vu',
            'cube_matrix_3d',
            'supernova_core_3d',
            'vortex_tunnel_3d',
            'synthwave_grid_3d',
            'singularity_hole_3d'
        ];
        
        // Load saved mode from Cookie or LocalStorage
        this.currentModeIndex = this.loadSavedModeIndex();
        
        // Matrix Code Rain
        this.matrixChars = '01DOBLENETSTARKHUD0123456789ABCDEFGHJKLMNPQRSTUVWXYZ#@$%&*';
        this.matrixDrops = [];
        
        // Wireframe Tunnel Stars
        this.tunnelStars = [];
        this.initTunnelStars();

        // 3D Particles Swarm
        this.swarmParticles = [];
        this.initSwarmParticles();
        
        this.initCanvasSize();
        window.addEventListener('resize', () => this.initCanvasSize());
    }

    initCanvasSize() {
        const rect = this.canvas.parentElement.getBoundingClientRect();
        this.canvas.width = rect.width || 800;
        this.canvas.height = rect.height || 440;
        this.centerX = this.canvas.width / 2;
        this.centerY = this.canvas.height / 2;

        const columns = Math.floor(this.canvas.width / 16);
        this.matrixDrops = [];
        for (let i = 0; i < columns; i++) {
            this.matrixDrops[i] = Math.floor(Math.random() * -30);
        }
    }

    initTunnelStars() {
        this.tunnelStars = [];
        for (let i = 0; i < 100; i++) {
            this.tunnelStars.push({
                x: (Math.random() - 0.5) * 800,
                y: (Math.random() - 0.5) * 440,
                z: Math.random() * 800
            });
        }
    }

    initSwarmParticles() {
        this.swarmParticles = [];
        for (let i = 0; i < 120; i++) {
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos((Math.random() * 2) - 1);
            const radius = 90 + Math.random() * 60;
            this.swarmParticles.push({
                x: radius * Math.sin(phi) * Math.cos(theta),
                y: radius * Math.sin(phi) * Math.sin(theta),
                z: radius * Math.cos(phi),
                speed: 0.01 + Math.random() * 0.02,
                theta: theta,
                phi: phi,
                baseRadius: radius
            });
        }
    }

    loadSavedModeIndex() {
        const cookieValue = document.cookie
            .split('; ')
            .find(row => row.startsWith('doblenet_vis_mode='))
            ?.split('=')[1];
            
        const savedMode = cookieValue || localStorage.getItem('doblenet_vis_mode');
        if (savedMode) {
            const idx = this.modes.indexOf(savedMode);
            if (idx !== -1) return idx;
        }
        return 0;
    }

    saveCurrentMode(modeName) {
        document.cookie = `doblenet_vis_mode=${modeName}; path=/; max-age=31536000; SameSite=Lax`;
        try {
            localStorage.setItem('doblenet_vis_mode', modeName);
        } catch (e) {}
    }

    initAudioContext() {
        if (this.isInitialized) return;

        try {
            const AudioContext = window.AudioContext || window.webkitAudioContext;
            this.audioCtx = new AudioContext();
            this.analyser = this.audioCtx.createAnalyser();
            this.analyser.fftSize = 512;
            
            this.source = this.audioCtx.createMediaElementSource(this.audio);
            this.source.connect(this.analyser);
            this.analyser.connect(this.audioCtx.destination);
            
            this.bufferLength = this.analyser.frequencyBinCount;
            this.dataArray = new Uint8Array(this.bufferLength);
            this.timeDataArray = new Uint8Array(this.bufferLength);
            
            this.isInitialized = true;
        } catch (e) {
            console.warn("Web Audio API warning:", e);
        }
    }

    setMode(modeName) {
        const idx = this.modes.indexOf(modeName);
        if (idx !== -1) {
            this.currentModeIndex = idx;
            this.saveCurrentMode(modeName);
        }
        return this.getModeName();
    }

    getModeName() {
        const modeNames = {
            'arc_reactor': 'ARC REACTOR HD',
            'spectrum': 'ESPECTRO MATERIAL BARS',
            'cyber_wave': 'ONDA OSCILOSCOPIO BLUE',
            'orbital': 'NEBULOSA 3D CYAN',
            'ascii_synth': 'MATRIZ DIGITAL WATERFALL',
            'retro_tunnel': 'HIPERESPACIO MATERIAL',
            'circular_vu': 'RADIAL VU METER',
            'cube_matrix_3d': 'CUBOS WIREFRAME 3D',
            'supernova_core_3d': 'SUPERNOVA 3D PLASMA',
            'vortex_tunnel_3d': 'VÓRTICE CIBERNÉTICO 3D',
            'synthwave_grid_3d': 'REJILLA SYNTHWAVE 3D',
            'singularity_hole_3d': 'SINGULARIDAD AGUJERO NEGRO 3D'
        };
        return modeNames[this.modes[this.currentModeIndex]] || 'VISUALIZADOR 3D';
    }

    getCurrentModeKey() {
        return this.modes[this.currentModeIndex];
    }

    start() {
        const render = () => {
            this.draw();
            requestAnimationFrame(render);
        };
        render();
    }

    // 3D Perspective Projection Helper
    project3D(x, y, z, fov = 400, distance = 500) {
        const { centerX, centerY } = this;
        // Rotation X
        let y1 = y * Math.cos(this.rx) - z * Math.sin(this.rx);
        let z1 = y * Math.sin(this.rx) + z * Math.cos(this.rx);

        // Rotation Y
        let x2 = x * Math.cos(this.ry) + z1 * Math.sin(this.ry);
        let z2 = -x * Math.sin(this.ry) + z1 * Math.cos(this.ry);

        // Rotation Z
        let x3 = x2 * Math.cos(this.rz) - y1 * Math.sin(this.rz);
        let y3 = x2 * Math.sin(this.rz) + y1 * Math.cos(this.rz);

        const zFinal = z2 + distance;
        const scale = fov / (zFinal > 1 ? zFinal : 1);

        return {
            px: centerX + x3 * scale,
            py: centerY + y3 * scale,
            scale: scale,
            z: zFinal
        };
    }

    draw() {
        const { ctx, canvas } = this;
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        let freqAvg = 0;
        let bassAvg = 0;

        if (this.isInitialized && this.analyser && !this.audio.paused) {
            this.analyser.getByteFrequencyData(this.dataArray);
            this.analyser.getByteTimeDomainData(this.timeDataArray);
            
            let sum = 0;
            for (let i = 0; i < this.bufferLength; i++) {
                sum += this.dataArray[i];
            }
            freqAvg = sum / this.bufferLength;

            let bassSum = 0;
            for (let i = 0; i < 16; i++) {
                bassSum += this.dataArray[i];
            }
            bassAvg = bassSum / 16;
        } else {
            // Idle ambient animation data
            freqAvg = 15 + Math.sin(Date.now() / 400) * 8;
            bassAvg = 20 + Math.cos(Date.now() / 300) * 12;
        }

        const mode = this.modes[this.currentModeIndex];
        switch (mode) {
            case 'spectrum':
                this.drawSpectrumHD(freqAvg, bassAvg);
                break;
            case 'cyber_wave':
                this.drawCyberWaveHD(freqAvg, bassAvg);
                break;
            case 'orbital':
                this.drawOrbitalHD(freqAvg, bassAvg);
                break;
            case 'ascii_synth':
                this.drawAsciiSynth(freqAvg, bassAvg);
                break;
            case 'retro_tunnel':
                this.drawRetroTunnel(freqAvg, bassAvg);
                break;
            case 'circular_vu':
                this.drawCircularVU(freqAvg, bassAvg);
                break;
            case 'cube_matrix_3d':
                this.drawCubeMatrix3D(freqAvg, bassAvg);
                break;
            case 'supernova_core_3d':
                this.drawSupernovaCore3D(freqAvg, bassAvg);
                break;
            case 'vortex_tunnel_3d':
                this.drawVortexTunnel3D(freqAvg, bassAvg);
                break;
            case 'synthwave_grid_3d':
                this.drawSynthwaveGrid3D(freqAvg, bassAvg);
                break;
            case 'singularity_hole_3d':
                this.drawSingularityHole3D(freqAvg, bassAvg);
                break;
            case 'arc_reactor':
            default:
                this.drawArcReactorHD(freqAvg, bassAvg);
                break;
        }
    }

    /* --- MODE 1: ARC REACTOR HD --- */
    drawArcReactorHD(freqAvg, bassAvg) {
        const { ctx, centerX, centerY } = this;
        this.rotationAngle += 0.005 + (freqAvg / 5000);

        const radius = Math.min(centerX, centerY) * 0.48 + (bassAvg / 8);
        const barsCount = 64;
        const angleStep = (Math.PI * 2) / barsCount;

        ctx.save();
        ctx.translate(centerX, centerY);

        ctx.rotate(this.rotationAngle);
        for (let i = 0; i < barsCount; i++) {
            const angle = i * angleStep;
            let val = 10;
            
            if (this.isInitialized && this.dataArray && !this.audio.paused) {
                const dataIndex = Math.floor((i / barsCount) * (this.bufferLength / 3));
                val = (this.dataArray[dataIndex] / 255) * 75 + 10;
            } else {
                val = 10 + Math.sin(Date.now() / 250 + i) * 6;
            }

            const x1 = Math.cos(angle) * radius;
            const y1 = Math.sin(angle) * radius;
            const x2 = Math.cos(angle) * (radius + val);
            const y2 = Math.sin(angle) * (radius + val);

            ctx.beginPath();
            ctx.moveTo(x1, y1);
            ctx.lineTo(x2, y2);
            ctx.lineWidth = 3;

            ctx.strokeStyle = (val > 45) ? '#00e5ff' : '#1a73e8';
            ctx.shadowColor = (val > 45) ? '#00e5ff' : '#38bdf8';
            ctx.shadowBlur = 12;
            ctx.stroke();
        }

        ctx.beginPath();
        ctx.arc(0, 0, radius - 8, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.6)';
        ctx.lineWidth = 3;
        ctx.stroke();

        ctx.restore();
    }

    /* --- MODE 2: MATERIAL BARS --- */
    drawSpectrumHD(freqAvg, bassAvg) {
        const { ctx, canvas } = this;
        const barCount = 52;
        const gap = 4;
        const barWidth = Math.max(6, (canvas.width - 80 - (barCount * gap)) / barCount);
        const startX = (canvas.width - (barCount * (barWidth + gap))) / 2;
        const bottomY = canvas.height - 45;

        ctx.save();

        ctx.strokeStyle = 'rgba(59, 130, 246, 0.15)';
        ctx.lineWidth = 1;
        for (let y = 60; y < bottomY; y += 25) {
            ctx.beginPath();
            ctx.moveTo(startX - 20, y);
            ctx.lineTo(startX + barCount * (barWidth + gap) + 20, y);
            ctx.stroke();
        }

        for (let i = 0; i < barCount; i++) {
            let height = 12;
            if (this.isInitialized && this.dataArray && !this.audio.paused) {
                const idx = Math.floor((i / barCount) * (this.bufferLength / 2));
                height = (this.dataArray[idx] / 255) * (canvas.height - 130) + 12;
            } else {
                height = 12 + Math.sin(Date.now() / 200 + i * 0.3) * 18;
            }

            const x = startX + i * (barWidth + gap);
            const y = bottomY - height;

            const grad = ctx.createLinearGradient(0, bottomY, 0, 50);
            grad.addColorStop(0, '#0f172a');
            grad.addColorStop(0.5, '#1a73e8');
            grad.addColorStop(1, '#00e5ff');

            ctx.fillStyle = grad;
            ctx.shadowColor = '#38bdf8';
            ctx.shadowBlur = 10;
            ctx.fillRect(x, y, barWidth, height);

            ctx.fillStyle = '#ffffff';
            ctx.fillRect(x, y - 4, barWidth, 3);
        }

        ctx.restore();
    }

    /* --- MODE 3: OSCILLOSCOPE BLUE --- */
    drawCyberWaveHD(freqAvg, bassAvg) {
        const { ctx, canvas } = this;

        ctx.save();
        ctx.beginPath();
        ctx.lineWidth = 3;
        ctx.strokeStyle = '#38bdf8';
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 18;

        const sliceWidth = canvas.width / this.bufferLength;
        let x = 0;

        for (let i = 0; i < this.bufferLength; i++) {
            let v = 128;
            if (this.isInitialized && this.timeDataArray && !this.audio.paused) {
                v = this.timeDataArray[i];
            } else {
                v = 128 + Math.sin(Date.now() / 150 + i * 0.1) * 30;
            }

            const y = (v / 255.0) * (canvas.height - 120) + 60;

            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }

            x += sliceWidth;
        }
        ctx.stroke();
        ctx.restore();
    }

    /* --- MODE 4: ORBITAL NEBULA 3D --- */
    drawOrbitalHD(freqAvg, bassAvg) {
        const { ctx, centerX, centerY } = this;
        this.rotationAngle += 0.008 + (bassAvg / 3000);

        ctx.save();
        ctx.translate(centerX, centerY);

        const rings = 5;
        for (let r = 1; r <= rings; r++) {
            const rad = r * 38 + (bassAvg / 5);
            ctx.rotate(this.rotationAngle * (r % 2 === 0 ? 1 : -1));

            ctx.beginPath();
            ctx.arc(0, 0, rad, 0, Math.PI * 2);
            ctx.strokeStyle = r % 2 === 0 ? 'rgba(56, 189, 248, 0.5)' : 'rgba(0, 229, 255, 0.5)';
            ctx.lineWidth = 2;
            ctx.setLineDash([12, 18]);
            ctx.stroke();
        }

        ctx.restore();
    }

    /* --- MODE 5: ASCII DIGITAL WATERFALL --- */
    drawAsciiSynth(freqAvg, bassAvg) {
        const { ctx, canvas } = this;

        ctx.save();
        ctx.fillStyle = 'rgba(11, 19, 41, 0.35)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        ctx.fillStyle = '#38bdf8';
        ctx.font = '13px "JetBrains Mono", monospace';

        const speedMultiplier = 1 + (bassAvg / 80);

        for (let i = 0; i < this.matrixDrops.length; i++) {
            const char = this.matrixChars[Math.floor(Math.random() * this.matrixChars.length)];
            const x = i * 16;
            const y = this.matrixDrops[i] * 16;

            ctx.shadowColor = '#00e5ff';
            ctx.shadowBlur = 6;
            ctx.fillText(char, x, y);

            if (y > canvas.height && Math.random() > 0.96) {
                this.matrixDrops[i] = 0;
            }
            this.matrixDrops[i] += speedMultiplier * 0.7;
        }

        ctx.restore();
    }

    /* --- MODE 6: HYPERSPACE TUNNEL --- */
    drawRetroTunnel(freqAvg, bassAvg) {
        const { ctx, canvas, centerX, centerY } = this;
        ctx.save();

        const speed = 4 + (bassAvg / 15);

        for (let i = 0; i < this.tunnelStars.length; i++) {
            const s = this.tunnelStars[i];
            s.z -= speed;

            if (s.z <= 0) {
                s.z = 800;
                s.x = (Math.random() - 0.5) * 800;
                s.y = (Math.random() - 0.5) * 440;
            }

            const k = 400 / s.z;
            const px = s.x * k + centerX;
            const py = s.y * k + centerY;

            if (px >= 0 && px <= canvas.width && py >= 0 && py <= canvas.height) {
                const size = Math.max(1, (1 - s.z / 800) * 6);
                ctx.beginPath();
                ctx.arc(px, py, size, 0, Math.PI * 2);
                ctx.fillStyle = (i % 3 === 0) ? '#00e5ff' : '#1a73e8';
                ctx.shadowColor = ctx.fillStyle;
                ctx.shadowBlur = 8;
                ctx.fill();
            }
        }

        ctx.restore();
    }

    /* --- MODE 7: RADIAL VU METER --- */
    drawCircularVU(freqAvg, bassAvg) {
        const { ctx, centerX, centerY } = this;
        const radius = 130;

        ctx.save();
        ctx.translate(centerX, centerY);

        ctx.beginPath();
        ctx.arc(0, 0, radius, 0, Math.PI * 2);
        ctx.strokeStyle = '#38bdf8';
        ctx.lineWidth = 3;
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 12;
        ctx.stroke();

        const targetAngle = -Math.PI * 0.75 + (bassAvg / 255) * (Math.PI * 1.5);
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(Math.cos(targetAngle) * (radius - 20), Math.sin(targetAngle) * (radius - 20));
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 4;
        ctx.shadowColor = '#00e5ff';
        ctx.shadowBlur = 15;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, 12, 0, Math.PI * 2);
        ctx.fillStyle = '#1a73e8';
        ctx.fill();

        ctx.restore();
    }

    /* --- NEW MODE 8: CUBOS WIREFRAME 3D (3D CUBE MATRIX FIELD) --- */
    drawCubeMatrix3D(freqAvg, bassAvg) {
        const { ctx } = this;
        this.rx += 0.008;
        this.ry += 0.012;
        this.rz = Math.sin(Date.now() / 2000) * 0.2;

        ctx.save();

        const gridSize = 4;
        const spacing = 110;
        const halfGrid = (gridSize - 1) * spacing * 0.5;

        for (let ix = 0; ix < gridSize; ix++) {
            for (let iz = 0; iz < gridSize; iz++) {
                const idx = (ix * gridSize + iz) % (this.bufferLength || 32);
                let height = 20;
                if (this.isInitialized && this.dataArray && !this.audio.paused) {
                    height = (this.dataArray[idx] / 255) * 160 + 20;
                } else {
                    height = 20 + Math.sin(Date.now() / 300 + ix + iz) * 35;
                }

                const cx = ix * spacing - halfGrid;
                const cz = iz * spacing - halfGrid;
                const cy = -height / 2;
                const w = 45;
                const h = height;
                const d = 45;

                // Define 8 vertices of 3D box
                const vertices = [
                    { x: cx - w/2, y: cy - h/2, z: cz - d/2 },
                    { x: cx + w/2, y: cy - h/2, z: cz - d/2 },
                    { x: cx + w/2, y: cy + h/2, z: cz - d/2 },
                    { x: cx - w/2, y: cy + h/2, z: cz - d/2 },
                    { x: cx - w/2, y: cy - h/2, z: cz + d/2 },
                    { x: cx + w/2, y: cy - h/2, z: cz + d/2 },
                    { x: cx + w/2, y: cy + h/2, z: cz + d/2 },
                    { x: cx - w/2, y: cy + h/2, z: cz + d/2 }
                ];

                const projected = vertices.map(v => this.project3D(v.x, v.y, v.z, 450, 600));

                const edges = [
                    [0,1],[1,2],[2,3],[3,0],
                    [4,5],[5,6],[6,7],[7,4],
                    [0,4],[1,5],[2,6],[3,7]
                ];

                const color = (height > 90) ? '#00e5ff' : '#2563eb';
                ctx.strokeStyle = color;
                ctx.shadowColor = color;
                ctx.shadowBlur = height > 90 ? 16 : 8;
                ctx.lineWidth = height > 90 ? 2.5 : 1.5;

                edges.forEach(([p1, p2]) => {
                    ctx.beginPath();
                    ctx.moveTo(projected[p1].px, projected[p1].py);
                    ctx.lineTo(projected[p2].px, projected[p2].py);
                    ctx.stroke();
                });
            }
        }

        ctx.restore();
    }

    /* --- NEW MODE 9: SUPERNOVA 3D PLASMA CORE --- */
    drawSupernovaCore3D(freqAvg, bassAvg) {
        const { ctx, centerX, centerY } = this;
        this.rx += 0.01;
        this.ry += 0.015;

        ctx.save();

        const bassBoost = (bassAvg / 255) * 60;
        const radius = 80 + bassBoost;

        // Draw Swarm Orbiting Particles in 3D
        this.swarmParticles.forEach((p, i) => {
            p.theta += p.speed + (bassAvg / 4000);
            const r = p.baseRadius + bassBoost * 0.8;
            const x = r * Math.sin(p.phi) * Math.cos(p.theta);
            const y = r * Math.sin(p.phi) * Math.sin(p.theta);
            const z = r * Math.cos(p.phi);

            const proj = this.project3D(x, y, z, 420, 500);

            ctx.beginPath();
            ctx.arc(proj.px, proj.py, Math.max(1, proj.scale * 4), 0, Math.PI * 2);
            const pColor = (i % 2 === 0) ? '#00e5ff' : '#ec4899';
            ctx.fillStyle = pColor;
            ctx.shadowColor = pColor;
            ctx.shadowBlur = 10;
            ctx.fill();
        });

        // 3D Pulsating Core Ring Mesh
        const rings = 8;
        for (let r = 0; r < rings; r++) {
            const angleOffset = (r / rings) * Math.PI;
            ctx.beginPath();
            const pointsCount = 24;
            for (let i = 0; i <= pointsCount; i++) {
                const theta = (i / pointsCount) * Math.PI * 2;
                const dataIdx = Math.floor((i / pointsCount) * 16);
                const spike = this.isInitialized && this.dataArray && !this.audio.paused ? (this.dataArray[dataIdx] / 255) * 35 : Math.sin(Date.now() / 200 + i) * 10;
                
                const rad = radius + spike;
                const x = rad * Math.cos(theta);
                const y = rad * Math.sin(theta) * Math.cos(angleOffset);
                const z = rad * Math.sin(theta) * Math.sin(angleOffset);

                const proj = this.project3D(x, y, z, 420, 500);
                if (i === 0) ctx.moveTo(proj.px, proj.py);
                else ctx.lineTo(proj.px, proj.py);
            }
            ctx.strokeStyle = r % 2 === 0 ? 'rgba(0, 229, 255, 0.8)' : 'rgba(168, 85, 247, 0.8)';
            ctx.shadowColor = '#00e5ff';
            ctx.shadowBlur = 14;
            ctx.lineWidth = 2;
            ctx.stroke();
        }

        ctx.restore();
    }

    /* --- NEW MODE 10: VÓRTICE CIBERNÉTICO 3D (3D WORMHOLE VORTEX) --- */
    drawVortexTunnel3D(freqAvg, bassAvg) {
        const { ctx } = this;
        this.rz += 0.02 + (freqAvg / 4000);

        ctx.save();

        const numRings = 18;
        const ringSegments = 16;

        for (let i = 0; i < numRings; i++) {
            const z = (i * 40 + (Date.now() * 0.15) % 40) - 100;
            const dataIdx = Math.floor((i / numRings) * 32);
            const freqVal = this.isInitialized && this.dataArray && !this.audio.paused ? (this.dataArray[dataIdx] / 255) * 70 : 15;
            
            const radius = 160 + freqVal + Math.sin(i * 0.5) * 20;
            const twistAngle = this.rz + i * 0.15;

            ctx.beginPath();
            for (let s = 0; s <= ringSegments; s++) {
                const angle = (s / ringSegments) * Math.PI * 2 + twistAngle;
                const x = Math.cos(angle) * radius;
                const y = Math.sin(angle) * radius;

                const proj = this.project3D(x, y, z, 380, 550);
                if (s === 0) ctx.moveTo(proj.px, proj.py);
                else ctx.lineTo(proj.px, proj.py);
            }

            const alpha = 1 - (z / 700);
            ctx.strokeStyle = `rgba(${i % 2 === 0 ? '0, 229, 255' : '59, 130, 246'}, ${Math.max(0.1, alpha)})`;
            ctx.shadowColor = '#00e5ff';
            ctx.shadowBlur = 12;
            ctx.lineWidth = Math.max(1, (1 - z / 700) * 4);
            ctx.stroke();
        }

        ctx.restore();
    }

    /* --- NEW MODE 11: REJILLA SYNTHWAVE 3D (3D TERRAIN LANDSCAPE) --- */
    drawSynthwaveGrid3D(freqAvg, bassAvg) {
        const { ctx, centerX, centerY, canvas } = this;
        this.rx = 0.95; // Fixed tilted forward camera angle
        this.ry = 0;
        this.rz = 0;

        ctx.save();

        // 3D Neon Horizon Sun
        const sunRadius = 70 + (bassAvg / 6);
        const sunY = centerY - 60;
        const sunGrad = ctx.createRadialGradient(centerX, sunY, 10, centerX, sunY, sunRadius);
        sunGrad.addColorStop(0, '#f59e0b');
        sunGrad.addColorStop(0.5, '#ec4899');
        sunGrad.addColorStop(1, 'transparent');

        ctx.beginPath();
        ctx.arc(centerX, sunY, sunRadius, 0, Math.PI * 2);
        ctx.fillStyle = sunGrad;
        ctx.shadowColor = '#f59e0b';
        ctx.shadowBlur = 30;
        ctx.fill();

        // 3D Ground Mesh
        const cols = 14;
        const rows = 14;
        const colWidth = 90;
        const rowDepth = 60;
        const speedOffset = (Date.now() * 0.08) % rowDepth;

        for (let r = 0; r < rows; r++) {
            ctx.beginPath();
            for (let c = 0; c <= cols; c++) {
                const x = (c - cols / 2) * colWidth;
                const z = r * rowDepth - speedOffset - 100;
                
                const fftIdx = Math.abs(c - Math.floor(cols / 2)) * 3;
                let height = 0;
                if (this.isInitialized && this.dataArray && !this.audio.paused) {
                    height = (this.dataArray[fftIdx] / 255) * 110;
                } else {
                    height = Math.sin(Date.now() / 250 + c) * 20;
                }
                const y = 140 - height;

                const proj = this.project3D(x, y, z, 350, 450);
                if (c === 0) ctx.moveTo(proj.px, proj.py);
                else ctx.lineTo(proj.px, proj.py);
            }
            const alpha = 1 - (r / rows);
            ctx.strokeStyle = `rgba(0, 229, 255, ${Math.max(0.15, alpha)})`;
            ctx.shadowColor = '#00e5ff';
            ctx.shadowBlur = 10;
            ctx.lineWidth = 1.5;
            ctx.stroke();
        }

        ctx.restore();
    }

    /* --- NEW MODE 12: SINGULARIDAD HOLE 3D (BLACK HOLE GRAVITATIONAL JET) --- */
    drawSingularityHole3D(freqAvg, bassAvg) {
        const { ctx, centerX, centerY } = this;
        this.rx = 0.6;
        this.ry += 0.01;

        ctx.save();

        // Central Event Horizon Black Core
        const holeRadius = 55 + (bassAvg / 10);
        ctx.beginPath();
        ctx.arc(centerX, centerY, holeRadius, 0, Math.PI * 2);
        ctx.fillStyle = '#030712';
        ctx.shadowColor = '#38bdf8';
        ctx.shadowBlur = 35;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(centerX, centerY, holeRadius + 4, 0, Math.PI * 2);
        ctx.strokeStyle = '#00e5ff';
        ctx.lineWidth = 3;
        ctx.stroke();

        // Swirling Accretion Spiral Particles
        const particleCount = 90;
        for (let i = 0; i < particleCount; i++) {
            const angle = (i / particleCount) * Math.PI * 8 + (Date.now() * 0.002) * (1 + i * 0.01);
            const dist = 70 + (i * 3.5) + Math.sin(Date.now() / 200 + i) * 10;
            
            const x = Math.cos(angle) * dist;
            const y = Math.sin(angle) * dist * 0.35; // Tilted disk
            const z = Math.sin(angle) * 30;

            const proj = this.project3D(x, y, z, 400, 500);

            ctx.beginPath();
            ctx.arc(proj.px, proj.py, Math.max(1, proj.scale * 3.5), 0, Math.PI * 2);
            ctx.fillStyle = (i % 3 === 0) ? '#00e5ff' : ((i % 3 === 1) ? '#3b82f6' : '#ec4899');
            ctx.shadowColor = ctx.fillStyle;
            ctx.shadowBlur = 8;
            ctx.fill();
        }

        // Polar Energy Plasma Jets on Bass Peaks
        if (bassAvg > 60) {
            ctx.beginPath();
            ctx.moveTo(centerX, centerY - holeRadius);
            ctx.lineTo(centerX + (Math.random() - 0.5) * 30, centerY - holeRadius - bassAvg * 2.5);
            ctx.strokeStyle = '#00e5ff';
            ctx.shadowColor = '#00e5ff';
            ctx.shadowBlur = 25;
            ctx.lineWidth = 4;
            ctx.stroke();

            ctx.beginPath();
            ctx.moveTo(centerX, centerY + holeRadius);
            ctx.lineTo(centerX + (Math.random() - 0.5) * 30, centerY + holeRadius + bassAvg * 2.5);
            ctx.stroke();
        }

        ctx.restore();
    }
}
