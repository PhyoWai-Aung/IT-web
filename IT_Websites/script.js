if (document.documentElement.classList.contains("home-page")) {

    (() => {
      const menuButton = document.querySelector(".menu-toggle");
      const navigation = document.querySelector("#main-nav");
      const year = document.querySelector("#current-year");
      year.textContent = new Date().getFullYear();
      menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
        menuButton.innerHTML = `<i class="fa-solid ${isOpen ? "fa-bars" : "fa-xmark"}" aria-hidden="true"></i>`;
        navigation.classList.toggle("is-open", !isOpen);
      });

      navigation.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          navigation.classList.remove("is-open");
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.setAttribute("aria-label", "Open navigation menu");
          menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        }
      });

    })();

}

if (document.documentElement.classList.contains("services-page")) {

    (() => {
      const menuButton = document.querySelector(".menu-toggle");
      const navigation = document.querySelector("#main-nav");
      document.querySelector("#current-year").textContent = new Date().getFullYear();

      menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
        menuButton.innerHTML = `<i class="fa-solid ${isOpen ? "fa-bars" : "fa-xmark"}" aria-hidden="true"></i>`;
        navigation.classList.toggle("is-open", !isOpen);
      });

      navigation.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          navigation.classList.remove("is-open");
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.setAttribute("aria-label", "Open navigation menu");
          menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        }
      });
    })();

}

