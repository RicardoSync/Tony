<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0, user-scalable=no">
    <title>DOBLENET Music Studio — Spotify Web Player</title>
    <meta name="description" content="Reproductor de música HD estilo Spotify Web Player con visualizadores de audio en vivo, sincro de letras en tiempo real y descargas de YouTube.">
    <!-- BOOTSTRAP ICONS -->
    <link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">
    <link rel="stylesheet" href="css/jarvis.css">
    <link rel="icon" href="data:image/svg+xml,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 100 100%22><rect width=%22100%22 height=%22100%22 rx=%2225%22 fill=%22%231db954%22/><path d=%22M50 20v40c-2.5-1.5-5.5-2.5-9-2.5-10 0-18 8-18 18s8 18 18 18 18-8 18-18V36h18V20H50z%22 fill=%22%23ffffff%22/></svg>">
</head>
<body class="spotify-theme">

    <!-- AUDIO ENGINE -->
    <audio id="jarvisAudio" preload="auto" crossorigin="anonymous"></audio>

    <!-- SPOTIFY FULLSCREEN CONTAINER (NO PAGE SCROLL) -->
    <div class="spotify-app">

        <!-- TOP BAR (SEARCH, DOWNLOAD YOUTUBE & VISUALIZER MODE SELECTOR) -->
        <header class="spotify-topbar">
            <div class="topbar-brand">
                <div class="spotify-logo-icon">
                    <i class="bi bi-spotify" style="font-size: 26px; color: var(--spotify-green);"></i>
                </div>
                <div class="brand-text">
                    <span class="brand-name">DOBLENET</span>
                    <span class="brand-badge">STUDIO</span>
                </div>
            </div>

            <!-- CENTER SEARCH BAR -->
            <div class="topbar-search">
                <div class="spotify-search-box">
                    <i class="bi bi-search search-icon"></i>
                    <input type="text" class="spotify-search-input" id="trackSearchInput" placeholder="¿Qué quieres escuchar hoy? (Buscar canción o artista...)">
                </div>
            </div>

            <!-- RIGHT CONTROLS: LOCAL UPLOAD + YT DOWNLOAD + VISUALIZER MODE -->
            <div class="topbar-right">
                <button class="yt-download-pill upload-pill" id="openUploadModalBtn" title="Subir canciones localmente (.mp3, .wav, etc.)">
                    <i class="bi bi-cloud-arrow-up-fill" style="color: var(--spotify-green); font-size: 18px;"></i>
                    <span>Subir Música</span>
                </button>

                <button class="yt-download-pill" id="openYtModalBtn" title="Descargar canciones de YouTube">
                    <i class="bi bi-youtube" style="color: #ef4444; font-size: 18px;"></i>
                    <span>Descargar YouTube</span>
                </button>

                <div class="vis-select-wrapper">
                    <select id="visModeSelect" class="vis-mode-select" aria-label="Seleccionar modo de visualizador">
                        <option value="arc_reactor">ARC REACTOR HD</option>
                        <option value="spectrum">ESPECTRO MATERIAL BARS</option>
                        <option value="cyber_wave">ONDA OSCILOSCOPIO BLUE</option>
                        <option value="orbital">NEBULOSA 3D CYAN</option>
                        <option value="ascii_synth">MATRIZ DIGITAL WATERFALL</option>
                        <option value="retro_tunnel">HIPERESPACIO MATERIAL</option>
                        <option value="circular_vu">RADIAL VU METER</option>
                        <option value="cube_matrix_3d">CUBOS WIREFRAME 3D</option>
                        <option value="supernova_core_3d">SUPERNOVA 3D PLASMA</option>
                        <option value="vortex_tunnel_3d">VÓRTICE CIBERNÉTICO 3D</option>
                        <option value="synthwave_grid_3d">REJILLA SYNTHWAVE 3D</option>
                        <option value="singularity_hole_3d">SINGULARIDAD AGUJERO NEGRO 3D</option>
                    </select>
                </div>

                <button id="toggleLyricBtn" class="lyric-toggle-btn" title="Alternar Vista de Letras">
                    <i class="bi bi-music-note-beamed"></i>
                    <span>LETRA</span>
                    <span class="lyric-badge-dot" id="lyricBadgeDot"></span>
                </button>
            </div>
        </header>

        <!-- MAIN BODY VIEWPORT (SIDEBAR + STAGE) -->
        <div class="spotify-body">

            <!-- LEFT SIDEBAR: LIBRARY & PLAYLIST -->
            <aside class="spotify-sidebar">
                <div class="sidebar-header">
                    <div class="sidebar-title">
                        <i class="bi bi-collection-play-fill" style="font-size: 20px;"></i>
                        <span id="sidebarTitleText">Tu Biblioteca</span>
                    </div>
                    <div class="sidebar-actions">
                        <button class="icon-action-btn" id="toggleMultiSelectBtn" title="Modo Selección Múltiple">
                            <i class="bi bi-check2-square" style="font-size: 18px;"></i>
                        </button>
                        <button class="icon-action-btn" id="createPlaylistBtn" title="Crear Nueva Playlist">
                            <i class="bi bi-plus-lg" style="font-size: 18px;"></i>
                        </button>
                        <button class="icon-action-btn" id="refreshPlaylistBtn" title="Recargar Biblioteca por AJAX">
                            <i class="bi bi-arrow-clockwise" style="font-size: 18px;"></i>
                        </button>
                        <span class="sidebar-badge-count" id="totalTracksBadge">0 Pistas</span>
                    </div>
                </div>

                <!-- SIDEBAR VIEW NAVIGATION TABS -->
                <div class="sidebar-nav-tabs">
                    <button class="nav-tab-btn active" id="tabAllTracksBtn">
                        <i class="bi bi-music-note-list"></i>
                        <span>Todas</span>
                    </button>
                    <button class="nav-tab-btn" id="tabPlaylistsBtn">
                        <i class="bi bi-music-note-beamed"></i>
                        <span>Mis Playlists</span>
                    </button>
                </div>

                <!-- CURRENT PLAYLIST BANNER HEADER (Hidden by default) -->
                <div class="active-playlist-banner" id="activePlaylistBanner" style="display: none;">
                    <div class="banner-info">
                        <i class="bi bi-disc-fill text-green"></i>
                        <span class="banner-title" id="activePlaylistTitle">Nombre Playlist</span>
                    </div>
                    <div class="banner-controls" style="display: flex; gap: 8px; align-items: center;">
                        <button class="banner-play-btn" id="playActivePlaylistBtn" title="Reproducir esta playlist" style="background: var(--spotify-green); border: none; color: #000; font-weight: 700; padding: 4px 10px; border-radius: 12px; font-size: 0.75rem; cursor: pointer; display: flex; align-items: center; gap: 4px; transition: transform 0.2s;">
                            <i class="bi bi-play-fill" style="font-size: 1rem;"></i> Reproducir
                        </button>
                        <button class="banner-close-btn" id="clearPlaylistFilterBtn" title="Volver a todas las canciones">
                            <i class="bi bi-x-lg"></i>
                        </button>
                    </div>
                </div>

                <!-- PLAYLIST ITEMS SCROLLABLE CONTAINER -->
                <div class="spotify-playlist-container" id="playlistContainer">
                    <!-- Dynamic AJAX track items or Playlists render here -->
                </div>

                <!-- FLOATING MULTI-SELECT ACTION BAR -->
                <div class="multi-select-bar" id="multiSelectBar" style="display: none;">
                    <div class="select-count-info">
                        <span class="select-badge" id="selectedCountBadge">0</span>
                        <span>seleccionadas</span>
                    </div>
                    <div class="select-actions">
                        <button class="select-btn primary" id="saveSelectedToPlaylistBtn" title="Guardar seleccionadas en una Playlist">
                            <i class="bi bi-bookmark-plus-fill"></i> Guardar
                        </button>
                        <button class="select-btn secondary" id="cancelSelectBtn" title="Cancelar selección">
                            <i class="bi bi-x-circle"></i>
                        </button>
                    </div>
                </div>
            </aside>

            <!-- CENTER MAIN STAGE (AUDIO VISUALIZER & SYNCHRONIZED LYRICS) -->
            <main class="spotify-main-stage">
                
                <!-- CANVAS VISUALIZER CONTAINER -->
                <div class="giant-visualizer-stage" id="visualizerStage">
                    <canvas id="visualizerCanvas"></canvas>

                    <!-- CORNER TELEMETRY OVERLAYS -->
                    <div class="vis-corner-hud vis-corner-top-left">
                        <span id="visModeBadge">ARC REACTOR HD</span>
                    </div>
                    <div class="vis-corner-hud vis-corner-bottom-left">
                        <span id="telemetryMode">DOBLENET 60Hz</span>
                    </div>

                    <!-- LYRIC VIDEO OVERLAY & MODES -->
                    <div class="lyric-video-overlay" id="lyricVideoOverlay" style="display: none;">
                        <div class="lyric-top-bar">
                            <div class="lyric-status-group">
                                <i class="bi bi-mic-fill lyric-icon"></i>
                                <span class="lyric-track-label" id="lyricTrackLabel">LETRA SINCRONIZADA</span>
                                <span class="lyric-badge-status" id="lyricStatusBadge">SINCRONIZADO</span>
                            </div>
                            
                            <div class="lyric-mode-pills">
                                <button class="lyric-pill-btn active" data-lyric-mode="karaoke" title="Modo Karaoke Stage"><i class="bi bi-mic-fill"></i> KARAOKE</button>
                                <button class="lyric-pill-btn" data-lyric-mode="sheet" title="Transcripción Completa"><i class="bi bi-file-earmark-text-fill"></i> TRANSCRIPCIÓN</button>
                                <button class="lyric-pill-btn" data-lyric-mode="hud" title="Modo HUD Ciber-Visor"><i class="bi bi-display-fill"></i> HUD 3D</button>
                                <button class="lyric-pill-btn" data-lyric-mode="banner" title="Modo Banner Video"><i class="bi bi-aspect-ratio-fill"></i> BANNER</button>
                            </div>

                            <button class="lyric-close-btn" id="closeLyricBtn" title="Cerrar Vista Letra"><i class="bi bi-x-lg"></i></button>
                        </div>

                        <!-- LYRIC STAGE DISPLAY -->
                        <div class="lyric-container karaoke-mode" id="lyricContainer">
                            <div class="lyric-no-lyrics" id="lyricNoLyrics" style="display: none;">
                                <div class="no-lyrics-icon"><i class="bi bi-file-earmark-music"></i></div>
                                <div class="no-lyrics-title">Sin letra sincronizada disponible</div>
                                <div class="no-lyrics-sub">Esta canción aún no cuenta con subtítulos sincronizados.</div>
                            </div>
                            <div class="lyric-lines-wrapper" id="lyricLinesWrapper">
                                <!-- Dynamic LRC lines render here -->
                            </div>
                        </div>
                    </div>
                </div>

            </main>

        </div>

        <!-- BOTTOM FIXED SPOTIFY PLAYER BAR -->
        <footer class="spotify-playerbar">
            
            <!-- LEFT: NOW PLAYING INFO -->
            <div class="playerbar-left">
                <div class="album-art-placeholder">
                    <i class="bi bi-music-note" style="font-size: 26px; color: var(--spotify-green);"></i>
                </div>
                <div class="now-playing-meta">
                    <div class="track-title-text" id="trackTitle">CARGANDO CATÁLOGO...</div>
                    <div class="track-artist-text" id="trackArtist">DOBLENET Audio Core</div>
                </div>
                <div class="now-playing-badges">
                    <span class="player-badge" id="formatBadge">MP3</span>
                    <span class="player-badge gold" id="sizeBadge">0 MB</span>
                </div>
            </div>

            <!-- CENTER: CONTROLS & TIMELINE PROGRESS -->
            <div class="playerbar-center">
                <div class="playback-controls">
                    
                    <!-- SHUFFLE -->
                    <button class="control-btn" id="shuffleBtn" title="Modo Aleatorio (Shuffle)">
                        <i class="bi bi-shuffle" style="font-size: 18px;"></i>
                    </button>

                    <!-- PREVIOUS -->
                    <button class="control-btn" id="prevBtn" title="Anterior">
                        <i class="bi bi-skip-start-fill" style="font-size: 22px;"></i>
                    </button>

                    <!-- MAIN GREEN SPOTIFY PLAY / PAUSE BUTTON -->
                    <button class="spotify-play-btn" id="playPauseBtn" title="Reproducir / Pausar">
                        <i class="bi bi-play-fill play-icon" style="font-size: 24px; color: #000;"></i>
                        <i class="bi bi-pause-fill pause-icon" style="font-size: 24px; color: #000; display:none;"></i>
                    </button>

                    <!-- NEXT -->
                    <button class="control-btn" id="nextBtn" title="Siguiente">
                        <i class="bi bi-skip-end-fill" style="font-size: 22px;"></i>
                    </button>

                    <!-- LOOP -->
                    <button class="control-btn" id="loopBtn" title="Modo Bucle (Loop)">
                        <i class="bi bi-repeat" style="font-size: 18px;"></i>
                    </button>

                </div>

                <!-- PROGRESS TIMELINE BAR -->
                <div class="playback-timeline">
                    <span class="time-stamp" id="currentTime">00:00</span>
                    <div class="progress-bar-track" id="progressTrack">
                        <div class="progress-bar-fill" id="progressFill"></div>
                    </div>
                    <span class="time-stamp" id="durationTime">00:00</span>
                </div>
            </div>

            <!-- RIGHT: VOLUME & SYSTEM LOG -->
            <div class="playerbar-right">
                <div class="volume-widget">
                    <button class="volume-icon-btn" id="volumeBtn" title="Silenciar / Activar Sonido">
                        <i class="bi bi-volume-up-fill" style="font-size: 18px;"></i>
                    </button>
                    <input type="range" class="volume-slider" id="volumeSlider" min="0" max="1" step="0.01" value="1">
                    <span class="volume-pct-label" id="telemetryVolume">100%</span>
                </div>
                <div class="system-status-pill" id="statusLog" title="Registro de Estado">
                    CONECTADO
                </div>
            </div>

        </footer>

    </div>

    <!-- MATERIAL DIALOG MODAL: YOUTUBE EXTRACTOR & PROGRESS BAR -->
    <div class="terminal-modal-overlay" id="ytModalOverlay">
        <div class="terminal-modal-window">
            <div class="terminal-modal-header">
                <span><i class="bi bi-youtube" style="color: #ef4444; margin-right: 8px;"></i> DESCARGAR CANCIÓN O PLAYLIST DE YOUTUBE</span>
                <button class="terminal-close-btn" id="closeYtModalBtn"><i class="bi bi-x-lg"></i></button>
            </div>
            <div class="terminal-modal-body">
                <!-- YOUTUBE MODAL TABS -->
                <div class="modal-tabs-header">
                    <button class="modal-tab-btn active" id="ytTabSearchBtn">
                        <i class="bi bi-search"></i> Buscar Canción
                    </button>
                    <button class="modal-tab-btn" id="ytTabUrlBtn">
                        <i class="bi bi-link-45deg"></i> Enlace Directo / Playlist
                    </button>
                </div>

                <!-- TAB 1: SEARCH ENGINE -->
                <div class="modal-tab-content active" id="ytTabSearchContent">
                    <div class="terminal-banner">
                        Escribe el nombre de cualquier canción o artista para buscar en YouTube y descargar su audio directamente.
                    </div>
                    <div class="terminal-input-row">
                        <input type="text" class="terminal-input" id="ytSearchInput" placeholder="Ej: Daft Punk - One More Time, Bad Bunny...">
                        <button class="terminal-exec-btn" id="ytSearchExecBtn">
                            <i class="bi bi-search"></i> BUSCAR
                        </button>
                    </div>
                    <!-- SEARCH RESULTS GRID -->
                    <div class="yt-search-results-box" id="ytSearchResultsGrid" style="display: none;">
                        <!-- Results items render dynamically -->
                    </div>
                </div>

                <!-- TAB 2: DIRECT URL / PLAYLIST -->
                <div class="modal-tab-content" id="ytTabUrlContent" style="display: none;">
                    <div class="terminal-banner">
                        Pega el enlace directo de una canción o de una <strong>Playlist / Mix de YouTube</strong>. El sistema descargará todo en segundo plano.
                    </div>
                    <div class="terminal-input-row">
                        <input type="text" class="terminal-input" id="ytTerminalInput" placeholder="https://www.youtube.com/watch?v=...&list=...">
                        <button class="terminal-exec-btn" id="ytTerminalExecBtn">DESCARGAR</button>
                        <button class="terminal-cancel-btn" id="ytCancelBtn" style="display:none;">CANCELAR</button>
                    </div>
                </div>

                <!-- REAL-TIME DOWNLOAD PROGRESS BAR BOX -->
                <div class="download-progress-box" id="downloadProgressBox">
                    <div class="progress-header">
                        <div class="progress-title-group">
                            <span id="downloadProgressStatusTitle">PROCESANDO DESCARGA...</span>
                            <span class="playlist-counter-badge" id="downloadItemCounterBadge">Pista 1/1</span>
                        </div>
                        <span class="progress-pct-badge" id="downloadProgressPct">0%</span>
                    </div>
                    
                    <div class="md-progress-track" title="Progreso General de la Playlist">
                        <div class="md-progress-fill" id="downloadProgressFill"></div>
                    </div>

                    <!-- SONG SPECIFIC MINI PROGRESS -->
                    <div class="song-subprogress-row">
                        <span class="subprogress-label" id="currentTrackTitleDisplay">Canción actual...</span>
                        <span class="subprogress-pct" id="currentTrackPctDisplay">0%</span>
                    </div>
                    <div class="md-progress-track mini" title="Progreso de la Canción Actual">
                        <div class="md-progress-fill sub-fill" id="downloadSubProgressFill"></div>
                    </div>

                    <div class="progress-telemetry-meta">
                        <span id="downloadProgressMsg">Iniciando descarga en segundo plano...</span>
                        <div>
                            <span id="downloadSpeed">0 KB/s</span> • 
                            <span id="downloadEta">ETA --:--</span>
                        </div>
                    </div>
                </div>

                <div class="terminal-output-area" id="ytTerminalOutput">Esperando enlace de YouTube...</div>
            </div>
        </div>
    </div>

    <!-- MATERIAL DIALOG MODAL: AUDIO FILE UPLOADER -->
    <div class="terminal-modal-overlay" id="uploadModalOverlay">
        <div class="terminal-modal-window upload-window">
            <div class="terminal-modal-header">
                <span><i class="bi bi-cloud-arrow-up-fill" style="color: var(--spotify-green); margin-right: 8px;"></i> SUBIR CANCIONES A LA BIBLIOTECA (.MP3, .WAV, ETC.)</span>
                <button class="terminal-close-btn" id="closeUploadModalBtn"><i class="bi bi-x-lg"></i></button>
            </div>
            <div class="terminal-modal-body">
                <div class="upload-dropzone-box" id="uploadDropZone">
                    <i class="bi bi-file-earmark-music-fill upload-big-icon"></i>
                    <div class="upload-title">Arrastra y suelta tus archivos de audio aquí</div>
                    <div class="upload-sub">Soporta formatos <strong>.mp3, .wav, .flac, .ogg, .m4a, .aac, .lrc</strong></div>
                    <button class="upload-select-btn" id="selectFilesBtn">
                        <i class="bi bi-folder-fill"></i> Seleccionar Archivos Localmente
                    </button>
                    <input type="file" id="localAudioFileInput" multiple accept="audio/*,.mp3,.wav,.ogg,.flac,.m4a,.aac,.wma,.lrc,.vtt,.srt" style="display: none;">
                </div>

                <!-- UPLOAD BATCH PROGRESS -->
                <div class="download-progress-box" id="uploadProgressBox" style="display: none;">
                    <div class="progress-header">
                        <div class="progress-title-group">
                            <span id="uploadProgressStatusTitle">SUBIENDO ARCHIVOS...</span>
                            <span class="playlist-counter-badge" id="uploadItemCounterBadge">0/0</span>
                        </div>
                        <span class="progress-pct-badge" id="uploadProgressPct">0%</span>
                    </div>
                    
                    <div class="md-progress-track">
                        <div class="md-progress-fill" id="uploadProgressFill" style="width:0%;"></div>
                    </div>

                    <div class="progress-telemetry-meta" style="margin-top: 8px;">
                        <span id="uploadProgressMsg">Procesando envío al servidor...</span>
                    </div>
                </div>

                <div class="upload-file-list" id="uploadFileList">
                    <!-- Dynamic list of files being uploaded -->
                </div>
            </div>
        </div>
    </div>

    <!-- MATERIAL DIALOG MODAL: PLAYLIST MANAGEMENT / SAVE TO PLAYLIST -->
    <div class="terminal-modal-overlay" id="playlistModalOverlay">
        <div class="terminal-modal-window playlist-window">
            <div class="terminal-modal-header">
                <span><i class="bi bi-bookmark-plus-fill" style="color: var(--spotify-green); margin-right: 8px;"></i> GUARDAR CANCIONES EN PLAYLIST</span>
                <button class="terminal-close-btn" id="closePlaylistModalBtn"><i class="bi bi-x-lg"></i></button>
            </div>
            <div class="terminal-modal-body">
                <div class="playlist-modal-section">
                    <label class="modal-label">Canciones seleccionadas (<span id="modalSelectedSongsCount">0</span>)</label>
                    <div class="modal-song-preview" id="modalSongPreview">
                        <!-- List preview of selected tracks -->
                    </div>
                </div>

                <div class="playlist-modal-section">
                    <label class="modal-label">Guardar en una Playlist Existente:</label>
                    <div class="existing-playlists-list" id="existingPlaylistsList">
                        <!-- Render existing playlists to select -->
                    </div>
                </div>

                <div class="playlist-modal-section">
                    <label class="modal-label">O Crear Nueva Playlist:</label>
                    <div class="create-playlist-row">
                        <input type="text" class="terminal-input" id="newPlaylistNameInput" placeholder="Nombre de la nueva playlist (ej. Mis Favoritas 2026)">
                        <button class="terminal-exec-btn" id="saveNewPlaylistBtn">CREAR Y GUARDAR</button>
                    </div>
                </div>
            </div>
        </div>
    </div>

    <!-- PERSISTENT FLOATING BACKGROUND DOWNLOAD DOCK -->
    <div class="bg-download-dock" id="bgDownloadDock" style="display:none;">
        <div class="bg-dock-icon">
            <i class="bi bi-cloud-arrow-down-fill" style="font-size: 20px; color: var(--spotify-green);"></i>
            <span class="bg-dock-pulse"></span>
        </div>
        <div class="bg-dock-info">
            <div class="bg-dock-header">
                <span class="bg-dock-title" id="bgDockTitle">Descargando Playlist...</span>
                <span class="bg-dock-counter" id="bgDockCounter">1/1</span>
            </div>
            <div class="bg-dock-sub" id="bgDockSub">Analizando...</div>
            <div class="bg-dock-track">
                <div class="bg-dock-fill" id="bgDockFill" style="width:0%;"></div>
            </div>
        </div>
        <button class="bg-dock-expand-btn" id="bgDockExpandBtn" title="Ver detalles de descarga">
            <i class="bi bi-arrows-angle-expand"></i>
        </button>
        <button class="bg-dock-cancel-btn" id="bgDockCancelBtn" title="Cancelar descarga"><i class="bi bi-x-lg"></i></button>
    </div>

    <!-- SCRIPTS -->
    <script src="js/visualizer.js"></script>
    <script src="js/app.js"></script>
</body>
</html>
