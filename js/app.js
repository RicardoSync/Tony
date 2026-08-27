/* ==========================================================================
   DOBLENET MUSIC STUDIO — MATERIAL DESIGN ENGINE v2.0
   AJAX & State Engine + Real-time Download Progress Bar + Lyric Video Engine
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const audio = document.getElementById('jarvisAudio');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const cornerPlayControl = document.getElementById('cornerPlayControl');
    const cornerPlayStatus = document.getElementById('cornerPlayStatus');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const shuffleBtn = document.getElementById('shuffleBtn');
    const loopBtn = document.getElementById('loopBtn');
    const volumeBtn = document.getElementById('volumeBtn');
    const volumeSlider = document.getElementById('volumeSlider');
    const progressBarTrack = document.getElementById('progressTrack');
    const progressBarFill = document.getElementById('progressFill');
    const currentTimeEl = document.getElementById('currentTime');
    const durationTimeEl = document.getElementById('durationTime');
    
    const trackTitleEl = document.getElementById('trackTitle');
    const trackArtistEl = document.getElementById('trackArtist');
    const formatBadgeEl = document.getElementById('formatBadge');
    const sizeBadgeEl = document.getElementById('sizeBadge');
    
    const playlistContainer = document.getElementById('playlistContainer');
    const trackSearchInput = document.getElementById('trackSearchInput');
    const totalTracksBadge = document.getElementById('totalTracksBadge');
    const refreshPlaylistBtn = document.getElementById('refreshPlaylistBtn');
    
    const dropZone = document.getElementById('dropZone');
    const audioFileInput = document.getElementById('audioFileInput');
    const uploadProgressContainer = document.getElementById('uploadProgressContainer');
    const uploadProgressFillEl = document.getElementById('uploadProgressFill');
    const statusLogEl = document.getElementById('statusLog');

    // New Audio Upload Modal Elements
    const openUploadModalBtn = document.getElementById('openUploadModalBtn');
    const closeUploadModalBtn = document.getElementById('closeUploadModalBtn');
    const uploadModalOverlay = document.getElementById('uploadModalOverlay');
    const uploadDropZone = document.getElementById('uploadDropZone');
    const selectFilesBtn = document.getElementById('selectFilesBtn');
    const localAudioFileInput = document.getElementById('localAudioFileInput');
    const uploadProgressBox = document.getElementById('uploadProgressBox');
    const uploadProgressFill = document.getElementById('uploadProgressFill');
    const uploadProgressPct = document.getElementById('uploadProgressPct');
    const uploadProgressStatusTitle = document.getElementById('uploadProgressStatusTitle');
    const uploadItemCounterBadge = document.getElementById('uploadItemCounterBadge');
    const uploadProgressMsg = document.getElementById('uploadProgressMsg');
    const uploadFileList = document.getElementById('uploadFileList');

    // New Multi-Select & Playlists Sidebar Elements
    const toggleMultiSelectBtn = document.getElementById('toggleMultiSelectBtn');
    const createPlaylistBtn = document.getElementById('createPlaylistBtn');
    const tabAllTracksBtn = document.getElementById('tabAllTracksBtn');
    const tabPlaylistsBtn = document.getElementById('tabPlaylistsBtn');
    const activePlaylistBanner = document.getElementById('activePlaylistBanner');
    const activePlaylistTitle = document.getElementById('activePlaylistTitle');
    const clearPlaylistFilterBtn = document.getElementById('clearPlaylistFilterBtn');
    const playActivePlaylistBtn = document.getElementById('playActivePlaylistBtn');

    const multiSelectBar = document.getElementById('multiSelectBar');
    const selectedCountBadge = document.getElementById('selectedCountBadge');
    const saveSelectedToPlaylistBtn = document.getElementById('saveSelectedToPlaylistBtn');
    const cancelSelectBtn = document.getElementById('cancelSelectBtn');

    const playlistModalOverlay = document.getElementById('playlistModalOverlay');
    const closePlaylistModalBtn = document.getElementById('closePlaylistModalBtn');
    const modalSelectedSongsCount = document.getElementById('modalSelectedSongsCount');
    const modalSongPreview = document.getElementById('modalSongPreview');
    const existingPlaylistsList = document.getElementById('existingPlaylistsList');
    const newPlaylistNameInput = document.getElementById('newPlaylistNameInput');
    const saveNewPlaylistBtn = document.getElementById('saveNewPlaylistBtn');
    const sidebarTitleText = document.getElementById('sidebarTitleText');
    const spotifySidebar = document.querySelector('.spotify-sidebar');
    
    // YouTube Terminal & Real-Time Progress Elements
    const openYtModalBtn = document.getElementById('openYtModalBtn');
    const closeYtModalBtn = document.getElementById('closeYtModalBtn');
    const ytModalOverlay = document.getElementById('ytModalOverlay');
    const ytTerminalInput = document.getElementById('ytTerminalInput');
    const ytTerminalExecBtn = document.getElementById('ytTerminalExecBtn');
    const ytCancelBtn = document.getElementById('ytCancelBtn');
    const ytTerminalOutput = document.getElementById('ytTerminalOutput');
    
    // YouTube Search DOM Elements
    const ytTabSearchBtn = document.getElementById('ytTabSearchBtn');
    const ytTabUrlBtn = document.getElementById('ytTabUrlBtn');
    const ytTabSearchContent = document.getElementById('ytTabSearchContent');
    const ytTabUrlContent = document.getElementById('ytTabUrlContent');
    const ytSearchInput = document.getElementById('ytSearchInput');
    const ytSearchExecBtn = document.getElementById('ytSearchExecBtn');
    const ytSearchResultsGrid = document.getElementById('ytSearchResultsGrid');
    
    const downloadProgressBox = document.getElementById('downloadProgressBox');
    const downloadProgressStatusTitle = document.getElementById('downloadProgressStatusTitle');
    const downloadProgressPct = document.getElementById('downloadProgressPct');
    const downloadProgressFill = document.getElementById('downloadProgressFill');
    const downloadProgressMsg = document.getElementById('downloadProgressMsg');
    const downloadSpeed = document.getElementById('downloadSpeed');
    const downloadEta = document.getElementById('downloadEta');
    const downloadItemCounterBadge = document.getElementById('downloadItemCounterBadge');
    const currentTrackTitleDisplay = document.getElementById('currentTrackTitleDisplay');
    const currentTrackPctDisplay = document.getElementById('currentTrackPctDisplay');
    const downloadSubProgressFill = document.getElementById('downloadSubProgressFill');

    // Persistent Floating Background Dock Elements
    const bgDownloadDock = document.getElementById('bgDownloadDock');
    const bgDockTitle = document.getElementById('bgDockTitle');
    const bgDockCounter = document.getElementById('bgDockCounter');
    const bgDockSub = document.getElementById('bgDockSub');
    const bgDockFill = document.getElementById('bgDockFill');
    const bgDockExpandBtn = document.getElementById('bgDockExpandBtn');
    const bgDockCancelBtn = document.getElementById('bgDockCancelBtn');

    // Telemetry & Visualizer Mode Pills
    const telemetryVolume = document.getElementById('telemetryVolume');
    const telemetryMode = document.getElementById('telemetryMode');
    const visModeBadge = document.getElementById('visModeBadge');
    const visModeSelect = document.getElementById('visModeSelect');

    // Lyric Video & Subtitle Elements
    const toggleLyricBtn = document.getElementById('toggleLyricBtn');
    const lyricVideoOverlay = document.getElementById('lyricVideoOverlay');
    const closeLyricBtn = document.getElementById('closeLyricBtn');
    const lyricBadgeDot = document.getElementById('lyricBadgeDot');
    const lyricContainer = document.getElementById('lyricContainer');
    const lyricLinesWrapper = document.getElementById('lyricLinesWrapper');
    const lyricNoLyrics = document.getElementById('lyricNoLyrics');
    const lyricStatusBadge = document.getElementById('lyricStatusBadge');
    const lyricTrackLabel = document.getElementById('lyricTrackLabel');
    const lyricPillBtns = document.querySelectorAll('.lyric-pill-btn');

    // --- State Variables ---
    let playlist = [];
    let currentIndex = -1;
    let isPlaying = false;
    let isShuffle = false;
    let loopMode = 'off';
    let shuffleHistory = [];
    let playedIndices = new Set();
    let visualizer = null;
    let progressPollInterval = null;
    let lastCompletedCount = 0;

    // Server Playlist & Multi-Select State
    let serverPlaylists = [];
    let currentViewMode = 'all'; // 'all' or 'playlists'
    let activePlaylistFilter = null; // playlist object or null
    let isMultiSelectActive = false;
    let selectedFilenames = new Set();

    // Lyric Engine State
    let currentLyrics = [];
    let activeLyricIndex = -1;
    let currentLyricMode = 'karaoke';
    let isLyricOverlayOpen = false;

    // --- Initialize Material Audio Visualizer ---
    if (typeof DoblenetVisualizer !== 'undefined') {
        visualizer = new DoblenetVisualizer('visualizerCanvas', audio);
        visualizer.start();

        const savedModeKey = visualizer.getCurrentModeKey();
        if (visModeBadge) visModeBadge.textContent = visualizer.getModeName();
        if (visModeSelect) visModeSelect.value = savedModeKey;
    }

    // --- Visualizer Mode Select Listener ---
    if (visModeSelect) {
        visModeSelect.addEventListener('change', (e) => {
            const mode = e.target.value;
            if (visualizer) {
                const readableName = visualizer.setMode(mode);
                if (visModeBadge) visModeBadge.textContent = readableName;
                logStatus(`VISUALIZADOR: Cambiado a [${readableName}]`);
            }
        });
    }

    // --- YouTube Modal Controls ---
    if (openYtModalBtn) {
        openYtModalBtn.addEventListener('click', () => {
            if (ytModalOverlay) ytModalOverlay.classList.add('active');
            if (ytTerminalInput) ytTerminalInput.focus();
        });
    }

    if (closeYtModalBtn) {
        closeYtModalBtn.addEventListener('click', () => {
            if (ytModalOverlay) ytModalOverlay.classList.remove('active');
        });
    }

    if (ytModalOverlay) {
        ytModalOverlay.addEventListener('click', (e) => {
            if (e.target === ytModalOverlay) {
                ytModalOverlay.classList.remove('active');
            }
        });
    }

    // --- YouTube Modal Tab Navigation ---
    if (ytTabSearchBtn && ytTabUrlBtn) {
        ytTabSearchBtn.addEventListener('click', () => {
            ytTabSearchBtn.classList.add('active');
            ytTabUrlBtn.classList.remove('active');
            if (ytTabSearchContent) ytTabSearchContent.style.display = 'block';
            if (ytTabUrlContent) ytTabUrlContent.style.display = 'none';
        });

        ytTabUrlBtn.addEventListener('click', () => {
            ytTabUrlBtn.classList.add('active');
            ytTabSearchBtn.classList.remove('active');
            if (ytTabUrlContent) ytTabUrlContent.style.display = 'block';
            if (ytTabSearchContent) ytTabSearchContent.style.display = 'none';
        });
    }

    // --- YouTube Search Engine Handlers ---
    if (ytSearchExecBtn) {
        ytSearchExecBtn.addEventListener('click', performYoutubeSearch);
    }
    if (ytSearchInput) {
        ytSearchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') performYoutubeSearch();
        });
    }

    function performYoutubeSearch() {
        if (!ytSearchInput) return;
        const query = ytSearchInput.value.trim();
        if (!query) {
            alert("Por favor ingresa un término de búsqueda (canción o artista).");
            return;
        }

        if (ytSearchResultsGrid) {
            ytSearchResultsGrid.style.display = 'flex';
            ytSearchResultsGrid.innerHTML = `
                <div style="text-align:center; padding:24px; color:var(--spotify-subtext); width:100%;">
                    <div style="font-size:1.5rem; margin-bottom:8px;"><i class="bi bi-arrow-repeat spin"></i></div>
                    <div style="font-weight:600; color:#fff;">Buscando "${escapeHtml(query)}" en YouTube...</div>
                    <div style="font-size:0.8rem; margin-top:4px;">Obteniendo mejores resultados con yt-dlp...</div>
                </div>
            `;
        }

        if (ytSearchExecBtn) {
            ytSearchExecBtn.disabled = true;
            ytSearchExecBtn.innerHTML = `<i class="bi bi-hourglass-split"></i> BUSCANDO...`;
        }

        fetch(`api/yt_search.php?q=${encodeURIComponent(query)}`)
            .then(res => res.json())
            .then(data => {
                if (ytSearchExecBtn) {
                    ytSearchExecBtn.disabled = false;
                    ytSearchExecBtn.innerHTML = `<i class="bi bi-search"></i> BUSCAR`;
                }

                if (data.status === 'success' && data.results && data.results.length > 0) {
                    renderYoutubeSearchResults(data.results);
                } else {
                    if (ytSearchResultsGrid) {
                        ytSearchResultsGrid.innerHTML = `
                            <div style="text-align:center; padding:20px; color:#ef4444; width:100%;">
                                <i class="bi bi-exclamation-triangle-fill" style="font-size:24px; display:block; margin-bottom:6px;"></i>
                                ${escapeHtml(data.message || "No se encontraron canciones para tu búsqueda.")}
                            </div>
                        `;
                    }
                }
            })
            .catch(err => {
                console.error("Error en búsqueda YouTube:", err);
                if (ytSearchExecBtn) {
                    ytSearchExecBtn.disabled = false;
                    ytSearchExecBtn.innerHTML = `<i class="bi bi-search"></i> BUSCAR`;
                }
                if (ytSearchResultsGrid) {
                    ytSearchResultsGrid.innerHTML = `
                        <div style="text-align:center; padding:20px; color:#ef4444; width:100%;">
                            Error de comunicación con el servidor al buscar.
                        </div>
                    `;
                }
            });
    }

    function renderYoutubeSearchResults(results) {
        if (!ytSearchResultsGrid) return;
        ytSearchResultsGrid.innerHTML = '';

        results.forEach(item => {
            const card = document.createElement('div');
            card.className = 'yt-result-card';
            card.innerHTML = `
                <div class="yt-thumb-box">
                    <img src="${escapeHtml(item.thumbnail)}" alt="Thumbnail" class="yt-thumb-img" onerror="this.src='https://i.ytimg.com/vi/${escapeHtml(item.id)}/hqdefault.jpg'">
                    <span class="yt-duration-badge">${escapeHtml(item.duration_formatted)}</span>
                </div>
                <div class="yt-result-info">
                    <div class="yt-result-title" title="${escapeHtml(item.title)}">${escapeHtml(item.title)}</div>
                    <div class="yt-result-meta">
                        <span><i class="bi bi-person-fill"></i> ${escapeHtml(item.channel)}</span>
                        ${item.views ? `<span>• ${escapeHtml(item.views)} vistas</span>` : ''}
                    </div>
                </div>
                <button class="yt-download-btn" data-url="${escapeHtml(item.url)}">
                    <i class="bi bi-download"></i> BAJAR AUDIO
                </button>
            `;

            const dlBtn = card.querySelector('.yt-download-btn');
            if (dlBtn) {
                dlBtn.addEventListener('click', () => {
                    startYouTubeExtraction(item.url);
                });
            }

            ytSearchResultsGrid.appendChild(card);
        });
    }

    if (ytTerminalExecBtn) ytTerminalExecBtn.addEventListener('click', executeYouTubeExtraction);
    if (ytCancelBtn) ytCancelBtn.addEventListener('click', cancelYouTubeExtraction);
    if (bgDockCancelBtn) {
        bgDockCancelBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            cancelYouTubeExtraction();
        });
    }
    if (ytTerminalInput) {
        ytTerminalInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') executeYouTubeExtraction();
        });
    }

    // --- Manual AJAX Refresh Button ---
    if (refreshPlaylistBtn) {
        refreshPlaylistBtn.addEventListener('click', () => {
            refreshPlaylistBtn.style.transform = 'rotate(360deg)';
            fetchPlaylist(false);
            setTimeout(() => {
                refreshPlaylistBtn.style.transform = 'none';
            }, 500);
        });
    }

    // Expand floating dock on click
    if (bgDockExpandBtn) {
        bgDockExpandBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            if (ytModalOverlay) ytModalOverlay.classList.add('active');
        });
    }
    if (bgDownloadDock) {
        bgDownloadDock.addEventListener('click', () => {
            if (ytModalOverlay) ytModalOverlay.classList.add('active');
        });
    }

    // --- YouTube Extraction & Multi-Threaded Download Progress ---
    let jobCompletedCounts = {};

    function executeYouTubeExtraction() {
        startYouTubeExtraction();
    }

    function startYouTubeExtraction(targetUrl = null) {
        const url = targetUrl || (ytTerminalInput ? ytTerminalInput.value.trim() : '');
        if (!url) {
            alert("Introduce un enlace de YouTube válido.");
            return;
        }

        if (downloadProgressBox) downloadProgressBox.style.display = 'block';
        if (downloadProgressStatusTitle) downloadProgressStatusTitle.textContent = "INICIANDO DESCARGA EN SEGUNDO PLANO...";
        if (ytTerminalExecBtn) {
            ytTerminalExecBtn.disabled = true;
            ytTerminalExecBtn.textContent = 'PROCESANDO...';
        }
        if (ytCancelBtn) ytCancelBtn.style.display = 'inline-flex';

        appendTerminalOutput(`\n[NUEVO HILO]: Iniciando descarga de YouTube para "${url}"...`);
        logStatus("YOUTUBE EXTRACTOR: Conectando con servidor PHP en segundo plano...");

        fetch('api/download_youtube.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ youtube_url: url })
        })
        .then(res => res.json())
        .then(res => {
            if (res.status === 'started') {
                if (ytTerminalExecBtn) {
                    ytTerminalExecBtn.disabled = false;
                    ytTerminalExecBtn.textContent = 'DESCARGAR OTRA PLAYLIST';
                }
                appendTerminalOutput(`[ÉXITO]: Hilo "${res.job_id}" iniciado exitosamente.`);
                appendTerminalOutput("[INFO]: Puedes ingresar otra playlist o cerrar la ventana. Todas se descargarán en paralelo.");
                ytTerminalInput.value = '';
                logStatus(`YOUTUBE EXTRACTOR: Hilo ${res.job_id} corriendo en segundo plano...`);

                if (!progressPollInterval) {
                    progressPollInterval = setInterval(pollDownloadProgress, 1500);
                }
                pollDownloadProgress();
            } else {
                if (ytTerminalExecBtn) {
                    ytTerminalExecBtn.disabled = false;
                    ytTerminalExecBtn.textContent = 'DESCARGAR';
                }
                appendTerminalOutput(`[ERROR]: ${res.message}`);
                logStatus(`ERROR: ${res.message}`);
            }
        })
        .catch(err => {
            if (ytTerminalExecBtn) {
                ytTerminalExecBtn.disabled = false;
                ytTerminalExecBtn.textContent = 'DESCARGAR';
            }
            appendTerminalOutput("[ERROR CRÍTICO]: Fallo de conexión con el backend PHP.");
            console.error("YT Download error:", err);
        });
    }

    function cancelYouTubeExtraction(jobId = null) {
        const msg = jobId ? `¿Cancelar la descarga del hilo "${jobId}"?` : "¿Seguro que deseas cancelar TODAS las descargas activas en segundo plano?";
        if (confirm(msg)) {
            appendTerminalOutput("\n[SOLICITANDO CANCELACIÓN]: Deteniendo subprocesos en el servidor...");
            const targetUrl = jobId ? `api/download_youtube.php?action=cancel&job_id=${encodeURIComponent(jobId)}` : 'api/download_youtube.php?action=cancel';
            
            fetch(targetUrl)
                .then(res => res.json())
                .then(data => {
                    appendTerminalOutput("[CANCELADO]: " + data.message);
                    logStatus("YOUTUBE EXTRACTOR: Descargas canceladas.");
                    pollDownloadProgress();
                })
                .catch(err => {
                    console.error("Cancel error:", err);
                    appendTerminalOutput("[ERROR]: No se pudo enviar la orden de cancelación al servidor.");
                });
        }
    }

    function pollDownloadProgress() {
        fetch('api/download_youtube.php?action=status')
            .then(res => res.json())
            .then(data => {
                if (!data || !data.jobs) return;

                const jobs = data.jobs;
                let anyTrackCompleted = false;

                jobs.forEach(job => {
                    const jId = job.job_id || 'default';
                    const prevCount = jobCompletedCounts[jId] || 0;
                    if (typeof job.completed_count !== 'undefined' && job.completed_count > prevCount) {
                        jobCompletedCounts[jId] = job.completed_count;
                        anyTrackCompleted = true;
                        logStatus(`¡NUEVA CANCIÓN COMPLETADA! (${job.completed_count}/${job.total_items}): "${job.last_completed_track || 'Track'}". Recargando biblioteca por AJAX...`);
                    }
                });

                if (anyTrackCompleted) {
                    fetchPlaylist(false);
                }

                updateDownloadProgressUI(jobs, data.active_jobs_count || 0);

                if (data.active_jobs_count === 0 && progressPollInterval && jobs.every(j => j.status === 'success' || j.status === 'error' || j.status === 'cancelled')) {
                    const activeJobs = jobs.filter(j => j.status === 'downloading' || j.status === 'starting');
                    if (activeJobs.length === 0 && ytTerminalExecBtn) {
                        ytTerminalExecBtn.disabled = false;
                        ytTerminalExecBtn.textContent = 'DESCARGAR';
                    }
                }
            })
            .catch(err => console.warn("Poll status error:", err));
    }

    function updateDownloadProgressUI(jobs, activeCount) {
        if (!jobs || jobs.length === 0) {
            if (bgDownloadDock) bgDownloadDock.style.display = 'none';
            return;
        }

        const latestJob = jobs[0];
        const overallPct = Math.min(100, Math.max(0, latestJob.overall_progress || 0));
        const itemPct = Math.min(100, Math.max(0, latestJob.item_progress || 0));

        // Modal Progress Display
        if (downloadProgressFill) downloadProgressFill.style.width = `${overallPct}%`;
        if (downloadProgressPct) downloadProgressPct.textContent = `${Math.round(overallPct)}%`;
        if (downloadItemCounterBadge) downloadItemCounterBadge.textContent = activeCount > 1 ? `${activeCount} Hilos Activos` : `Pista ${latestJob.current_item}/${latestJob.total_items}`;
        
        if (currentTrackTitleDisplay) currentTrackTitleDisplay.textContent = latestJob.current_track_title || 'Descargando...';
        if (currentTrackPctDisplay) currentTrackPctDisplay.textContent = `${Math.round(itemPct)}%`;
        if (downloadSubProgressFill) downloadSubProgressFill.style.width = `${itemPct}%`;

        if (downloadProgressMsg) downloadProgressMsg.textContent = latestJob.message || 'Procesando descarga...';
        if (downloadSpeed) downloadSpeed.textContent = latestJob.speed || '0 B/s';
        if (downloadEta) downloadEta.textContent = `ETA ${latestJob.eta || '--:--'}`;

        if (downloadProgressStatusTitle) {
            if (activeCount > 1) {
                downloadProgressStatusTitle.textContent = `DESCARGANDO ${activeCount} PLAYLISTS EN PARALELO Multi-Hilo...`;
            } else if (activeCount === 1) {
                downloadProgressStatusTitle.textContent = latestJob.is_playlist ? `DESCARGANDO PLAYLIST: "${latestJob.playlist_title}"` : "DESCARGANDO CANCIÓN DE YOUTUBE...";
            } else {
                downloadProgressStatusTitle.textContent = "DESCARGAS FINALIZADAS";
            }
        }

        // Floating Dock Updates
        if (bgDownloadDock) {
            if (activeCount > 0) {
                bgDownloadDock.style.display = 'flex';
                if (bgDockTitle) bgDockTitle.textContent = activeCount > 1 ? `⚡ Descargando ${activeCount} Playlists` : latestJob.playlist_title;
                if (bgDockCounter) bgDockCounter.textContent = `${latestJob.completed_count}/${latestJob.total_items}`;
                if (bgDockSub) bgDockSub.textContent = `[${Math.round(overallPct)}%] ${latestJob.current_track_title || 'Procesando...'}`;
                if (bgDockFill) bgDockFill.style.width = `${overallPct}%`;
            } else {
                bgDockSub.textContent = "¡Todas las descargas han finalizado con éxito!";
                bgDockFill.style.width = "100%";
                setTimeout(() => {
                    if (bgDownloadDock) bgDownloadDock.style.display = 'none';
                }, 5000);
            }
        }
    }

    function appendTerminalOutput(text) {
        if (!ytTerminalOutput) return;
        ytTerminalOutput.textContent += text + "\n";
        ytTerminalOutput.scrollTop = ytTerminalOutput.scrollHeight;
    }

    // --- Lyric Video Controls & Event Listeners ---
    if (toggleLyricBtn) {
        toggleLyricBtn.addEventListener('click', toggleLyricOverlay);
    }

    if (closeLyricBtn) {
        closeLyricBtn.addEventListener('click', () => {
            if (lyricVideoOverlay) lyricVideoOverlay.style.display = 'none';
            if (toggleLyricBtn) toggleLyricBtn.classList.remove('active');
            isLyricOverlayOpen = false;
        });
    }

    lyricPillBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            const mode = e.target.dataset.lyricMode;
            if (mode) setLyricMode(mode);
        });
    });

    function toggleLyricOverlay() {
        if (!lyricVideoOverlay) return;
        isLyricOverlayOpen = !isLyricOverlayOpen;
        if (isLyricOverlayOpen) {
            lyricVideoOverlay.style.display = 'flex';
            if (toggleLyricBtn) toggleLyricBtn.classList.add('active');
            logStatus("VISTA LYRIC VIDEO: Sincronizador activado.");
            if (activeLyricIndex >= 0) {
                updateActiveLyricLine(activeLyricIndex, true);
            }
        } else {
            lyricVideoOverlay.style.display = 'none';
            if (toggleLyricBtn) toggleLyricBtn.classList.remove('active');
        }
    }

    function setLyricMode(mode) {
        currentLyricMode = mode;
        if (lyricContainer) lyricContainer.className = `lyric-container ${mode}-mode`;
        
        if (lyricVideoOverlay) {
            if (mode === 'hud') {
                lyricVideoOverlay.classList.add('hud-overlay-mode');
            } else {
                lyricVideoOverlay.classList.remove('hud-overlay-mode');
            }
        }

        lyricPillBtns.forEach(btn => {
            if (btn.dataset.lyricMode === mode) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });

        renderLyrics();
        if (activeLyricIndex >= 0) {
            updateActiveLyricLine(activeLyricIndex, true);
        }
    }

    // --- LRC / VTT / SRT Parser ---
    function parseLyrics(text) {
        if (!text || !text.trim()) return [];
        const lines = text.split(/\r?\n/);
        const result = [];

        // Matches timestamp tags: [01:23.45] or [01:23:45] or [01:23]
        const lrcRegex = /\[(\d{2,}):(\d{2})(?:[\.:](\d{2,3}))?\]/g;

        for (let line of lines) {
            line = line.trim();
            if (!line) continue;

            lrcRegex.lastIndex = 0;
            let match;
            const timestamps = [];

            while ((match = lrcRegex.exec(line)) !== null) {
                const min = parseInt(match[1], 10);
                const sec = parseInt(match[2], 10);
                let msStr = match[3] || '0';
                if (msStr.length === 2) msStr += '0';
                const ms = parseInt(msStr, 10);
                const timeInSec = min * 60 + sec + (ms / 1000);
                timestamps.push(timeInSec);
            }

            if (timestamps.length > 0) {
                const cleanText = line.replace(/\[\d{2,}:\d{2}(?:[\.:]\d{2,3})?\]/g, '').trim();
                for (const time of timestamps) {
                    result.push({
                        time: time,
                        text: cleanText || '♪',
                        formattedTime: formatTime(time)
                    });
                }
            } else if (line.includes('-->')) {
                // VTT / SRT time range
                const parts = line.split('-->');
                if (parts.length >= 2) {
                    const timeInSec = parseVttTime(parts[0].trim());
                    result.push({
                        time: timeInSec,
                        text: '',
                        formattedTime: formatTime(timeInSec)
                    });
                }
            } else if (result.length > 0 && result[result.length - 1].text === '') {
                result[result.length - 1].text = line;
            }
        }

        result.sort((a, b) => a.time - b.time);
        return result.filter(r => r.text.length > 0);
    }

    function parseVttTime(timeStr) {
        const parts = timeStr.split(':');
        let sec = 0;
        if (parts.length === 3) {
            sec = parseInt(parts[0], 10) * 3600 + parseInt(parts[1], 10) * 60 + parseFloat(parts[2].replace(',', '.'));
        } else if (parts.length === 2) {
            sec = parseInt(parts[0], 10) * 60 + parseFloat(parts[1].replace(',', '.'));
        }
        return sec;
    }

    function renderLyrics() {
        if (!lyricLinesWrapper) return;
        lyricLinesWrapper.innerHTML = '';
        activeLyricIndex = -1;

        if (!currentLyrics || currentLyrics.length === 0) {
            if (lyricNoLyrics) lyricNoLyrics.style.display = 'flex';
            lyricLinesWrapper.style.display = 'none';
            if (lyricStatusBadge) {
                lyricStatusBadge.textContent = 'SIN LETRA';
                lyricStatusBadge.style.color = '#ef4444';
            }
            return;
        }

        if (lyricNoLyrics) lyricNoLyrics.style.display = 'none';
        lyricLinesWrapper.style.display = 'flex';
        if (lyricStatusBadge) {
            lyricStatusBadge.textContent = 'SINCRONIZADO';
            lyricStatusBadge.style.color = '#38bdf8';
        }

        currentLyrics.forEach((lyric, index) => {
            const lineEl = document.createElement('div');
            lineEl.className = 'lyric-line';
            lineEl.dataset.index = index;

            if (currentLyricMode === 'sheet') {
                lineEl.innerHTML = `
                    <span class="lyric-time">${lyric.formattedTime}</span>
                    <span class="lyric-text">${escapeHtml(lyric.text)}</span>
                `;
            } else {
                lineEl.textContent = lyric.text;
            }

            // Click-to-seek playback!
            lineEl.addEventListener('click', () => {
                audio.currentTime = lyric.time;
                updateActiveLyricLine(index, true);
                logStatus(`LYRIC SEEK: Saltando a ${lyric.formattedTime} ("${lyric.text.substring(0, 20)}...")`);
            });

            lyricLinesWrapper.appendChild(lineEl);
        });
    }

    function syncLyricWithTime(currentTime) {
        if (!currentLyrics || currentLyrics.length === 0) return;

        let foundIdx = -1;
        for (let i = 0; i < currentLyrics.length; i++) {
            if (currentLyrics[i].time <= currentTime) {
                foundIdx = i;
            } else {
                break;
            }
        }

        if (foundIdx !== activeLyricIndex) {
            updateActiveLyricLine(foundIdx);
        }
    }

    function updateActiveLyricLine(index, forceScroll = false) {
        if (!lyricLinesWrapper) return;
        const lines = lyricLinesWrapper.querySelectorAll('.lyric-line');
        if (activeLyricIndex >= 0 && lines[activeLyricIndex]) {
            lines[activeLyricIndex].classList.remove('active');
        }

        activeLyricIndex = index;

        if (index >= 0 && lines[index]) {
            const activeLine = lines[index];
            activeLine.classList.add('active');

            if (lyricLinesWrapper) {
                // Mathematical 50% vertical center alignment in wrapper
                const wrapperHeight = lyricLinesWrapper.clientHeight;
                const lineHeight = activeLine.offsetHeight;
                const targetScroll = activeLine.offsetTop - (wrapperHeight / 2) + (lineHeight / 2);

                lyricLinesWrapper.scrollTo({
                    top: Math.max(0, targetScroll),
                    behavior: forceScroll ? 'auto' : 'smooth'
                });
            } else {
                activeLine.scrollIntoView({ behavior: 'smooth', block: 'center' });
            }
        }
    }

    // --- Fetch Catalog & Playlists via AJAX ---
    function fetchServerPlaylists() {
        fetch('api/playlists.php')
            .then(res => res.json())
            .then(data => {
                if (data.status === 'success') {
                    serverPlaylists = data.playlists || [];
                    if (currentViewMode === 'playlists') {
                        renderSidebarContent();
                    }
                }
            })
            .catch(err => console.warn("Error cargando playlists del servidor:", err));
    }

    function fetchPlaylist(autoSelectLatest = false) {
        const currentPlayingTrack = (currentIndex >= 0 && currentIndex < playlist.length) ? playlist[currentIndex] : null;
        
        logStatus("SYSTEM: Escaneando directorio /music vía AJAX...");
        fetch('api/tracks.php')
            .then(res => res.json())
            .then(data => {
                if (data.status === 'success') {
                    playlist = data.tracks;
                    
                    if (currentPlayingTrack) {
                        const newIdx = playlist.findIndex(t => t.filename === currentPlayingTrack.filename);
                        if (newIdx !== -1) {
                            currentIndex = newIdx;
                        }
                    }

                    fetchServerPlaylists();
                    renderSidebarContent();

                    if (totalTracksBadge) totalTracksBadge.textContent = `${playlist.length} PISTAS`;

                    if (playlist.length > 0) {
                        if (autoSelectLatest || currentIndex === -1) {
                            loadTrack(playlist.length - 1, autoSelectLatest);
                        } else if (currentIndex >= playlist.length) {
                            loadTrack(0, false);
                        }
                        logStatus(`DOBLENET SYSTEM: ${playlist.length} pistas cargadas en memoria.`);
                    } else {
                        if (trackTitleEl) trackTitleEl.textContent = "SIN PISTAS EN /MUSIC";
                        if (trackArtistEl) trackArtistEl.textContent = "Descarga desde YouTube o sube archivos localmente";
                        logStatus("DOBLENET: Carpeta /music vacía.");
                    }
                } else {
                    logStatus("ERROR: Fallo al consultar API de pistas.");
                }
            })
            .catch(err => {
                console.error("AJAX Fetch Error:", err);
                logStatus("ERROR FATAL: Conexión backend fallida.");
            });
    }

    // --- Render Sidebar Content (All Tracks vs Mis Playlists) ---
    function renderSidebarContent() {
        if (!playlistContainer) return;

        if (currentViewMode === 'playlists' && !activePlaylistFilter) {
            renderPlaylistCards(serverPlaylists);
        } else {
            let filteredTracks = getFilteredTracks();
            renderPlaylist(filteredTracks);
        }
    }

    function getFilteredTracks() {
        let tracksToFilter = playlist;
        
        if (activePlaylistFilter && activePlaylistFilter.tracks) {
            tracksToFilter = playlist.filter(t => activePlaylistFilter.tracks.includes(t.filename));
        }

        const query = trackSearchInput ? trackSearchInput.value.toLowerCase().trim() : '';
        if (query) {
            tracksToFilter = tracksToFilter.filter(track => 
                track.title.toLowerCase().includes(query) || 
                track.artist.toLowerCase().includes(query)
            );
        }

        return tracksToFilter;
    }

    // --- Render Playlists View Cards ---
    function renderPlaylistCards(playlists) {
        if (!playlistContainer) return;
        playlistContainer.innerHTML = '';

        if (playlists.length === 0) {
            playlistContainer.innerHTML = `
                <div style="text-align:center; padding:32px 16px; color:var(--spotify-subtext)">
                    <i class="bi bi-disc" style="font-size:36px; display:block; margin-bottom:12px; opacity:0.4;"></i>
                    <div style="font-weight:700; font-size:0.95rem; color:#fff;">No tienes playlists creadas</div>
                    <div style="font-size:0.8rem; margin-top:4px;">Selecciona canciones con el botón <i class="bi bi-check2-square"></i> y haz clic en "+ Guardar"</div>
                </div>
            `;
            return;
        }

        playlists.forEach(pl => {
            const count = pl.tracks ? pl.tracks.length : 0;
            const card = document.createElement('div');
            card.className = 'playlist-card-item';
            card.innerHTML = `
                <div class="playlist-card-info">
                    <div class="playlist-card-icon">
                        <i class="bi bi-music-note-beamed"></i>
                    </div>
                    <div class="playlist-card-meta">
                        <div class="playlist-card-title">${escapeHtml(pl.name)}</div>
                        <div class="playlist-card-sub">${count} canción${count !== 1 ? 'es' : ''}</div>
                    </div>
                </div>
                <div class="playlist-card-actions">
                    <button class="playlist-delete-btn" title="Eliminar Playlist">
                        <i class="bi bi-trash-fill"></i>
                    </button>
                </div>
            `;

            card.addEventListener('click', (e) => {
                if (e.target.closest('.playlist-delete-btn')) {
                    e.stopPropagation();
                    deleteServerPlaylist(pl.id, pl.name);
                    return;
                }
                openPlaylistFilter(pl);
            });

            playlistContainer.appendChild(card);
        });
    }

    function openPlaylistFilter(pl) {
        activePlaylistFilter = pl;
        currentViewMode = 'all';
        if (activePlaylistBanner) activePlaylistBanner.style.display = 'flex';
        if (activePlaylistTitle) activePlaylistTitle.textContent = pl.name;
        if (tabAllTracksBtn) tabAllTracksBtn.classList.add('active');
        if (tabPlaylistsBtn) tabPlaylistsBtn.classList.remove('active');
        renderSidebarContent();
    }

    if (clearPlaylistFilterBtn) {
        clearPlaylistFilterBtn.addEventListener('click', () => {
            activePlaylistFilter = null;
            if (activePlaylistBanner) activePlaylistBanner.style.display = 'none';
            renderSidebarContent();
        });
    }

    if (playActivePlaylistBtn) {
        playActivePlaylistBtn.addEventListener('click', () => {
            const queue = getActiveQueue();
            if (queue && queue.length > 0) {
                loadTrackInQueue(0, true);
                logStatus(`REPRODUCIENDO PLAYLIST: ${activePlaylistFilter ? activePlaylistFilter.name : 'Selección'}`);
            }
        });
    }

    // --- Helper for Active Playlist Queue ---
    function getActiveQueue() {
        const filtered = getFilteredTracks();
        return (filtered && filtered.length > 0) ? filtered : playlist;
    }

    function getCurrentQueueIndex() {
        const queue = getActiveQueue();
        if (currentIndex === -1 || playlist.length === 0) return -1;
        const currentTrack = playlist[currentIndex];
        if (!currentTrack) return -1;
        return queue.findIndex(t => t.id === currentTrack.id);
    }

    function loadTrackInQueue(queueIndex, autoPlay = true) {
        const queue = getActiveQueue();
        if (queue.length === 0) return;

        if (queueIndex < 0) queueIndex = queue.length - 1;
        if (queueIndex >= queue.length) queueIndex = 0;

        const targetTrack = queue[queueIndex];
        const globalIndex = playlist.findIndex(t => t.id === targetTrack.id);

        if (globalIndex !== -1) {
            loadTrack(globalIndex, autoPlay);
        }
    }

    // --- Render Tracks List with Multi-Select & Quick Actions ---
    function renderPlaylist(tracks) {
        if (!playlistContainer) return;
        playlistContainer.innerHTML = '';

        if (tracks.length === 0) {
            playlistContainer.innerHTML = '<div style="text-align:center; padding:24px; color:var(--spotify-subtext)">No se encontraron canciones</div>';
            return;
        }

        tracks.forEach((track) => {
            const originalIndex = playlist.findIndex(t => t.id === track.id);
            const isActive = originalIndex === currentIndex;
            const isSelected = selectedFilenames.has(track.filename);
            
            const item = document.createElement('div');
            item.className = `playlist-item ${isActive ? 'active' : ''}`;
            item.innerHTML = `
                <div class="item-left">
                    <input type="checkbox" class="item-checkbox" ${isSelected ? 'checked' : ''} data-filename="${escapeHtml(track.filename)}">
                    <span class="item-index">${(originalIndex + 1).toString().padStart(2, '0')}</span>
                    <div class="item-icon-box">
                        ${isActive ? `
                            <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor">
                                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                            </svg>
                        ` : `
                            <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/>
                            </svg>
                        `}
                    </div>
                    <div class="item-details">
                        <div class="item-title">${escapeHtml(track.title)}</div>
                        <div class="item-sub">${escapeHtml(track.artist)} • ${track.size_formatted}</div>
                    </div>
                </div>
                <div class="item-right">
                    <button class="add-to-pl-quick-btn" title="Guardar esta canción en una Playlist" data-filename="${escapeHtml(track.filename)}">
                        <i class="bi bi-bookmark-plus-fill"></i>
                    </button>
                    ${activePlaylistFilter ? `
                        <button class="remove-from-pl-btn" title="Quitar de esta Playlist" data-filename="${escapeHtml(track.filename)}">
                            <i class="bi bi-x-circle-fill"></i>
                        </button>
                    ` : ''}
                    ${track.has_lyrics ? '<span class="item-badge-lrc">🎤 LRC</span>' : ''}
                    <span class="item-badge-ext">${track.extension}</span>
                </div>
            `;

            const checkbox = item.querySelector('.item-checkbox');
            if (checkbox) {
                checkbox.addEventListener('click', (e) => {
                    e.stopPropagation();
                    toggleTrackSelection(track.filename);
                });
            }

            const quickAddBtn = item.querySelector('.add-to-pl-quick-btn');
            if (quickAddBtn) {
                quickAddBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    selectedFilenames.clear();
                    selectedFilenames.add(track.filename);
                    updateSelectedCountUI();
                    openSaveToPlaylistModal();
                });
            }

            const removeBtn = item.querySelector('.remove-from-pl-btn');
            if (removeBtn && activePlaylistFilter) {
                removeBtn.addEventListener('click', (e) => {
                    e.stopPropagation();
                    removeTrackFromServerPlaylist(activePlaylistFilter.id, track.filename);
                });
            }

            item.addEventListener('click', (e) => {
                if (isMultiSelectActive) {
                    toggleTrackSelection(track.filename);
                    if (checkbox) checkbox.checked = selectedFilenames.has(track.filename);
                } else {
                    const idxInQueue = tracks.findIndex(t => t.id === track.id);
                    loadTrackInQueue(idxInQueue !== -1 ? idxInQueue : 0, true);
                }
            });

            playlistContainer.appendChild(item);
        });
    }

    // --- Multi-Select Mode Logic ---
    function toggleMultiSelectMode() {
        isMultiSelectActive = !isMultiSelectActive;

        if (spotifySidebar) {
            if (isMultiSelectActive) {
                spotifySidebar.classList.add('multi-select-active');
            } else {
                spotifySidebar.classList.remove('multi-select-active');
            }
        }

        if (toggleMultiSelectBtn) {
            if (isMultiSelectActive) {
                toggleMultiSelectBtn.classList.add('active');
            } else {
                toggleMultiSelectBtn.classList.remove('active');
            }
        }

        if (multiSelectBar) {
            multiSelectBar.style.display = isMultiSelectActive ? 'flex' : 'none';
        }

        if (!isMultiSelectActive) {
            selectedFilenames.clear();
        }

        updateSelectedCountUI();
        renderSidebarContent();
    }

    function toggleTrackSelection(filename) {
        if (selectedFilenames.has(filename)) {
            selectedFilenames.delete(filename);
        } else {
            selectedFilenames.add(filename);
        }
        updateSelectedCountUI();
    }

    function updateSelectedCountUI() {
        if (selectedCountBadge) selectedCountBadge.textContent = selectedFilenames.size;
    }

    if (toggleMultiSelectBtn) toggleMultiSelectBtn.addEventListener('click', toggleMultiSelectMode);
    if (cancelSelectBtn) cancelSelectBtn.addEventListener('click', toggleMultiSelectMode);

    // --- Sidebar View Tabs Event Bindings ---
    if (tabAllTracksBtn) {
        tabAllTracksBtn.addEventListener('click', () => {
            currentViewMode = 'all';
            tabAllTracksBtn.classList.add('active');
            if (tabPlaylistsBtn) tabPlaylistsBtn.classList.remove('active');
            renderSidebarContent();
        });
    }

    if (tabPlaylistsBtn) {
        tabPlaylistsBtn.addEventListener('click', () => {
            currentViewMode = 'playlists';
            tabPlaylistsBtn.classList.add('active');
            if (tabAllTracksBtn) tabAllTracksBtn.classList.remove('active');
            fetchServerPlaylists();
            renderSidebarContent();
        });
    }

    if (createPlaylistBtn) {
        createPlaylistBtn.addEventListener('click', () => {
            if (selectedFilenames.size > 0) {
                openSaveToPlaylistModal();
            } else {
                if (!isMultiSelectActive) {
                    toggleMultiSelectMode();
                }
                logStatus("SELECCIÓN MÚLTIPLE: Marca las casillas de las canciones deseada(s) y haz clic en '+ Guardar'");
            }
        });
    }

    if (saveSelectedToPlaylistBtn) {
        saveSelectedToPlaylistBtn.addEventListener('click', () => {
            if (selectedFilenames.size === 0) {
                alert("Selecciona al menos una canción para agregar a una playlist.");
                return;
            }
            openSaveToPlaylistModal();
        });
    }

    // --- Save to Playlist Modal Engine ---
    function openSaveToPlaylistModal() {
        if (selectedFilenames.size === 0) {
            alert("No has seleccionado ninguna canción. Marca las casillas de las canciones que deseas agregar primero.");
            return;
        }

        if (playlistModalOverlay) playlistModalOverlay.classList.add('active');
        if (modalSelectedSongsCount) modalSelectedSongsCount.textContent = selectedFilenames.size;

        if (modalSongPreview) {
            const selectedTracks = playlist.filter(t => selectedFilenames.has(t.filename));
            modalSongPreview.innerHTML = selectedTracks.map(t => `<div class="preview-song-row">🎵 ${escapeHtml(t.title)} — ${escapeHtml(t.artist)}</div>`).join('');
        }

        if (existingPlaylistsList) {
            if (serverPlaylists.length === 0) {
                existingPlaylistsList.innerHTML = '<div style="color:var(--spotify-subtext); font-size:0.8rem;">No hay playlists creadas aún. Asigna un nombre abajo para crear la primera.</div>';
            } else {
                existingPlaylistsList.innerHTML = serverPlaylists.map(pl => `
                    <div class="select-playlist-option" data-pl-id="${pl.id}">
                        <span class="pl-name">📁 ${escapeHtml(pl.name)}</span>
                        <span class="pl-count">${pl.tracks ? pl.tracks.length : 0} canciones</span>
                    </div>
                `).join('');

                existingPlaylistsList.querySelectorAll('.select-playlist-option').forEach(opt => {
                    opt.addEventListener('click', () => {
                        const plId = opt.dataset.plId;
                        addTracksToExistingPlaylist(plId);
                    });
                });
            }
        }
    }

    if (closePlaylistModalBtn) {
        closePlaylistModalBtn.addEventListener('click', () => {
            if (playlistModalOverlay) playlistModalOverlay.classList.remove('active');
        });
    }

    if (saveNewPlaylistBtn && newPlaylistNameInput) {
        saveNewPlaylistBtn.addEventListener('click', () => {
            const name = newPlaylistNameInput.value.trim();
            if (!name) {
                alert("Por favor ingresa un nombre para la nueva playlist.");
                return;
            }
            if (selectedFilenames.size === 0) {
                alert("Por favor selecciona al menos 1 canción.");
                return;
            }
            createServerPlaylist(name, Array.from(selectedFilenames));
        });
    }

    function createServerPlaylist(name, trackFilenames) {
        fetch('api/playlists.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'create',
                name: name,
                tracks: trackFilenames
            })
        })
        .then(res => res.json())
        .then(res => {
            if (res.status === 'success') {
                serverPlaylists = res.playlists;
                logStatus(`PLAYLIST CREADA: "${name}" con ${trackFilenames.length} canción(es).`);
                if (newPlaylistNameInput) newPlaylistNameInput.value = '';
                if (playlistModalOverlay) playlistModalOverlay.classList.remove('active');
                
                selectedFilenames.clear();
                if (isMultiSelectActive) toggleMultiSelectMode();

                // Switch to Mis Playlists view
                currentViewMode = 'playlists';
                if (tabPlaylistsBtn) {
                    tabPlaylistsBtn.classList.add('active');
                    if (tabAllTracksBtn) tabAllTracksBtn.classList.remove('active');
                }
                renderSidebarContent();
            } else {
                alert("Error creando playlist: " + res.message);
            }
        })
        .catch(err => console.error("Error al crear playlist:", err));
    }

    function addTracksToExistingPlaylist(playlistId) {
        const tracksArray = Array.from(selectedFilenames);
        fetch('api/playlists.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'add_tracks',
                playlist_id: playlistId,
                tracks: tracksArray
            })
        })
        .then(res => res.json())
        .then(res => {
            if (res.status === 'success') {
                serverPlaylists = res.playlists;
                logStatus(`PLAYLIST ACTUALIZADA: Canciones añadidas correctamente.`);
                if (playlistModalOverlay) playlistModalOverlay.classList.remove('active');
                
                selectedFilenames.clear();
                if (isMultiSelectActive) toggleMultiSelectMode();

                if (activePlaylistFilter && activePlaylistFilter.id === playlistId) {
                    activePlaylistFilter = serverPlaylists.find(p => p.id === playlistId) || null;
                }

                currentViewMode = 'playlists';
                if (tabPlaylistsBtn) {
                    tabPlaylistsBtn.classList.add('active');
                    if (tabAllTracksBtn) tabAllTracksBtn.classList.remove('active');
                }
                renderSidebarContent();
            } else {
                alert("Error al actualizar playlist: " + res.message);
            }
        })
        .catch(err => console.error("Error al agregar a playlist:", err));
    }

    function removeTrackFromServerPlaylist(playlistId, filename) {
        fetch('api/playlists.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'remove_track',
                playlist_id: playlistId,
                filename: filename
            })
        })
        .then(res => res.json())
        .then(res => {
            if (res.status === 'success') {
                serverPlaylists = res.playlists;
                logStatus(`CANCIÓN REMOVIDA DE LA PLAYLIST.`);
                if (activePlaylistFilter && activePlaylistFilter.id === playlistId) {
                    activePlaylistFilter = serverPlaylists.find(p => p.id === playlistId) || null;
                }
                renderSidebarContent();
            } else {
                alert("Error al quitar canción: " + res.message);
            }
        })
        .catch(err => console.error("Error al quitar canción:", err));
    }

    function deleteServerPlaylist(playlistId, playlistName) {
        if (!confirm(`¿Seguro que deseas eliminar la playlist "${playlistName}"?`)) return;

        fetch('api/playlists.php', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                action: 'delete',
                playlist_id: playlistId
            })
        })
        .then(res => res.json())
        .then(res => {
            if (res.status === 'success') {
                serverPlaylists = res.playlists;
                logStatus(`PLAYLIST ELIMINADA: "${playlistName}".`);
                if (activePlaylistFilter && activePlaylistFilter.id === playlistId) {
                    activePlaylistFilter = null;
                    if (activePlaylistBanner) activePlaylistBanner.style.display = 'none';
                }
                renderSidebarContent();
            } else {
                alert("Error al eliminar playlist: " + res.message);
            }
        })
        .catch(err => console.error("Error al eliminar playlist:", err));
    }

    // --- Load Track Into Audio Engine ---
    function loadTrack(index, autoPlay = true) {
        if (index < 0 || index >= playlist.length) return;

        currentIndex = index;
        const track = playlist[currentIndex];

        audio.src = track.url;
        audio.load();

        if (trackTitleEl) trackTitleEl.textContent = track.title;
        if (trackArtistEl) trackArtistEl.textContent = `${track.artist} — ${track.album}`;
        if (formatBadgeEl) formatBadgeEl.textContent = track.extension;
        if (sizeBadgeEl) sizeBadgeEl.textContent = track.size_formatted;

        // Fetch & Load Lyrics if present
        if (track.has_lyrics && track.lyrics_url) {
            if (lyricBadgeDot) lyricBadgeDot.style.display = 'inline-block';
            fetch(track.lyrics_url)
                .then(res => res.text())
                .then(text => {
                    currentLyrics = parseLyrics(text);
                    if (lyricTrackLabel) lyricTrackLabel.textContent = `${track.title} — ${track.artist}`;
                    renderLyrics();
                })
                .catch(err => {
                    console.warn("Error loading lyrics file:", err);
                    currentLyrics = [];
                    renderLyrics();
                });
        } else {
            if (lyricBadgeDot) lyricBadgeDot.style.display = 'none';
            currentLyrics = [];
            if (lyricTrackLabel) lyricTrackLabel.textContent = `${track.title} — ${track.artist}`;
            renderLyrics();
        }

        renderPlaylist(filterPlaylist(trackSearchInput ? trackSearchInput.value : ''));

        logStatus(`REPRODUCIENDO PISTA [${track.title}]`);

        if (autoPlay) {
            playAudio();
        } else {
            pauseAudio();
        }
    }

    // --- Play / Pause Controls ---
    function playAudio() {
        if (visualizer) visualizer.initAudioContext();

        audio.play().then(() => {
            isPlaying = true;
            updatePlayUI(true);
            logStatus(`REPRODUCIENDO: ${playlist[currentIndex].title}`);
        }).catch(err => {
            console.warn("Audio playback blocked:", err);
            isPlaying = false;
            updatePlayUI(false);
        });
    }

    function pauseAudio() {
        audio.pause();
        isPlaying = false;
        updatePlayUI(false);
        logStatus("PAUSA: Reproducción en espera.");
    }

    function togglePlay() {
        if (playlist.length === 0) return;
        if (isPlaying) {
            pauseAudio();
        } else {
            playAudio();
        }
    }

    function updatePlayUI(playing) {
        if (playing) {
            if (playPauseBtn) {
                playPauseBtn.classList.add('active');
                const playIcon = playPauseBtn.querySelector('.play-icon');
                const pauseIcon = playPauseBtn.querySelector('.pause-icon');
                if (playIcon) playIcon.style.display = 'none';
                if (pauseIcon) pauseIcon.style.display = 'block';
            }
            if (cornerPlayControl) {
                cornerPlayControl.classList.add('playing');
                const cornerPlayIcon = cornerPlayControl.querySelector('.play-icon');
                const cornerPauseIcon = cornerPlayControl.querySelector('.pause-icon');
                if (cornerPlayIcon) cornerPlayIcon.style.display = 'none';
                if (cornerPauseIcon) cornerPauseIcon.style.display = 'block';
            }
            if (cornerPlayStatus) cornerPlayStatus.textContent = 'REPRODUCIENDO';
        } else {
            if (playPauseBtn) {
                playPauseBtn.classList.remove('active');
                const playIcon = playPauseBtn.querySelector('.play-icon');
                const pauseIcon = playPauseBtn.querySelector('.pause-icon');
                if (playIcon) playIcon.style.display = 'block';
                if (pauseIcon) pauseIcon.style.display = 'none';
            }
            if (cornerPlayControl) {
                cornerPlayControl.classList.remove('playing');
                const cornerPlayIcon = cornerPlayControl.querySelector('.play-icon');
                const cornerPauseIcon = cornerPlayControl.querySelector('.pause-icon');
                if (cornerPlayIcon) cornerPlayIcon.style.display = 'block';
                if (cornerPauseIcon) cornerPauseIcon.style.display = 'none';
            }
            if (cornerPlayStatus) cornerPlayStatus.textContent = 'PAUSADO';
        }
    }

    // --- Navigation Controls (Next / Prev / Random / Loop) ---
    function nextTrack() {
        const queue = getActiveQueue();
        if (queue.length === 0) return;

        let currentQueueIdx = getCurrentQueueIndex();

        if (currentQueueIdx !== -1) {
            shuffleHistory.push(currentQueueIdx);
        }

        if (isShuffle) {
            playedIndices.add(currentQueueIdx);
            
            if (playedIndices.size >= queue.length) {
                playedIndices.clear();
            }

            let availableIndices = [];
            for (let i = 0; i < queue.length; i++) {
                if (!playedIndices.has(i) && i !== currentQueueIdx) {
                    availableIndices.push(i);
                }
            }

            if (availableIndices.length === 0) {
                availableIndices = queue.map((_, idx) => idx).filter(idx => idx !== currentQueueIdx);
            }

            const randIndex = availableIndices[Math.floor(Math.random() * availableIndices.length)];
            loadTrackInQueue(randIndex, true);
        } else {
            let nextIdx = currentQueueIdx + 1;
            if (nextIdx >= queue.length) {
                nextIdx = 0;
            }
            loadTrackInQueue(nextIdx, true);
        }
    }

    function prevTrack() {
        const queue = getActiveQueue();
        if (queue.length === 0) return;

        if (audio.currentTime > 3) {
            audio.currentTime = 0;
            return;
        }

        let currentQueueIdx = getCurrentQueueIndex();

        if (isShuffle && shuffleHistory.length > 0) {
            const previousIdx = shuffleHistory.pop();
            loadTrackInQueue(previousIdx, true);
        } else {
            let prevIdx = currentQueueIdx - 1;
            if (prevIdx < 0) {
                prevIdx = queue.length - 1;
            }
            loadTrackInQueue(prevIdx, true);
        }
    }

    function toggleShuffle() {
        isShuffle = !isShuffle;
        playedIndices.clear();
        shuffleHistory = [];
        
        if (isShuffle) {
            if (shuffleBtn) shuffleBtn.classList.add('active');
            logStatus("MODO ALEATORIO: Activado.");
        } else {
            if (shuffleBtn) shuffleBtn.classList.remove('active');
            logStatus("MODO SECUENCIAL: Activado.");
        }
        updateTelemetryMode();
    }

    function toggleLoop() {
        if (loopMode === 'off') {
            loopMode = 'all';
            if (loopBtn) {
                loopBtn.classList.add('active');
                loopBtn.title = "Repetir Todo";
            }
            logStatus("MODO BUCLE: Repetir todas las canciones.");
        } else if (loopMode === 'all') {
            loopMode = 'one';
            if (loopBtn) {
                loopBtn.classList.add('active');
                loopBtn.title = "Repetir Canción Actual";
            }
            logStatus("MODO BUCLE: Repetir canción actual.");
        } else {
            loopMode = 'off';
            if (loopBtn) {
                loopBtn.classList.remove('active');
                loopBtn.title = "Bucle Desactivado";
            }
            logStatus("MODO BUCLE: Desactivado.");
        }
        updateTelemetryMode();
    }

    function updateTelemetryMode() {
        if (!telemetryMode) return;
        let modes = [];
        if (isShuffle) modes.push("RANDOM");
        if (loopMode === 'all') modes.push("LOOP ALL");
        if (loopMode === 'one') modes.push("LOOP 1");
        if (modes.length === 0) modes.push("NORMAL");
        telemetryMode.textContent = modes.join(' | ');
    }

    // --- Audio End Listener ---
    if (audio) {
        audio.addEventListener('ended', () => {
            const queue = getActiveQueue();
            const currentQueueIdx = getCurrentQueueIndex();

            if (loopMode === 'one') {
                audio.currentTime = 0;
                playAudio();
            } else if (loopMode === 'all' || isShuffle || currentQueueIdx < queue.length - 1) {
                nextTrack();
            } else {
                pauseAudio();
                logStatus("SISTEMA: Fin de la playlist activa.");
            }
        });

        // --- Progress & Seeking ---
        audio.addEventListener('timeupdate', () => {
            if (!isNaN(audio.duration) && audio.duration > 0) {
                const pct = (audio.currentTime / audio.duration) * 100;
                if (progressBarFill) progressBarFill.style.width = `${pct}%`;
                if (currentTimeEl) currentTimeEl.textContent = formatTime(audio.currentTime);
                if (durationTimeEl) durationTimeEl.textContent = formatTime(audio.duration);
            }
            syncLyricWithTime(audio.currentTime);
        });
    }

    if (progressBarTrack) {
        progressBarTrack.addEventListener('click', (e) => {
            if (isNaN(audio.duration) || audio.duration === 0) return;
            const rect = progressBarTrack.getBoundingClientRect();
            const clickX = e.clientX - rect.left;
            const width = rect.width;
            const newTime = (clickX / width) * audio.duration;
            audio.currentTime = newTime;
        });
    }

    // --- Volume Controls ---
    if (volumeSlider) {
        volumeSlider.addEventListener('input', (e) => {
            const val = parseFloat(e.target.value);
            audio.volume = val;
            if (telemetryVolume) telemetryVolume.textContent = `${Math.round(val * 100)}%`;
            if (volumeBtn) volumeBtn.style.opacity = val === 0 ? '0.5' : '1';
        });
    }

    if (volumeBtn) {
        volumeBtn.addEventListener('click', () => {
            if (audio.volume > 0) {
                audio.dataset.prevVol = audio.volume;
                audio.volume = 0;
                if (volumeSlider) volumeSlider.value = 0;
                if (telemetryVolume) telemetryVolume.textContent = '0%';
                volumeBtn.style.opacity = '0.5';
            } else {
                const restored = parseFloat(audio.dataset.prevVol || 1);
                audio.volume = restored;
                if (volumeSlider) volumeSlider.value = restored;
                if (telemetryVolume) telemetryVolume.textContent = `${Math.round(restored * 100)}%`;
                volumeBtn.style.opacity = '1';
            }
        });
    }

    // --- Live Search ---
    function filterPlaylist(query) {
        const q = query.toLowerCase().trim();
        return playlist.filter(track => 
            track.title.toLowerCase().includes(q) || 
            track.artist.toLowerCase().includes(q)
        );
    }

    // --- Live Search ---
    if (trackSearchInput) {
        trackSearchInput.addEventListener('input', () => {
            renderSidebarContent();
        });
    }

    // --- Audio Files Upload Engine (Modal & Dropzone) ---
    if (openUploadModalBtn) {
        openUploadModalBtn.addEventListener('click', () => {
            if (uploadModalOverlay) uploadModalOverlay.classList.add('active');
        });
    }

    if (closeUploadModalBtn) {
        closeUploadModalBtn.addEventListener('click', () => {
            if (uploadModalOverlay) uploadModalOverlay.classList.remove('active');
        });
    }

    if (selectFilesBtn && localAudioFileInput) {
        selectFilesBtn.addEventListener('click', () => {
            localAudioFileInput.click();
        });
    }

    if (localAudioFileInput) {
        localAudioFileInput.addEventListener('change', (e) => {
            if (e.target.files && e.target.files.length > 0) {
                uploadBatchAudioFiles(e.target.files);
            }
        });
    }

    if (uploadDropZone) {
        uploadDropZone.addEventListener('click', (e) => {
            if (e.target !== selectFilesBtn && !selectFilesBtn.contains(e.target)) {
                if (localAudioFileInput) localAudioFileInput.click();
            }
        });

        ['dragenter', 'dragover'].forEach(evt => {
            uploadDropZone.addEventListener(evt, (e) => {
                e.preventDefault();
                uploadDropZone.classList.add('drag-over');
            });
        });

        ['dragleave', 'drop'].forEach(evt => {
            uploadDropZone.addEventListener(evt, (e) => {
                e.preventDefault();
                uploadDropZone.classList.remove('drag-over');
            });
        });

        uploadDropZone.addEventListener('drop', (e) => {
            const files = e.dataTransfer.files;
            if (files && files.length > 0) {
                uploadBatchAudioFiles(files);
            }
        });
    }

    function uploadBatchAudioFiles(files) {
        if (!files || files.length === 0) return;
        
        logStatus(`SUBIENDO ${files.length} ARCHIVO(S) DE AUDIO...`);
        if (uploadProgressBox) uploadProgressBox.style.display = 'block';
        if (uploadProgressFill) uploadProgressFill.style.width = '0%';
        if (uploadProgressPct) uploadProgressPct.textContent = '0%';
        if (uploadItemCounterBadge) uploadItemCounterBadge.textContent = `0/${files.length}`;
        if (uploadProgressMsg) uploadProgressMsg.textContent = 'Enviando archivos al servidor...';

        if (uploadFileList) {
            uploadFileList.innerHTML = Array.from(files).map(f => `
                <div class="upload-file-item">
                    <span class="file-name">${escapeHtml(f.name)}</span>
                    <span class="file-status" style="color:var(--spotify-subtext)">En cola...</span>
                </div>
            `).join('');
        }

        const formData = new FormData();
        for (let i = 0; i < files.length; i++) {
            formData.append('audio_files[]', files[i]);
        }

        const xhr = new XMLHttpRequest();
        xhr.open('POST', 'api/upload.php', true);

        xhr.upload.onprogress = (e) => {
            if (e.lengthComputable) {
                const pct = Math.round((e.loaded / e.total) * 100);
                if (uploadProgressFill) uploadProgressFill.style.width = `${pct}%`;
                if (uploadProgressPct) uploadProgressPct.textContent = `${pct}%`;
            }
        };

        xhr.onload = () => {
            if (xhr.status === 200) {
                try {
                    const res = JSON.parse(xhr.responseText);
                    if (res.status === 'success') {
                        if (uploadProgressMsg) uploadProgressMsg.textContent = res.message;
                        if (uploadItemCounterBadge) uploadItemCounterBadge.textContent = `${res.uploaded ? res.uploaded.length : files.length}/${files.length}`;
                        
                        if (uploadFileList && res.uploaded) {
                            uploadFileList.innerHTML = res.uploaded.map(item => `
                                <div class="upload-file-item">
                                    <span class="file-name">${escapeHtml(item.original_name)}</span>
                                    <span class="file-status success">✓ Subido</span>
                                </div>
                            `).join('');
                        }

                        logStatus(`SUBIDA EXITOSA: ${res.message}`);
                        fetchPlaylist(true);

                        setTimeout(() => {
                            if (uploadModalOverlay) uploadModalOverlay.classList.remove('active');
                            if (uploadProgressBox) uploadProgressBox.style.display = 'none';
                        }, 2500);
                    } else {
                        if (uploadProgressMsg) uploadProgressMsg.textContent = res.message || "Error en subida";
                        logStatus(`ERROR SUBIDA: ${res.message}`);
                    }
                } catch (e) {
                    console.error("Upload JSON parse error:", e);
                    logStatus("ERROR: Respuesta inválida del servidor.");
                }
            } else {
                logStatus("ERROR: Fallo al subir archivos.");
            }
        };

        xhr.onerror = () => {
            logStatus("ERROR DE RED: No se pudo completar la subida.");
        };

        xhr.send(formData);
    }

    // --- Helpers ---
    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = Math.floor(seconds % 60);
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    function logStatus(msg) {
        if (statusLogEl) statusLogEl.textContent = msg;
    }

    function escapeHtml(str) {
        return str.replace(/[&<>"']/g, function(m) {
            return {
                '&': '&amp;',
                '<': '&lt;',
                '>': '&gt;',
                '"': '&quot;',
                "'": '&#039;'
            }[m];
        });
    }

    // --- Event Listeners Bindings ---
    if (playPauseBtn) playPauseBtn.addEventListener('click', togglePlay);
    if (cornerPlayControl) cornerPlayControl.addEventListener('click', togglePlay);
    if (nextBtn) nextBtn.addEventListener('click', nextTrack);
    if (prevBtn) prevBtn.addEventListener('click', prevTrack);
    if (shuffleBtn) shuffleBtn.addEventListener('click', toggleShuffle);
    if (loopBtn) loopBtn.addEventListener('click', toggleLoop);

    document.addEventListener('keydown', (e) => {
        if (document.activeElement.tagName === 'INPUT') return;
        if (e.code === 'Space') {
            e.preventDefault();
            togglePlay();
        } else if (e.code === 'ArrowRight') {
            nextTrack();
        } else if (e.code === 'ArrowLeft') {
            prevTrack();
        }
    });

    fetchPlaylist();

    // Resume polling on startup if a background download is active
    fetch('api/download_youtube.php?action=status')
        .then(res => res.json())
        .then(data => {
            if (data && ['starting', 'downloading', 'completed_item'].includes(data.status)) {
                if (progressPollInterval) clearInterval(progressPollInterval);
                progressPollInterval = setInterval(pollDownloadProgress, 500);
                updateDownloadProgressUI(data);
            }
        })
        .catch(() => {});
});
