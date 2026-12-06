const fs = require('fs');
const path = require('path');

// 1. Read Dialogue Files
const enLines = fs.readFileSync('english_dialoges.txt', 'utf8').split(/\r?\n/).filter(l => l.trim().length > 0);
const hiLines = fs.readFileSync('hindi_dialoges.txt', 'utf8').split(/\r?\n/).filter(l => l.trim().length > 0);

// Asset matching
const assetFiles = fs.readdirSync('assets');
function findAsset(tag) {
  if (!tag) return 'assets/chp1-1.PNG';
  const normalizedTag = tag.toLowerCase().replace(/\s+/g, '');
  for (const f of assetFiles) {
    const baseName = f.replace(/\.[^.]+$/, '').toLowerCase().replace(/\s+/g, '');
    if (baseName === normalizedTag) {
      return 'assets/' + f;
    }
  }
  return 'assets/' + tag + '.jpg';
}

function parseLine(line) {
  let tag = '';
  let character = '';
  let text = '';
  
  const m = line.match(/^(Chp\d+-(?:bg)?\d+)\s*(.*)$/i);
  if (m) {
    tag = m[1].toLowerCase();
    let rest = m[2].trim();
    
    if (rest.startsWith('(')) {
      character = '';
      text = rest;
    } else {
      const colonIdx = rest.indexOf(':');
      if (colonIdx !== -1) {
        const charCandidate = rest.slice(0, colonIdx).trim();
        if (charCandidate.toLowerCase() === 'background' || charCandidate.toLowerCase() === 'पृष्ठभूमि') {
          character = '';
        } else {
          character = charCandidate;
        }
        text = rest.slice(colonIdx + 1).trim();
      } else {
        character = '';
        text = rest;
      }
    }
  } else {
    text = line.trim();
  }
  return { tag, character, text };
}

let sceneNum = 0;
const scenes = [];

for (let i = 0; i < enLines.length; i++) {
  const enRaw = enLines[i].trim();
  const hiRaw = hiLines[i].trim();
  
  if (enRaw.includes('>>> KAALDHAR GAME <<<') || enRaw.includes('>>> MAP GAME <<<') ||
      enRaw.includes('Kaaldhar game sequence') || enRaw.includes('aapka Map wala')) {
    continue;
  }
  
  sceneNum++;
  const enParsed = parseLine(enRaw);
  const hiParsed = parseLine(hiRaw);
  
  let charEn = enParsed.character;
  let charHi = hiParsed.character;
  
  // Specific fix for line 87 (scene 85): Grandmother speaking to Aariv
  if (sceneNum === 85 && !charEn) {
    charEn = 'Grandmother';
    charHi = 'दादी';
  }
  
  const tag = enParsed.tag || hiParsed.tag;
  const bgPath = findAsset(tag);
  
  scenes.push({
    id: sceneNum,
    lineNum: i + 1,
    tag: tag,
    bg: bgPath,
    characterEn: charEn,
    characterHi: charHi,
    en: enParsed.text,
    hi: hiParsed.text
  });
}

console.log('Total scenes parsed:', scenes.length);

