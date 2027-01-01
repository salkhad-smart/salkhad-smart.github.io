/* MOJ Tech — Chess Engine (ES2017, Zero Dependencies) v1.0.0 */
var ChessEngine = (function () {
  var START_FEN = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1";
  var FILES = ["a", "b", "c", "d", "e", "f", "g", "h"];
  var PIECE_VAL = { P: 100, N: 320, B: 330, R: 500, Q: 900, K: 20000 };

  var PST = {
    P: [
      [0, 0, 0, 0, 0, 0, 0, 0],
      [50, 50, 50, 50, 50, 50, 50, 50],
      [10, 10, 20, 30, 30, 20, 10, 10],
      [5, 5, 10, 25, 25, 10, 5, 5],
      [0, 0, 0, 20, 20, 0, 0, 0],
      [5, -5, -10, 0, 0, -10, -5, 5],
      [5, 10, 10, -20, -20, 10, 10, 5],
      [0, 0, 0, 0, 0, 0, 0, 0]
    ],
    N: [
      [-50, -40, -30, -30, -30, -30, -40, -50],
      [-40, -20, 0, 0, 0, 0, -20, -40],
      [-30, 0, 10, 15, 15, 10, 0, -30],
      [-30, 5, 15, 20, 20, 15, 5, -30],
      [-30, 0, 15, 20, 20, 15, 0, -30],
      [-30, 5, 10, 15, 15, 10, 5, -30],
      [-40, -20, 0, 5, 5, 0, -20, -40],
      [-50, -40, -30, -30, -30, -30, -40, -50]
    ],
    B: [
      [-20, -10, -10, -10, -10, -10, -10, -20],
      [-10, 0, 0, 0, 0, 0, 0, -10],
      [-10, 0, 5, 10, 10, 5, 0, -10],
      [-10, 5, 5, 10, 10, 5, 5, -10],
      [-10, 0, 10, 10, 10, 10, 0, -10],
      [-10, 10, 10, 10, 10, 10, 10, -10],
      [-10, 5, 0, 0, 0, 0, 5, -10],
      [-20, -10, -10, -10, -10, -10, -10, -20]
    ],
    R: [
      [0, 0, 0, 0, 0, 0, 0, 0],
      [5, 10, 10, 10, 10, 10, 10, 5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [-5, 0, 0, 0, 0, 0, 0, -5],
      [0, 0, 0, 5, 5, 0, 0, 0]
    ],
    Q: [
      [-20, -10, -10, -5, -5, -10, -10, -20],
      [-10, 0, 0, 0, 0, 0, 0, -10],
      [-10, 0, 5, 5, 5, 5, 0, -10],
      [-5, 0, 5, 5, 5, 5, 0, -5],
      [0, 0, 5, 5, 5, 5, 0, -5],
      [-10, 5, 5, 5, 5, 5, 0, -10],
      [-10, 0, 5, 0, 0, 0, 0, -10],
      [-20, -10, -10, -5, -5, -10, -10, -20]
    ],
    K: [
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-30, -40, -40, -50, -50, -40, -40, -30],
      [-20, -30, -30, -40, -40, -30, -30, -20],
      [-10, -20, -20, -20, -20, -20, -20, -10],
      [20, 20, 0, 0, 0, 0, 20, 20],
      [20, 30, 10, 0, 0, 10, 30, 20]
    ]
  };

  function inBounds(r, c) { return r >= 0 && r < 8 && c >= 0 && c < 8; }
  function opp(color) { return color === "w" ? "b" : "w"; }
  function sqToCoords(sq) {
    if (!sq || sq.length !== 2) return null;
    var c = sq.charCodeAt(0) - 97;
    var r = 8 - parseInt(sq.charAt(1), 10);
    return inBounds(r, c) ? { r: r, c: c } : null;
  }
  function coordsToSq(r, c) { return FILES[c] + String(8 - r); }

  function cloneBoard(b) {
    var out = [];
    for (var r = 0; r < 8; r++) out.push(b[r].slice());
    return out;
  }

  function cloneState(st) {
    var rep = {};
    for (var k in st.rep) {
      if (Object.prototype.hasOwnProperty.call(st.rep, k)) rep[k] = st.rep[k];
    }
    return {
      board: cloneBoard(st.board),
      turn: st.turn,
      castling: { K: st.castling.K, Q: st.castling.Q, k: st.castling.k, q: st.castling.q },
      ep: st.ep ? { r: st.ep.r, c: st.ep.c } : null,
      halfmove: st.halfmove,
      fullmove: st.fullmove,
      rep: rep
    };
  }

  function positionKey(st) {
    var s = "";
    for (var r = 0; r < 8; r++) {
      var empty = 0;
      for (var c = 0; c < 8; c++) {
        var p = st.board[r][c];
        if (!p) { empty++; }
        else {
          if (empty > 0) { s += String(empty); empty = 0; }
          s += p.charAt(0) === "w" ? p.charAt(1) : p.charAt(1).toLowerCase();
        }
      }
      if (empty > 0) s += String(empty);
      if (r < 7) s += "/";
    }
    var cas = "";
    if (st.castling.K) cas += "K";
    if (st.castling.Q) cas += "Q";
    if (st.castling.k) cas += "k";
    if (st.castling.q) cas += "q";
    if (!cas) cas = "-";
    var epStr = st.ep ? coordsToSq(st.ep.r, st.ep.c) : "-";
    return s + " " + st.turn + " " + cas + " " + epStr;
  }

  function toFEN(st) { return positionKey(st) + " " + st.halfmove + " " + st.fullmove; }

  function fromFEN(fen) {
    var parts = String(fen || START_FEN).trim().split(/\s+/);
    var rows = parts[0].split("/");
    if (rows.length !== 8) return fromFEN(START_FEN);
    var board = [];
    for (var r = 0; r < 8; r++) {
      var row = [];
      var str = rows[r];
      for (var i = 0; i < str.length; i++) {
        var ch = str.charAt(i);
        var num = parseInt(ch, 10);
        if (!isNaN(num)) { for (var k = 0; k < num; k++) row.push(null); }
        else { row.push((ch === ch.toUpperCase() ? "w" : "b") + ch.toUpperCase()); }
      }
      while (row.length < 8) row.push(null);
      board.push(row.slice(0, 8));
    }
    var turn = parts[1] === "b" ? "b" : "w";
    var casStr = parts[2] || "-";
    var ep = parts[3] && parts[3] !== "-" ? sqToCoords(parts[3]) : null;
    var halfmove = parseInt(parts[4] || "0", 10) || 0;
    var fullmove = parseInt(parts[5] || "1", 10) || 1;
    var st = {
      board: board,
      turn: turn,
      castling: {
        K: casStr.indexOf("K") !== -1,
        Q: casStr.indexOf("Q") !== -1,
        k: casStr.indexOf("k") !== -1,
        q: casStr.indexOf("q") !== -1
      },
      ep: ep,
      halfmove: halfmove,
      fullmove: fullmove,
      rep: {}
    };
    st.rep[positionKey(st)] = 1;
    return st;
  }

  function createGame(fen) { return fromFEN(fen || START_FEN); }

  function findKing(board, color) {
    var target = color + "K";
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        if (board[r][c] === target) return { r: r, c: c };
      }
    }
    return null;
  }

  function isSquareAttacked(board, r, c, byColor) {
    var pawnRow = byColor === "w" ? r + 1 : r - 1;
    var pCode = byColor + "P";
    if (inBounds(pawnRow, c - 1) && board[pawnRow][c - 1] === pCode) return true;
    if (inBounds(pawnRow, c + 1) && board[pawnRow][c + 1] === pCode) return true;

    var nCode = byColor + "N";
    var nDirs = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
    for (var i = 0; i < 8; i++) {
      var nr = r + nDirs[i][0], nc = c + nDirs[i][1];
      if (inBounds(nr, nc) && board[nr][nc] === nCode) return true;
    }

    var kCode = byColor + "K";
    for (var dr = -1; dr <= 1; dr++) {
      for (var dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        if (inBounds(r + dr, c + dc) && board[r + dr][c + dc] === kCode) return true;
      }
    }

    var rCode = byColor + "R", qCode = byColor + "Q";
    var orth = [[-1,0],[1,0],[0,-1],[0,1]];
    for (var o = 0; o < 4; o++) {
      var cr = r + orth[o][0], cc = c + orth[o][1];
      while (inBounds(cr, cc)) {
        var sq = board[cr][cc];
        if (sq) { if (sq === rCode || sq === qCode) return true; break; }
        cr += orth[o][0]; cc += orth[o][1];
      }
    }

    var bCode = byColor + "B";
    var diag = [[-1,-1],[-1,1],[1,-1],[1,1]];
    for (var d = 0; d < 4; d++) {
      var dr2 = r + diag[d][0], dc2 = c + diag[d][1];
      while (inBounds(dr2, dc2)) {
        var sq2 = board[dr2][dc2];
        if (sq2) { if (sq2 === bCode || sq2 === qCode) return true; break; }
        dr2 += diag[d][0]; dc2 += diag[d][1];
      }
    }
    return false;
  }

  function isInCheck(st, color) {
    var col = color || st.turn;
    var k = findKing(st.board, col);
    if (!k) return false;
    return isSquareAttacked(st.board, k.r, k.c, opp(col));
  }

  function applyMoveUnchecked(st, mv) {
    var next = cloneState(st);
    var b = next.board;
    var piece = b[mv.fr][mv.fc];
    var color = piece.charAt(0);
    var type = piece.charAt(1);
    var target = b[mv.tr][mv.tc];

    b[mv.fr][mv.fc] = null;
    if (mv.epCapture) {
      var capR = color === "w" ? mv.tr + 1 : mv.tr - 1;
      b[capR][mv.tc] = null;
    }
    if (mv.castle === "K") {
      b[mv.fr][5] = b[mv.fr][7];
      b[mv.fr][7] = null;
    } else if (mv.castle === "Q") {
      b[mv.fr][3] = b[mv.fr][0];
      b[mv.fr][0] = null;
    }
    b[mv.tr][mv.tc] = mv.promo ? (color + mv.promo) : piece;

    if (type === "K") {
      if (color === "w") { next.castling.K = false; next.castling.Q = false; }
      else { next.castling.k = false; next.castling.q = false; }
    }
    if (mv.fr === 7 && mv.fc === 7) next.castling.K = false;
    if (mv.fr === 7 && mv.fc === 0) next.castling.Q = false;
    if (mv.fr === 0 && mv.fc === 7) next.castling.k = false;
    if (mv.fr === 0 && mv.fc === 0) next.castling.q = false;
    if (mv.tr === 7 && mv.tc === 7) next.castling.K = false;
    if (mv.tr === 7 && mv.tc === 0) next.castling.Q = false;
    if (mv.tr === 0 && mv.tc === 7) next.castling.k = false;
    if (mv.tr === 0 && mv.tc === 0) next.castling.q = false;

    if (type === "P" && Math.abs(mv.tr - mv.fr) === 2) {
      next.ep = { r: (mv.fr + mv.tr) / 2, c: mv.fc };
    } else {
      next.ep = null;
    }

    next.halfmove = (type === "P" || target || mv.epCapture) ? 0 : (st.halfmove + 1);
    if (color === "b") next.fullmove = st.fullmove + 1;
    next.turn = opp(color);

    var key = positionKey(next);
    next.rep[key] = (next.rep[key] || 0) + 1;
    return next;
  }

  function generatePseudoMoves(st, onlyFromR, onlyFromC) {
    var moves = [];
    var b = st.board;
    var color = st.turn;
    var enemy = opp(color);
    var rStart = typeof onlyFromR === "number" ? onlyFromR : 0;
    var rEnd = typeof onlyFromR === "number" ? onlyFromR : 7;
    var cStart = typeof onlyFromC === "number" ? onlyFromC : 0;
    var cEnd = typeof onlyFromC === "number" ? onlyFromC : 7;

    function pushPawn(fr, fc, tr, tc, cap, isEp) {
      var promoRow = color === "w" ? 0 : 7;
      if (tr === promoRow) {
        var promos = ["Q", "R", "B", "N"];
        for (var p = 0; p < 4; p++) {
          moves.push({ fr: fr, fc: fc, tr: tr, tc: tc, cap: cap, epCapture: isEp, promo: promos[p] });
        }
      } else {
        moves.push({ fr: fr, fc: fc, tr: tr, tc: tc, cap: cap, epCapture: isEp, promo: null });
      }
    }

    for (var r = rStart; r <= rEnd; r++) {
      for (var c = cStart; c <= cEnd; c++) {
        var pc = b[r][c];
        if (!pc || pc.charAt(0) !== color) continue;
        var t = pc.charAt(1);

        if (t === "P") {
          var dir = color === "w" ? -1 : 1;
          var startRow = color === "w" ? 6 : 1;
          if (inBounds(r + dir, c) && !b[r + dir][c]) {
            pushPawn(r, c, r + dir, c, null, false);
            if (r === startRow && !b[r + 2 * dir][c]) {
              moves.push({ fr: r, fc: c, tr: r + 2 * dir, tc: c, cap: null, epCapture: false, promo: null });
            }
          }
          var dcs = [-1, 1];
          for (var di = 0; di < 2; di++) {
            var tc = c + dcs[di], tr = r + dir;
            if (!inBounds(tr, tc)) continue;
            var target = b[tr][tc];
            if (target && target.charAt(0) === enemy) {
              pushPawn(r, c, tr, tc, target, false);
            } else if (st.ep && st.ep.r === tr && st.ep.c === tc) {
              pushPawn(r, c, tr, tc, enemy + "P", true);
            }
          }
        } else if (t === "N") {
          var nDirs = [[-2,-1],[-2,1],[-1,-2],[-1,2],[1,-2],[1,2],[2,-1],[2,1]];
          for (var ni = 0; ni < 8; ni++) {
            var nr = r + nDirs[ni][0], nc = c + nDirs[ni][1];
            if (!inBounds(nr, nc)) continue;
            var nt = b[nr][nc];
            if (!nt || nt.charAt(0) === enemy) moves.push({ fr: r, fc: c, tr: nr, tc: nc, cap: nt || null });
          }
        } else if (t === "B" || t === "R" || t === "Q") {
          var dirs = [];
          if (t === "B" || t === "Q") dirs = dirs.concat([[-1,-1],[-1,1],[1,-1],[1,1]]);
          if (t === "R" || t === "Q") dirs = dirs.concat([[-1,0],[1,0],[0,-1],[0,1]]);
          for (var si = 0; si < dirs.length; si++) {
            var sr = r + dirs[si][0], sc = c + dirs[si][1];
            while (inBounds(sr, sc)) {
              var stg = b[sr][sc];
              if (!stg) { moves.push({ fr: r, fc: c, tr: sr, tc: sc, cap: null }); }
              else {
                if (stg.charAt(0) === enemy) moves.push({ fr: r, fc: c, tr: sr, tc: sc, cap: stg });
                break;
              }
              sr += dirs[si][0]; sc += dirs[si][1];
            }
          }
        } else if (t === "K") {
          for (var kr = -1; kr <= 1; kr++) {
            for (var kc = -1; kc <= 1; kc++) {
              if (kr === 0 && kc === 0) continue;
              var trk = r + kr, tck = c + kc;
              if (!inBounds(trk, tck)) continue;
              var kt = b[trk][tck];
              if (!kt || kt.charAt(0) === enemy) moves.push({ fr: r, fc: c, tr: trk, tc: tck, cap: kt || null });
            }
          }
          var homeR = color === "w" ? 7 : 0;
          if (r === homeR && c === 4 && !isSquareAttacked(b, homeR, 4, enemy)) {
            var canK = color === "w" ? st.castling.K : st.castling.k;
            var canQ = color === "w" ? st.castling.Q : st.castling.q;
            if (canK && !b[homeR][5] && !b[homeR][6] && b[homeR][7] === (color + "R")) {
              if (!isSquareAttacked(b, homeR, 5, enemy) && !isSquareAttacked(b, homeR, 6, enemy)) {
                moves.push({ fr: homeR, fc: 4, tr: homeR, tc: 6, cap: null, castle: "K" });
              }
            }
            if (canQ && !b[homeR][3] && !b[homeR][2] && !b[homeR][1] && b[homeR][0] === (color + "R")) {
              if (!isSquareAttacked(b, homeR, 3, enemy) && !isSquareAttacked(b, homeR, 2, enemy)) {
                moves.push({ fr: homeR, fc: 4, tr: homeR, tc: 2, cap: null, castle: "Q" });
              }
            }
          }
        }
      }
    }
    return moves;
  }

  function getLegalMoves(st, onlyFromR, onlyFromC) {
    var pseudo = generatePseudoMoves(st, onlyFromR, onlyFromC);
    var legal = [];
    var myColor = st.turn;
    for (var i = 0; i < pseudo.length; i++) {
      var next = applyMoveUnchecked(st, pseudo[i]);
      if (!isInCheck(next, myColor)) legal.push(pseudo[i]);
    }
    return legal;
  }

  function makeMove(st, fr, fc, tr, tc, promo) {
    var legal = getLegalMoves(st, fr, fc);
    for (var i = 0; i < legal.length; i++) {
      var m = legal[i];
      if (m.tr === tr && m.tc === tc) {
        if (m.promo && m.promo !== (promo || "Q")) continue;
        return { state: applyMoveUnchecked(st, m), move: m };
      }
    }
    return null;
  }

  function isInsufficientMaterial(board) {
    var pieces = [];
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var p = board[r][c];
        if (!p || p.charAt(1) === "K") continue;
        pieces.push({ p: p, color: (r + c) % 2 });
      }
    }
    if (pieces.length === 0) return true;
    if (pieces.length === 1) return pieces[0].p.charAt(1) === "B" || pieces[0].p.charAt(1) === "N";
    if (pieces.length === 2) {
      return pieces[0].p.charAt(1) === "B" && pieces[1].p.charAt(1) === "B" &&
             pieces[0].p.charAt(0) !== pieces[1].p.charAt(0) &&
             pieces[0].color === pieces[1].color;
    }
    return false;
  }

  function getStatus(st) {
    var legal = getLegalMoves(st);
    var inCheck = isInCheck(st, st.turn);
    if (legal.length === 0) {
      if (inCheck) return { over: true, reason: "checkmate", winner: opp(st.turn), inCheck: true };
      return { over: true, reason: "stalemate", winner: "draw", inCheck: false };
    }
    if (isInsufficientMaterial(st.board)) return { over: true, reason: "insufficient", winner: "draw", inCheck: inCheck };
    if (st.halfmove >= 100) return { over: true, reason: "fifty", winner: "draw", inCheck: inCheck };
    if ((st.rep[positionKey(st)] || 0) >= 3) return { over: true, reason: "repetition", winner: "draw", inCheck: inCheck };
    return { over: false, reason: "playing", winner: null, inCheck: inCheck };
  }

  function moveToUci(mv) {
    return coordsToSq(mv.fr, mv.fc) + coordsToSq(mv.tr, mv.tc) + (mv.promo ? mv.promo.toLowerCase() : "");
  }

  function moveToLabel(stBefore, mv) {
    if (mv.castle === "K") return "O-O";
    if (mv.castle === "Q") return "O-O-O";
    var pc = stBefore.board[mv.fr][mv.fc];
    var sym = { P: "", N: "N", B: "B", R: "R", Q: "Q", K: "K" }[pc ? pc.charAt(1) : "P"] || "";
    var sep = mv.cap ? "×" : "";
    var fromFile = (pc && pc.charAt(1) === "P" && mv.cap) ? FILES[mv.fc] : "";
    return sym + fromFile + sep + coordsToSq(mv.tr, mv.tc) + (mv.promo ? "=" + mv.promo : "");
  }

  function evaluate(st) {
    var score = 0;
    var b = st.board;
    for (var r = 0; r < 8; r++) {
      for (var c = 0; c < 8; c++) {
        var p = b[r][c];
        if (!p) continue;
        var col = p.charAt(0), t = p.charAt(1);
        var val = (PIECE_VAL[t] || 0) + (PST[t] ? PST[t][col === "w" ? r : (7 - r)][c] : 0);
        if (col === "w") score += val; else score -= val;
      }
    }
    return score;
  }

  function orderMoves(st, moves) {
    moves.sort(function (a, b) {
      var sa = (a.cap ? 10 * (PIECE_VAL[a.cap.charAt(1)] || 100) : 0) + (a.promo ? 800 : 0) + (a.castle ? 60 : 0);
      var sb = (b.cap ? 10 * (PIECE_VAL[b.cap.charAt(1)] || 100) : 0) + (b.promo ? 800 : 0) + (b.castle ? 60 : 0);
      return sb - sa;
    });
    return moves;
  }

  function alphabeta(st, depth, alpha, beta, maximizing) {
    var moves = getLegalMoves(st);
    if (moves.length === 0) {
      if (isInCheck(st, st.turn)) return maximizing ? (-100000 - depth * 100) : (100000 + depth * 100);
      return 0;
    }
    if (depth === 0) return evaluate(st);
    orderMoves(st, moves);
    var best;
    if (maximizing) {
      best = -999999;
      for (var i = 0; i < moves.length; i++) {
        var val = alphabeta(applyMoveUnchecked(st, moves[i]), depth - 1, alpha, beta, false);
        if (val > best) best = val;
        if (best > alpha) alpha = best;
        if (beta <= alpha) break;
      }
      return best;
    } else {
      best = 999999;
      for (var j = 0; j < moves.length; j++) {
        var val2 = alphabeta(applyMoveUnchecked(st, moves[j]), depth - 1, alpha, beta, true);
        if (val2 < best) best = val2;
        if (best < beta) beta = best;
        if (beta <= alpha) break;
      }
      return best;
    }
  }

  function pickSalouhiMove(st, level) {
    var moves = getLegalMoves(st);
    if (moves.length === 0) return null;
    if (moves.length === 1) return moves[0];
    var maximizing = st.turn === "w";
    var lvl = level || 1;

    if (lvl === 1) {
      var scored = [];
      for (var i = 0; i < moves.length; i++) {
        var sc = evaluate(applyMoveUnchecked(st, moves[i]));
        if (!maximizing) sc = -sc;
        sc += (Math.random() * 240) - 120;
        scored.push({ m: moves[i], s: sc });
      }
      scored.sort(function (a, b) { return b.s - a.s; });
      return scored[Math.floor(Math.random() * Math.min(3, scored.length))].m;
    }

    var depth = lvl >= 3 ? 2 : 1;
    orderMoves(st, moves);
    var bestVal = maximizing ? -999999 : 999999;
    var bestMoves = [];
    var alpha = -999999, beta = 999999;

    for (var k = 0; k < moves.length; k++) {
      var val = alphabeta(applyMoveUnchecked(st, moves[k]), depth, alpha, beta, !maximizing);
      if (lvl === 2) val += Math.round((Math.random() * 14) - 7);
      if (maximizing) {
        if (val > bestVal) { bestVal = val; bestMoves = [moves[k]]; }
        else if (val === bestVal) bestMoves.push(moves[k]);
        if (bestVal > alpha) alpha = bestVal;
      } else {
        if (val < bestVal) { bestVal = val; bestMoves = [moves[k]]; }
        else if (val === bestVal) bestMoves.push(moves[k]);
        if (bestVal < beta) beta = bestVal;
      }
    }
    return bestMoves[Math.floor(Math.random() * bestMoves.length)] || moves[0];
  }

  var PUZZLES = [{"id": "p1", "title": "كش الصف الأخير", "hint": "القلعة تحسم الدور من الصف الثامن فوراً!", "fen": "6k1/5ppp/8/8/8/8/5PPP/4R1K1 w - - 0 1", "solutions": ["e1e8"]}, {"id": "p2", "title": "ضربة الفيل والوزير", "hint": "الوزير ينقضّ على مربع f7 بحماية الفيل!", "fen": "r1bqkbnr/pppp1ppp/2n5/4p2Q/2B1P3/8/PPPP1PPP/RNB1K1NR w KQkq - 4 4", "solutions": ["h5f7"]}, {"id": "p3", "title": "خنق الحصان", "hint": "الملك محبوس بجنوده… قفزة وحدة للحصان تنهي الدور!", "fen": "6rk/6pp/7N/8/8/8/5PPP/6K1 w - - 0 1", "solutions": ["h6f7"]}, {"id": "p4", "title": "الوزير والقلعة معاً", "hint": "ادخل على الصف الثامن بالوزير بحماية القلعة!", "fen": "6k1/5ppp/8/8/8/8/4QPPP/4R1K1 w - - 0 1", "solutions": ["e2e8"]}, {"id": "p5", "title": "تعاون الملك والقلعة", "hint": "الملكان متقابلان… قلعة على الصف الثامن تكفي!", "fen": "4k3/8/4K3/8/8/8/8/R7 w - - 0 1", "solutions": ["a1a8"]}, {"id": "p6", "title": "الترقية الحاسمة", "hint": "رقّي الجندي على الصف الثامن لوزير أو قلعة!", "fen": "6k1/4Pppp/8/8/8/8/5PPP/4R1K1 w - - 0 1", "solutions": ["e7e8q", "e7e8r"]}, {"id": "p7", "title": "فخ الحصان والوزير", "hint": "الحصان في g5 يحمي مربع h7 للوزير!", "fen": "r1bq1rk1/ppp2ppp/2n5/3p2N1/3P4/3Q4/PPP2PPP/R3K2R w KQ - 0 1", "solutions": ["d3h7"]}, {"id": "p8", "title": "قبلة الوزير بالملك", "hint": "قرّب الوزير أمام الملك الأسود بحماية ملكك!", "fen": "7k/5K2/8/6Q1/8/8/8/8 w - - 0 1", "solutions": ["g5h6", "g5h4", "g5g7", "g5g8", "g5h5"]}, {"id": "p9", "title": "ضربة الزاوية القاضية", "hint": "الوزير على g7 بحماية البيدق f6 — لا مفر للملك!", "fen": "5rk1/5p1p/5P1Q/8/8/8/6PP/6K1 w - - 0 1", "solutions": ["h6g7"]}, {"id": "p10", "title": "كش القلعتين", "hint": "القلعتان تفرضان حصاراً كاملاً على الملك الأسود!", "fen": "3k4/R7/8/8/8/8/1R6/6K1 w - - 0 1", "solutions": ["b2b8"]}, {"id": "p11", "title": "المات العربي", "hint": "الحصان في f6 يقطع الهروب والقلعة تحسم على g8!", "fen": "7k/7p/5N2/8/8/8/6R1/6K1 w - - 0 1", "solutions": ["g2g8"]}, {"id": "p12", "title": "حصار الفيل والوزير", "hint": "الفيل يدعم الوزير على القطر الطويل نحو g7!", "fen": "5rk1/5p1p/5Qp1/8/8/2B5/5PPP/6K1 w - - 0 1", "solutions": ["f6g7", "f6h8"]}];

  return {
    START_FEN: START_FEN,
    PUZZLES: PUZZLES,
    createGame: createGame,
    fromFEN: fromFEN,
    toFEN: toFEN,
    cloneState: cloneState,
    sqToCoords: sqToCoords,
    coordsToSq: coordsToSq,
    isInCheck: isInCheck,
    getLegalMoves: getLegalMoves,
    makeMove: makeMove,
    getStatus: getStatus,
    moveToUci: moveToUci,
    moveToLabel: moveToLabel,
    pickSalouhiMove: pickSalouhiMove,
    findKing: findKing
  };
})();
