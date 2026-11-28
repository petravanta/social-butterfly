// Lets the app install and open offline: see https://github.com/petravanta/general/blob/main/STANDARDS.md#installing-on-a-phone
self.APP_SHELL = ["./", "manifest.webmanifest", "icon-192.png", "icon.svg", "data/pain-points.json", "data/tips.json", "data/challenges.json", "data/traits.json", "data/personality-items.json", "data/cues.json"];
importScripts('https://petravanta.github.io/general/shared/app-sw.js');
