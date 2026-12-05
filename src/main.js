!function() {
    "use strict";
    var loadedViaVersionLoader = !0 === window.CHUNITHM_PICKER_VERSION_LOADER;
    try {
        delete window.CHUNITHM_PICKER_VERSION_LOADER;
    } catch (loaderFlagError) {
        window.CHUNITHM_PICKER_VERSION_LOADER = !1;
    }
    var e, t, r, i, n, o, a, l, d, s, c = "chuni_unplayed_database", p = "chuni_random_picker_settings", u = [ "10", "10+", "11", "11+", "12", "12+", "13", "13+", "14", "14+", "15", "15+", "16" ], f = "15+", g = [ [ "プリズム△▽リズム", "MASTER" ], [ "ARAIS", "MASTER" ], [ "勦滅", "MASTER" ], [ "Individual on parade!", "MASTER" ], [ "アイシング・ドリーム", "MASTER" ], [ "いちげき！のテーマ", "MASTER" ], [ "Pastel Sprinkles", "MASTER" ], [ "Honey Bear", "MASTER" ], [ "ALLNIGHT_DANCER", "MASTER" ], [ "The Cursed Doll", "MASTER" ], [ "oboro", "MASTER" ], [ "Earthly Light", "MASTER" ], [ "Glitter-Glitter", "MASTER" ], [ "Zitronectar", "MASTER" ], [ "Garakuta Doll Play(sasakure.UK clutter remix)", "MASTER" ], [ "神鳴", "MASTER" ], [ "Tru'nembra", "MASTER" ], [ "Everything Will Be One", "MASTER" ], [ "OUTRAGE", "MASTER" ], [ "輪廻玲々", "MASTER" ], [ "創 -汝ら新世界へ歩む者なり-", "MASTER" ], [ "魔法に照らされたアンコール", "MASTER" ], [ "ジナ", "MASTER" ], [ "Road to Aventura", "MASTER" ], [ "☆をつなぐシュトラール", "MASTER" ], [ "MOMOCO68000", "MASTER" ], [ "〚回帰〛 ～Scherzo ~フォルトゥーナの悪戯~", "MASTER" ], [ "tHE uNcontRollaBle ciNdeRella", "MASTER" ], [ "轆轤首", "MASTER" ], [ "天地のうた", "MASTER" ], [ "Aether Wind", "MASTER" ], [ "そして春めくモノローグ", "MASTER" ], [ "Sweet & Sour", "MASTER" ], [ "パステル・シタイ！", "MASTER" ], [ "彩祭ワンダーワン！", "MASTER" ], [ "Fly Better!", "MASTER" ], [ "Phantom Crisis", "MASTER" ], [ "Beenden", "MASTER" ], [ "EFX", "MASTER" ], [ "薄明のクオリア", "MASTER" ], [ "月葬", "MASTER" ], [ "YOUNITHM", "MASTER" ], [ "YOUNITHM", "ULTIMA" ], [ "Melodiniq", "MASTER" ], [ "Melodiniq", "ULTIMA" ], [ "Linked Tune", "MASTER" ], [ "ひなたでワチャチャ", "MASTER" ], [ "白昼熱演", "MASTER" ], [ "絶対一生これで生きていく！", "MASTER" ], [ "Luminous CANDY", "MASTER" ], [ "SOMA TONE", "MASTER" ], [ "Tachy∅n", "MASTER" ], [ "ふわパチ星雲PTL-3", "MASTER" ], [ "Fox Hunt", "MASTER" ], [ "命スクリプト", "MASTER" ], [ "コトバノ廃都", "MASTER" ], [ "Prismatic Theory", "MASTER" ], [ "Knockout Ravebox", "MASTER" ], [ "アンサレステラー", "MASTER" ], [ "[IMPERIALDISORDER]", "MASTER" ], [ "コンクエスト・チャレンジ", "MASTER" ], [ "ハイボルテージガール", "MASTER" ], [ "Blur ℃ircuit", "MASTER" ], [ "EVERYTHING I CAN LAYER", "MASTER" ], [ "星界のプレアデス", "MASTER" ], [ "星界のプレアデス", "ULTIMA" ], [ "狂命", "MASTER" ] ], x = {
        UNPLAYED: {
            title: "CHUNITHM UNPLAYED PICKER",
            label: "未プレイ",
            theme: {
                accent: "#e7473d",
                accentDark: "#9f2924",
                panel: "#2a2020",
                text: "#ffffff",
                buttonText: "#ffffff"
            }
        },
        SSS_CHALLENGE: {
            title: "CHUNITHM SSS CHALLENGE",
            label: "SSS未達成",
            theme: {
                accent: "#68127f",
                accentDark: "#3b0a49",
                panel: "#261b2a",
                text: "#ffffff",
                buttonText: "#ffffff"
            }
        },
        AJ_CHALLENGE: {
            title: "CHUNITHM AJ CHALLENGE",
            label: "AJ未達成",
            theme: {
                accent: "linear-gradient(135deg,rgba(255,255,255,.38),rgba(193,213,173,.32)),repeating-conic-gradient(from 18deg at 30% 45%,#e8efd7 0deg 14deg,#cbd9eb 14deg 27deg,#ddd1eb 27deg 39deg,#d4e7cf 39deg 53deg)",
                accentDark: "#98aaa2",
                panel: "linear-gradient(145deg,rgba(250,253,240,.94),rgba(225,234,247,.92) 48%,rgba(233,242,218,.94)),repeating-conic-gradient(from 22deg at 35% 35%,#edf3dc 0deg 12deg,#d2dced 12deg 25deg,#e2d7ed 25deg 38deg,#d7ead1 38deg 52deg)",
                surface: "rgba(255,255,255,.68)",
                control: "rgba(244,248,242,.9)",
                text: "#172125",
                muted: "#4d5c62",
                buttonBackground: "#d8e6d7",
                buttonBorder: "#9fb2a8",
                buttonText: "#172125"
            }
        },
        ALL_TRACKS: {
            title: "CHUNITHM RANDOM PICKER",
            label: "全曲",
            theme: {
                accent: "linear-gradient(110deg,rgba(0,112,28,.78) 0%,rgba(2,20,8,.74) 23%,rgba(176,0,0,.82) 42%,rgba(90,0,18,.82) 65%,rgba(0,0,116,.86) 100%),repeating-conic-gradient(from 35deg at 25% 55%,#063f10 0deg 12deg,#061507 12deg 24deg,#780606 24deg 38deg,#23050b 38deg 51deg,#080858 51deg 65deg,#020617 65deg 78deg)",
                accentDark: "#01040a",
                panel: "linear-gradient(145deg,#0b111a,#04070d 60%,#101324)",
                surface: "rgba(0,0,0,.32)",
                control: "#182231",
                text: "#ffffff",
                muted: "#c9d3df",
                buttonBackground: "#131d2c",
                buttonBorder: "#3157c8",
                buttonText: "#ffffff"
            }
        }
    }, b = {
        data: null,
        settings: null,
        ui: {},
        state: {
            difficulty: "BOTH",
            mode: "UNPLAYED",
            candidates: [],
            results: [],
            kept: {},
            renderResults: null,
            busy: !1
        }
    };
    function m(e, t, r) {
        return {
            min: E((e = e || {}).min) ? e.min : E(t) ? t : "",
            max: E(e.max) ? e.max : E(r) ? r : ""
        };
    }
    function h() {
        localStorage.setItem(p, JSON.stringify(b.settings));
    }
    function y(e, t) {
        var r = document.getElementById("chuni-random-picker-song-list");
        r && r.remove();
        var i = document.createElement("div");
        i.id = "chuni-random-picker-song-list", i.style.cssText = "position:absolute;inset:0;z-index:10;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;box-sizing:border-box;padding:14px;border:2px solid rgba(255,255,255,.32);border-radius:12px;background:#171c23;color:#fff;box-shadow:0 10px 30px rgba(0,0,0,.65)", 
        i.innerHTML = "<div style='position:sticky;top:-14px;z-index:3;margin:-14px -14px 0;padding:14px 14px 9px;background:#171c23;border-radius:12px 12px 0 0'><div style='position:relative;min-height:28px'><strong style='display:block;padding:3px 34px 0;font-size:15px;text-align:center'>" + J(t || "対象楽曲") + "</strong><button id='crp-song-list-close' type='button' aria-label='閉じる' style='position:absolute;top:0;right:0;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:#fff;color:#111;font-size:18px;line-height:1;cursor:pointer'>×</button></div><div style='margin-top:3px;font-size:11px;opacity:.75;text-align:center'>" + e.length + "曲 / カードをタップしてKEEP</div></div><div id='crp-song-list-content' style='margin-top:5px;padding-right:3px'></div>", 
        b.ui.box.scrollTop = 0, b.ui.box.appendChild(i), function t() {
            var r = i.scrollTop, n = i.querySelector("#crp-song-list-content");
            n.innerHTML = e.map(function(e, t) {
                var r = "MASTER" === e.difficulty ? "#9d20df" : "#111214", i = "MASTER" === e.difficulty ? "#b845ee" : "#ff3434", n = !!b.state.kept[H(e.difficulty, e.name)];
                return "<div data-crp-song-list-index='" + t + "' role='button' tabindex='0' aria-pressed='" + n + "' style='box-sizing:border-box;background:" + (n ? "#f5c84c" : "#fff") + ";padding:5px;margin-top:8px;border:2px solid " + (n ? "#ffe680" : "transparent") + ";border-radius:7px;box-shadow:" + (n ? "0 0 0 2px #9b6b00,0 5px 14px rgba(0,0,0,.38)" : "0 4px 10px rgba(0,0,0,.24)") + ";cursor:pointer'><div style='display:grid;grid-template-columns:auto minmax(0,1fr);gap:7px;align-items:center;min-height:29px;padding:4px 7px;box-sizing:border-box;background:#1d2b3a;color:#fff;overflow:hidden'><span style='white-space:nowrap;font-size:12px;font-weight:900;letter-spacing:.02em'>TRACK " + (t + 1) + "</span><div style='position:relative;min-width:0;overflow:hidden;box-sizing:border-box;min-height:22px;padding:2px 34px;border:1px solid " + i + ";border-radius:4px;background:" + r + ";font-size:11px;font-weight:900;text-align:center;line-height:1.35'>" + ("MASTER" === e.difficulty ? "" : "<span style='position:absolute;left:0;top:0;bottom:0;width:34px;background:linear-gradient(45deg,transparent 0 18%,#ff3151 19% 34%,#6f6870 35% 40%,#ff3151 41% 56%,transparent 57% 100%)'></span><span style='position:absolute;right:0;top:0;bottom:0;width:34px;background:linear-gradient(-45deg,transparent 0 18%,#ff3151 19% 34%,#6f6870 35% 40%,#ff3151 41% 56%,transparent 57% 100%)'></span>") + "<span style='position:relative;z-index:1;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'>" + (n ? "KEEP / " : "") + J(e.difficulty) + " / " + J(e.genre || "不明") + "</span></div></div><div style='position:relative;display:flex;align-items:center;min-height:44px;box-sizing:border-box;padding:8px 48px 8px 12px;background:#faf9d9;color:#080808'><div style='min-width:0;width:100%;font-size:15px;font-weight:800;line-height:1.35;text-align:left;overflow-wrap:anywhere;word-break:break-word'>" + J(e.name) + "</div><span style='position:absolute;top:50%;right:0;transform:translateY(-50%);white-space:nowrap;padding:3px 7px;border:1px solid " + i + ";border-radius:5px;background:" + r + ";color:#fff;font-size:13px;font-weight:900'>" + J(e.level || "不明") + "</span></div></div>";
            }).join(""), Array.from(n.querySelectorAll("[data-crp-song-list-index]")).forEach(function(r) {
                function i() {
                    var i = e[Number(r.getAttribute("data-crp-song-list-index"))], n = H(i.difficulty, i.name);
                    b.state.kept[n] ? (delete b.state.kept[n], I("KEEPを解除しました：" + i.name)) : (b.state.kept[n] = i, 
                    I("KEEPしました：" + i.name)), "function" == typeof b.state.renderResults && b.state.renderResults(), 
                    t();
                }
                r.onclick = i, r.onkeydown = function(e) {
                    "Enter" !== e.key && " " !== e.key || (e.preventDefault(), i());
                };
            }), i.scrollTop = r;
        }(), i.querySelector("#crp-song-list-close").onclick = function() {
            i.remove();
        };
    }
    function v() {
        var e, t = (e = [], [ "MASTER", "ULTIMA" ].forEach(function(t) {
            b.data[t].forEach(function(r) {
                e.push({
                    difficulty: t,
                    name: r.name,
                    genre: r.genre,
                    level: r.level,
                    score: r.score,
                    played: r.played,
                    lamp: r.lamp,
                    hasAJ: r.hasAJ,
                    requiresUnlock: !0 === r.requiresUnlock,
                    locked: !0 === r.locked
                });
            });
        }), e).filter(function(e) {
            return !b.settings.hideLocked || !e.locked;
        }), r = t.filter(function(e) {
            return !e.played;
        }), i = t.filter(function(e) {
            return e.played && e.score < 1007500;
        }), n = t.filter(function(e) {
            return !e.hasAJ;
        });
        r.length > 0 || 0 === t.length ? S("UNPLAYED", r) : i.length > 0 ? S("SSS_CHALLENGE", i) : n.length > 0 ? S("AJ_CHALLENGE", n) : S("ALL_TRACKS", t);
    }
    function S(e, t) {
        var r = b.settings.lastMode !== e;
        b.state.mode = e, b.state.candidates = t, r && b.settings.levelRanges[e] && (b.settings.levelRanges[e] = {
            min: "",
            max: f
        }), r && (b.settings.lastMode = e, h());
    }
    function A(e) {
        var t = "<option value=''" + ("" === e ? " selected" : "") + ">指定なし</option>";
        return u.forEach(function(r) {
            t += "<option value='" + r + "'" + (e === r ? " selected" : "") + ">" + r + "</option>";
        }), t;
    }
    function E(e) {
        return "string" == typeof e && -1 !== u.indexOf(e);
    }
    function T(e) {
        return u.indexOf(e);
    }
    function M() {
        return b.settings.levelRanges[b.state.mode] || {
            min: "",
            max: ""
        };
    }
    function L(e) {
        var t = M(), r = t.min, i = t.max;
        r && i && T(r) > T(i) && ("min" === e ? (t.max = r, b.ui.maxLevel.value = r) : (t.min = i, 
        b.ui.minLevel.value = i));
    }
    function w(e) {
        if ("UNPLAYED" === b.state.mode) return !0;
        var t = M(), r = T(e.level);
        return -1 === r ? !t.min && !t.max : !(t.min && r < T(t.min) || t.max && r > T(t.max));
    }
    function R() {
        return b.state.candidates.filter(w);
    }
    function k(e, t, r, i) {
        var n = T(r), o = document.createDocumentFragment();
        if (i) {
            var a = document.createElement("option");
            a.value = "", a.textContent = "指定なし", o.appendChild(a);
        }
        u.forEach(function(e) {
            if (!(r && T(e) < n)) {
                var t = document.createElement("option");
                t.value = e, t.textContent = e, o.appendChild(t);
            }
        }), e.replaceChildren(o), e.value = t;
    }
    function C() {
        if (b.ui.box) {
            var e = x[b.state.mode], t = e.theme;
            s = "SSS_CHALLENGE" === b.state.mode || "AJ_CHALLENGE" === b.state.mode, c = M(), 
            p = s ? 0 === (d = b.state.candidates.map(function(e) {
                return T(e.level);
            }).filter(function(e) {
                return e >= 0;
            })).length ? "" : u[Math.min.apply(null, d)] : "", f = T(p), g = !1, s && p && ((!c.min || T(c.min) < f) && (c.min = p, 
            b.ui.minLevel.value = p, g = !0), c.max && T(c.max) < f && (c.max = p, b.ui.maxLevel.value = p, 
            g = !0)), k(b.ui.minLevel, c.min, p, !s || !p), k(b.ui.maxLevel, c.max, p, !0), 
            g && h();
            var r = M(), i = R(), n = i.filter(function(e) {
                return "MASTER" === e.difficulty;
            }).length, o = i.filter(function(e) {
                return "ULTIMA" === e.difficulty;
            }).length, a = i.filter(function(e) {
                return e.locked;
            }).length;
            b.ui.title.textContent = e.title, b.ui.box.style.borderColor = t.accentDark, b.ui.box.style.background = t.panel, 
            b.ui.box.style.color = t.text, b.ui.accent.style.background = t.accent, b.ui.title.style.color = t.text, 
            b.ui.close.style.color = t.text, b.ui.status.style.background = t.surface || "rgba(0,0,0,.25)", 
            b.ui.status.style.color = t.text, b.ui.message.style.color = t.muted || "#d7dce3", 
            [ b.ui.update, b.ui.pick ].forEach(function(e) {
                e.style.background = t.buttonBackground || t.accent, e.style.color = t.buttonText, 
                e.style.borderStyle = "solid", e.style.borderWidth = "1px", e.style.borderColor = t.buttonBorder || "transparent";
            }), [ b.ui.utility, b.ui.difficulty, b.ui.minLevel, b.ui.maxLevel, b.ui.count ].forEach(function(e) {
                e.style.background = t.control || "#252d38", e.style.color = t.text, e.style.borderColor = t.accentDark;
            }), b.ui.levelFilter.style.display = "UNPLAYED" === b.state.mode ? "none" : "block", 
            b.ui.levelFilter.style.borderColor = t.accentDark, b.ui.levelFilter.style.background = t.surface || "rgba(0,0,0,.16)", 
            b.ui.levelFilterSummary.textContent = r.min || r.max ? "レベル範囲：" + (r.min || "指定なし") + "以上 / " + (r.max || "指定なし") + "以下" : "レベル範囲を指定", 
            b.ui.status.innerHTML = "<div style='font-size:12px;font-weight:700;opacity:.8;text-align:center'>" + J(e.label) + "対象</div><div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:7px;font-variant-numeric:tabular-nums'><button id='crp-show-master' type='button' style='min-width:0;padding:5px;border:0;border-radius:7px;background:rgba(127,127,127,.12);color:inherit;font:inherit;text-align:center;cursor:pointer'><div style='padding:2px 4px;border:1px solid #b845ee;border-radius:4px;background:#9d20df;color:#fff;font-size:10px;font-weight:900;line-height:1.2'>MASTER</div><strong style='display:block;margin-top:3px;font-size:16px;line-height:1.2'>" + n + "<small style='font-size:10px'>曲</small></strong></button><button id='crp-show-ultima' type='button' style='min-width:0;padding:5px;border:0;border-radius:7px;background:rgba(127,127,127,.12);color:inherit;font:inherit;text-align:center;cursor:pointer'><div style='padding:2px 4px;border:1px solid #ff3434;border-radius:4px;background:#111214;color:#fff;font-size:10px;font-weight:900;line-height:1.2'>ULTIMA</div><strong style='display:block;margin-top:3px;font-size:16px;line-height:1.2'>" + o + "<small style='font-size:10px'>曲</small></strong></button><button id='crp-show-total' type='button' style='min-width:0;padding:5px;border:0;border-radius:7px;background:rgba(127,127,127,.12);color:inherit;font:inherit;text-align:center;cursor:pointer'><div style='padding:2px 4px;border:1px solid rgba(127,127,127,.45);border-radius:4px;font-size:10px;font-weight:900;line-height:1.2'>合計</div><strong style='display:block;margin-top:3px;font-size:16px;line-height:1.2'>" + (n + o) + "<small style='font-size:10px'>曲</small></strong></button></div>" + (a > 0 ? "<button id='crp-show-locked' type='button' style='display:block;width:100%;box-sizing:border-box;margin:7px 0 0;padding:6px 10px;border:1px solid rgba(127,127,127,.45);border-radius:6px;background:rgba(127,127,127,.12);color:inherit;font-size:11px;font-weight:700;cursor:pointer'>🔒 未解禁 <strong>" + a + "曲</strong>　一覧を見る</button>" : "");
            var l = b.ui.status.querySelector("#crp-show-locked");
            l && (l.onclick = function() {
                y(i.filter(function(e) {
                    return e.locked;
                }), "未解禁楽曲");
            }), [ {
                id: "#crp-show-master",
                title: "MASTER 対象楽曲",
                songs: i.filter(function(e) {
                    return "MASTER" === e.difficulty;
                })
            }, {
                id: "#crp-show-ultima",
                title: "ULTIMA 対象楽曲",
                songs: i.filter(function(e) {
                    return "ULTIMA" === e.difficulty;
                })
            }, {
                id: "#crp-show-total",
                title: "対象楽曲",
                songs: i
            } ].forEach(function(e) {
                var t = b.ui.status.querySelector(e.id);
                t.onclick = function() {
                    y(e.songs, e.title);
                }, t.onmouseenter = function() {
                    this.style.background = "rgba(127,127,127,.24)";
                }, t.onmouseleave = function() {
                    this.style.background = "rgba(127,127,127,.12)";
                };
            }), b.ui.update.disabled = b.state.busy, b.ui.pick.disabled = b.state.busy, b.ui.update.style.opacity = b.state.busy ? ".55" : "1", 
            b.ui.pick.style.opacity = b.state.busy ? ".55" : "1";
        }
        var d, s, c, p, f, g;
    }
    function I(e) {
        b.ui.message && (b.ui.message.textContent = e || "");
    }
    function _(e) {
        b.state.busy = e, C();
    }
    function U(e, t) {
        var r = [], i = "不明";
        if (Array.from(e.querySelectorAll(".genre,.musiclist_box")).forEach(function(e) {
            if (e.classList.contains("genre")) i = e.textContent.trim() || "不明"; else {
                var n = e.querySelector(".music_title");
                if (n) {
                    var o = e.querySelector(".play_musicdata_highscore"), a = o ? function(e) {
                        var t = String(e).match(/([0-9][0-9,]*)/);
                        if (!t) return null;
                        var r = Number(t[1].replace(/,/g, ""));
                        return isFinite(r) ? r : null;
                    }(o.textContent) : null, l = function(e) {
                        var t = Array.from(e.querySelectorAll("img")).map(function(e) {
                            return e.src.split("/").pop().split("?")[0];
                        });
                        return -1 !== t.indexOf("icon_alljusticecritical.png") ? "ALL_JUSTICE_CRITICAL" : -1 !== t.indexOf("icon_alljustice.png") ? "ALL_JUSTICE" : -1 !== t.indexOf("icon_fullcombo.png") ? "FULL_COMBO" : -1 !== t.indexOf("icon_clear.png") ? "CLEAR" : null;
                    }(e), d = n.textContent.trim(), s = null !== a, c = z(t, d);
                    r.push({
                        name: d,
                        genre: i,
                        level: "不明",
                        score: a,
                        played: s,
                        lamp: l,
                        hasAJ: "ALL_JUSTICE" === l || "ALL_JUSTICE_CRITICAL" === l,
                        requiresUnlock: c,
                        locked: c && !s
                    });
                }
            }
        }), 0 === r.length) throw new Error(t + "の楽曲が取得できませんでした");
        return r;
    }
    function H(e, t) {
        return e + "\0" + String(t).replace(/\s+/g, " ").trim();
    }
    function z(e, t) {
        var r = H(e, t);
        return g.some(function(e) {
            return H(e[1], e[0]) === r;
        });
    }
    function N(e) {
        var t = new URLSearchParams;
        return Array.from(e.querySelectorAll("input,select")).forEach(function(e) {
            e.name && t.set(e.name, e.value);
        }), t;
    }
    function O(e) {
        return fetch(e, {
            credentials: "same-origin"
        }).then(P);
    }
    function q(e, t) {
        return fetch(e, {
            method: "POST",
            credentials: "same-origin",
            headers: {
                "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8"
            },
            body: t.toString()
        }).then(P);
    }
    function P(e) {
        return e.text().then(function(t) {
            return {
                response: e,
                html: t,
                doc: (new DOMParser).parseFromString(t, "text/html")
            };
        });
    }
    function B(e) {
        var t = e.doc.body ? e.doc.body.textContent : "", r = /Error Code:|不正なアクセスです/.test(t);
        if (!e.response.ok || r) throw new Error("CHUNITHM-NET error: " + e.response.status + " " + e.response.url);
    }
    function J(e) {
        return String(null == e ? "" : e).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");
    }
    function V(e, t, r) {
        var i = [], n = "";
        return Array.from(String(e || "")).forEach(function(e) {
            var o = n + e;
            n && t.measureText(o).width > r ? (i.push(n), n = e) : n = o;
        }), n && i.push(n), i.length ? i : [ "" ];
    }
    function G(e, t, r) {
        var i, n, o, a = String(t || ""), l = "-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans JP',sans-serif";
        for (i = 36; i >= 32; i -= 1) if (e.font = "800 " + i + "px " + l, e.measureText(a).width <= r) return {
            lines: [ a ],
            fontSize: i
        };
        for (i = 36; i >= 28; i -= 1) {
            e.font = "800 " + i + "px " + l;
            var d = Array.from(a), s = null;
            for (n = 1; n < d.length; n += 1) {
                var c = d.slice(0, n).join("").trim(), p = d.slice(n).join("").trim();
                if (c && p) {
                    var u = e.measureText(c).width, f = e.measureText(p).width;
                    if (u <= r && f <= r) {
                        var g = /[\s\-–—~～/・:：]/.test(d[n - 1]) || /[\s\-–—~～/・:：]/.test(d[n]), x = Math.abs(u - f) + (g ? 0 : .28 * r);
                        (!s || x < s.score) && (s = {
                            lines: [ c, p ],
                            fontSize: i,
                            score: x
                        });
                    }
                }
            }
            if (s) return s;
        }
        return e.font = "800 28px " + l, o = V(a, e, r), n = o.length > 2, o = o.slice(0, 2), n && o.length > 1 && (o[1] = o[1].replace(/.$/, "…")), 
        {
            lines: o,
            fontSize: 28
        };
    }
    function W(e, t, r, i, n, o) {
        o = Math.min(o, i / 2, n / 2), e.beginPath(), e.moveTo(t + o, r), 
        e.arcTo(t + i, r, t + i, r + n, o), e.arcTo(t + i, r + n, t, r + n, o), 
        e.arcTo(t, r + n, t, r, o), e.arcTo(t, r, t + i, r, o), e.closePath();
    }
    function X(e) {
        var t = 1080, r = 64, i = 242, n = 346 + e.length * i, o = document.createElement("canvas");
        o.width = t, o.height = n;
        var a = o.getContext("2d");
        if (!a) throw new Error("画像を生成できませんでした");
        var l = {
            UNPLAYED: [ "#e7473d", "#571b23" ],
            SSS_CHALLENGE: [ "#8b2ba5", "#26112f" ],
            AJ_CHALLENGE: [ "#b5c99a", "#516270" ],
            ALL_TRACKS: [ "#3157c8", "#09101e" ]
        }[b.state.mode] || [ "#e7473d", "#171c23" ], d = a.createLinearGradient(0, 0, t, n);
        d.addColorStop(0, l[1]), d.addColorStop(1, "#101720"), a.fillStyle = d, a.fillRect(0, 0, t, n), 
        a.fillStyle = l[0], a.fillRect(0, 0, t, 22), a.fillStyle = "#ffffff", a.textAlign = "center", 
        a.font = "900 52px -apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans JP',sans-serif", 
        a.fillText(x[b.state.mode].title, t / 2, 102), a.font = "700 26px -apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans JP',sans-serif", 
        a.fillStyle = "rgba(255,255,255,.78)", a.fillText(x[b.state.mode].label + "から " + e.length + "曲を選曲", t / 2, 153), 
        e.forEach(function(e, n) {
            var o = 198 + n * i, d = "MASTER" === e.difficulty, s = d ? "#9d20df" : "#111214", c = d ? "#c965f2" : "#ff4058", p = r + 190, u = t - r - 34 - p;
            a.save(), a.shadowColor = "rgba(0,0,0,.35)", a.shadowBlur = 18, a.shadowOffsetY = 8, 
            W(a, r, o, t - 2 * r, 218, 15), a.fillStyle = "#fbfae4", a.fill(), a.restore(), 
            W(a, r + 14, o + 14, t - 2 * r - 28, 76, 10), a.fillStyle = "#1d2b3a", a.fill(), 
            W(a, p, o + 25, u, 54, 9), a.fillStyle = s, a.fill(), a.strokeStyle = c, a.lineWidth = 3, a.stroke(), 
            d || (a.save(), W(a, p, o + 25, u, 54, 9), a.clip(), a.strokeStyle = "#ff3151", a.lineWidth = 13, 
            [ p + 16, p + 42 ].forEach(function(e) {
                a.beginPath(), a.moveTo(e - 21, o + 19), a.lineTo(e + 21, o + 85), a.stroke();
            }), [ p + u - 42, p + u - 16 ].forEach(function(e) {
                a.beginPath(), a.moveTo(e + 21, o + 19), a.lineTo(e - 21, o + 85), a.stroke();
            }), a.restore()), a.fillStyle = "#ffffff", 
            a.textAlign = "left", a.font = "900 29px -apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans JP',sans-serif", 
            a.fillText("TRACK " + (n + 1), r + 29, o + 62), a.textAlign = "center", 
            a.font = "900 25px -apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans JP',sans-serif", 
            a.fillText(e.difficulty + " / " + (e.genre || "不明"), p + u / 2, o + 61), a.fillStyle = "#0b0d10", a.textAlign = "left";
            var f = G(a, e.name, t - 2 * r - 190), g = 1 === f.lines.length ? o + 168 : o + 145;
            a.font = "800 " + f.fontSize + "px -apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans JP',sans-serif", 
            f.lines.forEach(function(e, t) {
                a.fillText(e, r + 32, g + 44 * t);
            }), W(a, t - r - 130, o + 119, 100, 60, 12), a.fillStyle = s, a.fill(), a.strokeStyle = c, 
            a.lineWidth = 3, a.stroke(), a.fillStyle = "#ffffff", a.textAlign = "center", 
            a.font = "900 29px -apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans JP',sans-serif", 
            a.fillText(e.level || "不明", t - r - 80, o + 159);
        }), a.fillStyle = "rgba(255,255,255,.62)", a.textAlign = "center", 
        a.font = "600 21px -apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans JP',sans-serif", 
        a.fillText("CHUNITHM Unplayed Picker", t / 2, n - 35);
        return o;
    }
    function Y(e) {
        return new Promise(function(t, r) {
            e.toBlob(function(e) {
                e ? t(e) : r(new Error("画像を生成できませんでした"));
            }, "image/png");
        });
    }
    function Z() {
        var e = new Date, t = function(e) {
            return String(e).padStart(2, "0");
        };
        return "chunithm-pick-" + e.getFullYear() + t(e.getMonth() + 1) + t(e.getDate()) + "-" + t(e.getHours()) + t(e.getMinutes()) + ".png";
    }
    function $(e, t) {
        var r = URL.createObjectURL(e), i = document.createElement("a");
        i.href = r, i.download = t, document.body.appendChild(i), i.click(), i.remove(), 
        setTimeout(function() {
            URL.revokeObjectURL(r);
        }, 1e3);
    }
    function ee(e) {
        I("共有画像を生成中…"), Y(X(e)).then(function(t) {
            $(t, Z()), I("共有画像を保存しました");
        }).catch(function(e) {
            console.error("[CHUNITHM Picker Image]", e), I("共有画像を生成できませんでした");
        });
    }
    function te(e) {
        var t = "CHUNITHMで次に遊ぶ" + e.length + "曲を抽選しました。", r = !1;
        try {
            r = "function" == typeof File && navigator.share && navigator.canShare && navigator.canShare({
                files: [ new File([ "" ], "share.png", {
                    type: "image/png"
                }) ]
            });
        } catch (e) {}
        var i = r ? null : window.open("about:blank", "_blank");
        I("共有画像を生成中…"), Y(X(e)).then(function(n) {
            var o = Z();
            if (r) {
                var a = new File([ n ], o, {
                    type: "image/png"
                });
                return navigator.share({
                    files: [ a ],
                    title: "CHUNITHM 抽選結果",
                    text: t
                }).then(function() {
                    I("共有しました");
                });
            }
            $(n, o), i && (i.opener = null, i.location.href = "https://twitter.com/intent/tweet?text=" + encodeURIComponent(t)), 
            I("画像を保存しました。Xの投稿画面で添付してください");
        }).catch(function(e) {
            i && !i.closed && i.close(), "AbortError" !== e.name && (console.error("[CHUNITHM Picker Share]", e), 
            I("共有できませんでした。保存ボタンをお試しください"));
        });
    }
    e = document.getElementById("chuni-random-picker"), t = document.getElementById("chuni-random-picker-utility"), 
    window.CHUNITHM_PICKER_SCROLL_LOCK && "function" == typeof window.CHUNITHM_PICKER_SCROLL_LOCK.restore && window.CHUNITHM_PICKER_SCROLL_LOCK.restore(), 
    e && e.remove(), t && t.remove(), b.settings = function() {
        try {
            var e = localStorage.getItem(p), t = e ? JSON.parse(e) : {}, r = t.levelRanges || {}, i = {
                hideLocked: !0 === t.hideLocked,
                resultOrder: [ "ASC", "DESC", "RANDOM" ].indexOf(t.resultOrder) >= 0 ? t.resultOrder : "RANDOM",
                levelRangeDefaultsVersion: 1,
                lastMode: t.lastMode || "",
                levelRanges: {
                    SSS_CHALLENGE: m(r.SSS_CHALLENGE, t.minLevel, t.maxLevel),
                    AJ_CHALLENGE: m(r.AJ_CHALLENGE),
                    ALL_TRACKS: m(r.ALL_TRACKS)
                }
            };
            return 1 !== t.levelRangeDefaultsVersion && (Object.keys(i.levelRanges).forEach(function(e) {
                i.levelRanges[e].max || (i.levelRanges[e].max = f);
            }), localStorage.setItem(p, JSON.stringify(i))), i;
        } catch (e) {
            return {
                hideLocked: !1,
                resultOrder: "RANDOM",
                levelRangeDefaultsVersion: 1,
                lastMode: "",
                levelRanges: {
                    SSS_CHALLENGE: {
                        min: "",
                        max: f
                    },
                    AJ_CHALLENGE: {
                        min: "",
                        max: f
                    },
                    ALL_TRACKS: {
                        min: "",
                        max: f
                    }
                }
            };
        }
    }(), b.data = (d = function() {
        try {
            var e = localStorage.getItem(c);
            return e ? JSON.parse(e) : {
                MASTER: [],
                ULTIMA: []
            };
        } catch (e) {
            return {
                MASTER: [],
                ULTIMA: []
            };
        }
    }(), s = {
        MASTER: [],
        ULTIMA: []
    }, [ "MASTER", "ULTIMA" ].forEach(function(e) {
        var t = d && Array.isArray(d[e]) ? d[e] : [];
        s[e] = t.map(function(t) {
            if ("string" == typeof t) {
                var r = z(e, t);
                return {
                    name: t,
                    genre: "不明",
                    level: "不明",
                    score: null,
                    played: !1,
                    lamp: null,
                    hasAJ: !1,
                    requiresUnlock: r,
                    locked: r
                };
            }
            var i = t.name || "", n = z(e, i), o = "boolean" == typeof t.played ? t.played : "number" == typeof t.score;
            return {
                name: i,
                genre: t.genre || "不明",
                level: t.level || "不明",
                score: "number" == typeof t.score ? t.score : null,
                played: o,
                lamp: t.lamp || null,
                hasAJ: !0 === t.hasAJ || "ALL_JUSTICE" === t.lamp || "ALL_JUSTICE_CRITICAL" === t.lamp,
                requiresUnlock: n,
                locked: n && !o
            };
        }).filter(function(e) {
            return e.name;
        });
    }), s), a = document.createElement("div"), l = window.matchMedia && window.matchMedia("(pointer: coarse)").matches ? "420px" : "360px", 
    a.id = "chuni-random-picker", a.style.cssText = "position:fixed;top:10px;right:10px;width:min(" + l + ",calc(100vw - 20px));max-height:calc(100vh - 20px);overflow:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch;touch-action:pan-y;box-sizing:border-box;background:#171c23;color:#fff;padding:0;z-index:2147483646;border-radius:14px;border:2px solid #e7473d;box-shadow:0 10px 30px rgba(0,0,0,.55);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans JP',sans-serif;font-size:14px;line-height:1.5;", 
    a.innerHTML = "<div id='crp-accent' style='height:6px;background:#e7473d'></div><div style='padding:16px'><div style='position:relative;min-height:25px'><div id='crp-title' style='min-width:0;padding:0 30px;font-size:16px;font-weight:800;letter-spacing:.015em;line-height:1.35;text-align:center;overflow-wrap:anywhere'></div><button id='crp-close' type='button' title='閉じる' style='position:absolute;top:0;right:0;width:26px;height:26px;padding:0;border:0;background:transparent;color:#fff;font-size:19px;line-height:1;cursor:pointer'>×</button></div><div id='crp-status' style='margin-top:12px;padding:10px 12px;background:rgba(0,0,0,.25);border-radius:9px'></div><div id='crp-message' style='min-height:21px;margin-top:8px;font-size:12px;color:#d7dce3'></div><div style='display:flex;gap:8px;margin-top:10px'><button id='crp-update' type='button' style='flex:1;padding:9px;border:0;border-radius:8px;font-weight:700;cursor:pointer'>一括更新</button><button id='crp-utility' type='button' style='padding:9px 12px;border:1px solid #687383;border-radius:8px;background:#252d38;color:#fff;cursor:pointer'>設定</button></div><select id='crp-difficulty' style='width:100%;height:40px;margin-top:12px;border:1px solid #687383;border-radius:8px;background:#252d38;color:#fff;padding:0 28px 0 10px;font-size:14px;cursor:pointer;appearance:auto'><option value='BOTH'>MASTER + ULTIMA</option><option value='MASTER'>MASTERのみ</option><option value='ULTIMA'>ULTIMAのみ</option></select><details id='crp-level-filter' style='display:none;margin-top:10px;border:1px solid #687383;border-radius:8px;background:rgba(0,0,0,.16)'><summary id='crp-level-filter-summary' style='padding:9px 10px;cursor:pointer;font-size:12px;font-weight:700;user-select:none'>レベル範囲を指定</summary><div style='display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto;gap:6px;align-items:center;padding:0 10px 10px'><span style='position:relative;min-width:0'><select id='crp-min-level' aria-label='最低レベル' style='width:100%;height:34px;border:1px solid #687383;border-radius:6px;background:#252d38;color:#fff;padding:0 24px 0 7px;font-size:13px;cursor:pointer;appearance:none'>" + A("") + "</select><span aria-hidden='true' style='position:absolute;top:50%;right:7px;transform:translateY(-50%);pointer-events:none;font-size:10px'>▼</span></span><span>以上</span><span style='position:relative;min-width:0'><select id='crp-max-level' aria-label='最高レベル' style='width:100%;height:34px;border:1px solid #687383;border-radius:6px;background:#252d38;color:#fff;padding:0 24px 0 7px;font-size:13px;cursor:pointer;appearance:none'>" + A("") + "</select><span aria-hidden='true' style='position:absolute;top:50%;right:7px;transform:translateY(-50%);pointer-events:none;font-size:10px'>▼</span></span><span>以下</span></div></details><div style='display:flex;gap:8px;align-items:center;margin-top:10px'><label for='crp-count' style='white-space:nowrap'>曲数</label><select id='crp-count' aria-label='抽選曲数' style='width:60px;height:38px;box-sizing:border-box;border:1px solid #687383;border-radius:8px;background:#252d38;color:#fff;padding:0 5px;font-size:14px;cursor:pointer;appearance:auto'>" + function() {
        var e, t = "";
        for (e = 1; e <= 9; e += 1) t += "<option value='" + e + "'" + (3 === e ? " selected" : "") + ">" + e + "</option>";
        return t;
    }() + "</select><button id='crp-pick' type='button' style='flex:1;height:38px;border:0;border-radius:8px;font-weight:800;cursor:pointer'>抽選</button></div><div id='crp-result' style='margin-top:12px'></div></div>", 
    document.body.appendChild(a), b.ui.box = a, b.ui.title = a.querySelector("#crp-title"), 
    b.ui.accent = a.querySelector("#crp-accent"), b.ui.status = a.querySelector("#crp-status"), 
    b.ui.message = a.querySelector("#crp-message"), b.ui.update = a.querySelector("#crp-update"), 
    b.ui.utility = a.querySelector("#crp-utility"), b.ui.pick = a.querySelector("#crp-pick"), 
    b.ui.result = a.querySelector("#crp-result"), b.ui.difficulty = a.querySelector("#crp-difficulty"), 
    b.ui.levelFilter = a.querySelector("#crp-level-filter"), b.ui.levelFilterSummary = a.querySelector("#crp-level-filter-summary"), 
    b.ui.minLevel = a.querySelector("#crp-min-level"), b.ui.maxLevel = a.querySelector("#crp-max-level"), 
    b.ui.count = a.querySelector("#crp-count"), b.ui.close = a.querySelector("#crp-close"), 
    a.querySelector("#crp-close").onclick = function() {
        window.CHUNITHM_PICKER_SCROLL_LOCK && "function" == typeof window.CHUNITHM_PICKER_SCROLL_LOCK.restore && window.CHUNITHM_PICKER_SCROLL_LOCK.restore(), 
        a.remove();
    }, a.querySelector("#crp-utility").onclick = function() {
        var e = document.getElementById("chuni-random-picker-utility");
        e && e.remove();
        var t = document.createElement("div");
        t.id = "chuni-random-picker-utility", t.style.cssText = "position:absolute;inset:0;box-sizing:border-box;background:#171c23;color:#fff;padding:16px;z-index:10;border-radius:12px;border:2px solid #8b96a6;box-shadow:0 10px 30px rgba(0,0,0,.55);font-family:-apple-system,BlinkMacSystemFont,'Segoe UI','Noto Sans JP',sans-serif;font-size:14px;", 
        t.innerHTML = "<div style='position:relative;min-height:30px'><div style='padding:2px 34px 0;font-size:17px;font-weight:800;text-align:center'>設定</div><button id='crp-util-close' type='button' aria-label='閉じる' style='position:absolute;top:0;right:0;width:28px;height:28px;padding:0;border:0;border-radius:50%;background:#fff;color:#111;font-size:18px;line-height:1;cursor:pointer'>×</button></div><div style='margin-top:12px;text-align:center'>MASTER: " + b.data.MASTER.length + "曲<br>ULTIMA: " + b.data.ULTIMA.length + "曲</div><label style='display:flex;gap:8px;align-items:flex-start;margin-top:14px;padding:10px;background:rgba(0,0,0,.2);border-radius:8px;cursor:pointer'><input id='crp-hide-locked' type='checkbox' " + (b.settings.hideLocked ? "checked" : "") + "><span>未解禁曲を抽選から除外</span></label><label for='crp-result-order' style='display:block;margin-top:12px;padding:10px;background:rgba(0,0,0,.2);border-radius:8px'><span style='display:block;margin-bottom:7px;font-weight:700'>抽選結果の並び順</span><select id='crp-result-order' style='width:100%;height:38px;box-sizing:border-box;border:1px solid #687383;border-radius:7px;background:#252d38;color:#fff;padding:0 8px;font-size:14px;cursor:pointer'><option value='RANDOM'" + ("RANDOM" === b.settings.resultOrder ? " selected" : "") + ">完全ランダム</option><option value='ASC'" + ("ASC" === b.settings.resultOrder ? " selected" : "") + ">昇順（低いレベルから）</option><option value='DESC'" + ("DESC" === b.settings.resultOrder ? " selected" : "") + ">降順（高いレベルから）</option></select></label><div style='margin-top:16px'><button id='crp-delete' type='button' style='width:100%;box-sizing:border-box;padding:9px;border:1px solid #dc5b5b;border-radius:8px;background:#3a2024;color:#fff;cursor:pointer'>データ削除</button></div>", 
        b.ui.box.scrollTop = 0, b.ui.box.appendChild(t), t.querySelector("#crp-util-close").onclick = function() {
            t.remove();
        }, t.querySelector("#crp-hide-locked").onchange = function() {
            b.settings.hideLocked = this.checked, h(), b.state.results = [], b.state.kept = {}, b.state.renderResults = null, 
            v(), C(), 
            b.ui.result.innerHTML = "", 
            I(this.checked ? "解禁が必要な曲を抽選対象から除外しました" : "解禁が必要な曲を抽選対象へ戻しました");
        }, t.querySelector("#crp-result-order").onchange = function() {
            b.settings.resultOrder = this.value, h(), b.state.results = [], b.state.kept = {}, b.state.renderResults = null, 
            b.ui.result.innerHTML = "", 
            I("抽選結果の並び順を保存しました");
        }, t.querySelector("#crp-delete").onclick = function() {
            window.confirm("保存データを削除しますか？") && (localStorage.removeItem(c), b.data = {
                MASTER: [],
                ULTIMA: []
            }, b.state.results = [], b.state.kept = {}, b.state.renderResults = null, b.ui.result.innerHTML = "", 
            v(), C(), t.remove(), 
            I("保存データを削除しました"));
        };
    }, b.ui.difficulty.onchange = function() {
        b.state.difficulty = this.value, b.state.results = [], b.state.kept = {}, b.state.renderResults = null, 
        b.ui.result.innerHTML = "", 
        C();
    }, b.ui.minLevel.onchange = function() {
        M().min = this.value, L("min"), h(), b.state.results = [], b.state.kept = {}, b.state.renderResults = null, 
        b.ui.result.innerHTML = "", 
        C();
    }, b.ui.maxLevel.onchange = function() {
        M().max = this.value, L("max"), h(), b.state.results = [], b.state.kept = {}, b.state.renderResults = null, 
        b.ui.result.innerHTML = "", 
        C();
    }, b.ui.pick.onclick = function() {
        var e = function(e) {
            var t, r = (t = b.state.difficulty, R().filter(function(e) {
                return "BOTH" === t || e.difficulty === t;
            })).slice(), i = Object.keys(b.state.kept).map(function(e) {
                return b.state.kept[e];
            }).filter(function(e) {
                var t = H(e.difficulty, e.name);
                return r.some(function(e) {
                    return H(e.difficulty, e.name) === t;
                });
            }), n = {};
            i.forEach(function(e) {
                n[H(e.difficulty, e.name)] = !0;
            }), r = r.filter(function(e) {
                return !n[H(e.difficulty, e.name)];
            }), e = Math.max(e, i.length);
            for (;i.length < e && r.length > 0; ) {
                var o = Math.floor(Math.random() * r.length);
                i.push(r.splice(o, 1)[0]);
            }
            "RANDOM" !== b.settings.resultOrder && i.sort(function(e, t) {
                var r = u.indexOf(e.level), n = u.indexOf(t.level);
                return r < 0 ? n < 0 ? 0 : 1 : n < 0 ? -1 : "DESC" === b.settings.resultOrder ? n - r : r - n;
            });
            return 0 === i.length ? I("選択中の難易度に抽選対象曲がありません") : I(""), i;
        }(Number(b.ui.count.value));
        b.state.results = e, b.state.renderResults = function t() {
            e.length ? (b.ui.result.innerHTML = "<div style='display:grid;grid-template-columns:minmax(0,1fr) 38px 38px;gap:7px;align-items:center;margin-bottom:4px'><div style='font-size:11px;color:#cbd3dc;text-align:center'>曲カードをタップすると次の抽選でもKEEP</div><button id='crp-save-image' type='button' title='画像を保存' aria-label='抽選結果を画像で保存' style='width:38px;height:38px;padding:8px;border:1px solid #687383;border-radius:8px;background:#252d38;color:#fff;cursor:pointer'><svg viewBox='0 0 24 24' aria-hidden='true' style='display:block;width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round'><path d='M12 3v12m0 0 4-4m-4 4-4-4M5 20h14'/></svg></button><button id='crp-share-image' type='button' title='画像を共有' aria-label='抽選結果の画像を共有' style='width:38px;height:38px;padding:8px;border:1px solid #687383;border-radius:8px;background:#252d38;color:#fff;cursor:pointer'><svg viewBox='0 0 24 24' aria-hidden='true' style='display:block;width:100%;height:100%;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round'><circle cx='18' cy='5' r='3'/><circle cx='6' cy='12' r='3'/><circle cx='18' cy='19' r='3'/><path d='m8.7 10.7 6.6-4.2m-6.6 6.8 6.6 4.2'/></svg></button></div>" + e.map(function(e, t) {
                var r = "MASTER" === e.difficulty, i = r ? "#9d20df" : "#111214", n = r ? "#b845ee" : "#30343a", o = !!b.state.kept[H(e.difficulty, e.name)];
                return "<div data-crp-result-index='" + t + "' role='button' tabindex='0' aria-pressed='" + o + "' style='box-sizing:border-box;background:" + (o ? "#f5c84c" : "#fff") + ";padding:5px;margin-top:9px;border:2px solid " + (o ? "#ffe680" : "transparent") + ";border-radius:7px;box-shadow:" + (o ? "0 0 0 2px #9b6b00,0 5px 14px rgba(0,0,0,.38)" : "0 4px 10px rgba(0,0,0,.24)") + ";cursor:pointer'><div style='display:grid;grid-template-columns:auto minmax(0,1fr);gap:7px;align-items:center;min-height:29px;box-sizing:border-box;padding:4px 7px;background:#1d2b3a;color:#fff;overflow:hidden'><span style='white-space:nowrap;font-size:12px;font-weight:900;letter-spacing:.02em'>TRACK " + (t + 1) + "</span><div style='position:relative;min-width:0;overflow:hidden;box-sizing:border-box;background:" + i + ";border:1px solid " + n + ";min-height:22px;padding:2px 34px;border-radius:4px;font-size:11px;font-weight:900;text-align:center;line-height:1.35;box-shadow:inset 0 -1px 0 rgba(0,0,0,.2)'>" + (r ? "" : "<span style='position:absolute;left:0;top:0;bottom:0;width:34px;background:linear-gradient(45deg,transparent 0 18%,#ff3151 19% 34%,#6f6870 35% 40%,#ff3151 41% 56%,transparent 57% 100%)'></span><span style='position:absolute;right:0;top:0;bottom:0;width:34px;background:linear-gradient(-45deg,transparent 0 18%,#ff3151 19% 34%,#6f6870 35% 40%,#ff3151 41% 56%,transparent 57% 100%)'></span>") + "<span style='position:relative;z-index:1;display:block;overflow:hidden;text-overflow:ellipsis;white-space:nowrap'>" + (o ? "KEEP / " : "") + J(e.difficulty) + " / " + J(e.genre || "不明") + "</span>" + (e.locked ? "<span title='未解禁の可能性があります' aria-label='未解禁の可能性があります' style='position:absolute;top:50%;right:5px;transform:translateY(-50%);white-space:nowrap;z-index:2;background:#fff;color:#111;border:1px solid rgba(0,0,0,.22);padding:2px 5px;border-radius:5px;box-shadow:0 1px 3px rgba(0,0,0,.3);font-size:11px;line-height:1.2'>🔒</span>" : "") + "</div></div><div style='position:relative;display:flex;align-items:center;justify-content:flex-start;min-height:44px;background:#faf9d9;color:#080808;padding:8px 48px 8px 12px;box-sizing:border-box'><div style='min-width:0;width:100%;font-size:16px;font-weight:800;line-height:1.35;text-align:left;overflow-wrap:anywhere;word-break:break-word'>" + J(e.name) + "</div><span style='position:absolute;top:50%;right:0;transform:translateY(-50%);white-space:nowrap;background:" + i + ";border:1px solid " + n + ";color:#fff;padding:3px 7px;border-radius:5px;font-size:13px;font-weight:900'>" + J(e.level || "不明") + "</span></div></div>";
            }).join(""), b.ui.result.querySelector("#crp-save-image").onclick = function() {
                ee(e);
            }, b.ui.result.querySelector("#crp-share-image").onclick = function() {
                te(e);
            }, Array.from(b.ui.result.querySelectorAll("[data-crp-result-index]")).forEach(function(r) {
                function i() {
                    var i = e[Number(r.getAttribute("data-crp-result-index"))], n = H(i.difficulty, i.name);
                    b.state.kept[n] ? (delete b.state.kept[n], I("KEEPを解除しました：" + i.name)) : (b.state.kept[n] = i, 
                    I("KEEPしました：" + i.name)), t();
                }
                r.onclick = i, r.onkeydown = function(e) {
                    "Enter" !== e.key && " " !== e.key || (e.preventDefault(), i());
                };
            })) : b.ui.result.innerHTML = "";
        }, b.state.renderResults();
    }, b.ui.update.onclick = function() {
        b.state.busy || (_(!0), I("取得準備中…"), Promise.all([ (I("楽曲一覧の入口を取得中…"), O("/chuni-mobile/html/mobile/record/musicGenre/").then(function(e) {
            B(e);
            var t = e.doc.querySelector("select[name='genre']"), r = t && t.closest("form");
            if (!r) throw new Error("ジャンル検索フォームが見つかりません");
            var i = N(r);
            return i.set("genre", "99"), I("MASTERを取得中…"), q("/chuni-mobile/html/mobile/record/musicGenre/sendMaster", i).then(function(e) {
                return B(e), I("ULTIMAを取得中…"), q("/chuni-mobile/html/mobile/record/musicGenre/sendUltima", i).then(function(t) {
                    return B(t), {
                        MASTER: U(e.doc, "MASTER"),
                        ULTIMA: U(t.doc, "ULTIMA")
                    };
                });
            });
        })), (I("レベル検索フォームを取得中…"), O("/chuni-mobile/html/mobile/record/musicLevel/").then(function(e) {
            B(e);
            var t = e.doc.querySelector("select[name='level']"), r = t && t.closest("form");
            if (!r) throw new Error("レベル検索フォームが見つかりません");
            var i = Array.from(t.options).map(function(e) {
                return {
                    value: e.value,
                    label: e.textContent.replace(/^LEVEL\s*/i, "").trim()
                };
            }).filter(function(e) {
                return Number(e.value) >= 12;
            }), n = N(r), o = r.action || "/chuni-mobile/html/mobile/record/musicLevel/sendSearch/", a = {}, l = 0;
            return function e() {
                if (l >= i.length) return Promise.resolve(a);
                var t = i[l++], r = new URLSearchParams(n.toString());
                return r.set("level", t.value), I("レベル " + t.label + " を取得中（" + l + "/" + i.length + "）"), 
                q(o, r).then(function(r) {
                    return B(r), function(e, t, r) {
                        Array.from(e.querySelectorAll(".musiclist_box")).forEach(function(e) {
                            var i = null, n = e.closest("form") || e.parentElement || e;
                            if (e.classList.contains("bg_master") || n.querySelector(".bg_master") ? i = "MASTER" : (e.classList.contains("bg_ultima") || n.querySelector(".bg_ultima")) && (i = "ULTIMA"), 
                            i) {
                                var o = e.querySelector(".music_title");
                                o && (r[H(i, o.textContent)] = t);
                            }
                        });
                    }(r.doc, t.label, a), e();
                });
            }();
        })) ]).then(function(e) {
            var t = e[0], r = e[1];
            [ "MASTER", "ULTIMA" ].forEach(function(e) {
                t[e].forEach(function(t) {
                    var i = H(e, t.name);
                    t.level = r[i] || "不明";
                });
            }), function(e) {
                localStorage.setItem(c, JSON.stringify(e));
            }(t), b.data = t, b.state.results = [], b.state.kept = {}, b.state.renderResults = null, v(), 
            b.ui.result.innerHTML = "", 
            I("更新完了：MASTER " + t.MASTER.length + "曲 / ULTIMA " + t.ULTIMA.length + "曲");
        }).catch(function(e) {
            console.error("[CHUNITHM Random Picker]", e), I("取得に失敗しました。CHUNITHM-NETへのログイン状態を確認してください。既存データは保持されています。");
        }).then(function() {
            _(!1);
        }));
    }, r = document.documentElement, i = document.body, n = {
        rootOverflow: r.style.overflow,
        rootOverscroll: r.style.overscrollBehavior,
        bodyOverflow: i.style.overflow,
        bodyOverscroll: i.style.overscrollBehavior
    }, o = !1, r.style.overflow = "hidden", r.style.overscrollBehavior = "none", i.style.overflow = "hidden", 
    i.style.overscrollBehavior = "none", window.CHUNITHM_PICKER_SCROLL_LOCK = {
        restore: function() {
            o || (o = !0, r.style.overflow = n.rootOverflow, r.style.overscrollBehavior = n.rootOverscroll, 
            i.style.overflow = n.bodyOverflow, i.style.overscrollBehavior = n.bodyOverscroll, 
            delete window.CHUNITHM_PICKER_SCROLL_LOCK);
        }
    }, v(), C(), loadedViaVersionLoader || I("旧ブックマークレットから起動しています。導入ページから再登録すると自動更新を利用できます");
}();
