<?php
declare(strict_types=1);

header('Content-Type: application/xml; charset=utf-8');
header('Cache-Control: public, max-age=900, s-maxage=900');

$siteUrl = 'https://samuelmuthui.top';
$supabaseUrl = 'https://vuzmvxizbntfvmfcojff.supabase.co';
$supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZ1em12eGl6Ym50ZnZtZmNvamZmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzU1NTAyMTUsImV4cCI6MjA5MTEyNjIxNX0.bXDRqhpVguhPYNrNwY6lQaADuWaifssDAlggFIN91dY';

$corePages = [
    ['path' => '/', 'changefreq' => 'weekly', 'priority' => '1.0'],
    ['path' => '/about', 'changefreq' => 'monthly', 'priority' => '0.9'],
    ['path' => '/services', 'changefreq' => 'monthly', 'priority' => '0.9'],
    ['path' => '/contact', 'changefreq' => 'monthly', 'priority' => '0.9'],
    ['path' => '/blog', 'changefreq' => 'daily', 'priority' => '0.9'],
    ['path' => '/faq', 'changefreq' => 'monthly', 'priority' => '0.7'],
    ['path' => '/privacy-policy', 'changefreq' => 'yearly', 'priority' => '0.3'],
    ['path' => '/terms-of-service', 'changefreq' => 'yearly', 'priority' => '0.3'],
    ['path' => '/case-study/truehearted', 'changefreq' => 'monthly', 'priority' => '0.8'],
    ['path' => '/case-study/originhomes', 'changefreq' => 'monthly', 'priority' => '0.8'],
];

function xmlEscape(string $value): string
{
    return htmlspecialchars($value, ENT_XML1 | ENT_COMPAT, 'UTF-8');
}

function normalizeDate(?string $value): ?string
{
    if (!$value) {
        return null;
    }

    try {
        $date = new DateTimeImmutable($value);
        return $date->format(DATE_ATOM);
    } catch (Throwable $e) {
        return null;
    }
}

function fetchPublishedBlogPosts(string $supabaseUrl, string $anonKey): array
{
    $endpoint = rtrim($supabaseUrl, '/')
        . '/rest/v1/blog_posts?select=slug,published_at,updated_at&published=eq.true&order=published_at.desc.nullslast,updated_at.desc.nullslast';

    $headers = [
        'apikey: ' . $anonKey,
        'Authorization: Bearer ' . $anonKey,
        'Accept: application/json',
    ];

    $response = false;

    if (function_exists('curl_init')) {
        $ch = curl_init($endpoint);
        curl_setopt_array($ch, [
            CURLOPT_RETURNTRANSFER => true,
            CURLOPT_HTTPHEADER => $headers,
            CURLOPT_TIMEOUT => 12,
            CURLOPT_CONNECTTIMEOUT => 6,
            CURLOPT_FOLLOWLOCATION => true,
        ]);
        $response = curl_exec($ch);
        $statusCode = (int) curl_getinfo($ch, CURLINFO_HTTP_CODE);
        curl_close($ch);

        if ($statusCode >= 400) {
            $response = false;
        }
    }

    if ($response === false) {
        $context = stream_context_create([
            'http' => [
                'method' => 'GET',
                'header' => implode("\r\n", $headers),
                'timeout' => 12,
                'ignore_errors' => true,
            ],
        ]);

        $response = @file_get_contents($endpoint, false, $context);
    }

    if ($response === false || $response === '') {
        return [];
    }

    $decoded = json_decode($response, true);
    return is_array($decoded) ? $decoded : [];
}

$blogPosts = fetchPublishedBlogPosts($supabaseUrl, $supabaseAnonKey);
$defaultLastMod = null;

echo "<?xml version=\"1.0\" encoding=\"UTF-8\"?>\n";
echo "<urlset xmlns=\"http://www.sitemaps.org/schemas/sitemap/0.9\">\n";

foreach ($corePages as $page) {
    echo "  <url>\n";
    echo '    <loc>' . xmlEscape($siteUrl . $page['path']) . "</loc>\n";
    if ($defaultLastMod !== null) {
        echo '    <lastmod>' . xmlEscape($defaultLastMod) . "</lastmod>\n";
    }
    echo '    <changefreq>' . xmlEscape($page['changefreq']) . "</changefreq>\n";
    echo '    <priority>' . xmlEscape($page['priority']) . "</priority>\n";
    echo "  </url>\n";
}

foreach ($blogPosts as $post) {
    if (!isset($post['slug']) || !is_string($post['slug']) || trim($post['slug']) === '') {
        continue;
    }

    $lastmod = normalizeDate($post['updated_at'] ?? $post['published_at'] ?? null);

    echo "  <url>\n";
    echo '    <loc>' . xmlEscape($siteUrl . '/blog/' . rawurlencode(trim($post['slug']))) . "</loc>\n";
    if ($lastmod !== null) {
        echo '    <lastmod>' . xmlEscape($lastmod) . "</lastmod>\n";
    }
    echo "    <changefreq>weekly</changefreq>\n";
    echo "    <priority>0.8</priority>\n";
    echo "  </url>\n";
}

echo "</urlset>\n";
