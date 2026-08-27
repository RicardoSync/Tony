<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');

$musicDir = __DIR__ . '/../music';
$allowedExtensions = ['mp3', 'wav', 'ogg', 'flac', 'm4a', 'aac', 'wma', 'lrc', 'vtt', 'srt'];

if (!is_dir($musicDir)) {
    mkdir($musicDir, 0755, true);
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['status' => 'error', 'message' => 'Método no permitido']);
    exit;
}

// Normalise incoming files into a unified array
$filesToProcess = [];

if (isset($_FILES['audio_files'])) {
    $f = $_FILES['audio_files'];
    if (is_array($f['name'])) {
        for ($i = 0; $i < count($f['name']); $i++) {
            if ($f['error'][$i] === UPLOAD_ERR_OK) {
                $filesToProcess[] = [
                    'name' => $f['name'][$i],
                    'tmp_name' => $f['tmp_name'][$i],
                    'size' => $f['size'][$i]
                ];
            }
        }
    } else if ($f['error'] === UPLOAD_ERR_OK) {
        $filesToProcess[] = [
            'name' => $f['name'],
            'tmp_name' => $f['tmp_name'],
            'size' => $f['size']
        ];
    }
} elseif (isset($_FILES['audio_file'])) {
    $f = $_FILES['audio_file'];
    if (is_array($f['name'])) {
        for ($i = 0; $i < count($f['name']); $i++) {
            if ($f['error'][$i] === UPLOAD_ERR_OK) {
                $filesToProcess[] = [
                    'name' => $f['name'][$i],
                    'tmp_name' => $f['tmp_name'][$i],
                    'size' => $f['size'][$i]
                ];
            }
        }
    } else if ($f['error'] === UPLOAD_ERR_OK) {
        $filesToProcess[] = [
            'name' => $f['name'],
            'tmp_name' => $f['tmp_name'],
            'size' => $f['size']
        ];
    }
}

if (empty($filesToProcess)) {
    echo json_encode(['status' => 'error', 'message' => 'No se recibieron archivos válidos para subir.']);
    exit;
}

$uploaded = [];
$errors = [];

foreach ($filesToProcess as $file) {
    $fileName = basename($file['name']);
    $ext = strtolower(pathinfo($fileName, PATHINFO_EXTENSION));

    if (!in_array($ext, $allowedExtensions)) {
        $errors[] = "El archivo '{$fileName}' tiene un formato no soportado ({$ext}).";
        continue;
    }

    $rawBaseName = pathinfo($fileName, PATHINFO_FILENAME);
    $cleanName = preg_replace('/[^a-zA-Z0-9_\-\.\s]/', '_', $rawBaseName);
    $cleanName = trim(preg_replace('/\s+/', ' ', $cleanName));
    if (empty($cleanName)) {
        $cleanName = 'audio_' . time();
    }

    $targetPath = $musicDir . '/' . $cleanName . '.' . $ext;

    if (file_exists($targetPath)) {
        $targetPath = $musicDir . '/' . $cleanName . '_' . time() . '.' . $ext;
    }

    if (move_uploaded_file($file['tmp_name'], $targetPath)) {
        $uploaded[] = [
            'original_name' => $fileName,
            'saved_name' => basename($targetPath),
            'url' => 'music/' . rawurlencode(basename($targetPath)),
            'size' => $file['size']
        ];
    } else {
        $errors[] = "Error al mover el archivo '{$fileName}' a la carpeta music/.";
    }
}

if (count($uploaded) > 0) {
    echo json_encode([
        'status' => 'success',
        'message' => count($uploaded) . ' archivo(s) subido(s) correctamente a la biblioteca.',
        'uploaded' => $uploaded,
        'errors' => $errors
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
} else {
    echo json_encode([
        'status' => 'error',
        'message' => 'No se pudo subir ningún archivo.',
        'errors' => $errors
    ], JSON_UNESCAPED_UNICODE);
}
