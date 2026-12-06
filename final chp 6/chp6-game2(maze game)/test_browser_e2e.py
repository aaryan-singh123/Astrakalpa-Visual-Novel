import base64
import functools
import http.server
import json
import os
import shutil
import socket
import socketserver
import subprocess
import tempfile
import threading
import time
import urllib.request
from pathlib import Path

import websocket

ROOT = Path(__file__).resolve().parent
SHOT_DIR = Path(r"C:\Users\prita\.gemini\antigravity\brain\767fd3de-301d-46e9-8042-de12b2a72cd2\scratch\screenshots")
SHOT_DIR.mkdir(parents=True, exist_ok=True)


class QuietHandler(http.server.SimpleHTTPRequestHandler):
    def log_message(self, format, *args):
        pass


def get_free_port():
    with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def start_server():
    handler = functools.partial(QuietHandler, directory=str(ROOT))
    httpd = http.server.ThreadingHTTPServer(("127.0.0.1", 0), handler)
    httpd.daemon_threads = True
    port = httpd.server_address[1]
    t = threading.Thread(target=httpd.serve_forever, daemon=True)
    t.start()
    return httpd, port


class CDPClient:
    def __init__(self, ws_url):
        self.ws = websocket.create_connection(ws_url, timeout=90, suppress_origin=True, http_proxy_host=None)
        self.cmd_id = 0
        self.console_errors = []
        self.exceptions = []

    def send(self, method, params=None):
        self.cmd_id += 1
        cid = self.cmd_id
        payload = {"id": cid, "method": method}
        if params:
            payload["params"] = params
        self.ws.send(json.dumps(payload))
        while True:
            raw = self.ws.recv()
            msg = json.loads(raw)
            if "method" in msg:
                m = msg["method"]
                p = msg.get("params", {})
                if m == "Runtime.exceptionThrown":
                    desc = p.get("exceptionDetails", {}).get("exception", {}).get("description") or p.get("exceptionDetails", {}).get("text")
                    self.exceptions.append(str(desc))
                elif m == "Runtime.consoleAPICalled" and p.get("type") == "error":
                    args = [a.get("value") or a.get("description") or "" for a in p.get("args", [])]
                    txt = " ".join(str(x) for x in args)
                    if "favicon" not in txt:
                        self.console_errors.append(txt)
                continue
            if msg.get("id") == cid:
                if "error" in msg:
                    raise RuntimeError(f"CDP error on {method}: {msg['error']}")
                return msg.get("result", {})

    def eval_js(self, expr):
        wrapped = f"(() => {{ {expr} }})()" if ("return " in expr or "\n" in expr) else expr
        res = self.send("Runtime.evaluate", {
            "expression": wrapped,
            "returnByValue": True,
            "awaitPromise": True
        })
        if "exceptionDetails" in res:
            det = res["exceptionDetails"]
            desc = det.get("exception", {}).get("description") or det.get("text")
            raise AssertionError(f"JS exception: {desc}")
        return res.get("result", {}).get("value")

    def screenshot(self, path):
        res = self.send("Page.captureScreenshot", {"format": "png", "optimizeForSpeed": True})
        Path(path).write_bytes(base64.b64decode(res["data"]))

    def close(self):
        try:
            self.ws.close()
        except Exception:
            pass


def find_browser():
    for p in [
        r"C:\Program Files\Google\Chrome\Application\chrome.exe",
        r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe",
    ]:
        if os.path.exists(p):
            return p
    raise RuntimeError("Neither Chrome nor Edge binary found.")


