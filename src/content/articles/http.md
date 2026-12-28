---
title: "HTTP"
summary: "Hypertext Transfer Protocol (HTTP) is the foundational communication protocol used to transfer web pages and data across the World Wide Web."
topics: ["Web", "Networking", "Technology"]
lastUpdated: "December 27, 2026"
infobox:
  caption: "Web communication standard"
  facts:
    Full Name: "Hypertext Transfer Protocol"
    Default Port: "80 (HTTP), 443 (HTTPS)"
    First Version: "HTTP/0.9 (1991)"
    Modern Versions: "HTTP/2, HTTP/3"
---

## Overview

**HTTP (Hypertext Transfer Protocol)** is a request–response protocol that allows web browsers (clients) and web servers to talk to one another. Every time you open a webpage, submit a form, or load an image online, your device exchanges HTTP messages behind the scenes.

## HTTP Request Methods

When a browser contacts a server, it specifies an action using an HTTP method:
* **GET:** Requests data from a server (such as loading an encyclopedia article).
* **POST:** Sends new data to a server (such as submitting a login form or comment).
* **PUT / PATCH:** Updates an existing resource on a server.
* **DELETE:** Removes a specified resource.

## Common Status Codes

Every server response includes a three-digit status code indicating whether the request succeeded:
* **200 OK:** The request succeeded and the webpage loaded normally.
* **301 Moved Permanently:** The page has moved to a new URL.
* **404 Not Found:** The server could not find the requested page.
* **500 Internal Server Error:** Something went wrong on the web server itself.

## HTTPS (Secure HTTP)

**HTTPS** is the encrypted version of HTTP. It uses **TLS (Transport Layer Security)** to scramble data traveling between your browser and the website, preventing attackers on public Wi-Fi or networks from reading passwords or altering page content.
