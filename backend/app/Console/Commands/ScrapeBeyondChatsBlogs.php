<?php

namespace App\Console\Commands;

use Illuminate\Console\Command;
use Illuminate\Support\Facades\Http;
use Symfony\Component\DomCrawler\Crawler;
use App\Models\Article;
use Illuminate\Support\Str;

class ScrapeBeyondChatsBlogs extends Command
{
    protected $signature = 'scrape:beyondchats';
    protected $description = 'Scrape oldest BeyondChats blog articles';

    public function handle()
    {
        $baseUrl = 'https://beyondchats.com';
        $lastPageUrl = $baseUrl . '/blogs/page/15'; // last page → oldest articles

        $this->info('Fetching blog list from last page...');

        $response = Http::withoutVerifying()->get($lastPageUrl);

        if (!$response->successful()) {
            $this->error('Failed to fetch blog list.');
            return;
        }

        $crawler = new Crawler($response->body());

        // STEP 1: Collect valid article URLs
        $links = $crawler->filter('a')->each(function ($node) use ($baseUrl) {
            $href = $node->attr('href');

            if (!$href) {
                return null;
            }

            if (
                str_starts_with($href, '/blogs/') &&
                !str_contains($href, '/tag/') &&
                !str_contains($href, '/page/') &&
                $href !== '/blogs/'
            ) {
                return rtrim($baseUrl, '/') . rtrim($href, '/');
            }

            return null;
        });

        $links = array_values(array_unique(array_filter($links)));

        // STEP 2: Take only 5 oldest articles
        $links = array_slice($links, 0, 5);

        $this->info('Found ' . count($links) . ' valid articles');

        foreach ($links as $url) {
            $this->info("Scraping: $url");

            try {
                $blogResponse = Http::withoutVerifying()->get($url);

                if (!$blogResponse->successful()) {
                    $this->warn("Failed to fetch: $url");
                    continue;
                }

                $blogCrawler = new Crawler($blogResponse->body());

                // TITLE
                if ($blogCrawler->filter('h1')->count() === 0) {
                    $this->warn("Skipped (no title): $url");
                    continue;
                }

                $title = trim($blogCrawler->filter('h1')->first()->text());

                // CONTENT (fallback selectors)
                $content = '';
                $contentSelectors = [
                    'article',
                    'main',
                    'div.entry-content',
                    'div.blog-content',
                ];

                foreach ($contentSelectors as $selector) {
                    if ($blogCrawler->filter($selector)->count() > 0) {
                        $content = trim($blogCrawler->filter($selector)->text());
                        break;
                    }
                }

                if (empty($content)) {
                    $this->warn("Content not found, skipping: $url");
                    continue;
                }

                // REFERENCES
                $references = $blogCrawler->filter('article a')->each(
                    fn ($a) => $a->attr('href')
                );

                $slug = Str::slug($title);

                // SAVE / UPDATE
                $article = Article::where('source_url', $url)->first();

                if ($article) {
                    if ($article->content !== $content) {
                        $article->update([
                            'content' => $content,
                            'is_updated' => true,
                            'reference_links' => $references,
                        ]);
                        $this->info("Updated: $title");
                    } else {
                        $this->line("No change: $title");
                    }
                } else {
                    Article::create([
                        'title' => $title,
                        'slug' => $slug,
                        'content' => $content,
                        'source_url' => $url,
                        'reference_links' => $references,
                    ]);
                    $this->info("Saved: $title");
                }

            } catch (\Exception $e) {
                $this->warn("Error scraping: $url");
            }
        }

        $this->info('Scraping completed successfully.');
    }
}
