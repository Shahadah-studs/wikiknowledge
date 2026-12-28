---
title: "Domain Name System"
summary: "The Domain Name System (DNS) is the hierarchical naming system that translates human-readable website domain names into numerical IP addresses."
topics: ["Web", "Networking", "Technology"]
lastUpdated: "December 28, 2026"
infobox:
  caption: "The phonebook of the Internet"
  facts:
    Abbreviation: "DNS"
    Invented By: "Paul Mockapetris (1983)"
    Default Port: "53 (UDP/TCP)"
    Function: "Domain-to-IP resolution"
---

## Overview

The **Domain Name System (DNS)** acts as the address book of the Internet. Computers communicate over networks using numerical **IP addresses** (such as `185.199.108.153`), which are difficult for humans to memorize. DNS allows people to type memorable names like `github.com` instead.

## How a DNS Lookup Works

When you enter a web address into your browser, four servers typically cooperate in milliseconds:
1. **DNS Resolver:** Your internet provider's recursive server receives your query and checks its local cache.
2. **Root Name Server:** Directs the resolver to the appropriate Top-Level Domain (TLD) server (such as `.com`, `.org`, or `.io`).
3. **TLD Name Server:** Points the resolver to the authoritative name server responsible for that specific domain.
4. **Authoritative Name Server:** Returns the exact IP address so your browser can connect via [HTTP](/wikiknowledge/article/http).

## Common DNS Record Types

* **A / AAAA Record:** Maps a domain name directly to an IPv4 or IPv6 server address.
* **CNAME Record:** Points one domain name as an alias to another domain name (commonly used to connect custom domains to GitHub Pages).
* **MX Record:** Directs email traffic to the domain's mail servers.
