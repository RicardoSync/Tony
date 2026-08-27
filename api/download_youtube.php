<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$musicDir = __DIR__ . '/../music';
$binDir = __DIR__ . '/../bin';
$ytdlpBin = $binDir . '/yt-dlp';
$workerScript = __DIR__ . '/download_worker.php';

function writeStatus($statusFile, $data) {
    $data['timestamp'] = microtime(true);
    file_put_contents($statusFile, json_encode($data, JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT));
}

function getAllJobs($musicDir) {
    $jobs = [];
    $files = glob($musicDir . '/.job_*.json');
    $now = microtime(true);

    if ($files) {
        foreach ($files as $file) {
            $content = @file_get_contents($file);
            if (!$content) continue;
            $data = @json_decode($content, true);
            if (!$data) continue;

            // Auto-clean stale jobs (> 30 mins old if completed/cancelled/error, or > 3 mins inactive if downloading)
            $ts = $data['timestamp'] ?? 0;
            $age = $now - $ts;
            $status = $data['status'] ?? '';

            if (($status === 'downloading' && $age > 180) || (in_array($status, ['success', 'error', 'cancelled']) && $age > 1800)) {
                if ($status === 'downloading') {
                    $data['status'] = 'error';
                    $data['message'] = 'Proceso detenido por inactividad.';
                    writeStatus($file, $data);
                } else {
                    @unlink($file);
                    continue;
                }
            }

            $jobs[] = $data;
        }
    }

    // Sort jobs by timestamp descending
    usort($jobs, function($a, $b) {
        return ($b['timestamp'] ?? 0) <=> ($a['timestamp'] ?? 0);
    });

    return $jobs;
}

// Support GET request for checking progress status via AJAX polling
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $action = $_GET['action'] ?? '';
    $jobId = $_GET['job_id'] ?? '';

    if ($action === 'status' || $action === 'status_all') {
        $jobs = getAllJobs($musicDir);
        $activeCount = 0;
        foreach ($jobs as $job) {
            if (in_array($job['status'] ?? '', ['starting', 'downloading', 'completed_item'])) {
                $activeCount++;
            }
        }
        echo json_encode([
            'status' => 'success',
            'jobs' => $jobs,
            'active_jobs_count' => $activeCount
        ]);
        exit;
    }

    if ($action === 'clear') {
        $files = glob($musicDir . '/.job_*.json');
        if ($files) {
            foreach ($files as $f) {
                $data = @json_decode(@file_get_contents($f), true);
                if ($data && in_array($data['status'] ?? '', ['success', 'error', 'cancelled'])) {
                    @unlink($f);
                }
            }
        }
        echo json_encode(['status' => 'success', 'message' => 'Historial de descargas limpiado.']);
        exit;
    }

    if ($action === 'cancel') {
        if ($jobId) {
            $safeJobId = preg_replace('/[^a-zA-Z0-9_-]/', '', $jobId);
            $statusFile = $musicDir . '/.job_' . $safeJobId . '.json';
            if (file_exists($statusFile)) {
                $data = json_decode(file_get_contents($statusFile), true);
                if ($data && isset($data['pid']) && $data['pid'] > 0) {
                    $pid = (int)$data['pid'];
                    exec("kill -9 $pid 2>&1");
                }
                $data['status'] = 'cancelled';
                $data['message'] = 'Descarga cancelada por el usuario.';
                writeStatus($statusFile, $data);
            }
        } else {
            // Cancel all active jobs
            $files = glob($musicDir . '/.job_*.json');
            if ($files) {
                foreach ($files as $f) {
                    $data = @json_decode(@file_get_contents($f), true);
                    if ($data && isset($data['pid']) && $data['pid'] > 0) {
                        $pid = (int)$data['pid'];
                        exec("kill -9 $pid 2>&1");
                    }
                    if ($data) {
                        $data['status'] = 'cancelled';
                        $data['message'] = 'Descargas canceladas por el usuario.';
                        writeStatus($f, $data);
                    }
                }
            }
            exec("pkill -9 -f download_worker.php 2>&1");
            exec("pkill -9 -f yt-dlp 2>&1");
        }
        echo json_encode(['status' => 'cancelled', 'message' => 'Descargas canceladas exitosamente.']);
        exit;
    }
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['status' => 'error', 'message' => 'Método no permitido. Utiliza POST.']);
    exit;
}

// Get input parameter
$inputData = json_decode(file_get_contents('php://input'), true);
$url = trim($inputData['youtube_url'] ?? $_POST['youtube_url'] ?? '');

if (empty($url)) {
    echo json_encode(['status' => 'error', 'message' => 'Proporciona un enlace válido de YouTube.']);
    exit;
}

// Validate YouTube URL
if (!preg_match('/(youtube\.com|youtu\.be)\//i', $url)) {
    echo json_encode(['status' => 'error', 'message' => 'La URL proporcionada no es un enlace válido de YouTube.']);
    exit;
}

if (!file_exists($ytdlpBin)) {
    echo json_encode(['status' => 'error', 'message' => 'El binario yt-dlp no está instalado en el servidor.']);
    exit;
}

// Ensure music directory exists & is writable
if (!is_dir($musicDir)) {
    mkdir($musicDir, 0755, true);
}

if (!is_writable($musicDir)) {
    echo json_encode([
        'status' => 'error', 
        'message' => 'La carpeta music/ no tiene permisos de escritura.'
    ]);
    exit;
}

// Generate unique Job ID for multi-threaded parallel downloading
$jobId = 'job_' . time() . '_' . substr(md5(uniqid()), 0, 5);
$statusFile = $musicDir . '/.job_' . $jobId . '.json';

// Launch background process asynchronously
$cmd = sprintf(
    'nohup php %s %s %s > /dev/null 2>&1 & echo $!',
    escapeshellarg($workerScript),
    escapeshellarg($url),
    escapeshellarg($jobId)
);

$pid = (int)trim(shell_exec($cmd));

// Initialize status file for new download job
$initialStatus = [
    'status' => 'starting',
    'job_id' => $jobId,
    'pid' => $pid,
    'url' => $url,
    'is_playlist' => false,
    'playlist_title' => 'Analizando enlace...',
    'current_item' => 1,
    'total_items' => 1,
    'completed_count' => 0,
    'last_completed_track' => '',
    'current_track_title' => 'Conectando con servidor de YouTube...',
    'item_progress' => 0,
    'overall_progress' => 5,
    'speed' => '0 B/s',
    'eta' => '--:--',
    'message' => 'Iniciando hilo de descarga en segundo plano...'
];

writeStatus($statusFile, $initialStatus);

echo json_encode([
    'status' => 'started',
    'job_id' => $jobId,
    'pid' => $pid,
    'message' => 'Descarga iniciada en segundo plano (hilo creado).',
    'url' => $url
]);