// Clean overlay from base template CSS
function cleanBgOverlay(templateStr) {
  let res = templateStr;
  
  // Replace #bg-layer and #overlay-layer blocks
  const cleanBgCss = `/* =========================================
           BACKGROUND & OVERLAYS (NO DARK EFFECT)
        ========================================= */
        #bg-layer {
            position: absolute;
            inset: 0;
            background-size: cover;
            background-position: center;
            background-repeat: no-repeat;
            transition: opacity 0.3s ease-in-out;
            z-index: 1;
            filter: none !important;
            transform: none !important;
        }

        #bg-layer.fade-out { opacity: 0; }

        #overlay-layer {
            display: none !important;
        }`;

  res = res.replace(/#bg-layer\s*\{[\s\S]*?#overlay-layer\s*\{[\s\S]*?\}/, cleanBgCss);
  return res;
}

// Read and clean base template files
const earthTemplate = cleanBgOverlay(fs.readFileSync('earth.html', 'utf8'));
const normalTemplate = cleanBgOverlay(fs.readFileSync('normal.html', 'utf8'));
const waterTemplate = cleanBgOverlay(fs.readFileSync('water.html', 'utf8'));

// Also update base template files on disk so they don't have the dark effect
fs.writeFileSync('earth.html', earthTemplate, 'utf8');
fs.writeFileSync('normal.html', normalTemplate, 'utf8');
fs.writeFileSync('water.html', waterTemplate, 'utf8');
console.log('Updated base templates earth.html, normal.html, water.html without dark overlays');

// Function to generate individual HTML for a scene
function generateSceneHtml(scene, index, total) {
  let templateType = 'earth';
  let baseTemplate = earthTemplate;
  
  if (scene.id <= 62) {
    templateType = 'earth';
    baseTemplate = earthTemplate;
  } else if (scene.id <= 114) {
    templateType = 'normal';
    baseTemplate = normalTemplate;
  } else {
    templateType = 'water';
    baseTemplate = waterTemplate;
  }
  
  // Determine PREV and NEXT paths
  let prevPath = '';
  let nextPath = '';
  
  // PREV PATH
  if (scene.id === 1) {
    prevPath = '';
  } else if (scene.id === 56) {
    prevPath = 'chp1-55.html';
  } else if (scene.id === 97) {
    prevPath = 'chp1-96.html';
  } else {
    prevPath = `chp1-${scene.id - 1}.html`;
  }
  
  // NEXT PATH
  if (scene.id === 55) {
    nextPath = '001-A-chp1-kaaldhar/index.html';
  } else if (scene.id === 96) {
    nextPath = '002-B-chp2-map/index.html';
  } else if (scene.id === total) {
    nextPath = 'chp1-winn/chapter1-win.html';
  } else {
    nextPath = `chp1-${scene.id + 1}.html`;
  }
  
  const sceneDataJson = JSON.stringify([{
    id: scene.id,
    bg: scene.bg,
    character: scene.characterEn,
    characterEn: scene.characterEn,
    characterHi: scene.characterHi,
    en: scene.en,
    hi: scene.hi
  }], null, 4);
  
  let html = baseTemplate;
  
  // Replace Title
  html = html.replace(/<title>.*?<\/title>/i, `<title>Chapter 1 — Scene ${scene.id}</title>`);
  
  // Replace PREV_SCENE_PATH & NEXT_SCENE_PATH
  html = html.replace(/const PREV_SCENE_PATH\s*=\s*".*?";/, `const PREV_SCENE_PATH = "${prevPath}";`);
  html = html.replace(/const NEXT_SCENE_PATH\s*=\s*".*?";/, `const NEXT_SCENE_PATH = "${nextPath}";`);
  
  // Replace sceneData
  html = html.replace(/const sceneData\s*=\s*\[[\s\S]*?\];/m, `const sceneData = ${sceneDataJson};`);
  
  // Set initial inline background on #bg-layer (with no filter, crisp cover)
  html = html.replace(/<div id="bg-layer"[^>]*><\/div>/, `<div id="bg-layer" style="background-image: url('${scene.bg}');"></div>`);
  
  // Ensure Character Name DOM ref
  if (!html.includes('const characterNameEl =')) {
    html = html.replace(
      "const dialogueTextEl = document.getElementById('dialogue-text');",
      "const dialogueTextEl = document.getElementById('dialogue-text');\n        const characterNameEl = document.getElementById('character-name');"
    );
  }
  
  // Set character name in HTML container directly if available
  const initialChar = scene.characterEn;
  if (initialChar) {
    html = html.replace(/<div id="character-name"[^>]*>.*?<\/div>/, `<div id="character-name" style="display: block;">${initialChar}</div>`);
  } else {
    html = html.replace(/<div id="character-name"[^>]*>.*?<\/div>/, `<div id="character-name" style="display: none;"></div>`);
  }

  // Update Buttons for navigation (using goToPrevScene / goToNextScene)
  if (templateType === 'earth') {
    if (!prevPath) {
      html = html.replace(
        /<button class="nav-btn soil-panel" id="prev-btn"[^>]*>/,
        '<button class="nav-btn soil-panel" id="prev-btn" style="opacity: 0.3; cursor: not-allowed; pointer-events: none;" disabled aria-disabled="true" aria-label="No Previous Scene">'
      );
    } else {
      html = html.replace(
        /<button class="nav-btn soil-panel" id="prev-btn"[^>]*>/,
        '<button class="nav-btn soil-panel" id="prev-btn" onclick="goToPrevScene()" aria-label="Previous Scene">'
      );
    }
    
    html = html.replace(
      /<button class="nav-btn soil-panel" id="next-btn"[^>]*>/,
      '<button class="nav-btn soil-panel" id="next-btn" onclick="goToNextScene()" aria-label="Next Scene" disabled style="opacity: 0.35; cursor: not-allowed; pointer-events: none;">'
    );
  } else if (templateType === 'normal') {
    if (!prevPath) {
      html = html.replace(
        /<button class="nav-btn glass-panel" id="prev-btn"[^>]*>/,
        '<button class="nav-btn glass-panel" id="prev-btn" style="opacity: 0.3; cursor: not-allowed; pointer-events: none;" disabled aria-disabled="true" aria-label="No Previous Scene">'
      );
    } else {
      html = html.replace(
        /<button class="nav-btn glass-panel" id="prev-btn"[^>]*>/,
        '<button class="nav-btn glass-panel" id="prev-btn" onclick="goToPrevScene()" aria-label="Previous Scene">'
      );
    }
    
    html = html.replace(
      /<button class="nav-btn glass-panel" id="next-btn"[^>]*>/,
      '<button class="nav-btn glass-panel" id="next-btn" onclick="goToNextScene()" aria-label="Next Scene" disabled style="opacity: 0.35; cursor: not-allowed; pointer-events: none;">'
    );
  } else if (templateType === 'water') {
    if (!prevPath) {
      html = html.replace(
        /<button class="nav-btn liquid-glass" id="prev-btn"[^>]*>/,
        '<button class="nav-btn liquid-glass" id="prev-btn" style="opacity: 0.3; cursor: not-allowed; pointer-events: none;" disabled aria-disabled="true" aria-label="No Previous Scene">'
      );
    } else {
      html = html.replace(
        /<button class="nav-btn liquid-glass" id="prev-btn"[^>]*>/,
        '<button class="nav-btn liquid-glass" id="prev-btn" onclick="goToPrevScene()" aria-label="Previous Scene">'
      );
    }
    
    html = html.replace(
      /<button class="nav-btn liquid-glass" id="next-btn"[^>]*>/,
      '<button class="nav-btn liquid-glass" id="next-btn" onclick="goToNextScene()" aria-label="Next Scene" disabled style="opacity: 0.35; cursor: not-allowed; pointer-events: none;">'
    );
  }
  
  // Custom Script Injection: includes typing lock, image preloader, goToNextScene, goToPrevScene, keyboard navigation
  const customScriptInjection = `
        isTyping = true;
        const nextBtn = document.getElementById('next-btn');

        function setNextButtonState(enabled) {
            if (!nextBtn) return;
            if (enabled && !isTyping && NEXT_SCENE_PATH && NEXT_SCENE_PATH.trim().length > 0) {
                nextBtn.removeAttribute('disabled');
                nextBtn.disabled = false;
                nextBtn.style.opacity = '1';
                nextBtn.style.pointerEvents = 'auto';
                nextBtn.style.cursor = 'pointer';
                nextBtn.setAttribute('aria-disabled', 'false');
            } else {
                nextBtn.setAttribute('disabled', 'true');
                nextBtn.disabled = true;
                nextBtn.style.opacity = '0.35';
                nextBtn.style.pointerEvents = 'none';
                nextBtn.style.cursor = 'not-allowed';
                nextBtn.setAttribute('aria-disabled', 'true');
            }
        }

        function goToNextScene() {
            if (isTyping) {
                console.log('Dialogue is typing. Next scene blocked.');
                return;
            }
            if (NEXT_SCENE_PATH && NEXT_SCENE_PATH.trim().length > 0) {
                window.location.href = NEXT_SCENE_PATH;
            }
        }

        function goToPrevScene() {
            if (typingTimeout) {
                clearTimeout(typingTimeout);
                typingTimeout = null;
            }
            if (PREV_SCENE_PATH && PREV_SCENE_PATH.trim().length > 0) {
                window.location.href = PREV_SCENE_PATH;
            }
        }

        function isEditableElement(el) {
            if (!el || el.nodeType !== 1) return false;
            const tag = el.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return true;
            if (el.isContentEditable) return true;
            return false;
        }

        function handleKeyboardNavigation(event) {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            if (event.ctrlKey || event.metaKey || event.altKey) return;
            const active = document.activeElement;
            if (isEditableElement(active) || isEditableElement(event.target)) return;
            if (diaryBox && diaryBox.classList.contains('active')) return;

            event.preventDefault();
            event.stopPropagation();
            event.stopImmediatePropagation();

            if (event.key === 'ArrowRight') {
                if (isTyping) {
                    console.log('Dialogue is typing. ArrowRight navigation blocked.');
                    return;
                }
                goToNextScene();
            } else if (event.key === 'ArrowLeft') {
                goToPrevScene();
            }
        }
        window.addEventListener('keydown', handleKeyboardNavigation, true);

        const preloadedImages = new Map();
        function preloadImage(url) {
            if (!url) return Promise.resolve(false);
            if (preloadedImages.has(url)) return preloadedImages.get(url);
            const img = new Image();
            img.decoding = 'async';
            const extensions = ['.png', '.PNG', '.jpg', '.jpeg', '.webp'];
            const p = new Promise(resolve => {
                img.onload = () => resolve(true);
                img.onerror = () => {
                    let extIndex = 0;
                    const basePath = url.replace(/\\.[a-zA-Z0-9]+$/, '');
                    function tryNextExt() {
                        if (extIndex < extensions.length) {
                            const testUrl = basePath + extensions[extIndex++];
                            if (testUrl === url) {
                                tryNextExt();
                                return;
                            }
                            const altImg = new Image();
                            altImg.onload = () => {
                                getCurrentScene().bg = testUrl;
                                if (bgLayer) bgLayer.style.backgroundImage = \`url('\${testUrl}')\`;
                                resolve(true);
                            };
                            altImg.onerror = tryNextExt;
                            altImg.src = testUrl;
                        } else {
                            resolve(false);
                        }
                    }
                    tryNextExt();
                };
                img.src = url;
            });
            preloadedImages.set(url, p);
            return p;
        }

        function renderScene() {
            const data = getCurrentScene();
            if (bgFadeTimeout) { clearTimeout(bgFadeTimeout); bgFadeTimeout = null; }

            preloadImage(data.bg).then(() => {
                if (getCurrentScene() !== data) return;
                bgLayer.classList.add('fade-out');
                bgFadeTimeout = setTimeout(() => {
                    bgLayer.style.backgroundImage = \`url('\${data.bg}')\`;
                    bgLayer.classList.remove('fade-out');
                    bgFadeTimeout = null;
                }, 120);
            });

            if (characterNameEl) {
                const charName = currentLang === 'hi' ? (data.characterHi || data.character) : (data.characterEn || data.character);
                if (charName && charName.trim().length > 0) {
                    characterNameEl.textContent = charName;
                    characterNameEl.style.display = 'block';
                } else {
                    characterNameEl.textContent = '';
                    characterNameEl.style.display = 'none';
                }
            }

            startTyping(data[currentLang]);
        }

        const TYPING_SPEED = 28;

        function startTyping(text) {
            if (typingTimeout) {
                clearTimeout(typingTimeout);
                typingTimeout = null;
            }
            isTyping = false;
            dialogueTextEl.textContent = '';
            setNextButtonState(false); // Lock next button while typing!

            if (!text || text.trim().length === 0) {
                setNextButtonState(true);
                return;
            }

            let charIndex = 0;
            const totalChars = text.length;
            isTyping = true;

            function typeNextChar() {
                if (charIndex < totalChars) {
                    charIndex++;
                    dialogueTextEl.textContent = text.slice(0, charIndex);
                    typingTimeout = setTimeout(typeNextChar, TYPING_SPEED);
                } else {
                    isTyping = false;
                    typingTimeout = null;
                    setNextButtonState(true); // Unlock next button when typing finishes!
                }
            }
            typeNextChar();
        }

        function changeLanguage(lang) {
            if (lang !== 'en' && lang !== 'hi') lang = 'en';
            currentLang = lang;
            try { localStorage.setItem(LANG_KEY, lang); } catch (e) { }
            langOptions.forEach(opt => {
                const isSel = opt.dataset.lang === lang;
                opt.classList.toggle('selected', isSel);
                opt.setAttribute('aria-checked', isSel ? 'true' : 'false');
            });
            const data = getCurrentScene();
            if (characterNameEl) {
                const charName = currentLang === 'hi' ? (data.characterHi || data.character) : (data.characterEn || data.character);
                if (charName && charName.trim().length > 0) {
                    characterNameEl.textContent = charName;
                    characterNameEl.style.display = 'block';
                } else {
                    characterNameEl.textContent = '';
                    characterNameEl.style.display = 'none';
                }
            }
            startTyping(data[currentLang]);
        }
`;

  // Lookahead replacement to cleanly inject script
  if (templateType === 'normal') {
    html = html.replace(/const preloadedImages = new Map\(\);[\s\S]*?(?=function toggleSettings)/, customScriptInjection);
  } else {
    html = html.replace(/const preloadedImages = new Map\(\);[\s\S]*?(?=function handleLangOptionKey)/, customScriptInjection);
  }

  // Ensure isTyping state variable is declared and set to true on load
  if (!html.includes('let isTyping')) {
    html = html.replace('let typingTimeout = null;', 'let typingTimeout = null;\n        let isTyping = true;');
  } else {
    html = html.replace(/let isTyping\s*=\s*(?:false|true);/, 'let isTyping = true;');
  }

  // Remove any legacy keyboard navigation listener that directly sets window.location.href
  html = html.replace(
    /\/\/ ==========================================\s*\r?\n\s*\/\/ KEYBOARD NAVIGATION[\s\S]*?window\.addEventListener\('keydown'[\s\S]*?\r?\n\s*\}\);/,
    `window.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (settingsDropdown && settingsDropdown.classList.contains('active')) closeSettings();
                if (diaryBox && diaryBox.classList.contains('active')) closeDiaryBox();
            }
        });`
  );
  
  return html;
}

// Generate all files
console.log('Generating HTML files...');
for (let i = 0; i < scenes.length; i++) {
  const scene = scenes[i];
  const fileName = `chp1-${scene.id}.html`;
  const fileContent = generateSceneHtml(scene, i, scenes.length);
  fs.writeFileSync(fileName, fileContent, 'utf8');
}
console.log(`Successfully generated ${scenes.length} HTML files (chp1-1.html to chp1-${scenes.length}.html) with clean background and arrow navigation!`);
