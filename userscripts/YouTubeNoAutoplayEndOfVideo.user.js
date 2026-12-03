// ==UserScript==
// @name         # YouTube No Autoplay (End of Video)
// @namespace    spsYouTubeNoAutoplayEndOfVideo
// @description  Check if the autoplay crap sneaked back in
// @version      1.0.3
// @author       spacesynth
// @supportURL   https://github.com/spacesynth/userscripts-collection
// @icon         https://raw.githubusercontent.com/spacesynth/userscripts-collection/master/utility/icon.png
// @require      https://code.jquery.com/jquery-1.7.2.min.js
// @require      https://raw.githubusercontent.com/spacesynth/userscripts-collection/master/utility/waitForKeyElements.js
// @license      WTFPL
// @match        *://*.youtube.com/*
// @run-at       document-idle
// @noframes
// ==/UserScript==

'use strict';
function force_reject_all() {
    if (/https:\/\/www\.youtube\.com\/watch.*/.test(window.location.href) === true) {
        var element1 = document.querySelector('button[class^="ytp-autonav-endscreen-upnext-button"]');
        if ($(element1).is(':visible') == true) {
            element1 && element1.click();
        }
    }
}
function force_reject_all2() {
    var element2 = document.querySelector('button[aria-label="Autoplay is on"]');
    if (element2 !== null) {
        element2 && element2.click();
    } return true;
}
function delay_observer() {
    if (/https:\/\/www\.youtube\.com\/watch.*/.test(window.location.href) === true) {
        var video = document.querySelector('video');
        var video_progress = ((video.currentTime / video.duration) * 100).toFixed(2);
        if (video_progress > 80.00 && video_progress < 99.99) {
            waitForKeyElements('button[aria-label="Autoplay is on"]', force_reject_all2);
        } if (video_progress > 99.99) {
            setInterval(force_reject_all, 400);
        }
    }
}
var refreshIntervalId2 = setInterval(delay_observer, 400);
