/* GITLANE — paste `git log --graph` ASCII output, get an interactive colored commit graph. 100% local. */
(function () {
  'use strict';

  var SAMPLE = [
    '* 074ad04 (HEAD -> main, tag: v2.3.0) release v2.3.0',
    '*   0362d9f Merge branch \'feat/nested\'',
    '|\\',
    '| *   29b7313 (feat/nested) Merge branch \'main\' into feat/nested',
    '| |\\',
    '| |/',
    '|/|',
    '* | 9ee001d refactor core loop',
    '| * 1dcfb68 handle nested merges',
    '|/',
    '* 26be8ff fix mobile overflow',
    '*   44eced2 Merge branch \'hotfix/decode\'',
    '|\\',
    '| * d4ecb96 (hotfix/decode) hotfix decode crash',
    '| * 1b0572f guard empty input',
    '|/',
    '*   804abc7 Merge branch \'feat/svg-export\'',
    '|\\',
    '| * c57918d (feat/svg-export) add SVG export button',
    '| * 17fe23a wire export into renderer',
    '* | 4ce824e tweak lane colors',
    '|/',
    '* e887400 initial commit'
  ].join('\n');

  var HASH_RE = /[0-9a-f]{7,40}/i;
  var currentData = null;
  var GRAPH_CHARS = '|\\/_.*o- ';
  var PALETTE = ['#58a6ff', '#f778ba', '#3fb950', '#d29922', '#bc8cff', '#39c5cf', '#ff7b72', '#7ee787'];
  var MAX_LINES = 3000;

  /* ---------- parsing ---------- */

  function looksLikeVerboseLog(text) {
    return /^commit [0-9a-f]{7,40}/im.test(text);
  }

  // Fallback: default `git log` format (commit / Author / Date / message blocks).
  // Newest first; each commit's first parent is the next block, Merge: lines add the second.
  function parseVerboseLog(text) {
    var lines = text.split('\n');
    var commits = [];
    var cur = null;
    var inMsg = false;
    for (var i = 0; i < lines.length; i++) {
      var ln = lines[i];
      var m = ln.match(/^commit ([0-9a-f]{7,40})/i);
      if (m) {
        if (cur) commits.push(cur);
        cur = { hash: m[1], msg: '', parents: [], col: 0, y: commits.length, deco: [], color: PALETTE[0] };
        inMsg = false;
        continue;
      }
      if (!cur) continue;
      var mp = ln.match(/^Merge:\s+([0-9a-f]+)\s+([0-9a-f]+)/i);
      if (mp) { cur.parents = [mp[1], mp[2]]; inMsg = false; continue; }
      if (/^(Author|Date):/i.test(ln)) continue;
      if (ln.trim() === '') { inMsg = true; continue; }
      if (inMsg) cur.msg += (cur.msg ? ' ' : '') + ln.trim();
    }
    if (cur) commits.push(cur);
    for (var j = 0; j < commits.length - 1; j++) {
      if (!commits[j].parents.length) commits[j].parents = [commits[j + 1].hash];
    }
    return { commits: commits, segs: [], mode: 'verbose' };
  }

  function dedupe(arr) {
    var seen = {}, out = [];
    for (var i = 0; i < arr.length; i++) if (!seen[arr[i]]) { seen[arr[i]] = 1; out.push(arr[i]); }
    return out;
  }

  // Primary: ASCII output of `git log --graph --oneline --decorate --all`.
  // Model: tracked lanes may co-locate on one column during folds; each keeps pending
  // tips (commit hashes whose ancestry flows down this lane). At a commit line the
  // lanes on that column consolidate, so the new commit inherits every incoming edge.
  function parseGraphLog(text) {
    var lines = text.split('\n').slice(0, MAX_LINES);
    var commits = [];   // {hash, deco, msg, col, y, incoming[], parents[]}
    var segs = [];      // {c1,r1,c2,r2,color}
    var lanes = [];     // {col, tips[], color, born, alive}
    var lastCommitHash = null;

    function laneFirst(col) {
      for (var i = 0; i < lanes.length; i++) if (lanes[i].alive && lanes[i].col === col) return lanes[i];
      return null;
    }
    function laneLast(col) {
      for (var i = lanes.length - 1; i >= 0; i--) if (lanes[i].alive && lanes[i].col === col) return lanes[i];
      return null;
    }
    function addLane(col, tips) {
      var l = { col: col, tips: tips || [], color: PALETTE[lanes.length % PALETTE.length], born: lanes.length, alive: true };
      lanes.push(l);
      return l;
    }
    function isGuideLine(s) {
      if (HASH_RE.test(s)) return false;
      for (var i = 0; i < s.length; i++) if (GRAPH_CHARS.indexOf(s[i]) === -1) return false;
      return /[|\\/_]/.test(s) || s.trim() === '';
    }

    for (var r = 0; r < lines.length; r++) {
      var raw = lines[r];
      if (!raw.trim()) continue;
      var hm = raw.match(HASH_RE);
      var prefixOk = false;
      if (hm) {
        prefixOk = true;
        var pre = raw.slice(0, hm.index);
        for (var p = 0; p < pre.length; p++) {
          if (GRAPH_CHARS.indexOf(pre[p]) === -1) { prefixOk = false; break; }
        }
      }

      if (hm && prefixOk) {
        // ---- commit line ----
        var hash = hm[0];
        var starCol = raw.indexOf('*');
        if (starCol === -1) starCol = raw.indexOf('o');
        if (starCol === -1) starCol = 0;
        // consolidate co-located lanes into the oldest lane on this column
        var lane = laneFirst(starCol);
        if (!lane) lane = addLane(starCol, []);
        var incoming = lane.tips.slice(0);
        for (var q = 0; q < lanes.length; q++) {
          var other = lanes[q];
          if (other.alive && other !== lane && other.col === starCol) {
            incoming = incoming.concat(other.tips);
            other.alive = false;
          }
        }
        lane.tips = [];
        incoming = dedupe(incoming);
        // decorations + message
        var rest = raw.slice(hm.index + hash.length);
        var deco = [];
        var msg;
        var dm = rest.match(/^\s*\(([^)]*)\)/);
        if (dm) {
          deco = dm[1].split(',').map(function (s) { return s.trim(); }).filter(Boolean);
          msg = rest.slice(dm.index + dm[0].length).trim();
        } else {
          msg = rest.trim();
        }
        if (!msg) msg = '(no message)';
        commits.push({ hash: hash, deco: deco, msg: msg, col: starCol, y: r, incoming: incoming, parents: [], color: lane.color });
        lane.tips = [hash];
        lastCommitHash = hash;
      } else if (isGuideLine(raw)) {
        // ---- guide line: spawns (\), folds (/), verticals (|) ----
        var i, ch;
        for (i = 0; i < raw.length; i++) {
          ch = raw[i];
          if (ch === '\\') {
            var src = laneFirst(i - 1) || laneFirst(i);
            if (src && !laneFirst(i + 1)) {
              var nl = addLane(i + 1, [lastCommitHash]);
              segs.push({ c1: src.col, r1: r - 1, c2: i + 1, r2: r, color: nl.color });
            }
          }
        }
        for (i = 0; i < raw.length; i++) {
          ch = raw[i];
          if (ch === '/') {
            var moving = laneLast(i + 1);
            if (!moving || moving.col === 0) { if (moving && moving.col === 0) segs.push({ c1: 0, r1: r - 1, c2: 0, r2: r, color: moving.color }); continue; }
            var arrive = Math.max(0, i - 1);
            segs.push({ c1: moving.col, r1: r - 1, c2: arrive, r2: r, color: moving.color });
            moving.col = arrive; // co-locate; tips merge later at the commit line
          }
        }
        // verticals for every alive lane crossing this row
        for (i = 0; i < lanes.length; i++) {
          if (lanes[i].alive) segs.push({ c1: lanes[i].col, r1: r - 1, c2: lanes[i].col, r2: r, color: lanes[i].color });
        }
      }
      // non-guide junk lines (e.g. commit-message continuation) are skipped
    }

    // invert incoming edges into real parents: edge X -> c (drawn downward) means c is X's parent
    var parentsOf = {};
    for (var k = 0; k < commits.length; k++) {
      var inc = commits[k].incoming;
      for (var t = 0; t < inc.length; t++) {
        if (!parentsOf[inc[t]]) parentsOf[inc[t]] = [];
        parentsOf[inc[t]].push(commits[k].hash);
      }
    }
    for (var c2 = 0; c2 < commits.length; c2++) {
      commits[c2].parents = dedupe(parentsOf[commits[c2].hash] || []);
    }
    return { commits: commits, segs: segs, mode: 'graph' };
  }

  function parseInput(text) {
    text = text.replace(/\r/g, '');
    var trimmed = text.trim();
    if (!trimmed) return { commits: [], segs: [], mode: 'empty' };
    if (looksLikeVerboseLog(trimmed)) return parseVerboseLog(trimmed);
    return parseGraphLog(trimmed);
  }

  /* ---------- rendering ---------- */

  var COL_W = 30, ROW_H = 38, PAD = 16, NODE_R = 7, HASH_DX = 16, MSG_DX = 84;

  function esc(s) {
    return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function render(data) {
    currentData = data;
    var stats = document.getElementById('stats');
    var svgBox = document.getElementById('svgbox');
    var detail = document.getElementById('detail');
    detail.classList.add('hidden');

    if (data.mode === 'empty') {
      stats.textContent = '';
      svgBox.innerHTML = '<div class="hint">把 <code>git log --graph --oneline --decorate --all</code> 的输出粘到上面，<br>图谱会在这里即时生成。也可以点「示例数据」先看看效果。</div>';
      return;
    }
    if (!data.commits.length) {
      stats.textContent = '';
      svgBox.innerHTML = '<div class="hint error">没有识别到任何提交 —— 输出里至少要包含一个 7~40 位的十六进制 commit hash。</div>';
      return;
    }

    var maxCol = 0, lastRow = 0, i;
    for (i = 0; i < data.commits.length; i++) { maxCol = Math.max(maxCol, data.commits[i].col); lastRow = Math.max(lastRow, data.commits[i].y); }
    for (i = 0; i < data.segs.length; i++) { maxCol = Math.max(maxCol, data.segs[i].c1, data.segs[i].c2); lastRow = Math.max(lastRow, data.segs[i].r2); }
    var W = PAD * 2 + MSG_DX + (maxCol + 1) * COL_W + 460;
    var H = PAD * 2 + (lastRow + 1) * ROW_H;

    var svg = ['<svg id="graphsvg" xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '" font-family="ui-monospace,SFMono-Regular,Menlo,Consolas,monospace">'];
    svg.push('<rect width="100%" height="100%" fill="#0d1117"/>');

    for (i = 0; i < data.segs.length; i++) {
      var s = data.segs[i];
      var x1 = PAD + s.c1 * COL_W + 14, y1 = PAD + s.r1 * ROW_H + ROW_H / 2;
      var x2 = PAD + s.c2 * COL_W + 14, y2 = PAD + s.r2 * ROW_H + ROW_H / 2;
      if (s.c1 === s.c2) {
        svg.push('<line x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '" stroke="' + s.color + '" stroke-width="2" stroke-opacity="0.7"/>');
      } else {
        var mx = (x1 + x2) / 2;
        svg.push('<path d="M' + x1 + ' ' + y1 + ' C ' + mx + ' ' + y1 + ', ' + mx + ' ' + y2 + ', ' + x2 + ' ' + y2 + '" fill="none" stroke="' + s.color + '" stroke-width="2" stroke-opacity="0.7"/>');
      }
    }

    for (i = 0; i < data.commits.length; i++) {
      (function (c, idx) {
        var x = PAD + c.col * COL_W + 14, y = PAD + c.y * ROW_H + ROW_H / 2;
        var isMerge = c.parents.length > 1;
        var label = esc(c.msg.length > 56 ? c.msg.slice(0, 56) + '…' : c.msg);
        svg.push('<g class="crow" data-i="' + idx + '">');
        svg.push('<rect class="rowhit" x="0" y="' + (y - ROW_H / 2 + 2) + '" width="100%" height="' + (ROW_H - 4) + '" fill="transparent"/>');
        if (isMerge) {
          svg.push('<rect x="' + (x - 6) + '" y="' + (y - 6) + '" width="12" height="12" transform="rotate(45 ' + x + ' ' + y + ')" fill="' + c.color + '" stroke="#0d1117" stroke-width="2"/>');
        } else {
          svg.push('<circle cx="' + x + '" cy="' + y + '" r="' + NODE_R + '" fill="' + c.color + '" stroke="#0d1117" stroke-width="2"/>');
        }
        svg.push('<text x="' + (x + HASH_DX) + '" y="' + (y + 4) + '" fill="#8b949e" font-size="12">' + esc(c.hash.slice(0, 7)) + '</text>');
        svg.push('<text x="' + (x + MSG_DX) + '" y="' + (y + 4) + '" fill="#e6edf3" font-size="13">' + label + '</text>');
        svg.push('<g class="pillsg"></g>');
        svg.push('</g>');
      })(data.commits[i], i);
    }
    svg.push('</svg>');
    svgBox.innerHTML = svg.join('');
    decoratePills(svgBox, data);

    var merges = data.commits.filter(function (c) { return c.parents.length > 1; }).length;
    var lanesUsed = {};
    for (i = 0; i < data.commits.length; i++) lanesUsed[data.commits[i].col] = 1;
    stats.textContent = data.commits.length + ' commits · ' + merges + ' merges · ' + Object.keys(lanesUsed).length + ' 条车道 · ' + (data.mode === 'verbose' ? '链式模式' : '图谱模式');

    var rows = svgBox.querySelectorAll('.crow');
    for (var k = 0; k < rows.length; k++) {
      rows[k].addEventListener('click', function () {
        var c = data.commits[+this.getAttribute('data-i')];
        showDetail(c);
        var all = svgBox.querySelectorAll('.crow');
        for (var q = 0; q < all.length; q++) all[q].classList.remove('sel');
        this.classList.add('sel');
      });
    }
  }

  function decoratePills(svgBox, data) {
    var groups = svgBox.querySelectorAll('.pillsg');
    for (var g = 0; g < groups.length; g++) {
      var grp = groups[g];
      var idx = +grp.parentNode.getAttribute('data-i');
      var c = data.commits[idx];
      var x0 = PAD + c.col * COL_W + 14 + MSG_DX;
      var cx = x0 + Math.min(c.msg.length, 56) * 7.3 + 16;
      var y = PAD + c.y * ROW_H + ROW_H / 2;
      var out = '';
      for (var d = 0; d < c.deco.length; d++) {
        var dd = c.deco[d];
        var w = dd.length * 6.6 + 16;
        var isTag = dd.indexOf('tag:') === 0, isHead = dd.indexOf('HEAD') === 0;
        var fill = isTag ? '#3d2e00' : (isHead ? '#1f3a5f' : '#12351e');
        var stroke = isTag ? '#d29922' : (isHead ? '#58a6ff' : '#3fb950');
        var txt = isHead ? dd.replace('HEAD -> ', '⇚ ') : dd;
        out += '<rect x="' + cx + '" y="' + (y - 9) + '" width="' + w + '" height="18" rx="9" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1"/>';
        out += '<text x="' + (cx + w / 2) + '" y="' + (y + 4) + '" text-anchor="middle" fill="' + stroke + '" font-size="11">' + esc(txt) + '</text>';
        cx += w + 6;
      }
      grp.innerHTML = out;
    }
  }

  function showDetail(c) {
    var d = document.getElementById('detail');
    d.classList.remove('hidden');
    document.getElementById('d-hash').textContent = c.hash;
    document.getElementById('d-msg').textContent = c.msg;
    document.getElementById('d-deco').textContent = c.deco.length ? c.deco.join(' · ') : '—';
    document.getElementById('d-parents').textContent = c.parents.length ? c.parents.map(function (h) { return h.slice(0, 7); }).join(' ') : '（根提交）';
  }

  /* ---------- export & wiring ---------- */

  function downloadSVG() {
    var svg = document.getElementById('graphsvg');
    if (!svg) return;
    var blob = new Blob([svg.outerHTML], { type: 'image/svg+xml' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'gitlane-graph.svg';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  }

  var debounceT = null;
  function onInput() {
    clearTimeout(debounceT);
    debounceT = setTimeout(function () {
      render(parseInput(document.getElementById('input').value));
    }, 250);
  }

  document.addEventListener('DOMContentLoaded', function () {
    var input = document.getElementById('input');
    input.addEventListener('input', onInput);
    document.getElementById('btn-sample').addEventListener('click', function () {
      input.value = SAMPLE;
      render(parseInput(SAMPLE));
    });
    document.getElementById('btn-clear').addEventListener('click', function () {
      input.value = '';
      render(parseInput(''));
    });
    document.getElementById('btn-svg').addEventListener('click', downloadSVG);
    render(parseInput(''));
  });
})();
