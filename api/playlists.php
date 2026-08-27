<?php
header('Content-Type: application/json; charset=utf-8');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: GET, POST, OPTIONS');
header('Access-Control-Allow-Headers: Content-Type');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    exit(0);
}

$musicDir = __DIR__ . '/../music';
$playlistsFile = $musicDir . '/playlists.json';

if (!is_dir($musicDir)) {
    mkdir($musicDir, 0755, true);
}

// Function to read playlists from JSON file
function loadPlaylists($file) {
    if (!file_exists($file)) {
        return [];
    }
    $content = file_get_contents($file);
    $data = json_decode($content, true);
    return is_array($data) ? $data : [];
}

// Function to save playlists to JSON file
function savePlaylists($file, $playlists) {
    $json = json_encode($playlists, JSON_PRETTY_PRINT | JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    return file_put_contents($file, $json, LOCK_EX) !== false;
}

$method = $_SERVER['REQUEST_METHOD'];

if ($method === 'GET') {
    $playlists = loadPlaylists($playlistsFile);
    echo json_encode([
        'status' => 'success',
        'playlists' => $playlists
    ], JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES);
    exit;
}

if ($method === 'POST') {
    $rawInput = file_get_contents('php://input');
    $input = json_decode($rawInput, true);

    if (!$input) {
        $input = $_POST;
    }

    $action = isset($input['action']) ? $input['action'] : 'save_all';
    $playlists = loadPlaylists($playlistsFile);

    if ($action === 'save_all') {
        if (isset($input['playlists']) && is_array($input['playlists'])) {
            $playlists = $input['playlists'];
            if (savePlaylists($playlistsFile, $playlists)) {
                echo json_encode(['status' => 'success', 'message' => 'Playlists guardadas correctamente.', 'playlists' => $playlists]);
            } else {
                echo json_encode(['status' => 'error', 'message' => 'No se pudo escribir en music/playlists.json']);
            }
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Se requiere el parámetro playlists.']);
        }
        exit;
    }

    if ($action === 'create') {
        $name = isset($input['name']) ? trim($input['name']) : '';
        if (empty($name)) {
            echo json_encode(['status' => 'error', 'message' => 'El nombre de la playlist no puede estar vacío.']);
            exit;
        }

        $tracks = isset($input['tracks']) && is_array($input['tracks']) ? $input['tracks'] : [];
        $newPlaylist = [
            'id' => 'pl_' . time() . '_' . rand(100, 999),
            'name' => $name,
            'tracks' => array_values(array_unique($tracks)),
            'created_at' => date('c')
        ];

        $playlists[] = $newPlaylist;
        savePlaylists($playlistsFile, $playlists);

        echo json_encode([
            'status' => 'success',
            'message' => "Playlist '{$name}' creada con éxito.",
            'playlist' => $newPlaylist,
            'playlists' => $playlists
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    if ($action === 'add_tracks') {
        $playlistId = isset($input['playlist_id']) ? $input['playlist_id'] : '';
        $newTracks = isset($input['tracks']) && is_array($input['tracks']) ? $input['tracks'] : [];

        $found = false;
        foreach ($playlists as &$pl) {
            if ($pl['id'] === $playlistId) {
                $pl['tracks'] = array_values(array_unique(array_merge($pl['tracks'], $newTracks)));
                $found = true;
                break;
            }
        }

        if ($found) {
            savePlaylists($playlistsFile, $playlists);
            echo json_encode([
                'status' => 'success',
                'message' => 'Canciones añadidas a la playlist.',
                'playlists' => $playlists
            ], JSON_UNESCAPED_UNICODE);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Playlist no encontrada.']);
        }
        exit;
    }

    if ($action === 'remove_track') {
        $playlistId = isset($input['playlist_id']) ? $input['playlist_id'] : '';
        $filename = isset($input['filename']) ? $input['filename'] : '';

        $found = false;
        foreach ($playlists as &$pl) {
            if ($pl['id'] === $playlistId) {
                $pl['tracks'] = array_values(array_filter($pl['tracks'], function($t) use ($filename) {
                    return $t !== $filename;
                }));
                $found = true;
                break;
            }
        }

        if ($found) {
            savePlaylists($playlistsFile, $playlists);
            echo json_encode([
                'status' => 'success',
                'message' => 'Canción removida de la playlist.',
                'playlists' => $playlists
            ], JSON_UNESCAPED_UNICODE);
        } else {
            echo json_encode(['status' => 'error', 'message' => 'Playlist no encontrada.']);
        }
        exit;
    }

    if ($action === 'delete') {
        $playlistId = isset($input['playlist_id']) ? $input['playlist_id'] : '';
        $playlists = array_values(array_filter($playlists, function($pl) use ($playlistId) {
            return $pl['id'] !== $playlistId;
        }));

        savePlaylists($playlistsFile, $playlists);
        echo json_encode([
            'status' => 'success',
            'message' => 'Playlist eliminada.',
            'playlists' => $playlists
        ], JSON_UNESCAPED_UNICODE);
        exit;
    }

    echo json_encode(['status' => 'error', 'message' => 'Acción no reconocida.']);
    exit;
}
