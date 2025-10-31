function runAffinity() {
  function extractRebirthCount(container){
    const imgs = Array.from(container.querySelectorAll('img[src*="rebirth_num_"]'));
    if (imgs.length === 0) return 0;
    const digits = imgs.map((img, i) => {
      const src = img.src;
      const match = src.match(/rebirth_num_(\d+)\.png/);
      if (!match) return '';
      const raw = match[1];
      if (i === 0) {
        return String(parseInt(raw, 10));
      } else {
        return String(parseInt(raw, 10) / 10);
      }
    });
    return parseInt(digits.reverse().join('')) || 0;
  }

  function extractFriendlyLevel(container){
    const imgs = Array.from(container.querySelectorAll('img[src*="friendly/num_"]'));
    if (imgs.length < 2) return 0;
    const tenMatch = imgs[0].src.match(/num_(\d+)\.png/);
    const oneMatch = imgs[1].src.match(/num_(\d+)\.png/);
    if (!tenMatch || !oneMatch) return 0;
    const ten = parseInt(tenMatch[1], 10) / 10;
    const one = parseInt(oneMatch[1], 10);
    return parseInt(ten + '' + one);
  }

  const results = [];
  document.querySelectorAll('form[action*="characterDetail"]').forEach(form => {
    const idx = form.querySelector('input[name="idx"]').value;
    const friendlyContainer = form.querySelector('.character_friendly');
    const rebirthContainer = form.querySelector('.character_friendly_container, .character_friendly_deluxe_container');

    const friendlyLevel = friendlyContainer ? extractFriendlyLevel(friendlyContainer) : 0;
    const rebirthCount = rebirthContainer ? extractRebirthCount(rebirthContainer) : 0;
    const intimacyLv = rebirthCount * 100 + friendlyLevel;

    results.push(`ID:${idx}｜限界突破:${rebirthCount}｜親密度:${friendlyLevel}｜親密度Lv:${intimacyLv}`);
  });

  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.top = '10px';
  container.style.left = '10px';
  container.style.zIndex = '9999';
  container.style.background = 'white';
  container.style.border = '1px solid #ccc';
  container.style.padding = '1em';
  container.style.maxHeight = '90vh';
  container.style.overflow = 'auto';
  container.style.fontFamily = 'monospace';
  container.style.fontSize = '14px';

  const title = document.createElement('div');
  title.textContent = 'オンゲキ キャラクター親密度Lv一覧';
  title.style.fontWeight = 'bold';
  title.style.marginBottom = '0.5em';
  container.appendChild(title);

  const list = document.createElement('pre');
  list.textContent = results.join('\n');
  container.appendChild(list);

  document.body.appendChild(container);
}
