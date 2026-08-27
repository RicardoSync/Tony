<?php
// Ensure this script is executed via CLI
if (php_sapi_name() !== 'cli') {
    http_response_code(403);
    echo "Solo ejecutable via CLI.\n";
    exit(1);
}

// Unlimited execution time & persistent process
set_time_limit(0);
ignore_user_abort(true);

$url = $argv[1] ?? '';
$jobId = $argv[2] ?? 'default';
if (empty($url)) {
    exit(1);
}

$musicDir = __DIR__ . '/../music';
$binDir = __DIR__ . '/../bin';
$ytdlpBin = $binDir . '/yt-dlp';
$safeJobId = preg_replace('/[^a-zA-Z0-9_-]/', '', $jobId);
$statusFile = $musicDir . '/.job_' . $safeJobId . '.json';

if (!is_dir($musicDir)) {
    mkdir($musicDir, 0755, true);
}

function writeStatus($statusFile, $data) {
    $data['timestamp'] = microtime(true);
    file_put_contents($statusFile, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
}

// Initial state
$state = [
    'status' => 'downloading',
    'job_id' => $jobId,
    'pid' => getmypid(),
    'url' => $url,
    'is_playlist' => false,
    'playlist_title' => 'Colección YouTube',
    'current_item' => 1,
    'total_items' => 1,
    'completed_count' => 0,
    'last_completed_track' => '',
    'current_track_title' => 'Iniciando análisis de enlace...',
    'item_progress' => 0,
    'overall_progress' => 5,
    'speed' => '0 B/s',
    'eta' => '--:--',
    'message' => 'Analizando enlace y preparando descargas en segundo plano...'
];

writeStatus($statusFile, $state);

$outputTemplate = $musicDir . '/%(title)s.%(ext)s';
// --playlist-end 50 limits mix downloads to 50 tracks max to preserve storage
// --ignore-errors continues downloading remaining tracks if one track fails or subtitles rate-limit
$cmd = sprintf(
    '%s --ffmpeg-location %s -x --audio-format mp3 --audio-quality 0 --playlist-end 50 --ignore-errors --no-abort-on-error --write-subs --write-auto-subs --sub-langs "es,en" --convert-subs lrc --skip-unavailable-fragments --no-check-certificates --newline -o %s %s 2>&1',
    escapeshellarg($ytdlpBin),
    escapeshellarg($binDir),
    escapeshellarg($outputTemplate),
    escapeshellarg($url)
);

$descriptorspec = [
    0 => ["pipe", "r"],
    1 => ["pipe", "w"],
    2 => ["pipe", "w"]
];

$process = proc_open($cmd, $descriptorspec, $pipes);
$fullOutput = [];

if (!is_resource($process)) {
    $state['status'] = 'error';
    $state['message'] = 'No se pudo iniciar el proceso ejecutable de yt-dlp.';
    writeStatus($statusFile, $state);
    exit(1);
}

fclose($pipes[0]);

$currentItem = 1;
$totalItems = 1;
$completedCount = 0;
$currentTrackTitle = 'Obteniendo metadatos...';
$playlistTitle = 'Playlist YouTube';
$isPlaylist = false;
$itemPct = 0;
$lastCompletedTrack = '';

while (!feof($pipes[1])) {
    $line = fgets($pipes[1]);
    if ($line === false) continue;

    $line = trim($line);
    if (empty($line)) continue;

    $fullOutput[] = $line;

    // Detect Playlist Title
    if (preg_match('/\[download\] Downloading playlist:\s*(.+)/i', $line, $m)) {
        $playlistTitle = trim($m[1]);
        $isPlaylist = true;
        $state['is_playlist'] = true;
        $state['playlist_title'] = $playlistTitle;
        writeStatus($statusFile, $state);
    }

    // Detect Total Items in Playlist
    if (preg_match('/Downloading\s+(\d+)\s+items/i', $line, $m)) {
        $totalItems = max(1, intval($m[1]));
        $isPlaylist = true;
        $state['is_playlist'] = true;
        $state['total_items'] = $totalItems;
        writeStatus($statusFile, $state);
    }

    // Detect Current Item number: [download] Downloading item 2 of 15
    if (preg_match('/\[download\] Downloading item\s+(\d+)\s+of\s+(\d+)/i', $line, $m)) {
        $currentItem = intval($m[1]);
        $totalItems = intval($m[2]);
        $isPlaylist = true;
        $itemPct = 0;
        $state['is_playlist'] = true;
        $state['current_item'] = $currentItem;
        $state['total_items'] = $totalItems;
        writeStatus($statusFile, $state);
    }

    // Detect track destination filename
    if (preg_match('/\[download\] Destination:\s*(.+)/i', $line, $m)) {
        $path = trim($m[1]);
        $filename = pathinfo($path, PATHINFO_FILENAME);
        $currentTrackTitle = $filename;
        $state['current_track_title'] = $currentTrackTitle;
        $state['message'] = sprintf('Descargando pista %d de %d: "%s"', $currentItem, $totalItems, $currentTrackTitle);
        writeStatus($statusFile, $state);
    }

    // Parse progress line: [download]  45.2% of  10.50MiB at  2.34MiB/s ETA 00:03
    if (preg_match('/\[download\]\s+([\d\.]+)%\s+of\s+([^\s]+)\s+at\s+([^\s]+)\s+ETA\s+([^\s]+)/i', $line, $m)) {
        $itemPct = floatval($m[1]);
        $size = $m[2];
        $speed = $m[3];
        $eta = $m[4];

        // Compute overall progress percentage
        $overallProgress = round(((($currentItem - 1) * 100) + $itemPct) / $totalItems, 1);
        $overallProgress = min(99.9, max(5, $overallProgress));

        $state['status'] = 'downloading';
        $state['current_item'] = $currentItem;
        $state['total_items'] = $totalItems;
        $state['item_progress'] = $itemPct;
        $state['overall_progress'] = $overallProgress;
        $state['speed'] = $speed;
        $state['eta'] = $eta;
        $state['message'] = sprintf('[%d/%d] Descargando: %.1f%% de "%s" (%s)', $currentItem, $totalItems, $itemPct, $currentTrackTitle, $speed);
        writeStatus($statusFile, $state);
    }

    // Detect Audio Extraction / Conversion finish event for a song
    if (preg_match('/\[ExtractAudio\] Destination:\s*(.+)/i', $line, $m) || 
        preg_match('/Deleting original file/i', $line) ||
        preg_match('/has already been downloaded/i', $line)) {
        if (preg_match('/\[ExtractAudio\] Destination:\s*(.+)/i', $line, $m)) {
            $finishedPath = trim($m[1]);
            $finishedTitle = pathinfo($finishedPath, PATHINFO_FILENAME);
            $lastCompletedTrack = $finishedTitle;
        } else {
            $lastCompletedTrack = $currentTrackTitle;
        }

        $completedCount++;
        $state['completed_count'] = $completedCount;
        $state['last_completed_track'] = $lastCompletedTrack;
        $state['status'] = 'completed_item';
        $state['item_progress'] = 100;
        
        $overallProgress = round(($completedCount * 100) / $totalItems, 1);
        $state['overall_progress'] = min(99.9, $overallProgress);
        $state['message'] = sprintf('¡Pista completada! (%d/%d): "%s"', $completedCount, $totalItems, $lastCompletedTrack);
        
        writeStatus($statusFile, $state);
    }
}

fclose($pipes[1]);
fclose($pipes[2]);
$returnCode = proc_close($process);

// Inspect logs to verify if audio was successfully extracted or downloaded
$hasExtractedAudio = false;
foreach ($fullOutput as $logLine) {
    if (preg_match('/\[ExtractAudio\] Destination:\s*(.+)/i', $logLine) ||
        preg_match('/has already been downloaded/i', $logLine) ||
        preg_match('/\[download\]\s+100%/i', $logLine)) {
        $hasExtractedAudio = true;
        break;
    }
}

// Consider job successful if return code is 0, or at least 1 track completed, or audio output was detected
if ($returnCode === 0 || $completedCount > 0 || $hasExtractedAudio) {
    $processedCount = max($completedCount, 1);
    $finalState = [
        'status' => 'success',
        'job_id' => $jobId,
        'url' => $url,
        'is_playlist' => $isPlaylist,
        'playlist_title' => $playlistTitle,
        'current_item' => $totalItems,
        'total_items' => $totalItems,
        'completed_count' => $processedCount,
        'last_completed_track' => $lastCompletedTrack ?: $currentTrackTitle,
        'current_track_title' => '¡Proceso finalizado!',
        'item_progress' => 100,
        'overall_progress' => 100,
        'speed' => 'COMPLETO',
        'eta' => '00:00',
        'message' => ($completedCount < $totalItems && $totalItems > 1) 
            ? sprintf('¡Descarga finalizada! Se procesaron %d de %d pistas (%d omitidas por restricción).', $processedCount, $totalItems, $totalItems - $processedCount)
            : sprintf('¡Descarga finalizada con éxito! %d pista(s) procesada(s).', $processedCount),
        'log' => implode("\n", array_slice($fullOutput, -6))
    ];
    writeStatus($statusFile, $finalState);
} else {
    $errorState = [
        'status' => 'error',
        'job_id' => $jobId,
        'url' => $url,
        'is_playlist' => $isPlaylist,
        'playlist_title' => $playlistTitle,
        'current_item' => $currentItem,
        'total_items' => $totalItems,
        'completed_count' => $completedCount,
        'last_completed_track' => $lastCompletedTrack,
        'current_track_title' => $currentTrackTitle,
        'item_progress' => 0,
        'overall_progress' => 0,
        'speed' => '0 B/s',
        'eta' => '--:--',
        'message' => 'Ocurrió un error al procesar la descarga.',
        'details' => implode("\n", array_slice($fullOutput, -8))
    ];
    writeStatus($statusFile, $errorState);
}
