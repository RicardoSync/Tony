<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$musicDir = __DIR__ . '/../music';
$allowedExtensions = ['mp3', 'wav', 'ogg', 'flac', 'm4a', 'aac', 'wma'];

if (!is_dir($musicDir)) {
    mkdir($musicDir, 0755, true);
}

$files = scandir($musicDir);
$tracks = [];
$trackId = 1;

foreach ($files as $file) {
    if ($file === '.' || $file === '..') {
        continue;
    }
    
    $filePath = $musicDir . '/' . $file;
    if (is_file($filePath)) {
        $ext = strtolower(pathinfo($file, PATHINFO_EXTENSION));
        if (in_array($ext, $allowedExtensions)) {
            $rawName = pathinfo($file, PATHINFO_FILENAME);
            
            // Clean up name or parse Artist - Title
            $title = $rawName;
            $artist = "DOBLENET Audio Studio";
            $album = "DOBLENET System Track";
            
            if (strpos($rawName, ' - ') !== false) {
                $parts = explode(' - ', $rawName, 2);
                $artist = trim($parts[0]);
                $title = trim($parts[1]);
            } else {
                // Formatting clean title
                $title = str_replace(['_', '-'], ' ', $rawName);
                $title = ucwords($title);
            }
            
            $fileSize = filesize($filePath);
            
            // Calculate approximate WAV duration if WAV format
            $duration = 0;
            if ($ext === 'wav' && $fileSize > 44) {
                $duration = round(($fileSize - 44) / 176400);
            }

            // Check for associated lyrics file (.lrc, .vtt, .srt)
            $lyricsFile = null;
            
            // Priority 1: Spanish subtitle files (.es.lrc, .es-419.lrc, .es-ES.lrc, etc.)
            $escapedName = addcslashes($rawName, '[]?*{}');
            $esCandidates = glob($musicDir . '/' . $escapedName . '*.es*.{lrc,vtt,srt}', GLOB_BRACE);
            if (!empty($esCandidates)) {
                $lyricsFile = basename($esCandidates[0]);
            }

            // Priority 2: Direct name match (SongTitle.lrc, SongTitle.vtt, SongTitle.srt)
            if (!$lyricsFile) {
                $lyricExtensions = ['lrc', 'vtt', 'srt'];
                foreach ($lyricExtensions as $lExt) {
                    if (file_exists($musicDir . '/' . $rawName . '.' . $lExt)) {
                        $lyricsFile = $rawName . '.' . $lExt;
                        break;
                    }
                }
            }

            // Priority 3: Fallback candidates, sorting Spanish ('es') over English ('en')
            if (!$lyricsFile) {
                $candidates = glob($musicDir . '/' . $escapedName . '*.{lrc,vtt,srt}', GLOB_BRACE);
                if (!empty($candidates)) {
                    usort($candidates, function($a, $b) {
                        $aEs = (strpos($a, '.es') !== false || stripos($a, 'spanish') !== false) ? 0 : 1;
                        $bEs = (strpos($b, '.es') !== false || stripos($b, 'spanish') !== false) ? 0 : 1;
                        return $aEs - $bEs;
                    });
                    $lyricsFile = basename($candidates[0]);
                }
            }

            $tracks[] = [
                'id' => 'trk_' . $trackId++,
                'filename' => $file,
                'title' => $title,
                'artist' => $artist,
                'album' => $album,
                'url' => 'music/' . rawurlencode($file),
                'size' => $fileSize,
                'size_formatted' => formatBytes($fileSize),
                'duration_est' => $duration,
                'extension' => strtoupper($ext),
                'has_lyrics' => ($lyricsFile !== null),
                'lyrics_url' => $lyricsFile ? 'music/' . rawurlencode($lyricsFile) : null,
                'lyrics_file' => $lyricsFile,
                'mtime' => filemtime($filePath)
            ];
        }
    }
}

function formatBytes($bytes, $precision = 2) {
    $units = array('B', 'KB', 'MB', 'GB', 'TB');
    $bytes = max($bytes, 0);
    $pow = floor(($bytes ? log($bytes) : 0) / log(1024));
    $pow = min($pow, count($units) - 1);
    $bytes /= pow(1024, $pow);
    return round($bytes, $precision) . ' ' . $units[$pow];
}

echo json_encode([
    'status' => 'success',
    'total' => count($tracks),
    'tracks' => $tracks,
    'timestamp' => date('c')
], JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
