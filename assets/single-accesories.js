(function () {
    const root = document.querySelector('.acc-page');
    const $ = s => root.querySelector(s);
    const all = s => root.querySelectorAll(s);
    const { name, sku, phone } = root.dataset;
    const price = Number(root.dataset.price);
    const money = n => n.toLocaleString('en-IN');
    const main = $('#accMain');
    const stage = main.parentElement;
    let qty = 1;

    all('.acc-page-thumbs button').forEach(btn => btn.addEventListener('click', () => {
        main.src = btn.querySelector('img').src;
        all('.acc-page-thumbs button').forEach(b => b.classList.toggle('on', b === btn));
    }));

    stage.addEventListener('pointermove', e => {
        if (e.pointerType !== 'mouse') return;
        const r = stage.getBoundingClientRect();
        main.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
        main.style.transform = 'scale(2)';
    });
    stage.addEventListener('pointerleave', () => main.style.transform = '');

    function update() {
        const extras = [...all('.acc-page-item input:checked')];
        const total = extras.reduce((sum, x) => sum + Number(x.dataset.price), price * qty);
        $('#accQty').textContent = qty;
        $('#accTotal').textContent = money(price * qty);
        $('#accBundle').textContent = money(total);
        const added = extras.map(x => ' + ' + x.dataset.name).join('');
        const msg = `Hi, I want ${name} (${sku}) x ${qty}${added}. Total: ₹${money(total)}`;
        $('#accOrder').href = `https://wa.me/${phone}?text=${encodeURIComponent(msg)}`;
    }

    all('[data-qty]').forEach(b => b.addEventListener('click', () => {
        qty = Math.max(1, qty + Number(b.dataset.qty));
        update();
    }));
    all('.acc-page-item input').forEach(x => x.addEventListener('change', update));

    function checkFit() {
        const model = $('#accModel').value;
        const year = Number($('#accYear').value);
        const out = $('#accFit');
        if (!model || !year) return out.textContent = out.dataset.empty;
        const fits = [...all('[data-fit]')].some(f =>
            f.dataset.model === model && year >= Number(f.dataset.from) && year <= Number(f.dataset.to));
        out.textContent = fits ? out.dataset.yes : out.dataset.no;
    }
    $('#accModel').addEventListener('change', checkFit);
    $('#accYear').addEventListener('change', checkFit);

    update();
})();