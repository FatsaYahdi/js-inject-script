// ==UserScript==
// @name         Spada sort table
// @namespace    http://tampermonkey.net/
// @version      2026-07-09
// @description  try to take over the world!
// @author       You
// @match        https://star2.ums.ac.id/*
// @icon         https://www.google.com/s2/favicons?sz=64&domain=ac.id
// @grant        none
// ==/UserScript==
(function() {
    'use strict';

    const gradeOrder = ['A', 'AB', 'B', 'BC', 'C', 'D', 'E', '--', '-'];

    function getGradePriority(gradeText) {
        const cleanGrade = gradeText.trim().replace(/^[\s-]+$/, '--');
        const index = gradeOrder.indexOf(cleanGrade);
        return index === -1 ? 999 : index;
    }

    function sortTable() {
        const table = document.querySelector('table.table-striped.table-bordered');
        if (!table) return false;

        const tbody = table.querySelector('tbody');
        if (!tbody) return false;

        const rows = Array.from(tbody.querySelectorAll('tr'));
        if (rows.length === 0) return false;

        rows.sort((rowA, rowB) => {
            const cellA = rowA.cells[5] ? rowA.cells[5].textContent : '';
            const cellB = rowB.cells[5] ? rowB.cells[5].textContent : '';

            return getGradePriority(cellA) - getGradePriority(cellB);
        });

        rows.forEach(row => tbody.appendChild(row));
        return true;
    }

    window.addEventListener('load', sortTable);

    const observer = new MutationObserver((mutations, obs) => {
        if (sortTable()) {
            obs.disconnect();
        }
    });

    observer.observe(document.body, {
        childList: true,
        subtree: true
    });
})();