if (document.documentElement.classList.contains("resources-page")) {

    (() => {
      const BLOG_URL = "https://blog.fornet.site";
      const FEED_URL = `${BLOG_URL}/feeds/posts/default?alt=rss`;
      const POST_LIMIT = 6;
      const REFRESH_INTERVAL = 60 * 1000;
      const menuButton = document.querySelector(".menu-toggle");
      const navigation = document.querySelector("#main-nav");
      const status = document.querySelector("#blog-status");
      const postsContainer = document.querySelector("#blog-posts");
      const refreshButton = document.querySelector("#refresh-posts");
      const searchForm = document.querySelector("#blog-search");
      const searchInput = document.querySelector("#blog-search-input");
      document.querySelector("#current-year").textContent = new Date().getFullYear();

      const textFromHtml = (html) => {
        const parsed = new DOMParser().parseFromString(html || "", "text/html");
        parsed.querySelectorAll("script,style").forEach((element) => element.remove());
        return parsed.body.textContent.replace(/\s+/g, " ").trim();
      };

      const getImageFromHtml = (html) => (html.match(/<img[^>]+src=["']([^"']+)/i) || [])[1] || "";
      const formatDate = (date) => date ? new Date(date).toLocaleDateString(undefined, {
        year: "numeric",
        month: "short",
        day: "numeric"
      }) : "";

      const normalizeRssItem = (item) => {
        const html = item.content || item.description || "";
        return {
          title: textFromHtml(item.title) || "Untitled post",
          link: item.link,
          image: item.thumbnail || getImageFromHtml(html),
          date: item.pubDate || "",
          category: Array.isArray(item.categories) ? item.categories[0] || "" : "",
          description: textFromHtml(html).slice(0, 220)
        };
      };

      const normalizeBloggerItem = (entry) => {
        const html = entry.content?.$t || entry.summary?.$t || "";
        return {
          title: textFromHtml(entry.title?.$t) || "Untitled post",
          link: (entry.link || []).find((link) => link.rel === "alternate")?.href || "",
          image: entry.media$thumbnail?.url || getImageFromHtml(html),
          date: entry.published?.$t || "",
          category: (entry.category || []).map((category) => category.term).filter(Boolean)[0] || "",
          description: textFromHtml(html).slice(0, 220)
        };
      };

      const validatePosts = (posts) => posts.filter((post) => {
        try {
          return post.title && new URL(post.link).hostname === new URL(BLOG_URL).hostname;
        } catch {
          return false;
        }
      }).slice(0, POST_LIMIT);

      const addPlaceholder = (imageLink) => {
        const placeholder = document.createElement("span");
        placeholder.className = "post-image-placeholder";
        const icon = document.createElement("i");
        icon.className = "fa-solid fa-newspaper";
        icon.setAttribute("aria-hidden", "true");
        placeholder.append(icon);
        imageLink.replaceChildren(placeholder);
      };

      const makePostCard = (post) => {
        const article = document.createElement("article");
        article.className = "post-card";
        const imageLink = document.createElement("a");
        imageLink.className = "post-image-wrap";
        imageLink.href = post.link;
        imageLink.target = "_blank";
        imageLink.rel = "noopener noreferrer";
        imageLink.setAttribute("aria-label", `Read ${post.title}`);
        if (post.image) {
          const image = document.createElement("img");
          image.className = "post-image";
          image.src = post.image;
          image.alt = "";
          image.loading = "lazy";
          image.onerror = () => addPlaceholder(imageLink);
          imageLink.append(image);
        } else {
          addPlaceholder(imageLink);
        }

        const content = document.createElement("div");
        content.className = "post-content";
        const meta = document.createElement("div");
        meta.className = "post-meta";
        const category = document.createElement("span");
        category.className = "post-category";
        category.textContent = post.category || "IT Solutions";
        const date = document.createElement("time");
        date.dateTime = post.date;
        date.textContent = formatDate(post.date);
        meta.append(category, date);

        const heading = document.createElement("h3");
        const titleLink = document.createElement("a");
        titleLink.href = post.link;
        titleLink.target = "_blank";
        titleLink.rel = "noopener noreferrer";
        titleLink.textContent = post.title;
        heading.append(titleLink);

        const excerpt = document.createElement("p");
        excerpt.className = "post-excerpt";
        excerpt.textContent = post.description || "Open the post to read more on the FORNET IT Solutions blog.";
        const readMore = document.createElement("a");
        readMore.className = "post-read-more";
        readMore.href = post.link;
        readMore.target = "_blank";
        readMore.rel = "noopener noreferrer";
        readMore.append(document.createTextNode("Read more "));
        const arrow = document.createElement("i");
        arrow.className = "fa-solid fa-arrow-right";
        arrow.setAttribute("aria-hidden", "true");
        readMore.append(arrow);

        content.append(meta, heading, excerpt, readMore);
        article.append(imageLink, content);
        return article;
      };

      let latestPosts = [];
      const renderPosts = (posts) => {
        latestPosts = posts;
        const query = searchInput.value.trim().toLocaleLowerCase();
        const filteredPosts = query ? posts.filter((post) =>
          `${post.title} ${post.description} ${post.category}`.toLocaleLowerCase().includes(query)
        ) : posts;
        postsContainer.replaceChildren();
        if (filteredPosts.length) {
          filteredPosts.forEach((post) => postsContainer.append(makePostCard(post)));
          status.textContent = query
            ? `Showing ${filteredPosts.length} of ${posts.length} recent post${posts.length === 1 ? "" : "s"} matching “${searchInput.value.trim()}”.`
            : `Showing ${posts.length} recent post${posts.length === 1 ? "" : "s"}. Checked ${new Date().toLocaleTimeString()}; refreshes every minute.`;
        } else {
          const empty = document.createElement("p");
          empty.className = "post-empty";
          empty.textContent = query
            ? `No recent posts match “${searchInput.value.trim()}”. Try another search.`
            : "There are no published posts to show yet. Visit Blogger to browse all posts.";
          postsContainer.append(empty);
          status.textContent = query ? "No matching posts found." : "No recent posts were found.";
        }
        status.dataset.state = "ready";
      };

      const loadViaBloggerJson = () => new Promise((resolve, reject) => {
        const callbackName = `fornetBloggerFeed${Date.now()}`;
        const script = document.createElement("script");
        const timeout = window.setTimeout(() => {
          cleanup();
          reject(new Error("Blogger feed request timed out."));
        }, 12000);
        const cleanup = () => {
          window.clearTimeout(timeout);
          delete window[callbackName];
          script.remove();
        };
        window[callbackName] = (data) => {
          cleanup();
          resolve(validatePosts((data?.feed?.entry || []).map(normalizeBloggerItem)));
        };
        script.onerror = () => {
          cleanup();
          reject(new Error("Blogger feed could not be reached."));
        };
        script.src = `${BLOG_URL}/feeds/posts/default?alt=json-in-script&orderby=published&max-results=${POST_LIMIT}&callback=${callbackName}&_=${Date.now()}`;
        document.head.append(script);
      });

      let isLoading = false;
      const loadPosts = async () => {
        if (isLoading) return;
        isLoading = true;
        refreshButton.disabled = true;
        status.textContent = "Loading the latest posts…";
        status.dataset.state = "loading";
        try {
          status.textContent = "Checking Blogger for the latest posts…";
          const bloggerPosts = await loadViaBloggerJson();
          renderPosts(bloggerPosts);
        } catch (bloggerError) {
          try {
            const refreshedFeedUrl = `${FEED_URL}&_=${Date.now()}&max-results=${POST_LIMIT}`;
            const proxyUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(refreshedFeedUrl)}&cacheBust=${Date.now()}`;
            const controller = new AbortController();
            const timeout = window.setTimeout(() => controller.abort(), 12000);
            let data;
            try {
              const response = await fetch(proxyUrl, {
                cache: "no-store",
                signal: controller.signal,
                headers: { Accept: "application/json", "Cache-Control": "no-cache" }
              });
              if (!response.ok) throw new Error(`Feed service returned HTTP ${response.status}.`);
              data = await response.json();
            } finally {
              window.clearTimeout(timeout);
            }
            if (data.status !== "ok" || !Array.isArray(data.items)) {
              throw new Error(data.message || "Feed service returned invalid data.");
            }
            renderPosts(validatePosts(data.items.map(normalizeRssItem)));
          } catch (proxyError) {
            postsContainer.replaceChildren();
            status.textContent = "The latest posts could not be loaded from Blogger or the feed service. Please try Refresh or visit Blogger directly.";
            status.dataset.state = "error";
            console.error("Unable to load the FORNET Blogger feed.", { bloggerError, proxyError });
          }
        } finally {
          isLoading = false;
          refreshButton.disabled = false;
        }
      };

      refreshButton.addEventListener("click", loadPosts);
      searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        if (status.dataset.state === "ready") renderPosts(latestPosts);
      });
      searchInput.addEventListener("input", () => {
        if (status.dataset.state === "ready") renderPosts(latestPosts);
      });
      loadPosts();
      window.setInterval(loadPosts, REFRESH_INTERVAL);

      menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
        menuButton.innerHTML = `<i class="fa-solid ${isOpen ? "fa-bars" : "fa-xmark"}" aria-hidden="true"></i>`;
        navigation.classList.toggle("is-open", !isOpen);
      });

      navigation.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          navigation.classList.remove("is-open");
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.setAttribute("aria-label", "Open navigation menu");
          menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        }
      });
    })();

}

if (document.documentElement.classList.contains("news-page")) {

    (() => {
      const FEED_LIMIT = 6;
      const REFRESH_INTERVAL = 60 * 60 * 1000;
      const feeds = [
        { name: "The Hacker News", url: "https://feeds.feedburner.com/TheHackersNews", site: "https://thehackernews.com/" },
        { name: "BleepingComputer", url: "https://www.bleepingcomputer.com/feed/", site: "https://www.bleepingcomputer.com/" },
        { name: "Microsoft Security", url: "https://www.microsoft.com/en-us/security/blog/feed/", site: "https://www.microsoft.com/en-us/security/blog/" },
        { name: "Linux.com", url: "https://www.linux.com/feed/", site: "https://www.linux.com/" },
        { name: "ServeTheHome", url: "https://www.servethehome.com/feed/", site: "https://www.servethehome.com/" },
        { name: "Cisco Blogs", url: "https://blogs.cisco.com/feed", site: "https://blogs.cisco.com/" },
        { name: "CISA", url: "https://www.cisa.gov/news.xml", site: "https://www.cisa.gov/" },
        { name: "Krebs on Security", url: "https://krebsonsecurity.com/feed/", site: "https://krebsonsecurity.com/" },
        { name: "SANS Internet Storm Center", url: "https://isc.sans.edu/rssfeed.xml", site: "https://isc.sans.edu/" },
        { name: "How-To Geek", url: "https://www.howtogeek.com/feed/", site: "https://www.howtogeek.com/" }
      ];
      const status = document.querySelector("#news-status");
      const container = document.querySelector("#news-items");
      const refreshButton = document.querySelector("#refresh-news");
      const searchForm = document.querySelector("#news-search");
      const searchInput = document.querySelector("#news-search-input");
      const menuButton = document.querySelector(".menu-toggle");
      const navigation = document.querySelector("#main-nav");
      document.querySelector("#current-year").textContent = new Date().getFullYear();

      const textFromHtml = (html) => {
        const parsed = new DOMParser().parseFromString(html || "", "text/html");
        parsed.querySelectorAll("script,style").forEach((element) => element.remove());
        return parsed.body.textContent.replace(/\s+/g, " ").trim();
      };

      const dateLabel = (value) => {
        const date = new Date(value);
        return Number.isNaN(date.getTime()) ? "" : date.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });
      };

      const extractImage = (item) => {
        if (typeof item.thumbnail === "string" && item.thumbnail) return item.thumbnail;
        const match = (item.content || item.description || "").match(/<img[^>]+src=["']([^"']+)/i);
        return match ? match[1] : "";
      };

      const loadFeed = async (feed) => {
        const feedUrl = `${feed.url}${feed.url.includes("?") ? "&" : "?"}_=${Date.now()}&max-results=${FEED_LIMIT}`;
        const url = new URL("https://api.rss2json.com/v1/api.json");
        url.searchParams.set("rss_url", feedUrl);
        url.searchParams.set("cacheBust", String(Date.now()));
        const controller = new AbortController();
        const timeout = window.setTimeout(() => controller.abort(), 15000);
        try {
          const response = await fetch(url, {
            cache: "no-store",
            signal: controller.signal,
            headers: { Accept: "application/json", "Cache-Control": "no-cache" }
          });
          if (!response.ok) throw new Error(`${feed.name}: feed service returned HTTP ${response.status}.`);
          const data = await response.json();
          if (data.status !== "ok" || !Array.isArray(data.items)) {
            throw new Error(`${feed.name}: ${data.message || "invalid feed response."}`);
          }
          return data.items.map((item) => ({
            source: feed.name,
            sourceUrl: feed.site,
            title: textFromHtml(item.title) || "Untitled news story",
            link: item.link,
            date: item.pubDate || "",
            excerpt: textFromHtml(item.description || item.content || "").slice(0, 240),
            image: extractImage(item)
          })).filter((item) => {
            try {
              const articleUrl = new URL(item.link);
              return item.title && articleUrl.protocol === "https:";
            } catch {
              return false;
            }
          });
        } finally {
          window.clearTimeout(timeout);
        }
      };

      const addImagePlaceholder = (link) => {
        const placeholder = document.createElement("span");
        placeholder.className = "news-image-placeholder";
        const icon = document.createElement("i");
        icon.className = "fa-solid fa-newspaper";
        icon.setAttribute("aria-hidden", "true");
        placeholder.append(icon);
        link.replaceChildren(placeholder);
      };

      const createCard = (item) => {
        const article = document.createElement("article");
        article.className = "news-card";
        if (item.image) {
          const imageLink = document.createElement("a");
          imageLink.className = "news-card-image";
          imageLink.href = item.link;
          imageLink.target = "_blank";
          imageLink.rel = "noopener noreferrer";
          imageLink.setAttribute("aria-label", `Read ${item.title}`);
          const image = document.createElement("img");
          image.src = item.image;
          image.alt = "";
          image.loading = "lazy";
          image.onerror = () => addImagePlaceholder(imageLink);
          imageLink.append(image);
          article.append(imageLink);
        }

        const content = document.createElement("div");
        content.className = "news-card-content";
        const meta = document.createElement("div");
        meta.className = "news-meta";
        const source = document.createElement("a");
        source.className = "news-source";
        source.href = item.sourceUrl;
        source.target = "_blank";
        source.rel = "noopener noreferrer";
        source.textContent = item.source;
        const time = document.createElement("time");
        time.dateTime = item.date;
        time.textContent = dateLabel(item.date);
        meta.append(source, time);

        const heading = document.createElement("h3");
        const title = document.createElement("a");
        title.href = item.link;
        title.target = "_blank";
        title.rel = "noopener noreferrer";
        title.textContent = item.title;
        heading.append(title);
        const excerpt = document.createElement("p");
        excerpt.className = "news-excerpt";
        excerpt.textContent = item.excerpt || "Open the source story to read the full report.";
        const readMore = document.createElement("a");
        readMore.className = "news-read-more";
        readMore.href = item.link;
        readMore.target = "_blank";
        readMore.rel = "noopener noreferrer";
        readMore.append(document.createTextNode("Read full story "));
        const arrow = document.createElement("i");
        arrow.className = "fa-solid fa-arrow-right";
        arrow.setAttribute("aria-hidden", "true");
        readMore.append(arrow);
        content.append(meta, heading, excerpt, readMore);
        article.append(content);
        return article;
      };

      const loadAllFeeds = async () => {
        const results = new Array(feeds.length);
        let nextIndex = 0;
        const worker = async () => {
          while (nextIndex < feeds.length) {
            const index = nextIndex++;
            try {
              results[index] = { status: "fulfilled", value: await loadFeed(feeds[index]) };
            } catch (reason) {
              results[index] = { status: "rejected", reason };
            }
          }
        };
        await Promise.all(Array.from({ length: Math.min(2, feeds.length) }, worker));
        return results;
      };

      let allItems = [];
      const renderItems = (items) => {
        allItems = items;
        const query = searchInput.value.trim().toLocaleLowerCase();
        const visibleItems = query ? items.filter((item) =>
          `${item.title} ${item.excerpt} ${item.source}`.toLocaleLowerCase().includes(query)
        ) : items;
        container.replaceChildren();
        if (!visibleItems.length) {
          const empty = document.createElement("p");
          empty.className = "news-empty";
          empty.textContent = query ? `No news matches “${searchInput.value.trim()}”. Try another search.` : "No stories were found in the selected feeds.";
          container.append(empty);
        } else {
          visibleItems.forEach((item) => container.append(createCard(item)));
        }
        return visibleItems.length;
      };

      let isLoading = false;
      const loadNews = async () => {
        if (isLoading) return;
        isLoading = true;
        refreshButton.disabled = true;
        status.dataset.state = "loading";
        status.textContent = `Loading the latest headlines from all ${feeds.length} sources…`;
        const results = await loadAllFeeds();
        const items = results.flatMap((result) => result.status === "fulfilled" ? result.value : []);
        const failures = results.filter((result) => result.status === "rejected");
        items.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
        renderItems(items);
        if (items.length) {
          const failedNames = results.flatMap((result, index) => result.status === "rejected" ? [feeds[index].name] : []);
          status.textContent = `${items.length} headlines loaded from ${feeds.length - failures.length} of ${feeds.length} sources. Checked ${new Date().toLocaleTimeString()}; refreshes hourly.${failedNames.length ? ` Unavailable: ${failedNames.join(", ")}.` : ""}`;
          status.dataset.state = failures.length ? "partial" : "ready";
          if (failures.length) console.error("Some IT news feeds could not be loaded.", failures.map((result) => result.reason));
        } else {
          status.textContent = "IT news feeds could not be loaded. Check your connection, then try Refresh.";
          status.dataset.state = "error";
          console.error("No IT news feeds could be loaded.", failures.map((result) => result.reason));
        }
        isLoading = false;
        refreshButton.disabled = false;
      };

      refreshButton.addEventListener("click", loadNews);
      searchForm.addEventListener("submit", (event) => {
        event.preventDefault();
        renderItems(allItems);
      });
      searchInput.addEventListener("input", () => renderItems(allItems));
      window.setInterval(loadNews, REFRESH_INTERVAL);
      loadNews();

      menuButton.addEventListener("click", () => {
        const isOpen = menuButton.getAttribute("aria-expanded") === "true";
        menuButton.setAttribute("aria-expanded", String(!isOpen));
        menuButton.setAttribute("aria-label", isOpen ? "Open navigation menu" : "Close navigation menu");
        menuButton.innerHTML = `<i class="fa-solid ${isOpen ? "fa-bars" : "fa-xmark"}" aria-hidden="true"></i>`;
        navigation.classList.toggle("is-open", !isOpen);
      });
      navigation.addEventListener("click", (event) => {
        if (event.target.closest("a")) {
          navigation.classList.remove("is-open");
          menuButton.setAttribute("aria-expanded", "false");
          menuButton.setAttribute("aria-label", "Open navigation menu");
          menuButton.innerHTML = '<i class="fa-solid fa-bars" aria-hidden="true"></i>';
        }
      });
    })();

}
