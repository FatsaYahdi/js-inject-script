// ==UserScript==
// @name         UMS SPADA Table View
// @namespace    http://tampermonkey.net/
// @version      1.4
// @description  Clean table view
// @author       Landersaki
// @match        https://spada12.ums.ac.id/mhs/home
// @grant        GM_addStyle
// ==/UserScript==

(function() {
    'use strict';

    GM_addStyle(`
        .custom-course-table {
            width: 100%;
            border-collapse: collapse;
            background: white;
            border-radius: 8px;
            overflow: hidden;
            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
            margin-top: 20px;
        }
        .custom-course-table th {
            background-color: #f8f9fa;
            padding: 12px;
            text-align: left;
            border-bottom: 2px solid #dee2e6;
            font-weight: 600;
        }
        .custom-course-table td {
            padding: 12px;
            border-bottom: 1px solid #eee;
            vertical-align: middle;
        }
        .custom-course-table tr:hover {
            background-color: #f1f4ff;
        }
        .action-btns {
            display: flex;
            gap: 8px;
            align-items: center;
        }
        /* Hide original cards */
        .course_home > .card, .course_home > article {
            display: none !important;
        }
    `);

    function convertToTable() {
        const container = document.querySelector(".course_home");
        if (!container) return;

        const table = document.createElement('table');
        table.className = 'custom-course-table';
        table.innerHTML = `
            <thead>
                <tr>
                    <th>Course Name</th>
                    <th>Lecturer</th>
                    <th>Actions</th>
                </tr>
            </thead>
            <tbody></tbody>
        `;
        const tbody = table.querySelector('tbody');
        const cards = document.querySelectorAll('.card, article');

        cards.forEach(card => {
            const row = document.createElement('tr');

            const titleElem = card.querySelector('h5 a, h5');
            const courseName = titleElem ? titleElem.innerText.trim() : "Unknown Course";
            const linkTag = card.querySelector('a[href*="course/view.php"]');
            const hrefValue = linkTag ? linkTag.getAttribute('href') : "#";

            let nameDisplay = (hrefValue && hrefValue !== "#")
                ? `<a href="${hrefValue}" style="font-weight:600; color:#007bff; text-decoration:none;">${courseName}</a>`
                : `<span style="font-weight:600; color:#333;">${courseName}</span>`;

            const lecturerElem = Array.from(card.querySelectorAll('.font-weight-bold, a'))
                                     .find(el => el.textContent.trim().length > 1 && !el.closest('h5'));
            const lecturerName = lecturerElem ? lecturerElem.innerText.trim() : "N/A";

            const actionsContainer = document.createElement('div');
            actionsContainer.className = 'action-btns';

            const dropdown = card.querySelector('.dropdown');
            if (dropdown) {
                actionsContainer.appendChild(dropdown.cloneNode(true));
            }

            const redBtn = card.querySelector('.btn-danger');
            if (redBtn) {
                actionsContainer.appendChild(redBtn.cloneNode(true));
            }

            row.innerHTML = `
                <td>${nameDisplay}</td>
                <td>${lecturerName}</td>
                <td class="btn-cell"></td>
            `;

            row.querySelector('.btn-cell').appendChild(actionsContainer);
            tbody.appendChild(row);
        });

        container.innerHTML = '';
        container.appendChild(table);
    }

    setTimeout(convertToTable, 1500);
})();