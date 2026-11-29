// ==UserScript==
// @name         # YouTube Slop Detector
// @namespace    spsYouTubeSlopDetector
// @description  Red title on videos marked as slop-made
// @version      1.0.3
// @author       spacesynth
// @match        *://*.youtube.com/*
// @license      WTFPL
// @icon         https://raw.githubusercontent.com/spacesynth/userscripts-collection/master/utility/icon.png
// @grant        GM_addStyle
// @run-at       document-end
// @noframes
// ==/UserScript==

const styles1 = `h1.ytd-watch-metadata.style-scope{color: white !important;}`;
const styles2 = `h1.ytd-watch-metadata.style-scope{color: red !important;}`;
const styles3 = `h1.ytd-watch-metadata.style-scope{color: orange !important;}`;

function eatShit() {
    'use strict';
    GM_addStyle(styles1);

    // using pleb evaluation
    if (/https:\/\/www\.youtube\.com\/watch.*/.test(window.location.href) === true) {
    if (document.getElementsByClassName('ytwHowThisWasMadeSectionViewModelBodyHeader') !== undefined) {
    if (document.getElementsByClassName('ytwHowThisWasMadeSectionViewModelBodyHeader')[1] !== undefined) {
    if (document.getElementsByClassName('ytwHowThisWasMadeSectionViewModelBodyHeader')[1].innerText !== undefined) {

    var slopDetect = document.getElementsByClassName('ytwHowThisWasMadeSectionViewModelBodyHeader')[1].innerText;
    if (slopDetect == "Made with AI") {
        GM_addStyle(styles2);
    }
    if (slopDetect == "Auto-dubbed") {
        GM_addStyle(styles3);
    }
}}}}}// closing lisp style
var refreshIntervalId2 = setInterval(eatShit, 1000);
