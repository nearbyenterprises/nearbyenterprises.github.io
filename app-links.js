/* Nearby Village: iPhone-aware app buttons for the inner pages.
   Android and desktop keep the Google Play buttons. On iPhone and iPad the main buttons
   become "Get notified" and open an email sign-up pop-up, the same as the homepage. */
(function () {
    var CONFIG = { firebase: { projectId: 'nearby-ios-85bf2', apiKey: 'AIzaSyARjsWOo3f2gd5XRJ0lJ5teA9H68BiLJgk' } };

    var ua = navigator.userAgent || '';
    var isIOS = /iPhone|iPad|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    var inApp = /FBAN|FBAV|FB_IAB|Instagram/.test(ua);
    var uk = (document.documentElement.lang || '').indexOf('uk') === 0;

    var T = uk ? {
        banner: 'Скоро на iPhone.', bannerBtn: 'Отримати сповіщення', btn: 'Отримати сповіщення', navBtn: 'Сповістити',
        title: 'Скоро на iPhone', intro: 'Ми повідомимо вас, щойно Nearby Village з’явиться в App Store.',
        label: 'Ваша електронна пошта', submit: 'Повідомити мене',
        fine: 'Ми надішлемо один лист, коли застосунок буде готовий, і більше нічого. Ви можете відписатися будь-коли. Дивіться нашу',
        privacy: 'Політику конфіденційності', bad: 'Введіть дійсну адресу електронної пошти.',
        err: 'Щось пішло не так. Спробуйте ще раз за хвилину.', done: 'Ви в списку!',
        thanks: 'Дякуємо. Ми надішлемо вам лист, щойно Nearby Village з’явиться в App Store.', close: 'Закрити', closeX: 'Закрити',
        tip: 'Кнопка не відкриває Google Play? Натисніть меню ⋯ і виберіть «Відкрити в браузері».'
    } : {
        banner: 'Coming soon to iPhone.', bannerBtn: 'Get notified', btn: 'Get notified', navBtn: 'Get notified',
        title: 'Coming soon to iPhone', intro: 'We’ll let you know as soon as Nearby Village is available on the App Store.',
        label: 'Your email', submit: 'Notify me',
        fine: 'We’ll send one email when it’s ready, and nothing else. You can unsubscribe at any time. See our',
        privacy: 'Privacy Policy', bad: 'Please enter a valid email address.',
        err: 'Something went wrong. Please try again in a moment.', done: 'You’re on the list!',
        thanks: 'Thank you. We’ll email you as soon as Nearby Village is on the App Store.', close: 'Close', closeX: 'Close',
        tip: 'Button not opening Google Play? Tap the ⋯ menu and choose “Open in browser”.'
    };

    function ready(fn) { if (document.readyState !== 'loading') fn(); else document.addEventListener('DOMContentLoaded', fn); }

    ready(function () {
        /* Facebook / Instagram in-app browsers can break the Google Play hand-off: add a small tip */
        if (!isIOS && inApp) {
            document.querySelectorAll('.page-head .btn-row, .cta a.btn').forEach(function (el) {
                var p = document.createElement('p');
                p.className = 'inapp-tip';
                p.textContent = T.tip;
                el.parentNode.insertBefore(p, el.nextSibling);
            });
        }
        if (!isIOS) return;

        document.documentElement.classList.add('is-ios');

        /* Pop-up */
        var dlg = document.createElement('dialog');
        dlg.id = 'notify';
        dlg.setAttribute('aria-labelledby', 'notify-title');
        dlg.innerHTML =
            '<button type="button" class="close" aria-label="' + T.closeX + '" data-umami-event="Notify dialog close click" data-umami-event-location="notify dialog">&times;</button>' +
            '<div class="intro"><h2 id="notify-title">' + T.title + '</h2><p>' + T.intro + '</p></div>' +
            '<form id="notify-form" novalidate>' +
            '<label for="notify-email">' + T.label + '</label>' +
            '<input type="email" id="notify-email" name="email" autocomplete="email" inputmode="email" placeholder="you@example.com" required>' +
            '<div class="hp" aria-hidden="true"><label>Leave this empty <input type="text" name="website" tabindex="-1" autocomplete="off"></label></div>' +
            '<p class="status" id="notify-status" role="status" aria-live="polite"></p>' +
            '<button type="submit" class="btn btn-primary" data-umami-event="Notify me click" data-umami-event-location="notify dialog">' + T.submit + '</button>' +
            '<p class="fine">' + T.fine + ' <a href="privacy.html#email-signup" data-umami-event="Privacy Policy click" data-umami-event-location="notify dialog">' + T.privacy + '</a>.</p>' +
            '</form>' +
            '<div class="done" role="status"><h2>' + T.done + '</h2><p>' + T.thanks + '</p>' +
            '<button type="button" class="btn btn-primary close-done" data-umami-event="Notify dialog done click" data-umami-event-location="notify dialog">' + T.close + '</button></div>';
        document.body.appendChild(dlg);

        var form = dlg.querySelector('#notify-form');
        var email = dlg.querySelector('#notify-email');
        var status = dlg.querySelector('#notify-status');

        function openDialog(e) {
            if (e) e.preventDefault();
            if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
            setTimeout(function () { email.focus(); }, 50);
        }
        function closeDialog() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }

        /* Strip across the top of every page */
        var banner = document.createElement('div');
        banner.className = 'ios-banner';
        banner.innerHTML = T.banner + ' <button type="button" data-umami-event="Get notified click" data-umami-event-location="iPhone banner">' + T.bannerBtn + '</button>';
        banner.querySelector('button').addEventListener('click', openDialog);
        document.body.insertBefore(banner, document.body.firstChild);

        /* Main buttons: Google Play / Get the app  ->  Get notified */
        document.querySelectorAll('[data-app-link]').forEach(function (a) {
            a.setAttribute('href', '#notify');
            a.textContent = a.closest('nav') ? T.navBtn : T.btn;
            a.setAttribute('data-umami-event', 'Get notified click');
            a.addEventListener('click', openDialog);
        });
        /* Small "On iPhone? Get notified" lines and links that pointed at the homepage pop-up */
        document.querySelectorAll('.ios-note').forEach(function (n) { n.style.display = 'none'; });
        document.querySelectorAll('a[href="/#notify"]').forEach(function (a) { a.addEventListener('click', openDialog); });

        dlg.querySelector('.close').addEventListener('click', closeDialog);
        dlg.querySelector('.close-done').addEventListener('click', closeDialog);
        dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDialog(); });
        dlg.addEventListener('close', function () { dlg.classList.remove('sent'); status.textContent = ''; form.reset(); });

        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var value = email.value.trim().toLowerCase();
            status.textContent = '';
            if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value) || value.length > 254) {
                status.textContent = T.bad; email.focus(); return;
            }
            if (form.elements.website.value) { dlg.classList.add('sent'); return; }   /* hidden field filled in: a bot */
            var fb = CONFIG.firebase;
            var btn = form.querySelector('button[type="submit"]');
            btn.disabled = true;
            var url = 'https://firestore.googleapis.com/v1/projects/' + encodeURIComponent(fb.projectId) +
                '/databases/(default)/documents/waitList?documentId=' + encodeURIComponent(value) +
                '&key=' + encodeURIComponent(fb.apiKey);
            fetch(url, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ fields: {
                    email: { stringValue: value },
                    source: { stringValue: 'website' },
                    consent: { stringValue: 'Email me once when Nearby Village is available on the App Store' },
                    createdAt: { timestampValue: new Date().toISOString() }
                } })
            }).then(function (r) {
                /* 403/409: address already on the list. Same thank-you, so nobody can check who is on it. */
                if (r.ok || r.status === 403 || r.status === 409) {
                    dlg.classList.add('sent');
                    if (r.ok && window.umami) { try { umami.track('Notify signup completed'); } catch (err) {} }
                } else { throw new Error('HTTP ' + r.status); }
            }).catch(function (err) {
                console.warn('Sign-up failed', err);
                status.textContent = T.err;
            }).then(function () { btn.disabled = false; });
        });
    });
})();
