<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$binDir = __DIR__ . '/../bin';
$ytdlpBin = $binDir . '/yt-dlp';

if (!file_exists($ytdlpBin)) {
    echo json_encode([
        'status' => 'error',
        'message' => 'El binario yt-dlp no se encuentra en el servidor.'
    ]);
    exit;
}

$query = trim($_GET['q'] ?? $_POST['q'] ?? '');

if (empty($query)) {
    echo json_encode([
        'status' => 'error',
        'message' => 'Ingresa un término de búsqueda para continuar.'
    ]);
    exit;
}

// Limit results count (default 8)
$limit = isset($_GET['limit']) ? min(max((int)$_GET['limit'], 1), 20) : 8;

// Construct ytsearch query
$searchArg = sprintf('ytsearch%d:%s', $limit, $query);

$cmd = sprintf(
    '%s --dump-single-json --flat-playlist %s 2>&1',
    escapeshellarg($ytdlpBin),
    escapeshellarg($searchArg)
);

$output = shell_exec($cmd);

if (!$output) {
    echo json_encode([
        'status' => 'error',
        'message' => 'No se obtuvo respuesta al realizar la búsqueda en YouTube.'
    ]);
    exit;
}

$data = json_decode($output, true);

if (!$data || !isset($data['entries']) || !is_array($data['entries'])) {
    echo json_encode([
        'status' => 'error',
        'message' => 'No se encontraron canciones para la búsqueda realizada.',
        'raw_output' => substr($output, 0, 500)
    ]);
    exit;
}

$results = [];

foreach ($data['entries'] as $entry) {
    if (!$entry || empty($entry['id'])) continue;

    $videoId = $entry['id'];
    $title = $entry['title'] ?? 'Sin título';
    $channel = $entry['channel'] ?? $entry['uploader'] ?? 'Desconocido';
    $durationSec = (int)($entry['duration'] ?? 0);
    $url = $entry['url'] ?? "https://www.youtube.com/watch?v={$videoId}";

    // Format duration mm:ss
    $mins = floor($durationSec / 60);
    $secs = $durationSec % 60;
    $durationFormatted = sprintf('%02d:%02d', $mins, $secs);

    // Thumbnail fallback
    $thumbnail = "https://i.ytimg.com/vi/{$videoId}/hqdefault.jpg";
    if (!empty($entry['thumbnails']) && is_array($entry['thumbnails'])) {
        $lastThumb = end($entry['thumbnails']);
        if (!empty($lastThumb['url'])) {
            $thumbnail = $lastThumb['url'];
        }
    }

    $results[] = [
        'id' => $videoId,
        'url' => $url,
        'title' => $title,
        'channel' => $channel,
        'duration' => $durationSec,
        'duration_formatted' => $durationFormatted,
        'thumbnail' => $thumbnail,
        'views' => isset($entry['view_count']) ? number_format((int)$entry['view_count']) : null
    ];
}

echo json_encode([
    'status' => 'success',
    'query' => $query,
    'count' => count($results),
    'results' => $results
], JSON_UNESCAPED_UNICODE | JSON_PRETTY_PRINT);
