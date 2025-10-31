function runAffinityTotal() {
  // getRequiredPointsForLevel(level) と getIntimacyLevel(points) はすでに定義済みとする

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

  const levels = [];
  document.querySelectorAll('form[action*="characterDetail"]').forEach(form => {
    const friendlyContainer = form.querySelector('.character_friendly');
    const rebirthContainer = form.querySelector('.character_friendly_container, .character_friendly_deluxe_container');

    const friendlyLevel = friendlyContainer ? extractFriendlyLevel(friendlyContainer) : 0;
    const rebirthCount = rebirthContainer ? extractRebirthCount(rebirthContainer) : 0;
    const intimacyLv = rebirthCount * 100 + friendlyLevel;

    levels.push(intimacyLv);
  });

  const totalPoints = levels.map(getRequiredPointsForLevel).reduce((a,b)=>a+b, 0);
  const totalLevel = getIntimacyLevel(totalPoints);

  const container = document.createElement('div');
  container.style.position = 'fixed';
  container.style.top = '10px';
  container.style.left = '10px';
  container.style.zIndex = '9999';
  container.style.background = 'white';
  container.style.border = '1px solid #ccc';
  container.style.padding = '1em';
  container.style.fontFamily = 'monospace';
  container.style.fontSize = '14px';

  container.textContent = `合計親密度Lv: ${totalLevel}`;
  document.body.appendChild(container);
}

function getIntimacyLevel(points) {
    let p = Math.max(0, Math.floor(points * 100));
    let level = 0;

    while (true) {
        let required;

        if (level < 1000) {
            let baseRequired = (6 + Math.floor((level % 100) / 10) * 6) * 100;
            const hundreds = Math.floor(level / 100);
            let multiplier;

            if (hundreds <= 5) {
                multiplier = 100 + 20 * hundreds;
            } else if (hundreds === 6 || hundreds === 8) {
                multiplier = 380;
            } else if (hundreds === 7 || hundreds === 9) {
                multiplier = 520;
            } else {
                multiplier = 100;
            }

            required = Math.ceil((baseRequired * multiplier) / 100);
        } else {
            required = 31200;
        }

        if (p < required) break;

        p -= required;
        level++;
    }

    return level;
}

function getRequiredPointsForLevel(level) {
    if (level <= 0) return 0;

    let total = 0;

    for (let lv = 0; lv < level; lv++) {
        let required;

        if (lv < 1000) {
            let baseRequired = 6 + Math.floor((lv % 100) / 10) * 6;
            const hundreds = Math.floor(lv / 100);
            let multiplier;

            if (hundreds <= 5) {
                multiplier = 1.0 + 0.2 * hundreds;
            } else if (hundreds === 6 || hundreds === 8) {
                multiplier = 3.8;
            } else if (hundreds === 7 || hundreds === 9) {
                multiplier = 5.2;
            } else {
                multiplier = 1.0;
            }

            required = baseRequired * multiplier;
        } else {
            required = 312;
        }

        total += required;
    }

    return parseFloat(total.toFixed(2));
}