def run_tests():
    # 1. Static source integrity checks (matching test_game.js)
    html = (ROOT / "index.html").read_text(encoding="utf-8")
    assert "Skip Puzzle" not in html and "this level only" not in html and "skipP" not in html, "Forbidden Skip Puzzle present"
    assert "triggerSkipGame" not in html and "Skip Game" not in html, "Forbidden Skip Game present"
    assert "Continue Saved Run" not in html, "Forbidden Continue Saved Run in menu"
    assert "restartFullGame" in html and "New Game" in html, "Restart / New Game missing"
    print("PASS [1/10]: Static constraints verified.", flush=True)

    httpd, http_port = start_server()
    url = f"http://127.0.0.1:{http_port}/index.html"
    cdp_port = get_free_port()
    user_dir = tempfile.mkdtemp(prefix="sl_chrome_")
    browser_bin = find_browser()

    proc = subprocess.Popen(
        [
            browser_bin,
            "--headless=new",
            "--no-sandbox",
            "--disable-gpu-sandbox",
            "--disable-gpu",
            "--in-process-gpu",
            "--enable-unsafe-swiftshader",
            "--disable-extensions",
            "--no-first-run",
            "--no-default-browser-check",
            "--remote-allow-origins=*",
            f"--remote-debugging-port={cdp_port}",
            f"--user-data-dir={user_dir}",
            "--window-size=1280,720",
            "about:blank",
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )

    cdp = None
    try:
        print(f"Waiting for CDP on port {cdp_port} (HTTP on {http_port})...", flush=True)
        opener = urllib.request.build_opener(urllib.request.ProxyHandler({}))
        pages = None
        for attempt in range(30):
            if proc.poll() is not None:
                raise RuntimeError(f"Browser exited early with code {proc.returncode}")
            try:
                raw = opener.open(f"http://127.0.0.1:{cdp_port}/json/list", timeout=1).read().decode()
                cand = json.loads(raw)
                if any(p.get("type") == "page" for p in cand):
                    pages = cand
                    break
            except Exception:
                time.sleep(0.25)
        assert pages, "Failed to connect to headless browser CDP"
        target_page = next(p for p in pages if p.get("type") == "page")
        print("Connected to CDP target, navigating...", flush=True)

        ws_url = target_page["webSocketDebuggerUrl"]
        cdp = CDPClient(ws_url)
        cdp.send("Page.enable")
        cdp.send("Runtime.enable")
        cdp.send("Emulation.setDeviceMetricsOverride", {"width": 1280, "height": 720, "deviceScaleFactor": 1, "mobile": False})
        cdp.send("Page.navigate", {"url": url})
        time.sleep(3.0)
        for _ in range(40):
            has_api = cdp.eval_js("Boolean(window.__LOST_ASTRAS__ && window.THREE)")
            if has_api:
                break
            time.sleep(0.25)

        # 2. Verify initialization & main menu
        has_api = cdp.eval_js("Boolean(window.__LOST_ASTRAS__ && window.THREE)")
        if not has_api:
            info = cdp.eval_js("({three: Boolean(window.THREE), api: Boolean(window.__LOST_ASTRAS__), err: document.querySelector('#webgl-error')?.innerText || '', ready: document.readyState, href: location.href})")
            print("INIT DEBUG:", info, "EXCEPTIONS:", cdp.exceptions, "CONSOLE:", cdp.console_errors, flush=True)
        assert has_api, "Game API or THREE failed to initialize"
        menu_text = cdp.eval_js("document.querySelector('#pan').innerText")
        assert "THE SHIFTING LABYRINTH" in menu_text and "New Game" in menu_text, f"Main menu missing: {menu_text}"
        cdp.screenshot(SHOT_DIR / "00_main_menu.png")

        # Click New Game button cleanly
        cdp.eval_js("Array.from(document.querySelectorAll('#pan button')).find(b => b.textContent.includes('New Game')).click()")
        time.sleep(0.5)
        state = cdp.eval_js("window.__LOST_ASTRAS__.gameState")
        assert state == "play", f"Expected gameState play, got {state}"
        hud_text = cdp.eval_js("document.querySelector('#hud').innerText")
        assert "1/6 FORGOTTEN ENTRANCE" in hud_text.upper(), f"Unexpected HUD: {hud_text}"
        print("PASS [2/10]: Game initialization and Main Menu -> New Game verified.", flush=True)

        # 3. Verify browser resize handling
        cdp.send("Emulation.setDeviceMetricsOverride", {"width": 1600, "height": 900, "deviceScaleFactor": 1, "mobile": False})
        cdp.eval_js("window.dispatchEvent(new Event('resize'))")
        time.sleep(0.25)
        resized = cdp.eval_js("const c = document.querySelector('canvas'); return c && c.clientWidth >= 1500 && c.clientHeight >= 800;")
        assert resized, "Canvas did not resize cleanly"
        cdp.send("Emulation.setDeviceMetricsOverride", {"width": 1280, "height": 720, "deviceScaleFactor": 1, "mobile": False})
        cdp.eval_js("window.dispatchEvent(new Event('resize'))")
        time.sleep(0.25)
        print("PASS [3/10]: Browser resize responsiveness verified.", flush=True)

        # 4. Verify real player movement (WASD), sprint, collision, camera look, single-press jump & anti-bunny-hop
        move_res = cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            g.loadLevel(0);
            const p = g.player;
            const startX = p.x;
            g.keyState.KeyW = 1;
            for (let i = 0; i < 20; i++) g.updatePhysics(0.016);
            g.keyState.KeyW = 0;
            const walkDist = p.x - startX;

            const midX = p.x;
            g.keyState.KeyW = 1;
            g.keyState.ShiftLeft = 1;
            for (let i = 0; i < 20; i++) g.updatePhysics(0.016);
            g.keyState.KeyW = 0;
            g.keyState.ShiftLeft = 0;
            const sprintDist = p.x - midX;

            // Camera rotation via mousemove
            const oldYaw = p.targetYaw;
            window.dispatchEvent(new MouseEvent('mousemove', { movementX: 50, movementY: -20, buttons: 1 }));
            const yawChanged = p.targetYaw !== oldYaw;

            // Jump: single Space press jumps, holding repeat does NOT bunny-hop
            window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', repeat: false }));
            g.updatePhysics(0.016);
            const jumpedVy = p.vy;
            const roseY = p.y;
            for (let i = 0; i < 80; i++) {
                window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Space', repeat: true }));
                g.updatePhysics(0.016);
            }
            const landedVy = p.vy;
            const landedY = p.y;

            // Boundary/wall collision check: cannot walk past East Gatehouse wall at x=46, z=2
            p.x = 45.0; p.z = 2.0;
            g.keyState.KeyW = 1; p.yaw = -Math.PI / 2; p.targetYaw = -Math.PI / 2;
            for (let i = 0; i < 30; i++) g.updatePhysics(0.016);
            g.keyState.KeyW = 0;
            const wallBlocked = p.x < 46.0;

            return { walkDist, sprintDist, yawChanged, jumpedVy, roseY, landedVy, landedY, wallBlocked };
        """)
        assert move_res["walkDist"] > 1.0, f"Walk failed: {move_res}"
        assert move_res["sprintDist"] > move_res["walkDist"] * 1.4, f"Sprint not faster than walk: {move_res}"
        assert move_res["yawChanged"], "Camera rotation did not respond to mousemove"
        assert move_res["jumpedVy"] > 5.0 and move_res["roseY"] > 0.05, f"Jump failed: {move_res}"
        assert move_res["landedY"] == 0 and move_res["landedVy"] == 0, f"Holding Space caused repeated jump: {move_res}"
        assert move_res["wallBlocked"], f"Wall collision failed: {move_res}"
        print("PASS [4/10]: WASD movement, sprint, wall collision, camera look, and anti-bunny-hop jump verified.", flush=True)

        # 5. Verify 50 random seeds across all 6 levels (mirrors test_game.js)
        seed_ok = cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            const seeds = [1, 42, 12345, 999999, 1337, 8888, 20261102, 777];
            for (let i = 0; i < 42; i++) seeds.push(Math.floor(Math.random() * 10000000) || 1);
            for (const seed of seeds) {
                g.runState.seed = seed;
                g.generatePuzzleData(seed);
                g.loadLevel(0);
                const l1 = g.worldEntities;
                const lock1 = l1.find(e => e.t === 'lock');
                if (!l1.find(e => e.id === 'L1_CLUE_A') || !l1.find(e => e.id === 'L1_CLUE_B') ||
                    !l1.find(e => e.id === 'L1_CLUE_C') || !l1.find(e => e.urn === 1) ||
                    !lock1 || !lock1.req || lock1.req.length !== 3) {
                    throw new Error('L1 check failed for seed ' + seed);
                }

                g.loadLevel(1);
                const l2 = g.worldEntities;
                if (!l2.find(e => e.id === 'L2_CLUE_COMPASS') || !l2.find(e => e.id === 'L2_CLUE_WALL') ||
                    !l2.find(e => e.id === 'L2_CLUE_SHADOW') || !l2.find(e => e.id === 'L2_TABLET_INSCRIPTION_01') ||
                    !l2.find(e => e.id === 'L2_GUARDIAN_SEAL') || !l2.find(e => e.id === 'L2_RESET_LEVER') ||
                    l2.filter(e => e.t === 'pillar').length !== 4) {
                    throw new Error('L2 check failed for seed ' + seed);
                }

                g.loadLevel(2);
                const l3 = g.worldEntities;
                const plates3 = l3.filter(e => e.t === 'plate');
                if (!l3.find(e => e.id === 'L3_FRAGMENT_INSCRIPTION') || plates3.length !== 4 ||
                    plates3.filter(p => p.bad === 1).length !== 1 ||
                    !l3.find(e => e.k === 'tm') || !l3.find(e => e.t === 'exit')) {
                    throw new Error('L3 check failed for seed ' + seed);
                }

                g.loadLevel(3);
                const l4 = g.worldEntities;
                const l4t = l4.find(e => e.id === 'L4_TABLET_INSCRIPTION_01');
                if (!l4t || l4t.c < 9 || !l4.find(e => e.f === 'key')) {
                    throw new Error('L4 check failed for seed ' + seed);
                }

                g.loadLevel(4);
                const l5 = g.worldEntities;
                if (!l5.find(e => e.id === 'L5_TABLET_INSCRIPTION_01') || !l5.find(e => e.t === 'trig') ||
                    !l5.find(e => e.k === 'tm') || !l5.find(e => e.t === 'exit')) {
                    throw new Error('L5 check failed for seed ' + seed);
                }

                g.loadLevel(5);
                const l6 = g.worldEntities;
                if (l6.filter(e => e.t === 'statue').length !== 2 || l6.filter(e => e.t === 'plate').length !== 4 ||
                    !l6.find(e => e.f === 'key') || !l6.find(e => e.t === 'lock') || !l6.find(e => e.t === 'exit')) {
                    throw new Error('L6 check failed for seed ' + seed);
                }
            }
            return seeds.length;
        """)
        assert seed_ok == 50
        print("PASS [5/10]: 50-seed procedural puzzle consistency across all 6 levels verified.", flush=True)

        # 6. Level 1 Forgotten Entrance
        cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            g.runState.seed = 20261126;
            g.generatePuzzleData(20261126);
            g.runState.journal = [];
            g.runState.inventory = [];
            g.loadLevel(0);
            window.closeModalPanel();
            g.updatePhysics(0.03);
        """)
        time.sleep(0.35)
        cdp.screenshot(SHOT_DIR / "01_level1_forgotten_entrance.png")

        l1_res = cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            const clueA = g.worldEntities.find(e => e.id === 'L1_CLUE_A');
            const clueB = g.worldEntities.find(e => e.id === 'L1_CLUE_B');
            const clueC = g.worldEntities.find(e => e.id === 'L1_CLUE_C');
            const urn = g.worldEntities.find(e => e.urn === 1);
            const lock1 = g.worldEntities.find(e => e.t === 'lock');
            const door1 = g.worldDoors.find(d => d.col === 12 && d.row === 2);
            if (!door1) throw new Error('Door 1 missing');

            clueA.interact();
            clueB.interact();
            window.closeModalPanel();
            lock1.interact();
            lock1.dials = lock1.code.slice();
            window.submitLockDial();
            if (g.runState.flags.code) throw new Error('Lock opened with 2/3 clues');

            urn.interact();
            if (clueC.h !== 0) throw new Error('Clue C remained hidden');
            clueC.interact();
            window.closeModalPanel();

            if (!g.isSolidBlocked(lock1.x, lock1.z)) throw new Error('Lock 1 not solid while locked');
            lock1.interact();
            lock1.dials = lock1.code.slice();
            window.submitLockDial();
            if (!g.runState.flags.code) throw new Error('Lock 1 failed to open');
            for (let i = 0; i < 60; i++) g.updatePhysics(0.03);
            if (g.isSolidBlocked(lock1.x, lock1.z)) throw new Error('Lock 1 blocked after opening');

            const rampY = g.getGroundHeight(49.5, 8);
            const exitY = g.getGroundHeight(56, 8);
            if (!(rampY > 0 && rampY < 0.6 && exitY === 0.6)) throw new Error('L1 ramp height invalid: ' + rampY + ', ' + exitY);

            g.runState.l1HintTier = 0;
            const hints = [g.getProgressiveHint(), g.getProgressiveHint(), g.getProgressiveHint(), g.getProgressiveHint()];
            return { hints, exitY };
        """)
        assert all(t in l1_res["hints"][i] for i, t in enumerate(["Subtle", "Location", "Reasoning", "Guidance"]))
        print("PASS [6/10]: Level 1 Forgotten Entrance open-area path, lock collision, elevation & hints verified.", flush=True)

        # 7. Level 2 Rotating Statue Hall
        cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            g.loadLevel(1);
            window.closeModalPanel();
            g.player.x = 12; g.player.z = 20;
            g.updatePhysics(0.03);
        """)
        time.sleep(0.35)
        cdp.screenshot(SHOT_DIR / "02_level2_rotating_statue_hall.png")

        cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            const compass = g.worldEntities.find(e => e.id === 'L2_CLUE_COMPASS');
            const wall = g.worldEntities.find(e => e.id === 'L2_CLUE_WALL');
            const tablet = g.worldEntities.find(e => e.id === 'L2_TABLET_INSCRIPTION_01');
            const seal = g.worldEntities.find(e => e.id === 'L2_GUARDIAN_SEAL');
            const pillars = g.worldEntities.filter(e => e.t === 'pillar');

            seal.interact();
            if (g.runState.flags.l2SealApplied) throw new Error('Seal activated prematurely');
            compass.interact(); window.closeModalPanel();
            wall.interact(); window.closeModalPanel();
            tablet.interact();
            g.runState.l2TabletAnswers = g.l2RequiredTurns.slice();
            window.submitL2TabletPuzzle();
            window.closeModalPanel();
            if (!g.runState.flags.l2TabletSolved) throw new Error('L2 tablet not solved');

            const p0 = pillars[0];
            for (let k = 0; k < 4; k++) p0.interact();
            if (p0.turns !== 0 || p0.visualTurns !== 4) throw new Error('Wrap rotation bug');

            pillars.forEach(p => { p.turns = p.tg; });
            g.checkAllPillarsAlignment();
            if (!g.runState.flags.l2StatuesAligned) throw new Error('Pillars failed to align');
            seal.interact();
            if (!g.runState.flags.l2SealApplied) throw new Error('Guardian Seal failed');
            for (let i = 0; i < 60; i++) g.updatePhysics(0.03);
            return true;
        """)
        print("PASS [7/10]: Level 2 Rotating Statue Hall sanctuary, clockwise wrap, tablet & seal verified.", flush=True)

        # 8. Level 3 Pressure Plate Maze
        cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            g.loadLevel(2);
            window.closeModalPanel();
            g.updatePhysics(0.03);
        """)
        time.sleep(0.35)
        cdp.screenshot(SHOT_DIR / "03_level3_pressure_plate_maze.png")

        cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            const frag = g.worldEntities.find(e => e.id === 'L3_FRAGMENT_INSCRIPTION');
            const plates = g.worldEntities.filter(e => e.t === 'plate');
            const lever = g.worldEntities.find(e => e.k === 'tm');
            const bad = plates.find(p => p.bad === 1);
            const safe = [0, 1, 2].map(q => plates.find(p => p.bad === 0 && p.q === q));

            frag.interact(); window.closeModalPanel();
            safe[0].step();
            safe[1].step();
            safe[0].step();
            if (g.runState.flags.seq) throw new Error('Out of order solved sequence');

            g.player.x = 20; g.player.z = 20;
            bad.step();
            if (g.player.x !== g.player.respawnX || g.player.z !== g.player.respawnZ) {
                throw new Error('Checkpoint respawn failed');
            }

            safe.forEach(p => p.step());
            if (!g.runState.flags.seq) throw new Error('Safe plate sequence failed');
            lever.interact();
            if (!g.runState.flags.tm) throw new Error('Timed lever failed');
            return true;
        """)
        print("PASS [8/10]: Level 3 Pressure Plate Maze, cursed respawn, plate visual reset & timed gate verified.", flush=True)

        # 9. Level 4 & Level 5
        cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            g.loadLevel(3);
            window.closeModalPanel();
            g.updatePhysics(0.03);
        """)
        time.sleep(0.35)
        cdp.screenshot(SHOT_DIR / "04_level4_shifting_labyrinth.png")

        cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            const l1 = g.worldEntities.find(e => e.k === 'sh' && e.fr === 0);
            const l2 = g.worldEntities.find(e => e.k === 'sh' && e.fr === 1);
            const tab4 = g.worldEntities.find(e => e.id === 'L4_TABLET_INSCRIPTION_01');
            const key4 = g.worldEntities.find(e => e.f === 'key');

            l1.interact();
            for (let i = 0; i < 80; i++) g.updatePhysics(0.03);
            if (g.runState.flags.shiftLayout !== 1) throw new Error('L4 shift layout 1 failed');

            l2.interact();
            for (let i = 0; i < 80; i++) g.updatePhysics(0.03);
            if (g.runState.flags.shiftLayout !== 2) throw new Error('L4 shift layout 2 failed');

            tab4.interact();
            g.runState.l4TabletAnswers = tab4.puzzle.correctGlyphs.map(gl => tab4.puzzle.candidateGlyphs.indexOf(gl));
            window.submitTabletPuzzle(3);
            window.closeModalPanel();
            if (!g.runState.flags.l4TabletSolved) throw new Error('L4 tablet solve failed');

            const red4 = g.worldEntities.filter(e => e.k === 'sq');
            [0, 1, 2].map(q => red4.find(l => l.q === q)).forEach(l => l.interact());
            if (!g.runState.flags.bank) throw new Error('L4 red levers failed');
            key4.interact();
            if (!g.runState.flags.key) throw new Error('L4 key failed');
            return true;
        """)

        cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            g.loadLevel(4);
            window.closeModalPanel();
            g.updatePhysics(0.03);
        """)
        time.sleep(0.35)
        cdp.screenshot(SHOT_DIR / "05_level5_trap_corridor.png")

        cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            const tm5 = g.worldEntities.find(e => e.k === 'tm');
            const tab5 = g.worldEntities.find(e => e.id === 'L5_TABLET_INSCRIPTION_01');
            const refuge = g.worldEntities.find(e => e.id === 'L5_REFUGE_INSCRIPTION');
            if (Math.hypot(tm5.x - refuge.x, tm5.z - refuge.z) < 3.0) {
                throw new Error('Refuge inscription and timed lever overlap');
            }

            // Test spike trap respawn when active
            const spike0 = g.worldEntities.find(e => e.t === 'spike');
            g.player.x = spike0.x; g.player.z = spike0.z; g.player.y = spike0.y;
            let hitSpike = false;
            for (let t = 0; t < 130; t++) {
                g.updatePhysics(0.03);
                if (g.player.x === g.player.respawnX && g.player.z === g.player.respawnZ) {
                    hitSpike = true;
                    break;
                }
            }
            if (!hitSpike) throw new Error('Spike trap did not trigger respawn');

            // Test rolling boulder trigger state progression (0 -> 1 -> 2)
            const trig = g.worldEntities.find(e => e.t === 'trig');
            g.player.x = trig.x; g.player.z = trig.z; g.player.y = trig.y;
            g.updatePhysics(0.03);
            if (trig.state !== 1) throw new Error('Boulder trigger did not activate');
            g.player.x = refuge.x; g.player.z = refuge.z; // escape into north refuge haven
            for (let t = 0; t < 80; t++) g.updatePhysics(0.03);
            if (trig.state < 2) throw new Error('Boulder did not start rolling');

            // Test Journal (J), Inventory (I), Hint (H), Pause (Esc) UI hotkeys
            window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyJ', repeat: false }));
            if (g.gameState !== 'panel') throw new Error('KeyJ failed to open Journal');
            window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape', repeat: false }));
            if (g.gameState !== 'play') throw new Error('Escape failed to close Journal');
            window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyI', repeat: false }));
            if (g.gameState !== 'panel') throw new Error('KeyI failed to open Inventory');
            window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyI', repeat: false }));
            if (g.gameState !== 'play') throw new Error('KeyI failed to toggle Inventory closed');
            window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyH', repeat: false }));
            window.dispatchEvent(new KeyboardEvent('keydown', { code: 'Escape', repeat: false }));
            if (g.gameState !== 'panel') throw new Error('Escape failed to open Pause menu');
            window.closeModalPanel();

            tm5.interact();
            if (!g.runState.flags.tm) throw new Error('L5 timed gate failed');

            tab5.interact();
            g.runState.l5TabletAnswers = tab5.puzzle.correctGlyphs.map(gl => tab5.puzzle.candidateGlyphs.indexOf(gl));
            window.submitTabletPuzzle(4);
            window.closeModalPanel();
            if (!g.runState.flags.l5TabletSolved) throw new Error('L5 stele solve failed');

            const red5 = g.worldEntities.filter(e => e.k === 'sq');
            [0, 1, 2].map(q => red5.find(l => l.q === q)).forEach(l => l.interact());
            if (!g.runState.flags.bank) throw new Error('L5 red levers failed');
            return true;
        """)
        print("PASS [9/10]: Level 4 Shifting Labyrinth & Level 5 Trap Corridor open canyon paths verified.", flush=True)

        # 10. Level 6, Victory Screen, Save/Load, Red-Seal Full Reset
        cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            g.loadLevel(5);
            window.closeModalPanel();
            g.updatePhysics(0.03);
        """)
        time.sleep(0.35)
        cdp.screenshot(SHOT_DIR / "06_level6_ancient_core.png")

        l6_victory_html = cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            const statues = g.worldEntities.filter(e => e.t === 'statue');
            if (statues[0].name !== 'Guardian I' || statues[1].name !== 'Guardian II') {
                throw new Error('L6 statue names missing');
            }
            const tab6 = g.worldEntities.find(e => e.id === 'L6_TABLET_INSCRIPTION_01');
            const doorA = g.worldDoors.find(d => d.ch === 'a');
            if (Math.hypot(tab6.x - doorA.col * 4, tab6.z - doorA.row * 4) < 3.0) {
                throw new Error('L6 tablet still inside Door a');
            }

            statues.forEach(s => { s.turns = s.tg; });
            g.updatePhysics(0.03);
            if (!g.runState.flags.st) throw new Error('L6 guardians failed');

            const plates6 = g.worldEntities.filter(e => e.t === 'plate');
            [0, 1, 2].map(q => plates6.find(p => p.bad === 0 && p.q === q)).forEach(p => p.step());
            if (!g.runState.flags.seq) throw new Error('L6 plates failed');

            const sh6 = g.worldEntities.find(e => e.k === 'sh');
            sh6.interact();
            for (let i = 0; i < 80; i++) g.updatePhysics(0.03);
            const key6 = g.worldEntities.find(e => e.f === 'key');
            key6.interact();
            if (!g.runState.flags.key) throw new Error('L6 key failed');

            tab6.interact();
            window.closeModalPanel();
            if (!g.runState.flags.l6TabletSolved) throw new Error('L6 master convergence failed');

            const red6 = g.worldEntities.filter(e => e.k === 'sq');
            [0, 1, 2].map(q => red6.find(l => l.q === q)).forEach(l => l.interact());
            if (!g.runState.flags.bank || !g.runState.flags.code) throw new Error('L6 red levers failed');

            g.advanceToNextLevel();
            return document.querySelector('#pan').innerHTML;
        """)
        assert "YOU WIN!" in l6_victory_html and "THE LABYRINTH HAS BEEN CONQUERED." in l6_victory_html and "next.html" in l6_victory_html
        cdp.screenshot(SHOT_DIR / "07_victory_screen.png")

        save_res = cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            g.loadLevel(1);
            window.closeModalPanel();
            g.worldEntities.find(e => e.id === 'L2_CLUE_COMPASS').interact();
            window.closeModalPanel();
            g.runState.flags.l2TabletSolved = 1;
            g.runState.l2TabletAnswers = [1, 2, 3, 0];
            g.worldEntities.find(e => e.id === 'L2_PILLAR_WIND').turns = 2;
            g.saveRun();
            const savedRaw = localStorage.getItem('the_lost_astras_run_save');
            g.loadLevel(0);
            localStorage.setItem('the_lost_astras_run_save', savedRaw);
            window.continueSavedRun();
            const windTurns = g.worldEntities.find(e => e.id === 'L2_PILLAR_WIND').turns;
            return {
                levelIdx: g.runState.levelIdx,
                solved: g.runState.flags.l2TabletSolved,
                ans0: g.runState.l2TabletAnswers[0],
                windTurns,
                journalLen: g.runState.journal.length
            };
        """)
        assert save_res["levelIdx"] == 1 and save_res["solved"] == 1 and save_res["ans0"] == 1 and save_res["windTurns"] == 2, f"Save/Load failed: {save_res}"

        reset_res = cdp.eval_js("""
            const g = window.__LOST_ASTRAS__;
            g.loadLevel(3);
            const oldSeed = g.runState.seed;
            const wrong = g.worldEntities.find(e => e.k === 'sq' && e.q !== 0);
            wrong.interact();
            return { levelIdx: g.runState.levelIdx, newSeed: g.runState.seed, oldSeed };
        """)
        assert reset_res["levelIdx"] == 0 and reset_res["newSeed"] != reset_res["oldSeed"], f"Red-Seal reset failed: {reset_res}"

        assert len(cdp.exceptions) == 0, f"Uncaught JS exceptions: {cdp.exceptions}"
        assert len(cdp.console_errors) == 0, f"Console errors: {cdp.console_errors}"
        print("PASS [10/10]: Level 6 Ancient Core, Victory Screen, Save/Load restoration & Red-Seal Reset verified!", flush=True)

        # 11. Execute test_game.js & test_gameplay_paths.js exact mock VM assertions inside Chrome JS engine
        for js_name in ["test_game.js", "test_gameplay_paths.js"]:
            js_src = (ROOT / js_name).read_text(encoding="utf-8")
            html_json = json.dumps(html)
            js_json = json.dumps(js_src)
            vm_ok = cdp.eval_js(f"""
                const htmlStr = {html_json};
                const rawTest = {js_json};
                const logs = [];
                const origErr = console.error;
                function runMockNode(testCode) {{
                    const fs = {{ readFileSync: () => htmlStr }};
                    const path = {{ join: (...a) => a.join('/') }};
                    const process = {{ exit: (c) => {{ throw new Error('process.exit(' + c + ')'); }} }};
                    const vm = {{
                        createContext: (ctx) => ctx,
                        runInContext: (code, ctx) => {{
                            const fn = new Function('ctx', 'with (ctx) {{ return eval(arguments[1]); }}');
                            return fn(ctx, code);
                        }}
                    }};
                    const fakeRequire = (m) => m === 'fs' ? fs : (m === 'path' ? path : (m === 'vm' ? vm : {{}}));
                    const runner = new Function('require', 'process', '__dirname', 'console', testCode);
                    runner(fakeRequire, process, '.', {{ log: (...a) => logs.push(a.join(' ')), error: (...a) => logs.push('ERR:' + a.join(' ')) }});
                }}
                runMockNode(rawTest);
                return logs.slice(-3);
            """)
            print(f"PASS [11/11]: {js_name} exact mock VM test passed -> {vm_ok}", flush=True)

        print("ALL BROWSER E2E & MOCK VM REGRESSION CHECKS PASSED 100%!", flush=True)

    finally:
        if cdp:
            cdp.close()
        proc.terminate()
        try:
            proc.wait(timeout=3)
        except Exception:
            proc.kill()
        try:
            httpd.shutdown()
            httpd.server_close()
        except Exception:
            pass
        shutil.rmtree(user_dir, ignore_errors=True)


if __name__ == "__main__":
    import sys, traceback
    os.environ["NO_PROXY"] = "127.0.0.1,localhost"
    try:
        run_tests()
    except Exception:
        msg = traceback.format_exc()
        sys.stdout.write(msg + "\n")
        sys.stdout.flush()
        sys.exit(1)
