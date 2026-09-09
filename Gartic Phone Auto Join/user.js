// ==UserScript==
// @name         gartic auto join
// @namespace    http://tampermonkey.net/
// @version      2026-07-06
// @description  try to take over the world!
// @author       You
// @match        https://garticphone.com/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=garticphone.com
// @grant        none
// @run-at       document-end
// ==/UserScript==

(function() {
    'use strict';

    function clickStartButton() {
        const buttons = document.querySelectorAll('button');

        for (const button of buttons) {
            if (button.textContent.trim() === 'JOIN') {
                console.log('Button with text "START" found! Clicking...');
                button.click();
                observer.disconnect();
                break;
            }
        }
    }

    const observer = new MutationObserver(() => {
        clickStartButton();
    });

    if (document.body) {
        observer.observe(document.body, { childList: true, subtree: true });
        clickStartButton();
    } else {
        document.addEventListener('DOMContentLoaded', () => {
            observer.observe(document.body, { childList: true, subtree: true });
            clickStartButton();
        });
    }
})();
