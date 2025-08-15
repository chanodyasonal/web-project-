<?php
header('Content-Type: application/json');

$response = [];

if (isset($_GET['photo_albums'])) {
    $basePath = '../../assets/img/photosshoots/';
    $albums = glob($basePath . '*', GLOB_ONLYDIR);
    $images = [];
    foreach ($albums as $album) {
        $files = glob($album . '/*.{jpg,jpeg,png,gif}', GLOB_BRACE);
        if (!empty($files)) {
            $fileNames = array_map('basename', $files);
            $images[str_replace('../../', '', $album)] = $fileNames;
        }
    }
    $albumPaths = array_map(function($path) {
        return str_replace('../../', '', $path);
    }, $albums);
    
    $response['albums'] = $albumPaths;
    $response['images'] = $images;
} elseif (isset($_GET['video_albums'])) {
    $basePath = '../../assets/videos/videoshoots/';
    $albums = glob($basePath . '*', GLOB_ONLYDIR);
    $videos = [];
    foreach ($albums as $album) {
        $files = glob($album . '/*.{mp4,mov,avi}', GLOB_BRACE);
        if (!empty($files)) {
            $fileNames = array_map('basename', $files);
            $videos[str_replace('../../', '', $album)] = $fileNames;
        }
    }
    $albumPaths = array_map(function($path) {
        return str_replace('../../', '', $path);
    }, $albums);
    
    $response['albums'] = $albumPaths;
    $response['videos'] = $videos;
} elseif (isset($_GET['album_path'])) {
    $albumPath = strip_tags(trim($_GET['album_path']));
    $files = glob('../../' . $albumPath . '/*.{jpg,jpeg,png,gif}', GLOB_BRACE);
    $photos = array_map(function($path) {
        return str_replace('../../', '', $path);
    }, $files);
    $response['photos'] = $photos;
} elseif (isset($_GET['video_album_path'])) {
    $albumPath = strip_tags(trim($_GET['video_album_path']));
    $files = glob('../../' . $albumPath . '/*.{mp4,mov,avi}', GLOB_BRACE);
    $videos = array_map(function($path) {
        return str_replace('../../', '', $path);
    }, $files);
    $response['videos'] = $videos;
}

echo json_encode($response);
?>