# stale-if-error Workshop

A hands-on workshop to understand how the `stale-if-error` HTTP caching directive works from first principles.

## Executive Summary

This workshop demonstrates how `stale-if-error` enables graceful degradation by allowing caches to serve stale content when origin servers fail. You'll build simple examples that show the behavior in practice, exploring how browsers and proxies handle errors while balancing freshness and availability.

## What is stale-if-error?

The `stale-if-error` directive extends the `Cache-Control` header, instructing caches to serve stale responses when:

* The origin server returns a 5xx error
* The origin server is unreachable
* A network timeout occurs

**Example header:**
```
Cache-Control: max-age=60, stale-if-error=3600
```

This tells the cache: "Fresh for 60 seconds. If the origin fails after that, you can serve stale content for up to 1 hour."

## Why It Matters

* **Resilience** — keeps your app functional during origin outages
* **User experience** — stale content is often better than error pages
* **Graceful degradation** — buys time for incident response

## Workshop Structure

1. Basic HTTP server with controlled failures
2. Cache behavior demonstration
3. Error scenarios (5xx, timeouts, network failures)
4. Real-world patterns and edge cases

## Prerequisites

* Node.js 18+
* Basic understanding of HTTP caching
* Familiarity with `curl` or browser DevTools

## Getting Started

### Lesson 1: Basic Caching

Demonstrates how `max-age` controls cache freshness.

```bash
npm run lesson-1
```

**What to observe:**
1. Open http://localhost:3000 in your browser
2. Open DevTools → Network tab
3. Refresh multiple times within 10 seconds — notice "from disk cache"
4. Wait 10+ seconds and refresh — timestamp updates (cache expired)

**Key concept:** Content is "fresh" for `max-age` seconds, then becomes "stale" and requires revalidation.

## Resources

* [RFC 5861 - HTTP Cache-Control Extensions](https://tools.ietf.org/html/rfc5861)
* [MDN: Cache-Control](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Cache-Control)
