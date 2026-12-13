//#region \0rolldown/runtime.js
var e = Object.defineProperty, t = (t, n) => {
	let r = {};
	for (var i in t) e(r, i, {
		get: t[i],
		enumerable: !0
	});
	return n || e(r, Symbol.toStringTag, { value: "Module" }), r;
};
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/@vue+shared@3.5.43/node_modules/@vue/shared/dist/shared.esm-bundler.js
// @__NO_SIDE_EFFECTS__
function n(e) {
	let t = /* @__PURE__ */ Object.create(null);
	for (let n of e.split(",")) t[n] = 1;
	return (e) => e in t;
}
var r = {}, i = [], a = () => {}, o = () => !1, s = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), c = (e) => e.startsWith("onUpdate:"), l = Object.assign, u = (e, t) => {
	let n = e.indexOf(t);
	n > -1 && e.splice(n, 1);
}, d = Object.prototype.hasOwnProperty, f = (e, t) => d.call(e, t), p = Array.isArray, m = (e) => w(e) === "[object Map]", h = (e) => w(e) === "[object Set]", g = (e) => w(e) === "[object Date]", _ = (e) => w(e) === "[object RegExp]", v = (e) => typeof e == "function", y = (e) => typeof e == "string", b = (e) => typeof e == "symbol", x = (e) => typeof e == "object" && !!e, S = (e) => (x(e) || v(e)) && v(e.then) && v(e.catch), C = Object.prototype.toString, w = (e) => C.call(e), ee = (e) => w(e).slice(8, -1), T = (e) => w(e) === "[object Object]", E = (e) => y(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, te = /* @__PURE__ */ n(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"), ne = (e) => {
	let t = /* @__PURE__ */ Object.create(null);
	return ((n) => t[n] || (t[n] = e(n)));
}, re = /-\w/g, D = ne((e) => e.replace(re, (e) => e.slice(1).toUpperCase())), ie = /\B([A-Z])/g, O = ne((e) => e.replace(ie, "-$1").toLowerCase()), ae = ne((e) => e.charAt(0).toUpperCase() + e.slice(1)), k = ne((e) => e ? `on${ae(e)}` : ""), A = (e, t) => !Object.is(e, t), oe = (e, ...t) => {
	for (let n = 0; n < e.length; n++) e[n](...t);
}, se = (e, t, n, r = !1) => {
	Object.defineProperty(e, t, {
		configurable: !0,
		enumerable: !1,
		writable: r,
		value: n
	});
}, ce = (e) => {
	let t = parseFloat(e);
	return isNaN(t) ? e : t;
}, le = (e) => {
	let t = y(e) ? Number(e) : NaN;
	return isNaN(t) ? e : t;
}, ue, de = () => ue ||= typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {}, fe = /* @__PURE__ */ n("Infinity,undefined,NaN,isFinite,isNaN,parseFloat,parseInt,decodeURI,decodeURIComponent,encodeURI,encodeURIComponent,Math,Number,Date,Array,Object,Boolean,String,RegExp,Map,Set,JSON,Intl,BigInt,console,Error,Symbol");
function pe(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = y(r) ? _e(r) : pe(r);
			if (i) for (let e in i) t[e] = i[e];
		}
		return t;
	}
	if (y(e) || x(e)) return e;
}
var me = /;(?![^(]*\))/g, he = /:([^]+)/, ge = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function _e(e) {
	let t = {};
	return e.replace(ge, (e) => e.startsWith("/*") ? "" : e).split(me).forEach((e) => {
		if (e) {
			let n = e.split(he);
			n.length > 1 && (t[n[0].trim()] = n[1].trim());
		}
	}), t;
}
function ve(e) {
	let t = "";
	if (y(e)) t = e;
	else if (p(e)) for (let n = 0; n < e.length; n++) {
		let r = ve(e[n]);
		r && (t += r + " ");
	}
	else if (x(e)) for (let n in e) e[n] && (t += n + " ");
	return t.trim();
}
function ye(e) {
	if (!e) return null;
	let { class: t, style: n } = e;
	return t && !y(t) && (e.class = ve(t)), n && (e.style = pe(n)), e;
}
var be = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", xe = /* @__PURE__ */ n(be);
be + "";
function Se(e) {
	return !!e || e === "";
}
function Ce(e, t, n) {
	if (e.length !== t.length) return !1;
	let r = !0;
	for (let i = 0; r && i < e.length; i++) r = De(e[i], t[i], n);
	return r;
}
function we(e, t, n) {
	if (e.size !== t.size) return !1;
	let r = Array.from(t), i = new Uint8Array(r.length);
	for (let t of e) {
		let e = -1;
		for (let a = 0; a < r.length; a++) if (!i[a] && De(t, r[a], n)) {
			e = a;
			break;
		}
		if (e < 0) return !1;
		i[e] = 1;
	}
	return !0;
}
function Te(e, t, n) {
	let r = m(e), i = m(t);
	if (r || i || (r = h(e), i = h(t), r || i)) return r && i ? we(e, t, n) : !1;
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let r in e) {
		let i = e.hasOwnProperty(r), a = t.hasOwnProperty(r);
		if (i && !a || !i && a || !De(e[r], t[r], n)) return !1;
	}
	return String(e) === String(t);
}
function Ee(e, t, n, r) {
	n ||= [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
	let [i, a] = n;
	if (i.has(e) || a.has(t)) return i.get(e) === t && a.get(t) === e;
	i.set(e, t), a.set(t, e);
	let o = r(e, t, n);
	return i.delete(e), a.delete(t), o;
}
function De(e, t, n) {
	if (e === t) return !0;
	let r = g(e), i = g(t);
	return r || i ? r && i ? e.getTime() === t.getTime() : !1 : (r = b(e), i = b(t), r || i ? e === t : (r = p(e), i = p(t), r || i ? r && i ? Ee(e, t, n, Ce) : !1 : (r = x(e), i = x(t), r || i ? !r || !i ? !1 : Ee(e, t, n, Te) : String(e) === String(t))));
}
function Oe(e, t) {
	return e.findIndex((e) => De(e, t));
}
var ke = (e) => !!(e && e.__v_isRef === !0), j = (e) => y(e) ? e : e == null ? "" : p(e) || x(e) && (e.toString === C || !v(e.toString)) ? ke(e) ? j(e.value) : JSON.stringify(e, Ae, 2) : String(e), Ae = (e, t) => ke(t) ? Ae(e, t.value) : m(t) ? { [`Map(${t.size})`]: [...t.entries()].reduce((e, [t, n], r) => (e[je(t, r) + " =>"] = n, e), {}) } : h(t) ? { [`Set(${t.size})`]: [...t.values()].map((e) => je(e)) } : b(t) ? je(t) : x(t) && !p(t) && !T(t) ? String(t) : t, je = (e, t = "") => b(e) ? `Symbol(${e.description ?? t})` : e;
function Me(e) {
	return e == null ? "initial" : typeof e == "string" ? e === "" ? " " : e : String(e);
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/@vue+reactivity@3.5.43/node_modules/@vue/reactivity/dist/reactivity.esm-bundler.js
var M, Ne = class {
	constructor(e = !1) {
		this.detached = e, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !e && M && (M.active ? (this.parent = M, this.index = (M.scopes || (M.scopes = [])).push(this) - 1) : (this._active = !1, this._warnOnRun = !1));
	}
	get active() {
		return this._active;
	}
	pause() {
		if (this._active) {
			this._isPaused = !0;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].pause();
			}
			for (e = 0, t = this.effects.length; e < t; e++) this.effects[e].pause();
		}
	}
	resume() {
		if (this._active && this._isPaused) {
			this._isPaused = !1;
			let e, t;
			if (this.scopes) {
				let n = this.scopes.slice();
				for (e = 0, t = n.length; e < t; e++) n[e].resume();
			}
			let n = this.effects.slice();
			for (e = 0, t = n.length; e < t; e++) n[e].resume();
		}
	}
	run(e) {
		if (this._active) {
			let t = M;
			try {
				return M = this, e();
			} finally {
				M = t;
			}
		}
	}
	on() {
		++this._on === 1 && (this.prevScope = M, M = this);
	}
	off() {
		if (this._on > 0 && --this._on === 0) {
			if (M === this) M = this.prevScope;
			else {
				let e = M;
				for (; e;) {
					if (e.prevScope === this) {
						e.prevScope = this.prevScope;
						break;
					}
					e = e.prevScope;
				}
			}
			this.prevScope = void 0;
		}
	}
	stop(e) {
		if (this._active) {
			this._active = !1;
			let t, n;
			for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].stop();
			for (this.effects.length = 0, t = 0, n = this.cleanups.length; t < n; t++) this.cleanups[t]();
			if (this.cleanups.length = 0, this.scopes) {
				let e = this.scopes.slice();
				for (t = 0, n = e.length; t < n; t++) e[t].stop(!0);
				this.scopes.length = 0;
			}
			if (!this.detached && this.parent && !e) {
				let e = this.parent.scopes.pop();
				e && e !== this && (this.parent.scopes[this.index] = e, e.index = this.index);
			}
			this.parent = void 0;
		}
	}
};
function Pe(e) {
	return new Ne(e);
}
function Fe() {
	return M;
}
function Ie(e, t = !1) {
	M && M.cleanups.push(e);
}
var N, Le = /* @__PURE__ */ new WeakSet(), Re = class {
	constructor(e) {
		this.fn = e, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, M && (M.active ? M.effects.push(this) : this.flags &= -2);
	}
	pause() {
		this.flags |= 64;
	}
	resume() {
		this.flags & 64 && (this.flags &= -65, Le.has(this) && (Le.delete(this), this.trigger()));
	}
	notify() {
		this.flags & 2 && !(this.flags & 32) || this.flags & 8 || He(this);
	}
	run() {
		if (!(this.flags & 1)) return this.fn();
		this.flags |= 2, rt(this), Ge(this);
		let e = N, t = $e;
		N = this, $e = !0;
		try {
			return this.fn();
		} finally {
			Ke(this), N = e, $e = t, this.flags &= -3;
		}
	}
	stop() {
		if (this.flags & 1) {
			for (let e = this.deps; e; e = e.nextDep) Ye(e);
			this.deps = this.depsTail = void 0, rt(this), this.onStop && this.onStop(), this.flags &= -2;
		}
	}
	trigger() {
		this.flags & 64 ? Le.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
	}
	runIfDirty() {
		qe(this) && this.run();
	}
	get dirty() {
		return qe(this);
	}
}, ze = 0, Be, Ve;
function He(e, t = !1) {
	if (e.flags |= 8, t) {
		e.next = Ve, Ve = e;
		return;
	}
	e.next = Be, Be = e;
}
function Ue() {
	ze++;
}
function We() {
	if (--ze > 0) return;
	if (Ve) {
		let e = Ve;
		for (Ve = void 0; e;) {
			let t = e.next;
			e.next = void 0, e.flags &= -9, e = t;
		}
	}
	let e;
	for (; Be;) {
		let t = Be;
		for (Be = void 0; t;) {
			let n = t.next;
			if (t.next = void 0, t.flags &= -9, t.flags & 1) try {
				t.trigger();
			} catch (t) {
				e ||= t;
			}
			t = n;
		}
	}
	if (e) throw e;
}
function Ge(e) {
	for (let t = e.deps; t; t = t.nextDep) t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function Ke(e) {
	let t, n = e.depsTail, r = n;
	for (; r;) {
		let e = r.prevDep;
		r.version === -1 ? (r === n && (n = e), Ye(r), Xe(r)) : t = r, r.dep.activeLink = r.prevActiveLink, r.prevActiveLink = void 0, r = e;
	}
	e.deps = t, e.depsTail = n;
}
function qe(e) {
	for (let t = e.deps; t; t = t.nextDep) if (t.dep.version !== t.version || t.dep.computed && (Je(t.dep.computed) || t.dep.version !== t.version)) return !0;
	return !!e._dirty;
}
function Je(e) {
	if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === it) || (e.globalVersion = it, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !qe(e)))) return;
	e.flags |= 2;
	let t = e.dep, n = N, r = $e;
	N = e, $e = !0;
	try {
		Ge(e);
		let n = e.fn(e._value);
		(t.version === 0 || A(n, e._value)) && (e.flags |= 128, e._value = n, t.version++);
	} catch (e) {
		throw t.version++, e;
	} finally {
		N = n, $e = r, Ke(e), e.flags &= -3;
	}
}
function Ye(e, t = !1) {
	let { dep: n, prevSub: r, nextSub: i } = e;
	if (r && (r.nextSub = i, e.prevSub = void 0), i && (i.prevSub = r, e.nextSub = void 0), n.subs === e && (n.subs = r, !r && n.computed)) {
		n.computed.flags &= -5;
		for (let e = n.computed.deps; e; e = e.nextDep) Ye(e, !0);
	}
	!t && !--n.sc && n.map && n.map.delete(n.key);
}
function Xe(e) {
	let { prevDep: t, nextDep: n } = e;
	t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
function Ze(e, t) {
	e.effect instanceof Re && (e = e.effect.fn);
	let n = new Re(e);
	t && l(n, t);
	try {
		n.run();
	} catch (e) {
		throw n.stop(), e;
	}
	let r = n.run.bind(n);
	return r.effect = n, r;
}
function Qe(e) {
	e.effect.stop();
}
var $e = !0, et = [];
function tt() {
	et.push($e), $e = !1;
}
function nt() {
	let e = et.pop();
	$e = e === void 0 || e;
}
function rt(e) {
	let { cleanup: t } = e;
	if (e.cleanup = void 0, t) {
		let e = N;
		N = void 0;
		try {
			t();
		} finally {
			N = e;
		}
	}
}
var it = 0, at = class {
	constructor(e, t) {
		this.sub = e, this.dep = t, this.version = t.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
	}
}, ot = class {
	constructor(e) {
		this.computed = e, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
	}
	track(e) {
		if (!N || !$e || N === this.computed) return;
		let t = this.activeLink;
		if (t === void 0 || t.sub !== N) t = this.activeLink = new at(N, this), N.deps ? (t.prevDep = N.depsTail, N.depsTail.nextDep = t, N.depsTail = t) : N.deps = N.depsTail = t, st(t);
		else if (t.version === -1 && (t.version = this.version, t.nextDep)) {
			let e = t.nextDep;
			e.prevDep = t.prevDep, t.prevDep && (t.prevDep.nextDep = e), t.prevDep = N.depsTail, t.nextDep = void 0, N.depsTail.nextDep = t, N.depsTail = t, N.deps === t && (N.deps = e);
		}
		return t;
	}
	trigger(e) {
		this.version++, it++, this.notify(e);
	}
	notify(e) {
		Ue();
		try {
			for (let e = this.subs; e; e = e.prevSub) e.sub.notify() && e.sub.dep.notify();
		} finally {
			We();
		}
	}
};
function st(e) {
	if (e.dep.sc++, e.sub.flags & 4) {
		let t = e.dep.computed;
		if (t && !e.dep.subs) {
			t.flags |= 20;
			for (let e = t.deps; e; e = e.nextDep) st(e);
		}
		let n = e.dep.subs;
		n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
	}
}
var ct = /* @__PURE__ */ new WeakMap(), lt = /* @__PURE__ */ Symbol(""), ut = /* @__PURE__ */ Symbol(""), dt = /* @__PURE__ */ Symbol("");
function ft(e, t, n) {
	if ($e && N) {
		let t = ct.get(e);
		t || ct.set(e, t = /* @__PURE__ */ new Map());
		let r = t.get(n);
		r || (t.set(n, r = new ot()), r.map = t, r.key = n), r.track();
	}
}
function pt(e, t, n, r, i, a) {
	let o = ct.get(e);
	if (!o) {
		it++;
		return;
	}
	let s = (e) => {
		e && e.trigger();
	};
	if (Ue(), t === "clear") o.forEach(s);
	else {
		let i = p(e), a = i && E(n);
		if (i && n === "length") {
			let e = Number(r);
			o.forEach((t, n) => {
				(n === "length" || n === dt || !b(n) && n >= e) && s(t);
			});
		} else switch ((n !== void 0 || o.has(void 0)) && s(o.get(n)), a && s(o.get(dt)), t) {
			case "add":
				i ? a && s(o.get("length")) : (s(o.get(lt)), m(e) && s(o.get(ut)));
				break;
			case "delete":
				i || (s(o.get(lt)), m(e) && s(o.get(ut)));
				break;
			case "set": m(e) && s(o.get(lt));
		}
	}
	We();
}
function mt(e, t) {
	let n = ct.get(e);
	return n && n.get(t);
}
function ht(e) {
	let t = /* @__PURE__ */ P(e);
	return t === e || (ft(t, "iterate", dt), /* @__PURE__ */ rn(e)) ? t : /* @__PURE__ */ nn(e) ? /* @__PURE__ */ tn(e) ? t.map((e) => cn(sn(e))) : t.map(cn) : t.map(sn);
}
function gt(e) {
	return ft(e = /* @__PURE__ */ P(e), "iterate", dt), e;
}
function _t(e, t) {
	return /* @__PURE__ */ nn(e) ? cn(/* @__PURE__ */ tn(e) ? sn(t) : t) : sn(t);
}
var vt = {
	__proto__: null,
	[Symbol.iterator]() {
		return yt(this, Symbol.iterator, (e) => _t(this, e));
	},
	concat(...e) {
		return ht(this).concat(...e.map((e) => p(e) ? ht(e) : e));
	},
	entries() {
		return yt(this, "entries", (e) => (e[1] = _t(this, e[1]), e));
	},
	every(e, t) {
		return xt(this, "every", e, t, void 0, arguments);
	},
	filter(e, t) {
		return xt(this, "filter", e, t, (e) => e.map((e) => _t(this, e)), arguments);
	},
	find(e, t) {
		return xt(this, "find", e, t, (e) => _t(this, e), arguments);
	},
	findIndex(e, t) {
		return xt(this, "findIndex", e, t, void 0, arguments);
	},
	findLast(e, t) {
		return xt(this, "findLast", e, t, (e) => _t(this, e), arguments);
	},
	findLastIndex(e, t) {
		return xt(this, "findLastIndex", e, t, void 0, arguments);
	},
	forEach(e, t) {
		return xt(this, "forEach", e, t, void 0, arguments);
	},
	includes(...e) {
		return Ct(this, "includes", e);
	},
	indexOf(...e) {
		return Ct(this, "indexOf", e);
	},
	join(e) {
		return ht(this).join(e);
	},
	lastIndexOf(...e) {
		return Ct(this, "lastIndexOf", e);
	},
	map(e, t) {
		return xt(this, "map", e, t, void 0, arguments);
	},
	pop() {
		return wt(this, "pop");
	},
	push(...e) {
		return wt(this, "push", e);
	},
	reduce(e, ...t) {
		return St(this, "reduce", e, t);
	},
	reduceRight(e, ...t) {
		return St(this, "reduceRight", e, t);
	},
	shift() {
		return wt(this, "shift");
	},
	some(e, t) {
		return xt(this, "some", e, t, void 0, arguments);
	},
	splice(...e) {
		return wt(this, "splice", e);
	},
	toReversed() {
		return ht(this).toReversed();
	},
	toSorted(e) {
		return ht(this).toSorted(e);
	},
	toSpliced(...e) {
		return ht(this).toSpliced(...e);
	},
	unshift(...e) {
		return wt(this, "unshift", e);
	},
	values() {
		return yt(this, "values", (e) => _t(this, e));
	}
};
function yt(e, t, n) {
	let r = gt(e), i = r[t]();
	return r !== e && !/* @__PURE__ */ rn(e) && (i._next = i.next, i.next = () => {
		let e = i._next();
		return e.done || (e.value = n(e.value)), e;
	}), i;
}
var bt = Array.prototype;
function xt(e, t, n, r, i, a) {
	let o = gt(e), s = o !== e && !/* @__PURE__ */ rn(e), c = o[t];
	if (c !== bt[t]) {
		let t = c.apply(e, a);
		return s ? sn(t) : t;
	}
	let l = n;
	o !== e && (s ? l = function(t, r) {
		return n.call(this, _t(e, t), r, e);
	} : n.length > 2 && (l = function(t, r) {
		return n.call(this, t, r, e);
	}));
	let u = c.call(o, l, r);
	return s && i ? i(u) : u;
}
function St(e, t, n, r) {
	let i = gt(e), a = i !== e && !/* @__PURE__ */ rn(e), o = n, s = !1;
	i !== e && (a ? (s = r.length === 0, o = function(t, r, i) {
		return s && (s = !1, t = _t(e, t)), n.call(this, t, _t(e, r), i, e);
	}) : n.length > 3 && (o = function(t, r, i) {
		return n.call(this, t, r, i, e);
	}));
	let c = i[t](o, ...r);
	return s ? _t(e, c) : c;
}
function Ct(e, t, n) {
	let r = /* @__PURE__ */ P(e);
	ft(r, "iterate", dt);
	let i = r[t](...n);
	return (i === -1 || i === !1) && /* @__PURE__ */ an(n[0]) ? (n[0] = /* @__PURE__ */ P(n[0]), r[t](...n)) : i;
}
function wt(e, t, n = []) {
	tt(), Ue();
	let r = (/* @__PURE__ */ P(e))[t].apply(e, n);
	return We(), nt(), r;
}
var Tt = /* @__PURE__ */ n("__proto__,__v_isRef,__isVue"), Et = new Set(/* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(b));
function Dt(e) {
	b(e) || (e = String(e));
	let t = /* @__PURE__ */ P(this);
	return ft(t, "has", e), t.hasOwnProperty(e);
}
var Ot = class {
	constructor(e = !1, t = !1) {
		this._isReadonly = e, this._isShallow = t;
	}
	get(e, t, n) {
		if (t === "__v_skip") return e.__v_skip;
		let r = this._isReadonly, i = this._isShallow;
		if (t === "__v_isReactive") return !r;
		if (t === "__v_isReadonly") return r;
		if (t === "__v_isShallow") return i;
		if (t === "__v_raw") return n === (r ? i ? Jt : qt : i ? Kt : Gt).get(e) || Object.getPrototypeOf(e) === Object.getPrototypeOf(n) ? e : void 0;
		let a = p(e);
		if (!r) {
			let e;
			if (a && (e = vt[t])) return e;
			if (t === "hasOwnProperty") return Dt;
		}
		let o = Reflect.get(e, t, /* @__PURE__ */ F(e) ? e : n);
		if ((b(t) ? Et.has(t) : Tt(t)) || (r || ft(e, "get", t), i)) return o;
		if (/* @__PURE__ */ F(o)) {
			let e = a && E(t) ? o : o.value;
			return r && x(e) ? /* @__PURE__ */ Qt(e) : e;
		}
		return x(o) ? r ? /* @__PURE__ */ Qt(o) : /* @__PURE__ */ Xt(o) : o;
	}
}, kt = class extends Ot {
	constructor(e = !1) {
		super(!1, e);
	}
	set(e, t, n, r) {
		let i = e[t], a = p(e) && E(t);
		if (!this._isShallow) {
			let e = /* @__PURE__ */ nn(i);
			if (!/* @__PURE__ */ rn(n) && !/* @__PURE__ */ nn(n) && (i = /* @__PURE__ */ P(i), n = /* @__PURE__ */ P(n)), !a && /* @__PURE__ */ F(i) && !/* @__PURE__ */ F(n)) return e || (i.value = n), !0;
		}
		let o = a ? Number(t) < e.length : f(e, t), s = Reflect.set(e, t, n, /* @__PURE__ */ F(e) ? e : r);
		return e === /* @__PURE__ */ P(r) && s && (o ? A(n, i) && pt(e, "set", t, n, i) : pt(e, "add", t, n)), s;
	}
	deleteProperty(e, t) {
		let n = f(e, t), r = e[t], i = Reflect.deleteProperty(e, t);
		return i && n && pt(e, "delete", t, void 0, r), i;
	}
	has(e, t) {
		let n = Reflect.has(e, t);
		return (!b(t) || !Et.has(t)) && ft(e, "has", t), n;
	}
	ownKeys(e) {
		return ft(e, "iterate", p(e) ? "length" : lt), Reflect.ownKeys(e);
	}
}, At = class extends Ot {
	constructor(e = !1) {
		super(!0, e);
	}
	set(e, t) {
		return !0;
	}
	deleteProperty(e, t) {
		return !0;
	}
}, jt = /* @__PURE__ */ new kt(), Mt = /* @__PURE__ */ new At(), Nt = /* @__PURE__ */ new kt(!0), Pt = /* @__PURE__ */ new At(!0), Ft = (e) => e, It = (e) => Reflect.getPrototypeOf(e);
function Lt(e, t, n) {
	return function(...r) {
		let i = this.__v_raw, a = /* @__PURE__ */ P(i), o = m(a), s = e === "entries" || e === Symbol.iterator && o, c = e === "keys" && o, u = i[e](...r), d = n ? Ft : t ? cn : sn;
		return !t && ft(a, "iterate", c ? ut : lt), l(Object.create(u), { next() {
			let { value: e, done: t } = u.next();
			return t ? {
				value: e,
				done: t
			} : {
				value: s ? [d(e[0]), d(e[1])] : d(e),
				done: t
			};
		} });
	};
}
function Rt(e) {
	return function(...t) {
		return e === "delete" ? !1 : e === "clear" ? void 0 : this;
	};
}
function zt(e, t) {
	let n = {
		get(n) {
			let r = this.__v_raw, i = /* @__PURE__ */ P(r), a = /* @__PURE__ */ P(n);
			e || (A(n, a) && ft(i, "get", n), ft(i, "get", a));
			let { has: o } = It(i), s = t ? Ft : e ? cn : sn;
			if (o.call(i, n)) return s(r.get(n));
			if (o.call(i, a)) return s(r.get(a));
			r !== i && r.get(n);
		},
		get size() {
			let t = this.__v_raw;
			return !e && ft(/* @__PURE__ */ P(t), "iterate", lt), t.size;
		},
		has(t) {
			let n = this.__v_raw, r = /* @__PURE__ */ P(n), i = /* @__PURE__ */ P(t);
			return e || (A(t, i) && ft(r, "has", t), ft(r, "has", i)), t === i ? n.has(t) : n.has(t) || n.has(i);
		},
		forEach(n, r) {
			let i = this, a = i.__v_raw, o = /* @__PURE__ */ P(a), s = t ? Ft : e ? cn : sn;
			return !e && ft(o, "iterate", lt), a.forEach((e, t) => n.call(r, s(e), s(t), i));
		}
	};
	return l(n, e ? {
		add: Rt("add"),
		set: Rt("set"),
		delete: Rt("delete"),
		clear: Rt("clear")
	} : {
		add(e) {
			let n = /* @__PURE__ */ P(this), r = It(n), i = /* @__PURE__ */ P(e), a = !t && !/* @__PURE__ */ rn(e) && !/* @__PURE__ */ nn(e) ? i : e;
			return r.has.call(n, a) || A(e, a) && r.has.call(n, e) || A(i, a) && r.has.call(n, i) || (n.add(a), pt(n, "add", a, a)), this;
		},
		set(e, n) {
			!t && !/* @__PURE__ */ rn(n) && !/* @__PURE__ */ nn(n) && (n = /* @__PURE__ */ P(n));
			let r = /* @__PURE__ */ P(this), { has: i, get: a } = It(r), o = i.call(r, e);
			o ||= (e = /* @__PURE__ */ P(e), i.call(r, e));
			let s = a.call(r, e);
			return r.set(e, n), o ? A(n, s) && pt(r, "set", e, n, s) : pt(r, "add", e, n), this;
		},
		delete(e) {
			let t = /* @__PURE__ */ P(this), { has: n, get: r } = It(t), i = n.call(t, e);
			i ||= (e = /* @__PURE__ */ P(e), n.call(t, e));
			let a = r ? r.call(t, e) : void 0, o = t.delete(e);
			return i && pt(t, "delete", e, void 0, a), o;
		},
		clear() {
			let e = /* @__PURE__ */ P(this), t = e.size !== 0, n = e.clear();
			return t && pt(e, "clear", void 0, void 0, void 0), n;
		}
	}), [
		"keys",
		"values",
		"entries",
		Symbol.iterator
	].forEach((r) => {
		n[r] = Lt(r, e, t);
	}), n;
}
function Bt(e, t) {
	let n = zt(e, t);
	return (t, r, i) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? t : Reflect.get(f(n, r) && r in t ? n : t, r, i);
}
var Vt = { get: /* @__PURE__ */ Bt(!1, !1) }, Ht = { get: /* @__PURE__ */ Bt(!1, !0) }, Ut = { get: /* @__PURE__ */ Bt(!0, !1) }, Wt = { get: /* @__PURE__ */ Bt(!0, !0) }, Gt = /* @__PURE__ */ new WeakMap(), Kt = /* @__PURE__ */ new WeakMap(), qt = /* @__PURE__ */ new WeakMap(), Jt = /* @__PURE__ */ new WeakMap();
function Yt(e) {
	switch (e) {
		case "Object":
		case "Array": return 1;
		case "Map":
		case "Set":
		case "WeakMap":
		case "WeakSet": return 2;
		default: return 0;
	}
}
// @__NO_SIDE_EFFECTS__
function Xt(e) {
	return /* @__PURE__ */ nn(e) ? e : en(e, !1, jt, Vt, Gt);
}
// @__NO_SIDE_EFFECTS__
function Zt(e) {
	return en(e, !1, Nt, Ht, Kt);
}
// @__NO_SIDE_EFFECTS__
function Qt(e) {
	return en(e, !0, Mt, Ut, qt);
}
// @__NO_SIDE_EFFECTS__
function $t(e) {
	return en(e, !0, Pt, Wt, Jt);
}
function en(e, t, n, r, i) {
	if (!x(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e)) return e;
	let a = i.get(e);
	if (a) return a;
	let o = Yt(ee(e));
	if (o === 0) return e;
	let s = new Proxy(e, o === 2 ? r : n);
	return i.set(e, s), s;
}
// @__NO_SIDE_EFFECTS__
function tn(e) {
	return /* @__PURE__ */ nn(e) ? /* @__PURE__ */ tn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function nn(e) {
	return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function rn(e) {
	return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function an(e) {
	return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function P(e) {
	let t = e && e.__v_raw;
	return t ? /* @__PURE__ */ P(t) : e;
}
function on(e) {
	return !f(e, "__v_skip") && Object.isExtensible(e) && se(e, "__v_skip", !0), e;
}
var sn = (e) => x(e) ? /* @__PURE__ */ Xt(e) : e, cn = (e) => x(e) ? /* @__PURE__ */ Qt(e) : e;
// @__NO_SIDE_EFFECTS__
function F(e) {
	return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function I(e) {
	return un(e, !1);
}
// @__NO_SIDE_EFFECTS__
function ln(e) {
	return un(e, !0);
}
function un(e, t) {
	return /* @__PURE__ */ F(e) ? e : new dn(e, t);
}
var dn = class {
	constructor(e, t) {
		this.dep = new ot(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = t ? e : /* @__PURE__ */ P(e), this._value = t ? e : sn(e), this.__v_isShallow = t;
	}
	get value() {
		return this.dep.track(), this._value;
	}
	set value(e) {
		let t = this._rawValue, n = this.__v_isShallow || /* @__PURE__ */ rn(e) || /* @__PURE__ */ nn(e);
		e = n ? e : /* @__PURE__ */ P(e), A(e, t) && (this._rawValue = e, this._value = n ? e : sn(e), this.dep.trigger());
	}
};
function fn(e) {
	e.dep && e.dep.trigger();
}
function L(e) {
	return /* @__PURE__ */ F(e) ? e.value : e;
}
function pn(e) {
	return v(e) ? e() : L(e);
}
var mn = {
	get: (e, t, n) => t === "__v_raw" ? e : L(Reflect.get(e, t, n)),
	set: (e, t, n, r) => {
		let i = e[t];
		return /* @__PURE__ */ F(i) && !/* @__PURE__ */ F(n) ? (i.value = n, !0) : Reflect.set(e, t, n, r);
	}
};
function hn(e) {
	return /* @__PURE__ */ tn(e) ? e : new Proxy(e, mn);
}
var gn = class {
	constructor(e) {
		this.__v_isRef = !0, this._value = void 0;
		let t = this.dep = new ot(), { get: n, set: r } = e(t.track.bind(t), t.trigger.bind(t));
		this._get = n, this._set = r;
	}
	get value() {
		return this._value = this._get();
	}
	set value(e) {
		this._set(e);
	}
};
function _n(e) {
	return new gn(e);
}
// @__NO_SIDE_EFFECTS__
function vn(e) {
	let t = p(e) ? Array(e.length) : {};
	for (let n in e) t[n] = Sn(e, n);
	return t;
}
var yn = class {
	constructor(e, t, n) {
		this._object = e, this._defaultValue = n, this.__v_isRef = !0, this._value = void 0, this._key = b(t) ? t : String(t), this._raw = /* @__PURE__ */ P(e);
		let r = !0, i = e;
		if (!p(e) || b(this._key) || !E(this._key)) do
			r = !/* @__PURE__ */ an(i) || /* @__PURE__ */ rn(i);
		while (r && (i = i.__v_raw));
		this._shallow = r;
	}
	get value() {
		let e = this._object[this._key];
		return this._shallow && (e = L(e)), this._value = e === void 0 ? this._defaultValue : e;
	}
	set value(e) {
		if (this._shallow && /* @__PURE__ */ F(this._raw[this._key])) {
			let t = this._object[this._key];
			if (/* @__PURE__ */ F(t)) {
				t.value = e;
				return;
			}
		}
		this._object[this._key] = e;
	}
	get dep() {
		return mt(this._raw, this._key);
	}
}, bn = class {
	constructor(e) {
		this._getter = e, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
	}
	get value() {
		return this._value = this._getter();
	}
};
// @__NO_SIDE_EFFECTS__
function xn(e, t, n) {
	return /* @__PURE__ */ F(e) ? e : v(e) ? new bn(e) : x(e) && arguments.length > 1 ? Sn(e, t, n) : /* @__PURE__ */ I(e);
}
function Sn(e, t, n) {
	return new yn(e, t, n);
}
var Cn = class {
	constructor(e, t, n) {
		this.fn = e, this.setter = t, this._value = void 0, this.dep = new ot(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = it - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !t, this.isSSR = n;
	}
	notify() {
		if (this.flags |= 16, !(this.flags & 8) && N !== this) return He(this, !0), !0;
	}
	get value() {
		let e = this.dep.track();
		return Je(this), e && (e.version = this.dep.version), this._value;
	}
	set value(e) {
		this.setter && this.setter(e);
	}
};
// @__NO_SIDE_EFFECTS__
function wn(e, t, n = !1) {
	let r, i;
	return v(e) ? r = e : (r = e.get, i = e.set), new Cn(r, i, n);
}
var Tn = {
	GET: "get",
	HAS: "has",
	ITERATE: "iterate"
}, En = {
	SET: "set",
	ADD: "add",
	DELETE: "delete",
	CLEAR: "clear"
}, Dn = {}, On = /* @__PURE__ */ new WeakMap(), kn = void 0;
function An() {
	return kn;
}
function jn(e, t = !1, n = kn) {
	if (n) {
		let t = On.get(n);
		t || On.set(n, t = []), t.push(e);
	}
}
function Mn(e, t, n = r) {
	let { immediate: i, deep: o, once: s, scheduler: c, augmentJob: l, call: d } = n, f = (e) => o ? e : /* @__PURE__ */ rn(e) || o === !1 || o === 0 ? Nn(e, 1) : Nn(e), m, h, g, _, y = !1, b = !1;
	if (/* @__PURE__ */ F(e) ? (h = () => e.value, y = /* @__PURE__ */ rn(e)) : /* @__PURE__ */ tn(e) ? (h = () => f(e), y = !0) : p(e) ? (b = !0, y = e.some((e) => /* @__PURE__ */ tn(e) || /* @__PURE__ */ rn(e)), h = () => e.map((e) => {
		if (/* @__PURE__ */ F(e)) return e.value;
		if (/* @__PURE__ */ tn(e)) return f(e);
		if (v(e)) return d ? d(e, 2) : e();
	})) : h = v(e) ? t ? d ? () => d(e, 2) : e : () => {
		if (g) {
			tt();
			try {
				g();
			} finally {
				nt();
			}
		}
		let t = kn;
		kn = m;
		try {
			return d ? d(e, 3, [_]) : e(_);
		} finally {
			kn = t;
		}
	} : a, t && o) {
		let e = h, t = o === !0 ? Infinity : o;
		h = () => Nn(e(), t);
	}
	let x = Fe(), S = () => {
		m.stop(), x && x.active && u(x.effects, m);
	};
	if (s && t) {
		let e = t;
		t = (...t) => {
			let n = e(...t);
			return S(), n;
		};
	}
	let C = b ? Array(e.length).fill(Dn) : Dn, w = (e) => {
		if (m.flags & 1 && (m.dirty || e)) {
			if (t) {
				let n = m.run();
				if (e || o || y || (b ? n.some((e, t) => A(e, C[t])) : A(n, C))) {
					g && g();
					let e = kn;
					kn = m;
					try {
						let e = [
							n,
							C === Dn ? void 0 : b && C[0] === Dn ? [] : C,
							_
						];
						C = n, d ? d(t, 3, e) : t(...e);
					} finally {
						kn = e;
					}
				}
			} else m.run();
		}
	};
	return l && l(w), m = new Re(h), m.scheduler = c ? () => c(w, !1) : w, _ = (e) => jn(e, !1, m), g = m.onStop = () => {
		let e = On.get(m);
		if (e) {
			if (d) d(e, 4);
			else for (let t of e) t();
			On.delete(m);
		}
	}, t ? i ? w(!0) : C = m.run() : c ? c(w.bind(null, !0), !0) : m.run(), S.pause = m.pause.bind(m), S.resume = m.resume.bind(m), S.stop = S, S;
}
function Nn(e, t = Infinity, n) {
	if (t <= 0 || !x(e) || e.__v_skip || (n ||= /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t)) return e;
	if (n.set(e, t), t--, /* @__PURE__ */ F(e)) Nn(e.value, t, n);
	else if (p(e)) for (let r = 0; r < e.length; r++) Nn(e[r], t, n);
	else if (h(e) || m(e)) e.forEach((e) => {
		Nn(e, t, n);
	});
	else if (T(e)) {
		for (let r in e) Nn(e[r], t, n);
		for (let r of Object.getOwnPropertySymbols(e)) Object.prototype.propertyIsEnumerable.call(e, r) && Nn(e[r], t, n);
	}
	return e;
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/@vue+runtime-core@3.5.43/node_modules/@vue/runtime-core/dist/runtime-core.esm-bundler.js
var Pn = [];
function Fn(e) {
	Pn.push(e);
}
function In() {
	Pn.pop();
}
function Ln(e, t) {}
var Rn = {
	SETUP_FUNCTION: 0,
	0: "SETUP_FUNCTION",
	RENDER_FUNCTION: 1,
	1: "RENDER_FUNCTION",
	NATIVE_EVENT_HANDLER: 5,
	5: "NATIVE_EVENT_HANDLER",
	COMPONENT_EVENT_HANDLER: 6,
	6: "COMPONENT_EVENT_HANDLER",
	VNODE_HOOK: 7,
	7: "VNODE_HOOK",
	DIRECTIVE_HOOK: 8,
	8: "DIRECTIVE_HOOK",
	TRANSITION_HOOK: 9,
	9: "TRANSITION_HOOK",
	APP_ERROR_HANDLER: 10,
	10: "APP_ERROR_HANDLER",
	APP_WARN_HANDLER: 11,
	11: "APP_WARN_HANDLER",
	FUNCTION_REF: 12,
	12: "FUNCTION_REF",
	ASYNC_COMPONENT_LOADER: 13,
	13: "ASYNC_COMPONENT_LOADER",
	SCHEDULER: 14,
	14: "SCHEDULER",
	COMPONENT_UPDATE: 15,
	15: "COMPONENT_UPDATE",
	APP_UNMOUNT_CLEANUP: 16,
	16: "APP_UNMOUNT_CLEANUP"
}, zn = {
	sp: "serverPrefetch hook",
	bc: "beforeCreate hook",
	c: "created hook",
	bm: "beforeMount hook",
	m: "mounted hook",
	bu: "beforeUpdate hook",
	u: "updated",
	bum: "beforeUnmount hook",
	um: "unmounted hook",
	a: "activated hook",
	da: "deactivated hook",
	ec: "errorCaptured hook",
	rtc: "renderTracked hook",
	rtg: "renderTriggered hook",
	0: "setup function",
	1: "render function",
	2: "watcher getter",
	3: "watcher callback",
	4: "watcher cleanup function",
	5: "native event handler",
	6: "component event handler",
	7: "vnode hook",
	8: "directive hook",
	9: "transition hook",
	10: "app errorHandler",
	11: "app warnHandler",
	12: "ref function",
	13: "async component loader",
	14: "scheduler flush",
	15: "component update",
	16: "app unmount cleanup function"
};
function Bn(e, t, n, r) {
	try {
		return r ? e(...r) : e();
	} catch (e) {
		Hn(e, t, n);
	}
}
function Vn(e, t, n, r) {
	if (v(e)) {
		let i = Bn(e, t, n, r);
		return i && S(i) && i.catch((e) => {
			Hn(e, t, n);
		}), i;
	}
	if (p(e)) {
		let i = [];
		for (let a = 0; a < e.length; a++) i.push(Vn(e[a], t, n, r));
		return i;
	}
}
function Hn(e, t, n, i = !0) {
	let a = t ? t.vnode : null, { errorHandler: o, throwUnhandledErrorInProduction: s } = t && t.appContext.config || r;
	if (t) {
		let r = t.parent, i = t.proxy, a = `https://vuejs.org/error-reference/#runtime-${n}`;
		for (; r;) {
			let t = r.ec;
			if (t) {
				for (let n = 0; n < t.length; n++) if (t[n](e, i, a) === !1) return;
			}
			r = r.parent;
		}
		if (o) {
			tt(), Bn(o, null, 10, [
				e,
				i,
				a
			]), nt();
			return;
		}
	}
	Un(e, n, a, i, s);
}
function Un(e, t, n, r = !0, i = !1) {
	if (i) throw e;
	console.error(e);
}
var Wn = [], Gn = -1, Kn = [], qn = null, Jn = 0, Yn = /* @__PURE__ */ Promise.resolve(), Xn = null;
function Zn(e) {
	let t = Xn || Yn;
	return e ? t.then(this ? e.bind(this) : e) : t;
}
function Qn(e) {
	let t = Gn + 1, n = Wn.length;
	for (; t < n;) {
		let r = t + n >>> 1, i = Wn[r], a = ir(i);
		a < e || a === e && i.flags & 2 ? t = r + 1 : n = r;
	}
	return t;
}
function $n(e) {
	if (!(e.flags & 1)) {
		let t = ir(e), n = Wn[Wn.length - 1];
		!n || !(e.flags & 2) && t >= ir(n) ? Wn.push(e) : Wn.splice(Qn(t), 0, e), e.flags |= 1, er();
	}
}
function er() {
	Xn ||= Yn.then(ar);
}
function tr(e) {
	if (!p(e)) qn && e.id === -1 ? qn.splice(Jn + 1, 0, e) : e.flags & 1 || (Kn.push(e), e.flags |= 1);
	else for (let t = 0; t < e.length; t++) Kn.push(e[t]);
	er();
}
function nr(e, t, n = Gn + 1) {
	for (; n < Wn.length; n++) {
		let t = Wn[n];
		if (t && t.flags & 2) {
			if (e && t.id !== e.uid) continue;
			Wn.splice(n, 1), n--, t.flags & 4 && (t.flags &= -2), t(), t.flags & 4 || (t.flags &= -2);
		}
	}
}
function rr(e) {
	if (Kn.length) {
		let e = [...new Set(Kn)].sort((e, t) => ir(e) - ir(t));
		if (Kn.length = 0, qn) {
			for (let t = 0; t < e.length; t++) qn.push(e[t]);
			return;
		}
		for (qn = e, Jn = 0; Jn < qn.length; Jn++) {
			let e = qn[Jn];
			e.flags & 4 && (e.flags &= -2), e.flags & 8 || e(), e.flags &= -2;
		}
		qn = null, Jn = 0;
	}
}
var ir = (e) => e.id == null ? e.flags & 2 ? -1 : Infinity : e.id;
function ar(e) {
	try {
		for (Gn = 0; Gn < Wn.length; Gn++) {
			let e = Wn[Gn];
			e && !(e.flags & 8) && (e.flags & 4 && (e.flags &= -2), Bn(e, e.i, e.i ? 15 : 14), e.flags & 4 || (e.flags &= -2));
		}
	} finally {
		for (; Gn < Wn.length; Gn++) {
			let e = Wn[Gn];
			e && (e.flags &= -2);
		}
		Gn = -1, Wn.length = 0, rr(e), Xn = null, (Wn.length || Kn.length) && ar(e);
	}
}
var or, sr = [];
function cr(e, t) {
	or = e, or ? (or.enabled = !0, sr.forEach(({ event: e, args: t }) => or.emit(e, ...t)), sr = []) : typeof window < "u" && window.HTMLElement && !(window.navigator?.userAgent)?.includes("jsdom") ? ((t.__VUE_DEVTOOLS_HOOK_REPLAY__ = t.__VUE_DEVTOOLS_HOOK_REPLAY__ || []).push((e) => {
		cr(e, t);
	}), setTimeout(() => {
		or || (t.__VUE_DEVTOOLS_HOOK_REPLAY__ = null, sr = []);
	}, 3e3)) : sr = [];
}
var lr = null, ur = null;
function dr(e) {
	let t = lr;
	return lr = e, ur = e && e.type.__scopeId || null, t;
}
function fr(e) {
	ur = e;
}
function pr() {
	ur = null;
}
var mr = (e) => R;
function R(e, t = lr, n) {
	if (!t || e._n) return e;
	let r = (...n) => {
		r._d && us(-1);
		let i = dr(t), a = os.length, o;
		try {
			o = e(...n);
		} finally {
			for (let e = os.length; e > a; e--) cs();
			dr(i), r._d && us(1);
		}
		return o;
	};
	return r._n = !0, r._c = !0, r._d = !0, r;
}
function z(e, t) {
	if (lr === null) return e;
	let n = Ks(lr), i = e.dirs ||= [];
	for (let e = 0; e < t.length; e++) {
		let [a, o, s, c = r] = t[e];
		a && (v(a) && (a = {
			mounted: a,
			updated: a
		}), a.deep && Nn(o), i.push({
			dir: a,
			instance: n,
			value: o,
			oldValue: void 0,
			arg: s,
			modifiers: c
		}));
	}
	return e;
}
function hr(e, t, n, r) {
	let i = e.dirs, a = t && t.dirs;
	for (let o = 0; o < i.length; o++) {
		let s = i[o];
		a && (s.oldValue = a[o].value);
		let c = s.dir[r];
		c && (tt(), Vn(c, n, 8, [
			e.el,
			s,
			e,
			t
		]), nt());
	}
}
function gr(e, t) {
	if (ks) {
		let n = ks.provides, r = ks.parent && ks.parent.provides;
		r === n && (n = ks.provides = Object.create(r)), n[e] = t;
	}
}
function _r(e, t, n = !1) {
	let r = Q();
	if (r || eo) {
		let i = eo ? eo._context.provides : r ? r.parent == null || r.ce ? r.vnode.appContext && r.vnode.appContext.provides : r.parent.provides : void 0;
		if (i && e in i) return i[e];
		if (arguments.length > 1) return n && v(t) ? t.call(r && r.proxy) : t;
	}
}
function vr() {
	return !!(Q() || eo);
}
var yr = /* @__PURE__ */ Symbol.for("v-scx"), br = () => _r(yr);
function xr(e, t) {
	return wr(e, null, t);
}
function Sr(e, t) {
	return wr(e, null, { flush: "post" });
}
function Cr(e, t) {
	return wr(e, null, { flush: "sync" });
}
function B(e, t, n) {
	return wr(e, t, n);
}
function wr(e, t, n = r) {
	let { immediate: i, deep: o, flush: s, once: c } = n, u = l({}, n), d = t && i || !t && s !== "post", f;
	if (Fs) {
		if (s === "sync") {
			let e = br();
			f = e.__watcherHandles ||= [];
		} else if (!d) {
			let e = () => {};
			return e.stop = a, e.resume = a, e.pause = a, e;
		}
	}
	let p = ks;
	u.call = (e, t, n) => Vn(e, p, t, n);
	let m = !1;
	s === "post" ? u.scheduler = (e) => {
		H(e, p && p.suspense);
	} : s !== "sync" && (m = !0, u.scheduler = (e, t) => {
		t ? e() : $n(e);
	}), u.augmentJob = (e) => {
		t && (e.flags |= 4), m && (e.flags |= 2, p && (e.id = p.uid, e.i = p));
	};
	let h = Mn(e, t, u);
	return Fs && (f ? f.push(h) : d && h()), h;
}
function Tr(e, t, n) {
	let r = this.proxy, i = y(e) ? e.includes(".") ? Er(r, e) : () => r[e] : e.bind(r, r), a;
	v(t) ? a = t : (a = t.handler, n = t);
	let o = Ms(this), s = wr(i, a.bind(r), n);
	return o(), s;
}
function Er(e, t) {
	let n = t.split(".");
	return () => {
		let t = e;
		for (let e = 0; e < n.length && t; e++) t = t[n[e]];
		return t;
	};
}
var Dr = /* @__PURE__ */ new WeakMap(), Or = /* @__PURE__ */ Symbol("_vte"), kr = (e) => e.__isTeleport, Ar = (e) => e && (e.disabled || e.disabled === ""), jr = (e) => e && (e.defer || e.defer === ""), Mr = (e) => typeof SVGElement < "u" && e instanceof SVGElement, Nr = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement, Pr = (e, t) => {
	let n = e && e.to;
	return y(n) ? t ? t(n) : null : n;
}, Fr = {
	name: "Teleport",
	__isTeleport: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		let { mc: u, pc: d, pbc: f, o: { insert: p, querySelector: m, createText: h, createComment: g, parentNode: _ } } = l, v = Ar(t.props), { dynamicChildren: y } = t, b = (e, t, n) => {
			e.shapeFlag & 16 && u(e.children, t, n, i, a, o, s, c);
		}, x = (e = t) => {
			let n = Ar(e.props), r = e.target = Pr(e.props, m), a = Br(r, e, h, p);
			r && (o !== "svg" && Mr(r) ? o = "svg" : o !== "mathml" && Nr(r) && (o = "mathml"), i && i.isCE && (i.ce._teleportTargets || (i.ce._teleportTargets = /* @__PURE__ */ new Set())).add(r), n || (b(e, r, a), zr(e, !1)));
		}, S = (e) => {
			let t = () => {
				if (Dr.get(e) === t) {
					if (Dr.delete(e), Ar(e.props)) {
						let t = _(e.el) || n;
						b(e, t, e.anchor), zr(e, !0);
					}
					x(e);
				}
			};
			Dr.set(e, t), H(t, a);
		};
		if (e == null) {
			let e = t.el = h(""), i = t.anchor = h("");
			if (p(e, n, r), p(i, n, r), jr(t.props) || a && a.pendingBranch) {
				S(t);
				return;
			}
			v && (b(t, n, i), zr(t, !0)), x();
		} else {
			t.el = e.el;
			let r = t.anchor = e.anchor, u = Dr.get(e);
			if (u) {
				u.flags |= 8, Dr.delete(e), S(t);
				return;
			}
			t.targetStart = e.targetStart;
			let p = t.target = e.target, h = t.targetAnchor = e.targetAnchor, g = Ar(e.props), _ = g ? n : p, b = g ? r : h;
			if (o === "svg" || Mr(p) ? o = "svg" : (o === "mathml" || Nr(p)) && (o = "mathml"), y ? (f(e.dynamicChildren, y, _, i, a, o, s), Bo(e, t, !0)) : c || d(e, t, _, b, i, a, o, s, !1), v) g ? t.props && e.props && t.props.to !== e.props.to && (t.props.to = e.props.to) : Ir(t, n, r, l, 1);
			else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
				let e = Pr(t.props, m);
				e && (t.target = e, Ir(t, e, null, l, 0));
			} else g && Ir(t, p, h, l, 1);
			zr(t, v);
		}
	},
	remove(e, t, n, { um: r, o: { remove: i } }, a) {
		let { shapeFlag: o, children: s, anchor: c, targetStart: l, targetAnchor: u, target: d, props: f } = e, p = Ar(f), m = a || !p, h = Dr.get(e);
		if (h && (h.flags |= 8, Dr.delete(e)), d && (i(l), i(u)), a && i(c), !h && (p || d) && o & 16) for (let e = 0; e < s.length; e++) {
			let i = s[e];
			r(i, t, n, m, !!i.dynamicChildren);
		}
	},
	move: Ir,
	hydrate: Lr
};
function Ir(e, t, n, { o: { insert: r }, m: i }, a = 2) {
	a === 0 && r(e.targetAnchor, t, n);
	let { el: o, anchor: s, shapeFlag: c, children: l, props: u } = e, d = a === 2;
	if (d && r(o, t, n), !Dr.has(e) && (!d || Ar(u)) && c & 16) for (let e = 0; e < l.length; e++) i(l[e], t, n, 2);
	d && r(s, t, n);
}
function Lr(e, t, n, r, i, a, { o: { nextSibling: o, parentNode: s, querySelector: c, insert: l, createText: u } }, d) {
	function f(e, n) {
		let r = n;
		for (; r;) {
			if (r && r.nodeType === 8) {
				if (r.data === "teleport start anchor") t.targetStart = r;
				else if (r.data === "teleport anchor") {
					t.targetAnchor = r, e._lpa = t.targetAnchor && o(t.targetAnchor);
					break;
				}
			}
			r = o(r);
		}
	}
	function p(e, t) {
		t.anchor = d(o(e), t, s(e), n, r, i, a);
	}
	let m = t.target = Pr(t.props, c), h = Ar(t.props);
	if (m) {
		let c = m._lpa || m.firstChild;
		t.shapeFlag & 16 && (h ? (p(e, t), f(m, c), t.targetAnchor || Br(m, t, u, l, s(e) === m ? e : null)) : (t.anchor = o(e), f(m, c), t.targetAnchor || Br(m, t, u, l), d(c && o(c), t, m, n, r, i, a))), zr(t, h);
	} else h && t.shapeFlag & 16 && (p(e, t), t.targetStart = e, t.targetAnchor = o(e));
	return t.anchor && o(t.anchor);
}
var Rr = Fr;
function zr(e, t) {
	let n = e.ctx;
	if (n && n.ut) {
		let r, i;
		for (t ? (r = e.el, i = e.anchor) : (r = e.targetStart, i = e.targetAnchor); r && r !== i;) r.nodeType === 1 && r.setAttribute("data-v-owner", n.uid), r = r.nextSibling;
		n.ut();
	}
}
function Br(e, t, n, r, i = null) {
	let a = t.targetStart = n(""), o = t.targetAnchor = n("");
	return a[Or] = o, e && (r(a, e, i), r(o, e, i)), o;
}
var Vr = /* @__PURE__ */ Symbol("_leaveCb"), Hr = /* @__PURE__ */ Symbol("_enterCb");
function Ur() {
	let e = {
		isMounted: !1,
		isLeaving: !1,
		isUnmounting: !1,
		leavingVNodes: /* @__PURE__ */ new Map()
	};
	return Ji(() => {
		e.isMounted = !0;
	}), Zi(() => {
		e.isUnmounting = !0;
	}), e;
}
var Wr = [Function, Array], Gr = {
	mode: String,
	appear: Boolean,
	persisted: Boolean,
	onBeforeEnter: Wr,
	onEnter: Wr,
	onAfterEnter: Wr,
	onEnterCancelled: Wr,
	onBeforeLeave: Wr,
	onLeave: Wr,
	onAfterLeave: Wr,
	onLeaveCancelled: Wr,
	onBeforeAppear: Wr,
	onAppear: Wr,
	onAfterAppear: Wr,
	onAppearCancelled: Wr
}, Kr = (e) => {
	let t = e.subTree;
	return t.component ? Kr(t.component) : t;
}, qr = {
	name: "BaseTransition",
	props: Gr,
	setup(e, { slots: t }) {
		let n = Q(), r = Ur();
		return () => {
			let i = t.default && ti(t.default(), !0), a = i && i.length ? Jr(i) : n.subTree ? Z() : void 0;
			if (!a) return;
			let o = /* @__PURE__ */ P(e), { mode: s } = o;
			if (r.isLeaving) return Qr(a);
			let c = $r(a);
			if (!c) return Qr(a);
			let l = Zr(c, o, r, n, (e) => l = e);
			c.type !== W && ei(c, l);
			let u = n.subTree && $r(n.subTree);
			if (u && u.type !== W && !ps(u, c) && Kr(n).type !== W) {
				let e = Zr(u, o, r, n);
				if (ei(u, e), s === "out-in" && c.type !== W) return r.isLeaving = !0, e.afterLeave = () => {
					r.isLeaving = !1, n.job.flags & 8 || n.update(), delete e.afterLeave, u = void 0;
				}, Qr(a);
				s === "in-out" && c.type !== W ? e.delayLeave = (e, t, n) => {
					let i = Xr(r, u);
					i[String(u.key)] = u, e[Vr] = () => {
						t(), e[Vr] = void 0, delete l.delayedLeave, u = void 0;
					}, l.delayedLeave = () => {
						n(), delete l.delayedLeave, u = void 0;
					};
				} : u = void 0;
			} else u &&= void 0;
			return a;
		};
	}
};
function Jr(e) {
	let t = e[0];
	if (e.length > 1) {
		for (let n of e) if (n.type !== W) {
			t = n;
			break;
		}
	}
	return t;
}
var Yr = qr;
function Xr(e, t) {
	let { leavingVNodes: n } = e, r = n.get(t.type);
	return r || (r = /* @__PURE__ */ Object.create(null), n.set(t.type, r)), r;
}
function Zr(e, t, n, r, i) {
	let { appear: a, mode: o, persisted: s = !1, onBeforeEnter: c, onEnter: l, onAfterEnter: u, onEnterCancelled: d, onBeforeLeave: f, onLeave: m, onAfterLeave: h, onLeaveCancelled: g, onBeforeAppear: _, onAppear: v, onAfterAppear: y, onAppearCancelled: b } = t, x = String(e.key), S = Xr(n, e), C = (e, t) => {
		e && Vn(e, r, 9, t);
	}, w = (e, t) => {
		let n = t[1];
		C(e, t), p(e) ? e.every((e) => e.length <= 1) && n() : e.length <= 1 && n();
	}, ee = {
		mode: o,
		persisted: s,
		beforeEnter(t) {
			let r = c;
			if (!n.isMounted) {
				if (a) r = _ || c;
				else return;
			}
			t[Vr] && t[Vr](!0);
			let i = S[x];
			i && ps(e, i) && i.el[Vr] && i.el[Vr](), C(r, [t]);
		},
		enter(t) {
			if (S[x] === e) return;
			let r = l, i = u, o = d;
			if (!n.isMounted) {
				if (a) r = v || l, i = y || u, o = b || d;
				else return;
			}
			let s = !1;
			t[Hr] = (e) => {
				s || (s = !0, C(e ? o : i, [t]), ee.delayedLeave && ee.delayedLeave(), t[Hr] = void 0);
			};
			let c = t[Hr].bind(null, !1);
			r ? w(r, [t, c]) : c();
		},
		leave(t, r) {
			let i = String(e.key);
			if (t[Hr] && t[Hr](!0), n.isUnmounting) return r();
			C(f, [t]);
			let a = !1;
			t[Vr] = (n) => {
				a || (a = !0, r(), C(n ? g : h, [t]), t[Vr] = void 0, S[i] === e && delete S[i]);
			};
			let o = t[Vr].bind(null, !1);
			S[i] = e, m ? w(m, [t, o]) : o();
		},
		clone(e) {
			let a = Zr(e, t, n, r, i);
			return i && i(a), a;
		}
	};
	return ee;
}
function Qr(e) {
	if (Ii(e)) return e = ys(e), e.children = null, e;
}
function $r(e) {
	if (!Ii(e)) return kr(e.type) && e.children ? Jr(e.children) : e;
	if (e.component) return e.component.subTree;
	let { shapeFlag: t, children: n } = e;
	if (n) {
		if (t & 16) return n[0];
		if (t & 32 && v(n.default)) return n.default();
	}
}
function ei(e, t) {
	if (e.shapeFlag & 6 && e.component) {
		e.transition = t;
		let n = e.component.subTree;
		ei(kr(n.type) && $r(n) || n, t);
	} else e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
function ti(e, t = !1, n) {
	let r = [], i = 0;
	for (let a = 0; a < e.length; a++) {
		let o = e[a], s = n == null ? o.key : String(n) + String(o.key == null ? a : o.key);
		o.type === U ? (o.patchFlag & 128 && i++, r = r.concat(ti(o.children, t, s))) : (t || o.type !== W) && r.push(s == null ? o : ys(o, { key: s }));
	}
	if (i > 1) for (let e = 0; e < r.length; e++) r[e].patchFlag = -2;
	return r;
}
// @__NO_SIDE_EFFECTS__
function V(e, t) {
	return v(e) ? /* @__PURE__ */ l({ name: e.name }, t, { setup: e }) : e;
}
function ni() {
	let e = Q();
	return e ? (e.appContext.config.idPrefix || "v") + "-" + e.ids[0] + e.ids[1]++ : "";
}
function ri(e) {
	e.ids = [
		e.ids[0] + e.ids[2]++ + "-",
		0,
		0
	];
}
function ii(e) {
	let t = Q(), n = /* @__PURE__ */ ln(null);
	if (t) {
		let i = t.refs === r ? t.refs = {} : t.refs;
		Object.defineProperty(i, e, {
			enumerable: !0,
			get: () => n.value,
			set: (e) => n.value = e
		});
	}
	return n;
}
function ai(e, t) {
	let n;
	return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
var oi = /* @__PURE__ */ new WeakMap();
function si(e, t, n, i, a = !1) {
	if (p(e)) {
		e.forEach((e, r) => si(e, t && (p(t) ? t[r] : t), n, i, a));
		return;
	}
	if (Ni(i) && !a) {
		i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && si(e, t, n, i.component.subTree);
		return;
	}
	let s = i.shapeFlag & 4 ? Ks(i.component) : i.el, c = a ? null : s, { i: l, r: d } = e, m = t && t.r, h = l.refs === r ? l.refs = {} : l.refs, g = l.setupState, _ = /* @__PURE__ */ P(g), b = g === r ? o : (e) => !ai(h, e) && f(_, e), x = (e, t) => !(t && ai(h, t));
	if (m != null && m !== d) {
		if (ci(t), y(m)) h[m] = null, b(m) && (g[m] = null);
		else if (/* @__PURE__ */ F(m)) {
			let e = t;
			x(m, e.k) && (m.value = null), e.k && (h[e.k] = null);
		}
	}
	if (v(d)) Bn(d, l, 12, [c, h]);
	else {
		let t = y(d), r = /* @__PURE__ */ F(d);
		if (t || r) {
			let i = () => {
				if (e.f) {
					let n = t ? b(d) ? g[d] : h[d] : x(d) || !e.k ? d.value : h[e.k];
					if (a) p(n) && u(n, s);
					else if (p(n)) n.includes(s) || n.push(s);
					else if (t) h[d] = [s], b(d) && (g[d] = h[d]);
					else {
						let t = [s];
						x(d, e.k) && (d.value = t), e.k && (h[e.k] = t);
					}
				} else t ? (h[d] = c, b(d) && (g[d] = c)) : r && (x(d, e.k) && (d.value = c), e.k && (h[e.k] = c));
			};
			if (c) {
				let t = () => {
					i(), oi.delete(e);
				};
				t.id = -1, oi.set(e, t), H(t, n);
			} else ci(e), i();
		}
	}
}
function ci(e) {
	let t = oi.get(e);
	t && (t.flags |= 8, oi.delete(e));
}
var li = !1, ui = () => {
	li ||= (console.error("Hydration completed but contains mismatches."), !0);
}, di = (e) => e.namespaceURI.includes("svg") && e.tagName !== "foreignObject", fi = (e) => e.namespaceURI.includes("MathML"), pi = (e) => {
	if (e.nodeType === 1) {
		if (di(e)) return "svg";
		if (fi(e)) return "mathml";
	}
}, mi = (e) => e.nodeType === 8;
function hi(e) {
	let { mt: t, p: n, o: { patchProp: r, createText: i, nextSibling: a, parentNode: o, remove: c, insert: l, createComment: u } } = e, d = (e, t) => {
		if (!t.hasChildNodes()) {
			n(null, e, t), rr(), t._vnode = e;
			return;
		}
		f(t.firstChild, e, null, null, null), rr(), t._vnode = e;
	}, f = (n, r, s, c, u, d = !1) => {
		d ||= !!r.dynamicChildren;
		let b = mi(n) && n.data === "[", x = () => g(n, r, s, c, u, b), { type: S, ref: C, shapeFlag: w, patchFlag: ee } = r, T = n.nodeType;
		r.el = n, ee === -2 && (d = !1, r.dynamicChildren = null);
		let E = null;
		switch (S) {
			case is:
				T === 3 ? (n.data !== r.children && (ui(), n.data = r.children), E = a(n)) : r.children === "" ? (l(r.el = i(""), o(n), n), E = n) : E = x();
				break;
			case W:
				y(n) ? (E = a(n), v(r.el = n.content.firstChild, n, s)) : E = T !== 8 || b ? x() : a(n);
				break;
			case as:
				if (b && (n = a(n), T = n.nodeType), T === 1 || T === 3) {
					E = n;
					let e = !r.children.length;
					for (let t = 0; t < r.staticCount; t++) e && (r.children += E.nodeType === 1 ? E.outerHTML : E.data), t === r.staticCount - 1 && (r.anchor = E), E = a(E);
					return b ? a(E) : E;
				}
				x();
				break;
			case U:
				E = b ? h(n, r, s, c, u, d) : x();
				break;
			default: if (w & 1) E = (T !== 1 || r.type.toLowerCase() !== n.tagName.toLowerCase()) && !y(n) ? x() : p(n, r, s, c, u, d);
			else if (w & 6) {
				r.slotScopeIds = u;
				let e = o(n);
				if (E = b ? _(n) : mi(n) && n.data === "teleport start" ? _(n, n.data, "teleport end") : a(n), t(r, e, null, s, c, pi(e), d), (Ni(r) || r.component.asyncDep) && !r.component.subTree) {
					let t;
					b ? (t = Y(as), t.anchor = E ? E.previousSibling : e.lastChild) : t = n.nodeType === 3 ? X("") : Y(n.nodeType === 8 ? W : "div"), t.el = n, r.component.subTree = t;
				}
			} else w & 64 ? E = T === 8 ? r.type.hydrate(n, r, s, c, u, d, e, m) : x() : w & 128 && (E = r.type.hydrate(n, r, s, c, pi(o(n)), u, d, e, f));
		}
		return C != null && si(C, null, c, r), E;
	}, p = (e, t, n, i, a, o) => {
		o ||= !!t.dynamicChildren;
		let { type: l, dynamicProps: u, props: d, patchFlag: f, shapeFlag: p, dirs: h, transition: g } = t, _ = l === "input" || l === "option", b = !!u;
		if (_ || b || f !== -1) {
			h && hr(t, null, n, "created");
			let l = !1;
			if (y(e)) {
				l = zo(null, g) && n && n.vnode.props && n.vnode.props.appear;
				let r = e.content.firstChild;
				if (l) {
					let e = r.getAttribute("class");
					e && (r.$cls = e), g.beforeEnter(r);
				}
				v(r, e, n), t.el = e = r;
			}
			if (p & 16 && !(d && (d.innerHTML || d.textContent))) {
				let r = m(e.firstChild, t, e, n, i, a, o);
				for (r && !bi(e, 1) && ui(); r;) {
					let e = r;
					r = r.nextSibling, c(e);
				}
			} else if (p & 8) {
				let n = t.children;
				n[0] === "\n" && (e.tagName === "PRE" || e.tagName === "TEXTAREA") && (n = n.slice(1));
				let { textContent: r } = e;
				r !== n && r !== n.replace(/\r\n|\r/g, "\n") && (bi(e, 0) || ui(), e.textContent = t.children);
			}
			if (d) {
				if (_ || b || !o || f & 48) {
					let t = e.tagName.includes("-"), i = e.namespaceURI.includes("svg") ? "svg" : e.namespaceURI.includes("MathML") ? "mathml" : void 0;
					for (let a in d) if (_ && (a.endsWith("value") || a === "indeterminate") || s(a) && !te(a) || a[0] === "." || t && !te(a) || u && u.includes(a)) {
						if (_i(e, a, d[a])) continue;
						r(e, a, null, d[a], i, n);
					}
				} else if (d.onClick) r(e, "onClick", null, d.onClick, void 0, n);
				else if (f & 4 && /* @__PURE__ */ tn(d.style)) for (let e in d.style) d.style[e];
			}
			let x;
			(x = d && d.onVnodeBeforeMount) && Ts(x, n, t), h && hr(t, null, n, "beforeMount"), ((x = d && d.onVnodeMounted) || h || l) && ts(() => {
				x && Ts(x, n, t), l && g.enter(e), h && hr(t, null, n, "mounted");
			}, i);
		}
		return e.nextSibling;
	}, m = (e, t, r, o, s, c, u) => {
		u ||= !!t.dynamicChildren;
		let d = t.children, p = d.length, m = !1;
		for (let t = 0; t < p; t++) {
			let h = u ? d[t] : d[t] = xs(d[t]), g = h.type === is;
			e ? (g && !u && t + 1 < p && xs(d[t + 1]).type === is && (l(i(e.data.slice(h.children.length)), r, a(e)), e.data = h.children), e = f(e, h, o, s, c, u)) : g && !h.children ? l(h.el = i(""), r) : (m || (m = !0, bi(r, 1) || ui()), n(null, h, r, null, o, s, pi(r), c));
		}
		return e;
	}, h = (e, t, n, r, i, s) => {
		let { slotScopeIds: c } = t;
		c && (i = i ? i.concat(c) : c);
		let d = o(e), f = m(a(e), t, d, n, r, i, s);
		return f && mi(f) && f.data === "]" ? a(t.anchor = f) : (ui(), l(t.anchor = u("]"), d, f), f);
	}, g = (e, t, r, i, s, l) => {
		if (Si(e, t) || ui(), t.el = null, l) {
			let t = _(e);
			for (;;) {
				let n = a(e);
				if (n && n !== t) c(n);
				else break;
			}
		}
		let u = a(e), d = o(e);
		return c(e), n(null, t, d, u, r, i, pi(d), s), r && (r.vnode.el = t.el, ho(r, t.el)), u;
	}, _ = (e, t = "[", n = "]") => {
		let r = 0;
		for (; e;) if (e = a(e), e && mi(e) && (e.data === t && r++, e.data === n)) {
			if (r === 0) return a(e);
			r--;
		}
		return e;
	}, v = (e, t, n) => {
		let r = t.parentNode;
		r && r.replaceChild(e, t);
		let i = n;
		for (; i;) i.vnode.el === t && (i.vnode.el = i.subTree.el = e), i = i.parent;
	}, y = (e) => e.nodeType === 1 && e.tagName === "TEMPLATE";
	return [d, f];
}
var gi = /* @__PURE__ */ new Set([
	"src",
	"srcset",
	"href",
	"poster"
]);
function _i(e, t, n) {
	return gi.has(t) ? e.getAttribute(t) === (n == null ? null : `${n}`) : !1;
}
var vi = "data-allow-mismatch", yi = {
	0: "text",
	1: "children",
	2: "class",
	3: "style",
	4: "attribute"
};
function bi(e, t) {
	if (t === 0 || t === 1) for (; e && !e.hasAttribute(vi);) e = e.parentElement;
	return xi(e && e.getAttribute(vi), t);
}
function xi(e, t) {
	if (e == null) return !1;
	if (e === "") return !0;
	{
		let n = e.split(",");
		return t === 0 && n.includes("children") ? !0 : n.includes(yi[t]);
	}
}
function Si(e, t) {
	return bi(e.parentElement, 1) || Ci(e) || wi(t);
}
function Ci(e) {
	return e.nodeType === 1 && xi(e.getAttribute(vi), 1);
}
function wi({ props: e }) {
	let t = e && e[vi];
	return typeof t == "string" && xi(t, 1);
}
var Ti = de().requestIdleCallback || ((e) => setTimeout(e, 1)), Ei = de().cancelIdleCallback || ((e) => clearTimeout(e)), Di = (e = 1e4) => (t) => {
	let n = Ti(t, { timeout: e });
	return () => Ei(n);
};
function Oi(e) {
	let { top: t, left: n, bottom: r, right: i } = e.getBoundingClientRect(), { innerHeight: a, innerWidth: o } = window;
	return (t > 0 && t < a || r > 0 && r < a) && (n > 0 && n < o || i > 0 && i < o);
}
var ki = (e) => (t, n) => {
	let r = new IntersectionObserver((e) => {
		for (let n of e) if (n.isIntersecting) {
			r.disconnect(), t();
			break;
		}
	}, e);
	return n((e) => {
		if (e instanceof Element) {
			if (Oi(e)) return t(), r.disconnect(), !1;
			r.observe(e);
		}
	}), () => r.disconnect();
}, Ai = (e) => (t) => {
	if (e) {
		let n = matchMedia(e);
		if (n.matches) t();
		else return n.addEventListener("change", t, { once: !0 }), () => n.removeEventListener("change", t);
	}
}, ji = (e = []) => (t, n) => {
	y(e) && (e = [e]);
	let r = !1, i = (e) => {
		r || (r = !0, a(), t(), e.target.dispatchEvent(new e.constructor(e.type, e)));
	}, a = () => {
		n((t) => {
			for (let n of e) t.removeEventListener(n, i);
		});
	};
	return n((t) => {
		for (let n of e) t.addEventListener(n, i, { once: !0 });
	}), a;
};
function Mi(e, t) {
	if (mi(e) && e.data === "[") {
		let n = 1, r = e.nextSibling;
		for (; r;) {
			if (r.nodeType === 1) {
				if (t(r) === !1) break;
			} else if (mi(r)) {
				if (r.data === "]") {
					if (--n === 0) break;
				} else r.data === "[" && n++;
			}
			r = r.nextSibling;
		}
	} else t(e);
}
var Ni = (e) => !!e.type.__asyncLoader;
// @__NO_SIDE_EFFECTS__
function Pi(e) {
	v(e) && (e = { loader: e });
	let { loader: t, loadingComponent: n, errorComponent: r, delay: i = 200, hydrate: a, timeout: o, suspensible: s = !0, onError: c } = e, l = null, u, d = 0, f = () => (d++, l = null, p()), p = () => {
		let e;
		return l || (e = l = t().catch((e) => {
			if (e = e instanceof Error ? e : Error(String(e)), c) return new Promise((t, n) => {
				c(e, () => t(f()), () => n(e), d + 1);
			});
			throw e;
		}).then((t) => e !== l && l ? l : (t && (t.__esModule || t[Symbol.toStringTag] === "Module") && (t = t.default), u = t, t)));
	};
	return /* @__PURE__ */ V({
		name: "AsyncComponentWrapper",
		__asyncLoader: p,
		__asyncHydrate(e, t, n) {
			let r = e.isConnected, i = !1;
			(t.bu ||= []).push(() => i = !0);
			let o = () => {
				i || !e.parentNode || r && !e.isConnected || n();
			}, s = a ? () => {
				let n = a(o, (t) => Mi(e, t));
				n && (t.bum ||= []).push(n);
			} : o;
			u ? s() : p().then(() => !t.isUnmounted && s());
		},
		get __asyncResolved() {
			return u;
		},
		setup() {
			let e = ks;
			if (ri(e), u) return () => Fi(u, e);
			let t = (t) => {
				l = null, Hn(t, e, 13, !r);
			};
			if (s && e.suspense || Fs) return p().then((t) => () => Fi(t, e)).catch((e) => (t(e), () => r ? Y(r, { error: e }) : null));
			let a = /* @__PURE__ */ I(!1), c = /* @__PURE__ */ I(), d = /* @__PURE__ */ I(!!i), f, m;
			return Qi(() => {
				f != null && clearTimeout(f), m != null && clearTimeout(m);
			}), i && (m = setTimeout(() => {
				e.isUnmounted || (d.value = !1);
			}, i)), o != null && (f = setTimeout(() => {
				if (!e.isUnmounted && !a.value && !c.value) {
					let e = /* @__PURE__ */ Error(`Async component timed out after ${o}ms.`);
					t(e), c.value = e;
				}
			}, o)), p().then(() => {
				e.isUnmounted || (a.value = !0, e.parent && Ii(e.parent.vnode) && e.parent.update());
			}).catch((n) => {
				if (e.isUnmounted) {
					l = null;
					return;
				}
				t(n), c.value = n;
			}), () => {
				if (a.value && u) return Fi(u, e);
				if (c.value && r) return Y(r, { error: c.value });
				if (n && !d.value) return Fi(n, e);
			};
		}
	});
}
function Fi(e, t) {
	let { ref: n, props: r, children: i, ce: a } = t.vnode, o = Y(e, r, i);
	return o.ref = n, o.ce = a, delete t.vnode.ce, o;
}
var Ii = (e) => e.type.__isKeepAlive, Li = {
	name: "KeepAlive",
	__isKeepAlive: !0,
	props: {
		include: [
			String,
			RegExp,
			Array
		],
		exclude: [
			String,
			RegExp,
			Array
		],
		max: [String, Number]
	},
	setup(e, { slots: t }) {
		let n = Q(), r = n.ctx;
		if (!r.renderer) return () => {
			let e = t.default && t.default();
			return e && e.length === 1 ? e[0] : e;
		};
		let i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = null, s = n.suspense, { renderer: { p: c, m: l, um: u, o: { createElement: d } } } = r, f = d("div");
		r.activate = (e, t, n, r, i) => {
			let a = e.component;
			l(e, t, n, 0, s), c(a.vnode, e, t, n, a, s, r, e.slotScopeIds, i), H(() => {
				a.isDeactivated = !1, a.a && oe(a.a);
				let t = e.props && e.props.onVnodeMounted;
				t && Ts(t, a.parent, e);
			}, s);
		}, r.deactivate = (e) => {
			let t = e.component;
			Uo(t.m), Uo(t.a), l(e, f, null, 1, s), H(() => {
				t.da && oe(t.da);
				let n = e.props && e.props.onVnodeUnmounted;
				n && Ts(n, t.parent, e), t.isDeactivated = !0;
			}, s);
		};
		function p(e) {
			Ui(e), u(e, n, s, !0);
		}
		function m(e) {
			i.forEach((t, n) => {
				let r = qs(Ni(t) ? t.type.__asyncResolved || {} : t.type);
				r && !e(r) && h(n);
			});
		}
		function h(e) {
			let t = i.get(e);
			t && (!o || !ps(t, o)) ? p(t) : o && Ui(o), i.delete(e), a.delete(e);
		}
		B(() => [e.include, e.exclude], ([e, t]) => {
			e && m((t) => Ri(e, t)), t && m((e) => !Ri(t, e));
		}, {
			flush: "post",
			deep: !0
		});
		let g = null, _ = () => {
			g != null && (Go(n.subTree.type) ? H(() => {
				let e = Wi(n.subTree);
				e.component && i.set(g, e);
			}, n.subTree.suspense) : i.set(g, Wi(n.subTree)));
		};
		return Ji(_), Xi(_), Zi(() => {
			i.forEach((e) => {
				let { subTree: t, suspense: r } = n, i = Wi(t);
				if (e.type === i.type && e.key === i.key) {
					Ui(i);
					let e = i.component.da;
					e && H(e, r);
					return;
				}
				p(e);
			});
		}), () => {
			if (g = null, !t.default) return o = null;
			let n = t.default(), r = n[0];
			if (n.length > 1) return o = null, n;
			if (!fs(r) || !(r.shapeFlag & 4) && !(r.shapeFlag & 128)) return o = null, r;
			let s = Wi(r);
			if (s.type === W) return o = null, s;
			let c = s.type, l = qs(Ni(s) ? s.type.__asyncResolved || {} : c), { include: u, exclude: d, max: f } = e;
			if (u && (!l || !Ri(u, l)) || d && l && Ri(d, l)) return s.shapeFlag &= -257, o = s, r;
			let p = s.key == null ? c : s.key, m = i.get(p);
			return s.el && (s = ys(s), r.shapeFlag & 128 && (r.ssContent = s)), g = p, m ? (s.el = m.el, s.component = m.component, s.transition && ei(s, s.transition), s.shapeFlag |= 512, a.delete(p), a.add(p)) : (a.add(p), f && a.size > parseInt(f, 10) && h(a.values().next().value)), s.shapeFlag |= 256, o = s, Go(r.type) ? r : s;
		};
	}
};
function Ri(e, t) {
	return p(e) ? e.some((e) => Ri(e, t)) : y(e) ? e.split(",").includes(t) : _(e) ? (e.lastIndex = 0, e.test(t)) : !1;
}
function zi(e, t) {
	Vi(e, "a", t);
}
function Bi(e, t) {
	Vi(e, "da", t);
}
function Vi(e, t, n = ks) {
	let r = e.__wdc ||= () => {
		let t = n;
		for (; t;) {
			if (t.isDeactivated) return;
			t = t.parent;
		}
		return e();
	};
	if (Gi(t, r, n), n) {
		let e = n.parent;
		for (; e && e.parent;) Ii(e.parent.vnode) && Hi(r, t, n, e), e = e.parent;
	}
}
function Hi(e, t, n, r) {
	let i = Gi(t, e, r, !0);
	Qi(() => {
		u(r[t], i);
	}, n);
}
function Ui(e) {
	e.shapeFlag &= -257, e.shapeFlag &= -513;
}
function Wi(e) {
	return e.shapeFlag & 128 ? e.ssContent : e;
}
function Gi(e, t, n = ks, r = !1) {
	if (n) {
		let i = n[e] || (n[e] = []), a = t.__weh ||= (...r) => {
			tt();
			let i = Ms(n), a = Vn(t, n, e, r);
			return i(), nt(), a;
		};
		return r ? i.unshift(a) : i.push(a), a;
	}
}
var Ki = (e) => (t, n = ks) => {
	(!Fs || e === "sp") && Gi(e, (...e) => t(...e), n);
}, qi = Ki("bm"), Ji = Ki("m"), Yi = Ki("bu"), Xi = Ki("u"), Zi = Ki("bum"), Qi = Ki("um"), $i = Ki("sp"), ea = Ki("rtg"), ta = Ki("rtc");
function na(e, t = ks) {
	Gi("ec", e, t);
}
var ra = "components", ia = "directives";
function aa(e, t) {
	return la(ra, e, !0, t) || e;
}
var oa = /* @__PURE__ */ Symbol.for("v-ndc");
function sa(e) {
	return y(e) ? la(ra, e, !1) || e : e || oa;
}
function ca(e) {
	return la(ia, e);
}
function la(e, t, n = !0, r = !1) {
	let i = lr || ks;
	if (i) {
		let n = i.type;
		if (e === ra) {
			let e = qs(n, !1);
			if (e && (e === t || e === D(t) || e === ae(D(t)))) return n;
		}
		let a = ua(i[e] || n[e], t) || ua(i.appContext[e], t);
		return !a && r ? n : a;
	}
}
function ua(e, t) {
	return e && (e[t] || e[D(t)] || e[ae(D(t))]);
}
function da(e, t, n, r) {
	let i, a = n && n[r], o = p(e);
	if (o || y(e)) {
		let n = o && /* @__PURE__ */ tn(e), r = !1, s = !1;
		n && (r = !/* @__PURE__ */ rn(e), s = /* @__PURE__ */ nn(e), e = gt(e)), i = Array(e.length);
		for (let n = 0, o = e.length; n < o; n++) i[n] = t(r ? s ? cn(sn(e[n])) : sn(e[n]) : e[n], n, void 0, a && a[n]);
	} else if (typeof e == "number") {
		i = Array(e);
		for (let n = 0; n < e; n++) i[n] = t(n + 1, n, void 0, a && a[n]);
	} else if (x(e)) {
		if (e[Symbol.iterator]) i = Array.from(e, (e, n) => t(e, n, void 0, a && a[n]));
		else {
			let n = Object.keys(e);
			i = Array(n.length);
			for (let r = 0, o = n.length; r < o; r++) {
				let o = n[r];
				i[r] = t(e[o], o, r, a && a[r]);
			}
		}
	} else i = [];
	return n && (n[r] = i), i;
}
function fa(e, t) {
	for (let n = 0; n < t.length; n++) {
		let r = t[n];
		if (p(r)) for (let t = 0; t < r.length; t++) e[r[t].name] = r[t].fn;
		else r && (e[r.name] = r.key ? (...e) => {
			let t = r.fn(...e);
			return t && (t.key = r.key), t;
		} : r.fn);
	}
	return e;
}
function pa(e, t, n, r, i, a) {
	if (n ??= {}, lr.ce || lr.parent && Ni(lr.parent) && lr.parent.ce) {
		let e = a != null && n.key == null ? l({}, n, { key: a }) : n, i = Object.keys(e).length > 0;
		return t !== "default" && (e.name = t), G(), q(U, null, [Y("slot", e, r && r())], i ? -2 : 64);
	}
	let o = e[t];
	o && o._c && (o._d = !1);
	let s = os.length;
	G();
	let c;
	try {
		let i = o && ma(o(n)), s = n.key || a || i && i.key;
		c = q(U, { key: (s && !b(s) ? s : `_${t}`) + (!i && r ? "_fb" : "") }, i || (r ? r() : []), i && e._ === 1 ? 64 : -2);
	} catch (e) {
		for (let e = os.length; e > s; e--) cs();
		throw e;
	} finally {
		o && o._c && (o._d = !0);
	}
	return !i && c.scopeId && (c.slotScopeIds = [c.scopeId + "-s"]), c;
}
function ma(e) {
	return e.some((e) => !fs(e) || !(e.type === W || e.type === U && !ma(e.children))) ? e : null;
}
function ha(e, t) {
	let n = {};
	for (let r in e) n[t && /[A-Z]/.test(r) ? `on:${r}` : k(r)] = e[r];
	return n;
}
var ga = (e) => e ? Ps(e) ? Ks(e) : ga(e.parent) : null, _a = /* @__PURE__ */ l(/* @__PURE__ */ Object.create(null), {
	$: (e) => e,
	$el: (e) => e.vnode.el,
	$data: (e) => e.data,
	$props: (e) => e.props,
	$attrs: (e) => e.attrs,
	$slots: (e) => e.slots,
	$refs: (e) => e.refs,
	$parent: (e) => ga(e.parent),
	$root: (e) => ga(e.root),
	$host: (e) => e.ce,
	$emit: (e) => e.emit,
	$options: (e) => Va(e),
	$forceUpdate: (e) => e.f ||= () => {
		$n(e.update);
	},
	$nextTick: (e) => e.n ||= Zn.bind(e.proxy),
	$watch: (e) => Tr.bind(e)
}), va = (e, t) => e !== r && !e.__isScriptSetup && f(e, t), ya = {
	get({ _: e }, t) {
		if (t === "__v_skip") return !0;
		let { ctx: n, setupState: i, data: a, props: o, accessCache: s, type: c, appContext: l } = e;
		if (t[0] !== "$") {
			let e = s[t];
			if (e !== void 0) switch (e) {
				case 1: return i[t];
				case 2: return a[t];
				case 4: return n[t];
				case 3: return o[t];
			}
			else if (va(i, t)) return s[t] = 1, i[t];
			else if (a !== r && f(a, t)) return s[t] = 2, a[t];
			else if (f(o, t)) return s[t] = 3, o[t];
			else if (n !== r && f(n, t)) return s[t] = 4, n[t];
			else Ia && (s[t] = 0);
		}
		let u = _a[t], d, p;
		if (u) return t === "$attrs" && ft(e.attrs, "get", ""), u(e);
		if ((d = c.__cssModules) && (d = d[t])) return d;
		if (n !== r && f(n, t)) return s[t] = 4, n[t];
		if (p = l.config.globalProperties, f(p, t)) return p[t];
	},
	set({ _: e }, t, n) {
		let { data: i, setupState: a, ctx: o } = e;
		return va(a, t) ? (a[t] = n, !0) : i !== r && f(i, t) ? (i[t] = n, !0) : f(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (o[t] = n, !0);
	},
	has({ _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: a, props: o, type: s } }, c) {
		let l;
		return !!(n[c] || e !== r && c[0] !== "$" && f(e, c) || va(t, c) || f(o, c) || f(i, c) || f(_a, c) || f(a.config.globalProperties, c) || (l = s.__cssModules) && l[c]);
	},
	defineProperty(e, t, n) {
		return n.get == null ? f(n, "value") && this.set(e, t, n.value, null) : e._.accessCache[t] = 0, Reflect.defineProperty(e, t, n);
	}
}, ba = /* @__PURE__ */ l({}, ya, {
	get(e, t) {
		if (t !== Symbol.unscopables) return ya.get(e, t, e);
	},
	has(e, t) {
		return t[0] !== "_" && !fe(t);
	}
});
function xa() {
	return null;
}
function Sa() {
	return null;
}
function Ca(e) {}
function wa(e) {}
function Ta() {
	return null;
}
function Ea() {}
function Da(e, t) {
	return null;
}
function Oa() {
	return Aa("useSlots").slots;
}
function ka() {
	return Aa("useAttrs").attrs;
}
function Aa(e) {
	let t = Q();
	return t.setupContext ||= Gs(t);
}
function ja(e) {
	return p(e) ? e.reduce((e, t) => (e[t] = null, e), {}) : e;
}
function Ma(e, t) {
	let n = ja(e);
	for (let e in t) {
		if (e.startsWith("__skip")) continue;
		let r = n[e];
		r ? p(r) || v(r) ? r = n[e] = {
			type: r,
			default: t[e]
		} : r.default = t[e] : r === null && (r = n[e] = { default: t[e] }), r && t[`__skip_${e}`] && (r.skipFactory = !0);
	}
	return n;
}
function Na(e, t) {
	return !e || !t ? e || t : p(e) && p(t) ? e.concat(t) : l({}, ja(e), ja(t));
}
function Pa(e, t) {
	let n = {};
	for (let r in e) t.includes(r) || Object.defineProperty(n, r, {
		enumerable: !0,
		get: () => e[r]
	});
	return n;
}
function Fa(e) {
	let t = Q(), n = Fs, r = e();
	Ns(), n && js(!1);
	let i = () => {
		Ms(t), n && js(!0);
	}, a = () => {
		Q() !== t && t.scope.off(), Ns(), n && js(!1);
	};
	return S(r) && (r = r.catch((e) => {
		throw i(), Promise.resolve().then(() => Promise.resolve().then(a)), e;
	})), [r, () => {
		i(), Promise.resolve().then(a);
	}];
}
var Ia = !0;
function La(e) {
	let t = Va(e), n = e.proxy, r = e.ctx;
	Ia = !1, t.beforeCreate && za(t.beforeCreate, e, "bc");
	let { data: i, computed: o, methods: s, watch: c, provide: l, inject: u, created: d, beforeMount: f, mounted: m, beforeUpdate: h, updated: g, activated: _, deactivated: y, beforeDestroy: b, beforeUnmount: S, destroyed: C, unmounted: w, render: ee, renderTracked: T, renderTriggered: E, errorCaptured: te, serverPrefetch: ne, expose: re, inheritAttrs: D, components: ie, directives: O, filters: ae } = t;
	if (u && Ra(u, r, null), s) for (let e in s) {
		let t = s[e];
		v(t) && (r[e] = t.bind(n));
	}
	if (i) {
		let t = i.call(n, n);
		x(t) && (e.data = /* @__PURE__ */ Xt(t));
	}
	if (Ia = !0, o) for (let e in o) {
		let t = o[e], i = $({
			get: v(t) ? t.bind(n, n) : v(t.get) ? t.get.bind(n, n) : a,
			set: !v(t) && v(t.set) ? t.set.bind(n) : a
		});
		Object.defineProperty(r, e, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		});
	}
	if (c) for (let e in c) Ba(c[e], r, n, e);
	if (l) {
		let e = v(l) ? l.call(n) : l;
		Reflect.ownKeys(e).forEach((t) => {
			gr(t, e[t]);
		});
	}
	d && za(d, e, "c");
	function k(e, t) {
		p(t) ? t.forEach((t) => e(t.bind(n))) : t && e(t.bind(n));
	}
	if (k(qi, f), k(Ji, m), k(Yi, h), k(Xi, g), k(zi, _), k(Bi, y), k(na, te), k(ta, T), k(ea, E), k(Zi, S), k(Qi, w), k($i, ne), p(re)) {
		if (re.length) {
			let t = e.exposed ||= {};
			re.forEach((e) => {
				Object.defineProperty(t, e, {
					get: () => n[e],
					set: (t) => n[e] = t,
					enumerable: !0
				});
			});
		} else e.exposed ||= {};
	}
	ee && e.render === a && (e.render = ee), D != null && (e.inheritAttrs = D), ie && (e.components = ie), O && (e.directives = O), ne && ri(e);
}
function Ra(e, t, n = a) {
	p(e) && (e = Ka(e));
	for (let n in e) {
		let r = e[n], i;
		i = x(r) ? "default" in r ? _r(r.from || n, r.default, !0) : _r(r.from || n) : _r(r), /* @__PURE__ */ F(i) ? Object.defineProperty(t, n, {
			enumerable: !0,
			configurable: !0,
			get: () => i.value,
			set: (e) => i.value = e
		}) : t[n] = i;
	}
}
function za(e, t, n) {
	Vn(p(e) ? e.map((e) => e.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function Ba(e, t, n, r) {
	let i = r.includes(".") ? Er(n, r) : () => n[r];
	if (y(e)) {
		let n = t[e];
		v(n) && B(i, n);
	} else if (v(e)) B(i, e.bind(n));
	else if (x(e)) {
		if (p(e)) e.forEach((e) => Ba(e, t, n, r));
		else {
			let r = v(e.handler) ? e.handler.bind(n) : t[e.handler];
			v(r) && B(i, r, e);
		}
	}
}
function Va(e) {
	let t = e.type, { mixins: n, extends: r } = t, { mixins: i, optionsCache: a, config: { optionMergeStrategies: o } } = e.appContext, s = a.get(t), c;
	return s ? c = s : !i.length && !n && !r ? c = t : (c = {}, i.length && i.forEach((e) => Ha(c, e, o, !0)), Ha(c, t, o)), x(t) && a.set(t, c), c;
}
function Ha(e, t, n, r = !1) {
	let { mixins: i, extends: a } = t;
	a && Ha(e, a, n, !0), i && i.forEach((t) => Ha(e, t, n, !0));
	for (let i in t) if (!(r && i === "expose")) {
		let r = Ua[i] || n && n[i];
		e[i] = r ? r(e[i], t[i]) : t[i];
	}
	return e;
}
var Ua = {
	data: Wa,
	props: Ya,
	emits: Ya,
	methods: Ja,
	computed: Ja,
	beforeCreate: qa,
	created: qa,
	beforeMount: qa,
	mounted: qa,
	beforeUpdate: qa,
	updated: qa,
	beforeDestroy: qa,
	beforeUnmount: qa,
	destroyed: qa,
	unmounted: qa,
	activated: qa,
	deactivated: qa,
	errorCaptured: qa,
	serverPrefetch: qa,
	components: Ja,
	directives: Ja,
	watch: Xa,
	provide: Wa,
	inject: Ga
};
function Wa(e, t) {
	return t ? e ? function() {
		return l(v(e) ? e.call(this, this) : e, v(t) ? t.call(this, this) : t);
	} : t : e;
}
function Ga(e, t) {
	return Ja(Ka(e), Ka(t));
}
function Ka(e) {
	if (p(e)) {
		let t = {};
		for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
		return t;
	}
	return e;
}
function qa(e, t) {
	return e ? [...new Set([].concat(e, t))] : t;
}
function Ja(e, t) {
	return e ? l(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function Ya(e, t) {
	return e ? p(e) && p(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : l(/* @__PURE__ */ Object.create(null), ja(e), ja(t ?? {})) : t;
}
function Xa(e, t) {
	if (!e) return t;
	if (!t) return e;
	let n = l(/* @__PURE__ */ Object.create(null), e);
	for (let r in t) n[r] = qa(e[r], t[r]);
	return n;
}
function Za() {
	return {
		app: null,
		config: {
			isNativeTag: o,
			performance: !1,
			globalProperties: {},
			optionMergeStrategies: {},
			errorHandler: void 0,
			warnHandler: void 0,
			compilerOptions: {}
		},
		mixins: [],
		components: {},
		directives: {},
		provides: /* @__PURE__ */ Object.create(null),
		optionsCache: /* @__PURE__ */ new WeakMap(),
		propsCache: /* @__PURE__ */ new WeakMap(),
		emitsCache: /* @__PURE__ */ new WeakMap()
	};
}
var Qa = 0;
function $a(e, t) {
	return function(n, r = null) {
		v(n) || (n = l({}, n)), r != null && !x(r) && (r = null);
		let i = Za(), a = /* @__PURE__ */ new WeakSet(), o = [], s = !1, c = i.app = {
			_uid: Qa++,
			_component: n,
			_props: r,
			_container: null,
			_context: i,
			_instance: null,
			version: $s,
			get config() {
				return i.config;
			},
			set config(e) {},
			use(e, ...t) {
				return a.has(e) || (e && v(e.install) ? (a.add(e), e.install(c, ...t)) : v(e) && (a.add(e), e(c, ...t))), c;
			},
			mixin(e) {
				return i.mixins.includes(e) || i.mixins.push(e), c;
			},
			component(e, t) {
				return t ? (i.components[e] = t, c) : i.components[e];
			},
			directive(e, t) {
				return t ? (i.directives[e] = t, c) : i.directives[e];
			},
			mount(a, o, l) {
				if (!s) {
					let u = c._ceVNode || Y(n, r);
					return u.appContext = i, l === !0 ? l = "svg" : l === !1 && (l = void 0), o && t ? t(u, a) : e(u, a, l), s = !0, c._container = a, a.__vue_app__ = c, Ks(u.component);
				}
			},
			onUnmount(e) {
				o.push(e);
			},
			unmount() {
				s && (Vn(o, c._instance, 16), e(null, c._container), delete c._container.__vue_app__);
			},
			provide(e, t) {
				return i.provides[e] = t, c;
			},
			runWithContext(e) {
				let t = eo;
				eo = c;
				try {
					return e();
				} finally {
					eo = t;
				}
			}
		};
		return c;
	};
}
var eo = null;
function to(e, t, n = r) {
	let i = Q(), a = D(t), o = O(t), s = no(e, a), c = _n((s, c) => {
		let l, u = r, d;
		return Cr(() => {
			let t = e[a];
			A(l, t) && (l = t, c());
		}), {
			get() {
				return s(), n.get ? n.get(l) : l;
			},
			set(e) {
				let s = n.set ? n.set(e) : e;
				if (!A(s, l) && !(u !== r && A(e, u))) return;
				let f = i.vnode.props, p = !!(f && (t in f || a in f || o in f) && (`onUpdate:${t}` in f || `onUpdate:${a}` in f || `onUpdate:${o}` in f));
				p || (l = e, c()), i.emit(`update:${t}`, s), A(e, u) && (A(e, s) && !A(s, d) || p && u !== r && !A(s, l)) && c(), u = e, d = s;
			}
		};
	});
	return c[Symbol.iterator] = () => {
		let e = 0;
		return { next() {
			return e < 2 ? {
				value: e++ ? s || r : c,
				done: !1
			} : { done: !0 };
		} };
	}, c;
}
var no = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${D(t)}Modifiers`] || e[`${O(t)}Modifiers`];
function ro(e, t, ...n) {
	if (e.isUnmounted) return;
	let i = e.vnode.props || r, a = n, o = t.startsWith("update:"), s = o && no(i, t.slice(7));
	s && (s.trim && (a = n.map((e) => y(e) ? e.trim() : e)), s.number && (a = a.map(ce)));
	let c, l = i[c = k(t)] || i[c = k(D(t))];
	!l && o && (l = i[c = k(O(t))]), l && Vn(l, e, 6, a);
	let u = i[c + "Once"];
	if (u) {
		if (!e.emitted) e.emitted = {};
		else if (e.emitted[c]) return;
		e.emitted[c] = !0, Vn(u, e, 6, a);
	}
}
var io = /* @__PURE__ */ new WeakMap();
function ao(e, t, n = !1) {
	let r = n ? io : t.emitsCache, i = r.get(e);
	if (i !== void 0) return i;
	let a = e.emits, o = {}, s = !1;
	if (!v(e)) {
		let r = (e) => {
			let n = ao(e, t, !0);
			n && (s = !0, l(o, n));
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	return !a && !s ? (x(e) && r.set(e, null), null) : (p(a) ? a.forEach((e) => o[e] = null) : l(o, a), x(e) && r.set(e, o), o);
}
function oo(e, t) {
	return !e || !s(t) ? !1 : (t = t.slice(2), t = t === "Once" ? t : t.replace(/Once$/, ""), f(e, t[0].toLowerCase() + t.slice(1)) || f(e, O(t)) || f(e, t));
}
function so(e) {
	let { type: t, vnode: n, proxy: r, withProxy: i, propsOptions: [a], slots: o, attrs: s, emit: l, render: u, renderCache: d, props: f, data: p, setupState: m, ctx: h, inheritAttrs: g } = e, _ = dr(e), v, y;
	try {
		if (n.shapeFlag & 4) {
			let e = i || r, t = e;
			v = xs(u.call(t, e, d, f, m, p, h)), y = s;
		} else {
			let e = t;
			v = xs(e.length > 1 ? e(f, {
				attrs: s,
				slots: o,
				emit: l
			}) : e(f, null)), y = t.props ? s : lo(s);
		}
	} catch (t) {
		os.length = 0, Hn(t, e, 1), v = Y(W);
	}
	let b = v;
	if (y && g !== !1) {
		let e = Object.keys(y), { shapeFlag: t } = b;
		e.length && t & 7 && (a && e.some(c) && (y = uo(y, a)), b = ys(b, y, !1, !0));
	}
	return n.dirs && (b = ys(b, null, !1, !0), b.dirs = b.dirs ? b.dirs.concat(n.dirs) : n.dirs), n.transition && ei(kr(b.type) && $r(b) || b, n.transition), v = b, dr(_), v;
}
function co(e, t = !0) {
	let n;
	for (let t = 0; t < e.length; t++) {
		let r = e[t];
		if (fs(r)) {
			if (r.type !== W || r.children === "v-if") {
				if (n) return;
				n = r;
			}
		} else return;
	}
	return n;
}
var lo = (e) => {
	let t;
	for (let n in e) (n === "class" || n === "style" || s(n)) && ((t ||= {})[n] = e[n]);
	return t;
}, uo = (e, t) => {
	let n = {};
	for (let r in e) (!c(r) || !(r.slice(9) in t)) && (n[r] = e[r]);
	return n;
};
function fo(e, t, n) {
	let { props: r, children: i, component: a } = e, { props: o, children: s, patchFlag: c } = t, l = a.emitsOptions;
	if (t.dirs || t.transition) return !0;
	if (n && c >= 0) {
		if (c & 1024) return !0;
		if (c & 16) return r ? po(r, o, l) : !!o;
		if (c & 8) {
			let e = t.dynamicProps;
			for (let t = 0; t < e.length; t++) {
				let n = e[t];
				if (mo(o, r, n) && !oo(l, n)) return !0;
			}
		}
	} else return (i || s) && (!s || !s.$stable) ? !0 : r === o ? !1 : r ? !o || po(r, o, l) : !!o;
	return !1;
}
function po(e, t, n) {
	let r = Object.keys(t);
	if (r.length !== Object.keys(e).length) return !0;
	for (let i = 0; i < r.length; i++) {
		let a = r[i];
		if (mo(t, e, a) && !oo(n, a)) return !0;
	}
	return !1;
}
function mo(e, t, n) {
	let r = e[n], i = t[n];
	return n === "style" && x(r) && x(i) ? !De(r, i) : r !== i;
}
function ho({ vnode: e, parent: t, suspense: n }, r) {
	for (; t;) {
		let n = t.subTree;
		if (n.suspense && n.suspense.activeBranch === e && (n.suspense.vnode.el = n.el = r, e = n), n === e) (e = t.vnode).el = r, t = t.parent;
		else break;
	}
	n && n.activeBranch === e && (n.vnode.el = r);
}
var go = {}, _o = () => Object.create(go), vo = (e) => Object.getPrototypeOf(e) === go;
function yo(e, t, n, r = !1) {
	let i = {}, a = _o();
	e.propsDefaults = /* @__PURE__ */ Object.create(null), xo(e, t, i, a);
	for (let t in e.propsOptions[0]) t in i || (i[t] = void 0);
	e.props = n ? r ? i : /* @__PURE__ */ Zt(i) : e.type.props ? i : a, e.attrs = a;
}
function bo(e, t, n, r) {
	let { props: i, attrs: a, vnode: { patchFlag: o } } = e, s = /* @__PURE__ */ P(i), [c] = e.propsOptions, l = !1;
	if ((r || o > 0) && !(o & 16)) {
		if (o & 8) {
			let n = e.vnode.dynamicProps;
			for (let r = 0; r < n.length; r++) {
				let o = n[r];
				if (oo(e.emitsOptions, o)) continue;
				let u = t[o];
				if (c) {
					if (f(a, o)) u !== a[o] && (a[o] = u, l = !0);
					else {
						let t = D(o);
						i[t] = So(c, s, t, u, e, !1);
					}
				} else u !== a[o] && (a[o] = u, l = !0);
			}
		}
	} else {
		xo(e, t, i, a) && (l = !0);
		let r;
		for (let a in s) (!t || !f(t, a) && ((r = O(a)) === a || !f(t, r))) && (c ? n && (n[a] !== void 0 || n[r] !== void 0) && (i[a] = So(c, s, a, void 0, e, !0)) : delete i[a]);
		if (a !== s) for (let e in a) (!t || !f(t, e)) && (delete a[e], l = !0);
	}
	l && pt(e.attrs, "set", "");
}
function xo(e, t, n, i) {
	let [a, o] = e.propsOptions, s = !1, c;
	if (t) for (let r in t) {
		if (te(r)) continue;
		let l = t[r], u;
		a && f(a, u = D(r)) ? !o || !o.includes(u) ? n[u] = l : (c ||= {})[u] = l : oo(e.emitsOptions, r) || (!(r in i) || l !== i[r]) && (i[r] = l, s = !0);
	}
	if (o) {
		let t = /* @__PURE__ */ P(n), i = c || r;
		for (let r = 0; r < o.length; r++) {
			let s = o[r];
			n[s] = So(a, t, s, i[s], e, !f(i, s));
		}
	}
	return s;
}
function So(e, t, n, r, i, a) {
	let o = e[n];
	if (o != null) {
		let e = f(o, "default");
		if (e && r === void 0) {
			let e = o.default;
			if (o.type !== Function && !o.skipFactory && v(e)) {
				let { propsDefaults: a } = i;
				if (n in a) r = a[n];
				else {
					let o = Ms(i);
					r = a[n] = e.call(null, t), o();
				}
			} else r = e;
			i.ce && i.ce._setProp(n, r);
		}
		o[0] && (a && !e ? r = !1 : o[1] && (r === "" || r === O(n)) && (r = !0));
	}
	return r;
}
var Co = /* @__PURE__ */ new WeakMap();
function wo(e, t, n = !1) {
	let a = n ? Co : t.propsCache, o = a.get(e);
	if (o) return o;
	let s = e.props, c = {}, u = [], d = !1;
	if (!v(e)) {
		let r = (e) => {
			d = !0;
			let [n, r] = wo(e, t, !0);
			l(c, n), r && u.push(...r);
		};
		!n && t.mixins.length && t.mixins.forEach(r), e.extends && r(e.extends), e.mixins && e.mixins.forEach(r);
	}
	if (!s && !d) return x(e) && a.set(e, i), i;
	if (p(s)) for (let e = 0; e < s.length; e++) {
		let t = D(s[e]);
		To(t) && (c[t] = r);
	}
	else if (s) for (let e in s) {
		let t = D(e);
		if (To(t)) {
			let n = s[e], r = c[t] = p(n) || v(n) ? { type: n } : l({}, n), i = r.type, a = !1, o = !0;
			if (p(i)) for (let e = 0; e < i.length; ++e) {
				let t = i[e], n = v(t) && t.name;
				if (n === "Boolean") {
					a = !0;
					break;
				}
				n === "String" && (o = !1);
			}
			else a = v(i) && i.name === "Boolean";
			r[0] = a, r[1] = o, (a || f(r, "default")) && u.push(t);
		}
	}
	let m = [c, u];
	return x(e) && a.set(e, m), m;
}
function To(e) {
	return e[0] !== "$" && !te(e);
}
var Eo = (e) => e === "_" || e === "_ctx" || e === "$stable", Do = (e) => p(e) ? e.map(xs) : [xs(e)], Oo = (e, t, n) => {
	if (t._n) return t;
	let r = R((...e) => Do(t(...e)), n);
	return r._c = !1, r;
}, ko = (e, t, n) => {
	let r = e._ctx;
	for (let n in e) {
		if (Eo(n)) continue;
		let i = e[n];
		if (v(i)) t[n] = Oo(n, i, r);
		else if (i != null) {
			let e = Do(i);
			t[n] = () => e;
		}
	}
}, Ao = (e, t) => {
	let n = Do(t);
	e.slots.default = () => n;
}, jo = (e, t, n) => {
	for (let r in t) (n || !Eo(r)) && (e[r] = t[r]);
}, Mo = (e, t, n) => {
	let r = e.slots = _o();
	if (e.vnode.shapeFlag & 32) {
		let e = t._;
		e ? (jo(r, t, n), n && se(r, "_", e, !0)) : ko(t, r);
	} else t && Ao(e, t);
}, No = (e, t, n) => {
	let { vnode: i, slots: a } = e, o = !0, s = r;
	if (i.shapeFlag & 32) {
		let e = t._;
		e ? n && e === 1 ? o = !1 : jo(a, t, n) : (o = !t.$stable, ko(t, a)), s = t;
	} else t && (Ao(e, t), s = { default: 1 });
	if (o) for (let e in a) !Eo(e) && s[e] == null && delete a[e];
}, H = ts;
function Po(e) {
	return Io(e);
}
function Fo(e) {
	return Io(e, hi);
}
function Io(e, t) {
	let n = de();
	n.__VUE__ = !0;
	let { insert: o, remove: s, patchProp: c, createElement: l, createText: u, createComment: d, setText: f, setElementText: p, parentNode: m, nextSibling: h, setScopeId: g = a, insertStaticContent: _ } = e, v = (e, t, n, r = null, a = null, o = null, s = void 0, c = null, l = !!t.dynamicChildren) => {
		if (e === t) return;
		e && !ps(e, t) && (r = ve(e), pe(e, a, o, !0), e = null), t.patchFlag === -2 && (l = !1, t.dynamicChildren = null), t.dynamicChildren && e && e.dynamicChildren && e.dynamicChildren.hasOnce && (t.dynamicChildren === i && (t.dynamicChildren = []), t.dynamicChildren.hasOnce = !0);
		let { type: u, ref: d, shapeFlag: f } = t;
		switch (u) {
			case is:
				y(e, t, n, r);
				break;
			case W:
				b(e, t, n, r);
				break;
			case as:
				e ?? x(t, n, r, s);
				break;
			case U:
				ie(e, t, n, r, a, o, s, c, l);
				break;
			default: f & 1 ? w(e, t, n, r, a, o, s, c, l) : f & 6 ? O(e, t, n, r, a, o, s, c, l) : (f & 64 || f & 128) && u.process(e, t, n, r, a, o, s, c, l, xe);
		}
		d != null && a ? si(d, e && e.ref, o, t || e, !t) : d == null && e && e.ref != null && si(e.ref, null, o, e, !0);
	}, y = (e, t, n, r) => {
		if (e == null) o(t.el = u(t.children), n, r);
		else {
			let n = t.el = e.el;
			t.children !== e.children && f(n, t.children);
		}
	}, b = (e, t, n, r) => {
		e == null ? o(t.el = d(t.children || ""), n, r) : t.el = e.el;
	}, x = (e, t, n, r) => {
		[e.el, e.anchor] = _(e.children, t, n, r, e.el, e.anchor);
	}, S = ({ el: e, anchor: t }, n, r) => {
		let i;
		for (; e && e !== t;) i = h(e), o(e, n, r), e = i;
		o(t, n, r);
	}, C = ({ el: e, anchor: t }) => {
		let n;
		for (; e && e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, w = (e, t, n, r, i, a, o, s, c) => {
		if (t.type === "svg" ? o = "svg" : t.type === "math" && (o = "mathml"), e == null) ee(t, n, r, i, a, o, s, c);
		else {
			let n = e.el && e.el._isVueCE ? e.el : null;
			try {
				n && n._beginPatch(), ne(e, t, i, a, o, s, c);
			} finally {
				n && n._endPatch();
			}
		}
	}, ee = (e, t, n, r, i, a, s, u) => {
		let d, f, { props: m, shapeFlag: h, transition: g, dirs: _ } = e;
		if (d = e.el = l(e.type, a, m && m.is, m), h & 8 ? p(d, e.children) : h & 16 && E(e.children, d, null, r, i, Lo(e, a), s, u), _ && hr(e, null, r, "created"), T(d, e, e.scopeId, s, r), m) {
			for (let e in m) e !== "value" && !te(e) && c(d, e, null, m[e], a, r);
			"value" in m && c(d, "value", null, m.value, a), (f = m.onVnodeBeforeMount) && Ts(f, r, e);
		}
		_ && hr(e, null, r, "beforeMount");
		let v = zo(i, g);
		v && g.beforeEnter(d), o(d, t, n), ((f = m && m.onVnodeMounted) || v || _) && H(() => {
			try {
				f && Ts(f, r, e), v && g.enter(d), _ && hr(e, null, r, "mounted");
			} finally {}
		}, i);
	}, T = (e, t, n, r, i) => {
		if (n && g(e, n), r) for (let t = 0; t < r.length; t++) g(e, r[t]);
		if (i) {
			let n = i.subTree;
			if (t === n || Go(n.type) && (n.ssContent === t || n.ssFallback === t)) {
				let t = i.vnode;
				T(e, t, t.scopeId, t.slotScopeIds, i.parent);
			}
		}
	}, E = (e, t, n, r, i, a, o, s, c = 0) => {
		for (let l = c; l < e.length; l++) {
			let c = e[l] = s ? Ss(e[l]) : xs(e[l]);
			v(null, c, t, n, r, i, a, o, s);
		}
	}, ne = (e, t, n, i, a, o, s) => {
		let l = t.el = e.el, { patchFlag: u, dynamicChildren: d, dirs: f } = t;
		u |= e.patchFlag & 16;
		let m = e.props || r, h = t.props || r, g;
		if (n && Ro(n, !1), (g = h.onVnodeBeforeUpdate) && Ts(g, n, t, e), f && hr(t, e, n, "beforeUpdate"), n && Ro(n, !0), d && (!e.dynamicChildren || e.dynamicChildren.length !== d.length) && (u = 0, s = !1, d = null), (m.innerHTML && h.innerHTML == null || m.textContent && h.textContent == null) && p(l, ""), d ? re(e.dynamicChildren, d, l, n, i, Lo(t, a), o) : s || ce(e, t, l, null, n, i, Lo(t, a), o, !1), u > 0) {
			if (u & 16) D(l, m, h, n, a);
			else if (u & 2 && m.class !== h.class && c(l, "class", null, h.class, a), u & 4 && c(l, "style", m.style, h.style, a), u & 8) {
				let e = t.dynamicProps;
				for (let t = 0; t < e.length; t++) {
					let r = e[t], i = m[r], o = h[r];
					(o !== i || r === "value") && c(l, r, i, o, a, n);
				}
			}
			u & 1 && e.children !== t.children && p(l, t.children);
		} else !s && d == null && D(l, m, h, n, a);
		((g = h.onVnodeUpdated) || f) && H(() => {
			g && Ts(g, n, t, e), f && hr(t, e, n, "updated");
		}, i);
	}, re = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < t.length; s++) {
			let c = e[s], l = t[s], u = c.el && (c.type === U || !ps(c, l) || c.shapeFlag & 198) ? m(c.el) : n;
			v(c, l, u, null, r, i, a, o, !0);
		}
	}, D = (e, t, n, i, a) => {
		if (t !== n) {
			if (t !== r) for (let r in t) !te(r) && !(r in n) && c(e, r, t[r], null, a, i);
			for (let r in n) {
				if (te(r)) continue;
				let o = n[r], s = t[r];
				o !== s && r !== "value" && c(e, r, s, o, a, i);
			}
			"value" in n && c(e, "value", t.value, n.value, a);
		}
	}, ie = (e, t, n, r, i, a, s, c, l) => {
		let d = t.el = e ? e.el : u(""), f = t.anchor = e ? e.anchor : u(""), { patchFlag: p, dynamicChildren: m, slotScopeIds: h } = t;
		h && (c = c ? c.concat(h) : h), e == null ? (o(d, n, r), o(f, n, r), E(t.children || [], n, f, i, a, s, c, l)) : p > 0 && p & 64 && m && e.dynamicChildren && e.dynamicChildren.length === m.length ? (re(e.dynamicChildren, m, n, i, a, s, c), (t.key != null || i && t === i.subTree) && Bo(e, t, !0)) : ce(e, t, n, f, i, a, s, c, l);
	}, O = (e, t, n, r, i, a, o, s, c) => {
		t.slotScopeIds = s, e == null ? t.shapeFlag & 512 ? i.ctx.activate(t, n, r, o, c) : ae(t, n, r, i, a, o, c) : k(e, t, c);
	}, ae = (e, t, n, r, i, a, o) => {
		let s = e.component = Os(e, r, i);
		if (Ii(e) && (s.ctx.renderer = xe), Is(s, !1, o), s.asyncDep) {
			if (i && i.registerDep(s, A, o), !e.el) {
				let r = s.subTree = Y(W);
				b(null, r, t, n), e.placeholder = r.el;
			}
		} else A(s, e, t, n, i, a, o);
	}, k = (e, t, n) => {
		let r = t.component = e.component;
		if (fo(e, t, n)) {
			if (r.asyncDep && !r.asyncResolved) {
				t.el = e.el, se(r, t, n);
				return;
			}
			r.next = t, r.update();
		} else t.el = e.el, r.vnode = t;
	}, A = (e, t, n, r, i, a, o) => {
		let s = () => {
			if (e.isMounted) {
				let { next: t, bu: n, u: r, parent: s, vnode: c } = e;
				{
					let n = Ho(e);
					if (n) {
						t && (t.el = c.el, se(e, t, o)), n.asyncDep.then(() => {
							H(() => {
								e.isUnmounted || l();
							}, i);
						});
						return;
					}
				}
				let u = t, d;
				Ro(e, !1), t ? (t.el = c.el, se(e, t, o)) : t = c, n && oe(n), (d = t.props && t.props.onVnodeBeforeUpdate) && Ts(d, s, t, c), Ro(e, !0);
				let f = so(e), p = e.subTree;
				e.subTree = f, v(p, f, m(p.el), ve(p), e, i, a), t.el = f.el, u === null && ho(e, f.el), r && H(r, i), (d = t.props && t.props.onVnodeUpdated) && H(() => Ts(d, s, t, c), i);
			} else {
				let o, { el: s, props: c } = t, { bm: l, m: u, parent: d, root: f, type: p } = e, m = Ni(t);
				if (Ro(e, !1), l && oe(l), !m && (o = c && c.onVnodeBeforeMount) && Ts(o, d, t), Ro(e, !0), s && Ce) {
					let t = () => {
						e.subTree = so(e), Ce(s, e.subTree, e, i, null);
					};
					m && p.__asyncHydrate ? p.__asyncHydrate(s, e, t) : t();
				} else {
					f.ce && f.ce._hasShadowRoot() && f.ce._injectChildStyle(p, e.parent ? e.parent.type : void 0);
					let o = e.subTree = so(e);
					v(null, o, n, r, e, i, a), t.el = o.el;
				}
				if (u && H(u, i), !m && (o = c && c.onVnodeMounted)) {
					let e = t;
					H(() => Ts(o, d, e), i);
				}
				(t.shapeFlag & 256 || d && Ni(d.vnode) && d.vnode.shapeFlag & 256) && e.a && H(e.a, i), e.isMounted = !0, t = n = r = null;
			}
		};
		e.scope.on();
		let c = e.effect = new Re(s);
		e.scope.off();
		let l = e.update = c.run.bind(c), u = e.job = c.runIfDirty.bind(c);
		u.i = e, u.id = e.uid, c.scheduler = () => $n(u), Ro(e, !0), l();
	}, se = (e, t, n) => {
		t.component = e;
		let r = e.vnode.props;
		e.vnode = t, e.next = null, bo(e, t.props, r, n), No(e, t.children, n), tt(), nr(e), nt();
	}, ce = (e, t, n, r, i, a, o, s, c = !1) => {
		let l = e && e.children, u = e ? e.shapeFlag : 0, d = t.children, { patchFlag: f, shapeFlag: m } = t;
		if (f > 0) {
			if (f & 128) {
				ue(l, d, n, r, i, a, o, s, c);
				return;
			}
			if (f & 256) {
				le(l, d, n, r, i, a, o, s, c);
				return;
			}
		}
		m & 8 ? (u & 16 && _e(l, i, a), d !== l && p(n, d)) : u & 16 ? m & 16 ? ue(l, d, n, r, i, a, o, s, c) : _e(l, i, a, !0) : (u & 8 && p(n, ""), m & 16 && E(d, n, r, i, a, o, s, c));
	}, le = (e, t, n, r, a, o, s, c, l) => {
		e ||= i, t ||= i;
		let u = e.length, d = t.length, f = Math.min(u, d), p = 0;
		for (; p < f; p++) {
			let r = t[p] = l ? Ss(t[p]) : xs(t[p]);
			v(e[p], r, n, null, a, o, s, c, l);
		}
		u > d ? _e(e, a, o, !0, !1, f) : E(t, n, r, a, o, s, c, l, f);
	}, ue = (e, t, n, r, a, o, s, c, l) => {
		let u = 0, d = t.length, f = e.length - 1, p = d - 1;
		for (; u <= f && u <= p;) {
			let r = e[u], i = t[u] = l ? Ss(t[u]) : xs(t[u]);
			if (ps(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			u++;
		}
		for (; u <= f && u <= p;) {
			let r = e[f], i = t[p] = l ? Ss(t[p]) : xs(t[p]);
			if (ps(r, i)) v(r, i, n, null, a, o, s, c, l);
			else break;
			f--, p--;
		}
		if (u > f) {
			if (u <= p) {
				let e = p + 1, i = e < d ? t[e].el : r;
				for (; u <= p;) v(null, t[u] = l ? Ss(t[u]) : xs(t[u]), n, i, a, o, s, c, l), u++;
			}
		} else if (u > p) for (; u <= f;) pe(e[u], a, o, !0), u++;
		else {
			let m = u, h = u, g = /* @__PURE__ */ new Map();
			for (u = h; u <= p; u++) {
				let e = t[u] = l ? Ss(t[u]) : xs(t[u]);
				e.key != null && g.set(e.key, u);
			}
			let _, y = 0, b = p - h + 1, x = !1, S = 0, C = Array(b);
			for (u = 0; u < b; u++) C[u] = 0;
			for (u = m; u <= f; u++) {
				let r = e[u];
				if (y >= b) {
					pe(r, a, o, !0);
					continue;
				}
				let i;
				if (r.key != null) i = g.get(r.key);
				else for (_ = h; _ <= p; _++) if (C[_ - h] === 0 && ps(r, t[_])) {
					i = _;
					break;
				}
				i === void 0 ? pe(r, a, o, !0) : (C[i - h] = u + 1, i >= S ? S = i : x = !0, v(r, t[i], n, null, a, o, s, c, l), y++);
			}
			let w = x ? Vo(C) : i;
			for (_ = w.length - 1, u = b - 1; u >= 0; u--) {
				let e = h + u, i = t[e], f = t[e + 1], p = e + 1 < d ? f.el || Wo(f) : r;
				C[u] === 0 ? v(null, i, n, p, a, o, s, c, l) : x && (_ < 0 || u !== w[_] ? fe(i, n, p, 2) : _--);
			}
		}
	}, fe = (e, t, n, r, i = null) => {
		let { el: a, type: c, transition: l, children: u, shapeFlag: d } = e;
		if (d & 6) {
			fe(e.component.subTree, t, n, r);
			return;
		}
		if (d & 128) {
			e.suspense.move(t, n, r);
			return;
		}
		if (d & 64) {
			c.move(e, t, n, xe);
			return;
		}
		if (c === U) {
			o(a, t, n);
			for (let e = 0; e < u.length; e++) fe(u[e], t, n, r);
			o(e.anchor, t, n);
			return;
		}
		if (c === as) {
			S(e, t, n);
			return;
		}
		if (r !== 2 && d & 1 && l) {
			if (r === 0) l.persisted && !a[Vr] ? o(a, t, n) : (l.beforeEnter(a), o(a, t, n), H(() => l.enter(a), i));
			else {
				let { leave: r, delayLeave: i, afterLeave: c } = l, u = () => {
					e.ctx.isUnmounted ? s(a) : o(a, t, n);
				}, d = () => {
					let e = a._isLeaving || !!a[Vr];
					a._isLeaving && a[Vr](!0), l.persisted && !e ? u() : r(a, () => {
						u(), c && c();
					});
				};
				i ? i(a, u, d) : d();
			}
		} else o(a, t, n);
	}, pe = (e, t, n, r = !1, i = !1) => {
		let { type: a, props: o, ref: s, children: c, dynamicChildren: l, shapeFlag: u, patchFlag: d, dirs: f, cacheIndex: p, memo: m } = e;
		if ((d === -2 || l && l.hasOnce) && (i = !1), s != null && (tt(), si(s, null, n, e, !0), nt()), p != null && (!e.ctx || e.ctx === t) && (t.renderCache[p] = void 0), u & 256) {
			t.ctx.deactivate(e);
			return;
		}
		let h = u & 1 && f, g = !Ni(e), _;
		if (g && (_ = o && o.onVnodeBeforeUnmount) && Ts(_, t, e), u & 6) ge(e.component, n, r);
		else {
			if (u & 128) {
				e.suspense.unmount(n, r);
				return;
			}
			h && hr(e, null, t, "beforeUnmount"), u & 64 ? e.type.remove(e, t, n, xe, r) : l && !l.hasOnce && (a !== U || d > 0 && d & 64) ? _e(l, t, n, !1, !0) : (a === U && d & 384 || !i && u & 16) && _e(c, t, n), r && me(e);
		}
		let v = m != null && p == null;
		(g && (_ = o && o.onVnodeUnmounted) || h || v) && H(() => {
			_ && Ts(_, t, e), h && hr(e, null, t, "unmounted"), v && (e.el = null);
		}, n);
	}, me = (e) => {
		let { type: t, el: n, anchor: r, transition: i } = e;
		if (t === U) {
			he(n, r);
			return;
		}
		if (t === as) {
			C(e), i && !i.persisted && i.afterLeave && i.afterLeave();
			return;
		}
		let a = () => {
			s(n), i && !i.persisted && i.afterLeave && i.afterLeave();
		};
		if (e.shapeFlag & 1 && i && !i.persisted) {
			let { leave: t, delayLeave: r } = i, o = () => t(n, a);
			r ? r(e.el, a, o) : o();
		} else a();
	}, he = (e, t) => {
		let n;
		for (; e !== t;) n = h(e), s(e), e = n;
		s(t);
	}, ge = (e, t, n) => {
		let { bum: r, scope: i, job: a, subTree: o, um: s, m: c, a: l } = e;
		Uo(c), Uo(l), r && oe(r), i.stop(), a ? (a.flags |= 8, pe(o, e, t, n)) : e.vnode.el && o && (o.transition = e.vnode.transition, pe(o, e, t, n)), s && H(s, t), H(() => {
			e.isUnmounted = !0;
		}, t);
	}, _e = (e, t, n, r = !1, i = !1, a = 0) => {
		for (let o = a; o < e.length; o++) pe(e[o], t, n, r, i);
	}, ve = (e) => {
		if (e.shapeFlag & 6) return ve(e.component.subTree);
		if (e.shapeFlag & 128) return e.suspense.next();
		let t = h(e.anchor || e.el), n = t && t[Or];
		return n ? h(n) : t;
	}, ye = !1, be = (e, t, n) => {
		let r;
		e == null ? t._vnode && (pe(t._vnode, null, null, !0), r = t._vnode.component) : v(t._vnode || null, e, t, null, null, null, n), t._vnode = e, ye ||= (ye = !0, nr(r), rr(), !1);
	}, xe = {
		p: v,
		um: pe,
		m: fe,
		r: me,
		mt: ae,
		mc: E,
		pc: ce,
		pbc: re,
		n: ve,
		o: e
	}, Se, Ce;
	return t && ([Se, Ce] = t(xe)), {
		render: be,
		hydrate: Se,
		createApp: $a(be, Se)
	};
}
function Lo({ type: e, props: t }, n) {
	return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function Ro({ effect: e, job: t }, n) {
	n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function zo(e, t) {
	return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function Bo(e, t, n = !1) {
	let r = e.children, i = t.children;
	if (p(r) && p(i)) for (let e = 0; e < r.length; e++) {
		let t = r[e], a = i[e];
		a.shapeFlag & 1 && !a.dynamicChildren && ((a.patchFlag <= 0 || a.patchFlag === 32) && (a = i[e] = Ss(i[e]), a.el = t.el), !n && a.patchFlag !== -2 && Bo(t, a)), a.type === is && (a.patchFlag === -1 && (a = i[e] = Ss(a)), a.el = t.el), a.type === W && !a.el && (a.el = t.el);
	}
}
function Vo(e) {
	let t = e.slice(), n = [0], r, i, a, o, s, c = e.length;
	for (r = 0; r < c; r++) {
		let c = e[r];
		if (c !== 0) {
			if (i = n[n.length - 1], e[i] < c) {
				t[r] = i, n.push(r);
				continue;
			}
			for (a = 0, o = n.length - 1; a < o;) s = a + o >> 1, e[n[s]] < c ? a = s + 1 : o = s;
			c < e[n[a]] && (a > 0 && (t[r] = n[a - 1]), n[a] = r);
		}
	}
	for (a = n.length, o = n[a - 1]; a-- > 0;) n[a] = o, o = t[o];
	return n;
}
function Ho(e) {
	let t = e.subTree.component;
	if (t) return t.asyncDep && !t.asyncResolved ? t : Ho(t);
}
function Uo(e) {
	if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Wo(e) {
	if (e.placeholder) return e.placeholder;
	let t = e.component;
	return t ? Wo(t.subTree) : null;
}
var Go = (e) => e.__isSuspense, Ko = 0, qo = {
	name: "Suspense",
	__isSuspense: !0,
	process(e, t, n, r, i, a, o, s, c, l) {
		if (e == null) Yo(t, n, r, i, a, o, s, c, l);
		else {
			if (a && a.deps > 0 && !e.suspense.isInFallback && !a.isHydrating) {
				t.suspense = e.suspense, t.suspense.vnode = t, t.el = e.el;
				return;
			}
			Xo(e, t, n, r, i, o, s, c, l);
		}
	},
	hydrate: Qo,
	normalize: $o
};
function Jo(e, t) {
	let n = e.props && e.props[t];
	v(n) && n();
}
function Yo(e, t, n, r, i, a, o, s, c) {
	let { p: l, o: { createElement: u } } = c, d = u("div"), f = e.suspense = Zo(e, i, r, t, d, n, a, o, s, c);
	l(null, f.pendingBranch = e.ssContent, d, null, r, f, a, o), f.deps > 0 ? (Jo(e, "onPending"), Jo(e, "onFallback"), l(null, e.ssFallback, t, n, r, null, a, o), ns(f, e.ssFallback)) : f.resolve(!1, !0);
}
function Xo(e, t, n, r, i, a, o, s, { p: c, um: l, o: { createElement: u } }) {
	let d = t.suspense = e.suspense;
	d.vnode = t, t.el = e.el;
	let f = t.ssContent, p = t.ssFallback, { activeBranch: m, pendingBranch: h, isInFallback: g, isHydrating: _ } = d;
	if (h) d.pendingBranch = f, ps(h, f) ? (d.deps++, c(h, f, _ ? n : d.hiddenContainer, null, i, d, a, o, s), d.deps--, d.deps <= 0 ? d.resolve() : g && !_ && !d.isFallbackMountPending && (c(m, p, n, r, i, null, a, o, s), ns(d, p))) : (d.pendingId = Ko++, _ ? (d.isHydrating = !1, d.activeBranch = h) : l(h, i, d), d.deps = 0, d.effects.length = 0, d.hiddenContainer = u("div"), g ? (c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 ? d.resolve() : d.isFallbackMountPending || (c(m, p, n, r, i, null, a, o, s), ns(d, p))) : m && ps(m, f) ? (c(m, f, n, r, i, d, a, o, s), d.resolve(!0)) : (c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0 && d.resolve()));
	else if (m && ps(m, f)) c(m, f, n, r, i, d, a, o, s), ns(d, f);
	else if (Jo(t, "onPending"), d.pendingBranch = f, d.pendingId = f.shapeFlag & 512 ? f.component.suspenseId : Ko++, c(null, f, d.hiddenContainer, null, i, d, a, o, s), d.deps <= 0) d.resolve();
	else {
		let { timeout: e, pendingId: t } = d;
		e > 0 ? setTimeout(() => {
			d.pendingId === t && d.fallback(p);
		}, e) : e === 0 && d.fallback(p);
	}
}
function Zo(e, t, n, r, i, a, o, s, c, l, u = !1) {
	let { p: d, m: f, um: p, n: m, o: { parentNode: h, remove: g } } = l, _, v = rs(e);
	v && t && t.pendingBranch && (_ = t.pendingId, t.deps++);
	let y = e.props ? le(e.props.timeout) : void 0, b = a, x = {
		vnode: e,
		parent: t,
		parentComponent: n,
		namespace: o,
		container: r,
		hiddenContainer: i,
		deps: 0,
		pendingId: Ko++,
		timeout: typeof y == "number" ? y : -1,
		activeBranch: null,
		isFallbackMountPending: !1,
		pendingBranch: null,
		isInFallback: !u,
		isHydrating: u,
		isUnmounted: !1,
		effects: [],
		resolve(e = !1, n = !1) {
			let { vnode: r, activeBranch: i, pendingBranch: o, pendingId: s, effects: c, parentComponent: l, container: u, isInFallback: d } = x, g = !1;
			if (x.isHydrating) x.isHydrating = !1;
			else if (!e) {
				g = i && o.transition && o.transition.mode === "out-in";
				let e = !1;
				g && (i.transition.afterLeave = () => {
					s === x.pendingId && (f(o, u, a === b && !e ? m(i) : a, 0), tr(c), d && r.ssFallback && (r.ssFallback.el = null));
				}), i && !x.isFallbackMountPending && (h(i.el) === u && (a = m(i), e = !0), p(i, l, x, !0), !g && d && r.ssFallback && H(() => r.ssFallback.el = null, x)), g || f(o, u, a, 0);
			}
			x.isFallbackMountPending = !1, ns(x, o), x.pendingBranch = null, x.isInFallback = !1;
			let y = x.parent, S = !1;
			for (; y;) {
				if (y.pendingBranch) {
					for (let e = 0; e < c.length; e++) y.effects.push(c[e]);
					S = !0;
					break;
				}
				y = y.parent;
			}
			!S && !g && tr(c), x.effects = [], v && t && t.pendingBranch && _ === t.pendingId && (_ = void 0, t.deps--, t.deps === 0 && !n && t.resolve()), Jo(r, "onResolve");
		},
		fallback(e) {
			if (!x.pendingBranch) return;
			let { vnode: t, activeBranch: n, parentComponent: r, container: i, namespace: a } = x;
			Jo(t, "onFallback");
			let o = m(n), l = () => {
				if (x.isFallbackMountPending = !1, !x.isInFallback) return;
				let e = x.vnode.ssFallback;
				d(null, e, i, o, r, null, a, s, c), ns(x, e);
			}, u = e.transition && e.transition.mode === "out-in";
			u && (x.isFallbackMountPending = !0, n.transition.afterLeave = l), x.isInFallback = !0, p(n, r, null, !0), u || l();
		},
		move(e, t, n) {
			x.activeBranch && f(x.activeBranch, e, t, n), x.container = e;
		},
		next() {
			return x.activeBranch && m(x.activeBranch);
		},
		registerDep(e, t, n) {
			let r = !!x.pendingBranch;
			r && x.deps++;
			let i = e.vnode.el;
			e.asyncDep.catch((t) => {
				Hn(t, e, 0);
			}).then((a) => {
				if (e.isUnmounted || x.isUnmounted || x.pendingId !== e.suspenseId) return;
				if (Ns(), i && !e.scope.active) {
					r && --x.deps === 0 && x.resolve();
					return;
				}
				e.asyncResolved = !0;
				let { vnode: s } = e;
				Rs(e, a, !1), i && (s.el = i);
				let c = !i && e.subTree.el;
				t(e, s, h(i || e.subTree.el), i ? null : m(e.subTree), x, o, n), c && (s.placeholder = null, g(c)), ho(e, s.el), r && --x.deps === 0 && x.resolve();
			});
		},
		unmount(e, t) {
			x.isUnmounted = !0, x.activeBranch && p(x.activeBranch, n, e, t), x.pendingBranch && p(x.pendingBranch, n, e, t);
		}
	};
	return x;
}
function Qo(e, t, n, r, i, a, o, s, c) {
	let l = t.suspense = Zo(t, r, n, e.parentNode, document.createElement("div"), null, i, a, o, s, !0), u = c(e, l.pendingBranch = t.ssContent, n, l, a, o);
	return l.deps === 0 && l.resolve(!1, !0), u;
}
function $o(e) {
	let { shapeFlag: t, children: n } = e, r = t & 32;
	e.ssContent = es(r ? n.default : n), e.ssFallback = r ? es(n.fallback) : Y(W);
}
function es(e) {
	let t;
	if (v(e)) {
		let n = ls && e._c;
		n && (e._d = !1, G()), e = e(), n && (e._d = !0, t = ss, cs());
	}
	return p(e) && (e = co(e)), e = xs(e), t && !e.dynamicChildren && (e.dynamicChildren = t.filter((t) => t !== e)), e;
}
function ts(e, t) {
	t && t.pendingBranch ? p(e) ? t.effects.push(...e) : t.effects.push(e) : tr(e);
}
function ns(e, t) {
	e.activeBranch = t;
	let { vnode: n, parentComponent: r } = e, i = t.el;
	for (; !i && t.component;) t = t.component.subTree, i = t.el;
	n.el = i, r && r.subTree === n && (r.vnode.el = i, ho(r, i));
}
function rs(e) {
	let t = e.props && e.props.suspensible;
	return t != null && t !== !1;
}
var U = /* @__PURE__ */ Symbol.for("v-fgt"), is = /* @__PURE__ */ Symbol.for("v-txt"), W = /* @__PURE__ */ Symbol.for("v-cmt"), as = /* @__PURE__ */ Symbol.for("v-stc"), os = [], ss = null;
function G(e = !1) {
	os.push(ss = e ? null : []);
}
function cs() {
	os.pop(), ss = os[os.length - 1] || null;
}
var ls = 1;
function us(e, t = !1) {
	ls += e, e < 0 && ss && t && (ss.hasOnce = !0);
}
function ds(e) {
	return e.dynamicChildren = ls > 0 ? ss || i : null, cs(), ls > 0 && ss && ss.push(e), e;
}
function K(e, t, n, r, i, a) {
	return ds(J(e, t, n, r, i, a, !0));
}
function q(e, t, n, r, i) {
	return ds(Y(e, t, n, r, i, !0));
}
function fs(e) {
	return e ? e.__v_isVNode === !0 : !1;
}
function ps(e, t) {
	return e.type === t.type && e.key === t.key;
}
function ms(e) {}
var hs = ({ key: e }) => e ?? null, gs = ({ ref: e, ref_key: t, ref_for: n }) => (typeof e == "number" && (e = "" + e), e == null ? null : y(e) || /* @__PURE__ */ F(e) || v(e) ? {
	i: lr,
	r: e,
	k: t,
	f: !!n
} : e);
function J(e, t = null, n = null, r = 0, i = null, a = e === U ? 0 : 1, o = !1, s = !1) {
	let c = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e,
		props: t,
		key: t && hs(t),
		ref: t && gs(t),
		scopeId: ur,
		slotScopeIds: null,
		children: n,
		component: null,
		suspense: null,
		ssContent: null,
		ssFallback: null,
		dirs: null,
		transition: null,
		el: null,
		anchor: null,
		target: null,
		targetStart: null,
		targetAnchor: null,
		staticCount: 0,
		shapeFlag: a,
		patchFlag: r,
		dynamicProps: i,
		dynamicChildren: null,
		appContext: null,
		ctx: lr
	};
	return s ? (Cs(c, n), a & 128 && e.normalize(c)) : n && (c.shapeFlag |= y(n) ? 8 : 16), ls > 0 && !o && ss && (c.patchFlag > 0 || a & 6) && c.patchFlag !== 32 && ss.push(c), c;
}
var Y = _s;
function _s(e, t = null, n = null, r = 0, i = null, a = !1) {
	if ((!e || e === oa) && (e = W), fs(e)) {
		let r = ys(e, t, !0);
		return n && Cs(r, n), ls > 0 && !a && ss && (r.shapeFlag & 6 ? ss[ss.indexOf(e)] = r : ss.push(r)), r.patchFlag = -2, r;
	}
	if (Js(e) && (e = e.__vccOpts), t) {
		t = vs(t);
		let { class: e, style: n } = t;
		e && !y(e) && (t.class = ve(e)), x(n) && (/* @__PURE__ */ an(n) && !p(n) && (n = l({}, n)), t.style = pe(n));
	}
	let o = y(e) ? 1 : Go(e) ? 128 : kr(e) ? 64 : x(e) ? 4 : v(e) ? 2 : 0;
	return J(e, t, n, r, i, o, a, !0);
}
function vs(e) {
	return e ? /* @__PURE__ */ an(e) || vo(e) ? l({}, e) : e : null;
}
function ys(e, t, n = !1, r = !1) {
	let { props: i, ref: a, patchFlag: o, children: s, transition: c } = e, l = t ? ws(i || {}, t) : i, u = {
		__v_isVNode: !0,
		__v_skip: !0,
		type: e.type,
		props: l,
		key: l && hs(l),
		ref: t && t.ref ? n && a ? p(a) ? a.concat(gs(t)) : [a, gs(t)] : gs(t) : a,
		scopeId: e.scopeId,
		slotScopeIds: e.slotScopeIds,
		children: s,
		target: e.target,
		targetStart: e.targetStart,
		targetAnchor: e.targetAnchor,
		staticCount: e.staticCount,
		shapeFlag: e.shapeFlag,
		patchFlag: t && e.type !== U ? o === -1 ? 16 : o | 16 : o,
		dynamicProps: e.dynamicProps,
		dynamicChildren: e.dynamicChildren,
		appContext: e.appContext,
		dirs: e.dirs,
		transition: c,
		component: e.component,
		suspense: e.suspense,
		ssContent: e.ssContent && ys(e.ssContent),
		ssFallback: e.ssFallback && ys(e.ssFallback),
		placeholder: e.placeholder,
		el: e.el,
		anchor: e.anchor,
		ctx: e.ctx,
		ce: e.ce,
		cacheIndex: e.cacheIndex
	};
	return c && r && ei(u, c.clone(u)), u;
}
function X(e = " ", t = 0) {
	return Y(is, null, e, t);
}
function bs(e, t) {
	let n = Y(as, null, e);
	return n.staticCount = t, n;
}
function Z(e = "", t = !1) {
	return t ? (G(), q(W, null, e)) : Y(W, null, e);
}
function xs(e) {
	return e == null || typeof e == "boolean" ? Y(W) : p(e) ? Y(U, null, e.slice()) : fs(e) ? Ss(e) : Y(is, null, String(e));
}
function Ss(e) {
	return e.el === null && e.patchFlag !== -1 || e.memo ? e : ys(e);
}
function Cs(e, t) {
	let n = 0, { shapeFlag: r } = e;
	if (t == null) t = null;
	else if (p(t)) n = 16;
	else if (typeof t == "object") {
		if (r & 65) {
			let n = t.default;
			n && (n._c && (n._d = !1), Cs(e, n()), n._c && (n._d = !0));
			return;
		}
		{
			n = 32;
			let r = t._;
			!r && !vo(t) ? t._ctx = lr : r === 3 && lr && (lr.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
		}
	} else if (v(t)) {
		if (r & 65) {
			Cs(e, { default: t });
			return;
		}
		t = {
			default: t,
			_ctx: lr
		}, n = 32;
	} else t = String(t), r & 64 ? (n = 16, t = [X(t)]) : n = 8;
	e.children = t, e.shapeFlag |= n;
}
function ws(...e) {
	let t = {};
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (let e in r) if (e === "class") t.class !== r.class && (t.class = ve([t.class, r.class]));
		else if (e === "style") t.style = pe([t.style, r.style]);
		else if (s(e)) {
			let n = t[e], i = r[e];
			i && n !== i && !(p(n) && n.includes(i)) ? t[e] = n ? [].concat(n, i) : i : i == null && n == null && !c(e) && (t[e] = i);
		} else e !== "" && (t[e] = r[e]);
	}
	return t;
}
function Ts(e, t, n, r = null) {
	Vn(e, t, 7, [n, r]);
}
var Es = Za(), Ds = 0;
function Os(e, t, n) {
	let i = e.type, a = (t ? t.appContext : e.appContext) || Es, o = {
		uid: Ds++,
		vnode: e,
		type: i,
		parent: t,
		appContext: a,
		root: null,
		next: null,
		subTree: null,
		effect: null,
		update: null,
		job: null,
		scope: new Ne(!0),
		render: null,
		proxy: null,
		exposed: null,
		exposeProxy: null,
		withProxy: null,
		provides: t ? t.provides : Object.create(a.provides),
		ids: t ? t.ids : [
			"",
			0,
			0
		],
		accessCache: null,
		renderCache: [],
		components: null,
		directives: null,
		propsOptions: wo(i, a),
		emitsOptions: ao(i, a),
		emit: null,
		emitted: null,
		propsDefaults: r,
		inheritAttrs: i.inheritAttrs,
		ctx: r,
		data: r,
		props: r,
		attrs: r,
		slots: r,
		refs: r,
		setupState: r,
		setupContext: null,
		suspense: n,
		suspenseId: n ? n.pendingId : 0,
		asyncDep: null,
		asyncResolved: !1,
		isMounted: !1,
		isUnmounted: !1,
		isDeactivated: !1,
		bc: null,
		c: null,
		bm: null,
		m: null,
		bu: null,
		u: null,
		um: null,
		bum: null,
		da: null,
		a: null,
		rtg: null,
		rtc: null,
		ec: null,
		sp: null
	};
	return o.ctx = { _: o }, o.root = t ? t.root : o, o.emit = ro.bind(null, o), e.ce && e.ce(o), o;
}
var ks = null, Q = () => ks || lr, As, js;
{
	let e = de(), t = (t, n) => {
		let r;
		return (r = e[t]) || (r = e[t] = []), r.push(n), (e) => {
			r.length > 1 ? r.forEach((t) => t(e)) : r[0](e);
		};
	};
	As = t("__VUE_INSTANCE_SETTERS__", (e) => ks = e), js = t("__VUE_SSR_SETTERS__", (e) => Fs = e);
}
var Ms = (e) => {
	let t = ks;
	return As(e), e.scope.on(), () => {
		e.scope.off(), As(t);
	};
}, Ns = () => {
	ks && ks.scope.off(), As(null);
};
function Ps(e) {
	return e.vnode.shapeFlag & 4;
}
var Fs = !1;
function Is(e, t = !1, n = !1) {
	t && js(t);
	let { props: r, children: i } = e.vnode, a = Ps(e);
	yo(e, r, a, t), Mo(e, i, n || t);
	let o = a ? Ls(e, t) : void 0;
	return t && js(!1), o;
}
function Ls(e, t) {
	let n = e.type;
	e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, ya);
	let { setup: r } = n;
	if (r) {
		tt();
		let n = e.setupContext = r.length > 1 ? Gs(e) : null, i = Ms(e), a = Bn(r, e, 0, [e.props, n]), o = S(a);
		if (nt(), i(), (o || e.sp) && !Ni(e) && ri(e), o) {
			if (a.then(Ns, Ns), t) return a.then((n) => {
				js(!0);
				try {
					Rs(e, n, t);
				} finally {
					js(!1);
				}
			}).catch((t) => {
				Hn(t, e, 0);
			});
			e.asyncDep = a;
		} else Rs(e, a, t);
	} else Us(e, t);
}
function Rs(e, t, n) {
	v(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : x(t) && (e.setupState = hn(t)), Us(e, n);
}
var zs, Bs;
function Vs(e) {
	zs = e, Bs = (e) => {
		e.render._rc && (e.withProxy = new Proxy(e.ctx, ba));
	};
}
var Hs = () => !zs;
function Us(e, t, n) {
	let r = e.type;
	if (!e.render) {
		if (!t && zs && !r.render) {
			let t = r.template || Va(e).template;
			if (t) {
				let { isCustomElement: n, compilerOptions: i } = e.appContext.config, { delimiters: a, compilerOptions: o } = r, s = l(l({
					isCustomElement: n,
					delimiters: a
				}, i), o);
				r.render = zs(t, s);
			}
		}
		e.render = r.render || a, Bs && Bs(e);
	}
	{
		let t = Ms(e);
		tt();
		try {
			La(e);
		} finally {
			nt(), t();
		}
	}
}
var Ws = { get(e, t) {
	return ft(e, "get", ""), e[t];
} };
function Gs(e) {
	return {
		attrs: new Proxy(e.attrs, Ws),
		slots: e.slots,
		emit: e.emit,
		expose: (t) => {
			e.exposed = t || {};
		}
	};
}
function Ks(e) {
	return e.exposed ? e.exposeProxy ||= new Proxy(hn(on(e.exposed)), {
		get(t, n) {
			if (n in t) return t[n];
			if (n in _a) return _a[n](e);
		},
		has(e, t) {
			return t in e || t in _a;
		}
	}) : e.proxy;
}
function qs(e, t = !0) {
	return v(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Js(e) {
	return v(e) && "__vccOpts" in e;
}
var $ = (e, t) => /* @__PURE__ */ wn(e, t, Fs);
function Ys(e, t, n) {
	try {
		us(-1);
		let r = arguments.length;
		return r === 2 ? x(t) && !p(t) ? fs(t) ? Y(e, null, [t]) : Y(e, t) : Y(e, null, t) : (r > 3 ? n = Array.prototype.slice.call(arguments, 2) : r === 3 && fs(n) && (n = [n]), Y(e, t, n));
	} finally {
		us(1);
	}
}
function Xs() {}
function Zs(e, t, n, r) {
	let i = n[r];
	if (i && Qs(i, e)) return i;
	let a = t();
	return a.memo = e.slice(), a.cacheIndex = r, n[r] = a;
}
function Qs(e, t) {
	let n = e.memo;
	if (n.length != t.length) return !1;
	for (let e = 0; e < n.length; e++) if (A(n[e], t[e])) return !1;
	return ls > 0 && ss && ss.push(e), !0;
}
var $s = "3.5.43", ec = a, tc = zn, nc = or, rc = cr, ic = {
	createComponentInstance: Os,
	setupComponent: Is,
	renderComponentRoot: so,
	setCurrentRenderingInstance: dr,
	isVNode: fs,
	normalizeVNode: xs,
	getComponentPublicInstance: Ks,
	ensureValidVNode: ma,
	pushWarningContext: Fn,
	popWarningContext: In
}, ac = void 0, oc = typeof window < "u" && window.trustedTypes;
if (oc) try {
	ac = /* @__PURE__ */ oc.createPolicy("vue", { createHTML: (e) => e });
} catch {}
var sc = ac ? (e) => ac.createHTML(e) : (e) => e, cc = "http://www.w3.org/2000/svg", lc = "http://www.w3.org/1998/Math/MathML", uc = typeof document < "u" ? document : null, dc = uc && /* @__PURE__ */ uc.createElement("template"), fc = {
	insert: (e, t, n) => {
		t.insertBefore(e, n || null);
	},
	remove: (e) => {
		let t = e.parentNode;
		t && t.removeChild(e);
	},
	createElement: (e, t, n, r) => {
		let i = t === "svg" ? uc.createElementNS(cc, e) : t === "mathml" ? uc.createElementNS(lc, e) : n ? uc.createElement(e, { is: n }) : uc.createElement(e);
		return e === "select" && r && r.multiple != null && i.setAttribute("multiple", r.multiple), i;
	},
	createText: (e) => uc.createTextNode(e),
	createComment: (e) => uc.createComment(e),
	setText: (e, t) => {
		e.nodeValue = t;
	},
	setElementText: (e, t) => {
		e.textContent = t;
	},
	parentNode: (e) => e.parentNode,
	nextSibling: (e) => e.nextSibling,
	querySelector: (e) => uc.querySelector(e),
	setScopeId(e, t) {
		e.setAttribute(t, "");
	},
	insertStaticContent(e, t, n, r, i, a) {
		let o = n ? n.previousSibling : t.lastChild;
		if (i && (i === a || i.nextSibling)) for (; t.insertBefore(i.cloneNode(!0), n), i !== a && (i = i.nextSibling););
		else {
			dc.innerHTML = sc(r === "svg" ? `<svg>${e}</svg>` : r === "mathml" ? `<math>${e}</math>` : e);
			let i = dc.content;
			if (r === "svg" || r === "mathml") {
				let e = i.firstChild;
				for (; e.firstChild;) i.appendChild(e.firstChild);
				i.removeChild(e);
			}
			t.insertBefore(i, n);
		}
		return [o ? o.nextSibling : t.firstChild, n ? n.previousSibling : t.lastChild];
	}
}, pc = "transition", mc = "animation", hc = /* @__PURE__ */ Symbol("_vtc"), gc = {
	name: String,
	type: String,
	css: {
		type: Boolean,
		default: !0
	},
	duration: [
		String,
		Number,
		Object
	],
	enterFromClass: String,
	enterActiveClass: String,
	enterToClass: String,
	appearFromClass: String,
	appearActiveClass: String,
	appearToClass: String,
	leaveFromClass: String,
	leaveActiveClass: String,
	leaveToClass: String
}, _c = /* @__PURE__ */ l({}, Gr, gc), vc = /* @__PURE__ */ ((e) => (e.displayName = "Transition", e.props = _c, e))((e, { slots: t }) => Ys(Yr, xc(e), t)), yc = (e, t = []) => {
	p(e) ? e.forEach((e) => e(...t)) : e && e(...t);
}, bc = (e) => e ? p(e) ? e.some((e) => e.length > 1) : e.length > 1 : !1;
function xc(e) {
	let t = {};
	for (let n in e) n in gc || (t[n] = e[n]);
	if (e.css === !1) return t;
	let { name: n = "v", type: r, duration: i, enterFromClass: a = `${n}-enter-from`, enterActiveClass: o = `${n}-enter-active`, enterToClass: s = `${n}-enter-to`, appearFromClass: c = a, appearActiveClass: u = o, appearToClass: d = s, leaveFromClass: f = `${n}-leave-from`, leaveActiveClass: p = `${n}-leave-active`, leaveToClass: m = `${n}-leave-to` } = e, h = Sc(i), g = h && h[0], _ = h && h[1], { onBeforeEnter: v, onEnter: y, onEnterCancelled: b, onLeave: x, onLeaveCancelled: S, onBeforeAppear: C = v, onAppear: w = y, onAppearCancelled: ee = b } = t, T = (e, t, n, r) => {
		e._enterCancelled = r, Tc(e, t ? d : s), Tc(e, t ? u : o), n && n();
	}, E = (e, t) => {
		e._isLeaving = !1, Tc(e, f), Tc(e, m), Tc(e, p), t && t();
	}, te = (e) => (t, n) => {
		let i = e ? w : y, o = () => T(t, e, n);
		yc(i, [t, o]), Ec(() => {
			Tc(t, e ? c : a), wc(t, e ? d : s), bc(i) || Oc(t, r, g, o);
		});
	};
	return l(t, {
		onBeforeEnter(e) {
			yc(v, [e]), wc(e, a), wc(e, o);
		},
		onBeforeAppear(e) {
			yc(C, [e]), wc(e, c), wc(e, u);
		},
		onEnter: te(!1),
		onAppear: te(!0),
		onLeave(e, t) {
			e._isLeaving = !0;
			let n = () => E(e, t);
			wc(e, f), e._enterCancelled ? (wc(e, p), Mc(e)) : (Mc(e), wc(e, p)), Ec(() => {
				e._isLeaving && (Tc(e, f), wc(e, m), bc(x) || Oc(e, r, _, n));
			}), yc(x, [e, n]);
		},
		onEnterCancelled(e) {
			T(e, !1, void 0, !0), yc(b, [e]);
		},
		onAppearCancelled(e) {
			T(e, !0, void 0, !0), yc(ee, [e]);
		},
		onLeaveCancelled(e) {
			E(e), yc(S, [e]);
		}
	});
}
function Sc(e) {
	if (e == null) return null;
	if (x(e)) return [Cc(e.enter), Cc(e.leave)];
	{
		let t = Cc(e);
		return [t, t];
	}
}
function Cc(e) {
	return le(e);
}
function wc(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.add(t)), (e[hc] || (e[hc] = /* @__PURE__ */ new Set())).add(t);
}
function Tc(e, t) {
	t.split(/\s+/).forEach((t) => t && e.classList.remove(t));
	let n = e[hc];
	n && (n.delete(t), n.size || (e[hc] = void 0));
}
function Ec(e) {
	requestAnimationFrame(() => {
		requestAnimationFrame(e);
	});
}
var Dc = 0;
function Oc(e, t, n, r) {
	let i = e._endId = ++Dc, a = () => {
		i === e._endId && r();
	};
	if (n != null) return setTimeout(a, n);
	let { type: o, timeout: s, propCount: c } = kc(e, t);
	if (!o) return r();
	let l = o + "end", u = 0, d = () => {
		e.removeEventListener(l, f), a();
	}, f = (t) => {
		t.target === e && ++u >= c && d();
	};
	setTimeout(() => {
		u < c && d();
	}, s + 1), e.addEventListener(l, f);
}
function kc(e, t) {
	let n = window.getComputedStyle(e), r = (e) => (n[e] || "").split(", "), i = r(`${pc}Delay`), a = r(`${pc}Duration`), o = Ac(i, a), s = r(`${mc}Delay`), c = r(`${mc}Duration`), l = Ac(s, c), u = null, d = 0, f = 0;
	t === pc ? o > 0 && (u = pc, d = o, f = a.length) : t === mc ? l > 0 && (u = mc, d = l, f = c.length) : (d = Math.max(o, l), u = d > 0 ? o > l ? pc : mc : null, f = u ? u === pc ? a.length : c.length : 0);
	let p = u === pc && /\b(?:transform|all)(?:,|$)/.test(r(`${pc}Property`).toString());
	return {
		type: u,
		timeout: d,
		propCount: f,
		hasTransform: p
	};
}
function Ac(e, t) {
	for (; e.length < t.length;) e = e.concat(e);
	return Math.max(...t.map((t, n) => jc(t) + jc(e[n])));
}
function jc(e) {
	return e === "auto" ? 0 : Number(e.slice(0, -1).replace(",", ".")) * 1e3;
}
function Mc(e) {
	return (e ? e.ownerDocument : document).body.offsetHeight;
}
function Nc(e, t, n) {
	let r = e[hc];
	r && (t = (t ? [t, ...r] : [...r]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
var Pc = /* @__PURE__ */ Symbol("_vod"), Fc = /* @__PURE__ */ Symbol("_vsh"), Ic = {
	name: "show",
	beforeMount(e, { value: t }, { transition: n }) {
		e[Pc] = e.style.display === "none" ? "" : e.style.display, n && t ? n.beforeEnter(e) : Lc(e, t);
	},
	mounted(e, { value: t }, { transition: n }) {
		n && t && n.enter(e);
	},
	updated(e, { value: t, oldValue: n }, { transition: r }) {
		!t != !n && (r ? t ? (r.beforeEnter(e), Lc(e, !0), r.enter(e)) : r.leave(e, () => {
			Lc(e, !1);
		}) : Lc(e, t));
	},
	beforeUnmount(e, { value: t }) {
		Lc(e, t);
	}
};
function Lc(e, t) {
	e.style.display = t ? e[Pc] : "none", e[Fc] = !t;
}
function Rc() {
	Ic.getSSRProps = ({ value: e }) => {
		if (!e) return { style: { display: "none" } };
	};
}
var zc = /* @__PURE__ */ Symbol("");
function Bc(e) {
	let t = Q();
	if (!t) return;
	let n = t.ut = (n = e(t.proxy)) => {
		Array.from(document.querySelectorAll(`[data-v-owner="${t.uid}"]`)).forEach((e) => Hc(e, n));
	}, r = () => {
		let r = e(t.proxy);
		t.ce ? Hc(t.ce, r) : Vc(t.subTree, r), n(r);
	};
	Yi(() => {
		tr(r);
	}), Ji(() => {
		B(r, a, { flush: "post" });
		let e = new MutationObserver(r);
		e.observe(t.subTree.el.parentNode, { childList: !0 }), Qi(() => e.disconnect());
	});
}
function Vc(e, t) {
	if (e.shapeFlag & 128) {
		let n = e.suspense;
		e = n.activeBranch, n.pendingBranch && !n.isHydrating && n.effects.push(() => {
			Vc(n.activeBranch, t);
		});
	}
	for (; e.component;) e = e.component.subTree;
	if (e.shapeFlag & 1 && e.el) Hc(e.el, t);
	else if (e.type === U) e.children.forEach((e) => Vc(e, t));
	else if (e.type === as) {
		let { el: n, anchor: r } = e;
		for (; n && (Hc(n, t), n !== r);) n = n.nextSibling;
	}
}
function Hc(e, t) {
	if (e.nodeType === 1) {
		let n = e.style, r = "";
		for (let e in t) {
			let i = Me(t[e]);
			n.setProperty(`--${e}`, i), r += `--${e}: ${i};`;
		}
		n[zc] = r;
	}
}
var Uc = /(?:^|;)\s*display\s*:/;
function Wc(e, t, n) {
	let r = e.style, i = y(n), a = !1;
	if (n && !i) {
		if (t) {
			if (y(t)) for (let e of t.split(";")) {
				let t = e.slice(0, e.indexOf(":")).trim();
				n[t] ?? Kc(r, t, "");
			}
			else for (let e in t) n[e] ?? Kc(r, e, "");
		}
		for (let i in n) {
			i === "display" && (a = !0);
			let o = n[i];
			o == null ? Kc(r, i, "") : Xc(e, i, !y(t) && t ? t[i] : void 0, o) || Kc(r, i, o);
		}
	} else if (i) {
		if (t !== n) {
			let e = r[zc];
			e && (n += ";" + e), r.cssText = n, a = Uc.test(n);
		}
	} else t && e.removeAttribute("style");
	Pc in e && (e[Pc] = a ? r.display : "", e[Fc] && (r.display = "none"));
}
var Gc = /\s*!important$/;
function Kc(e, t, n) {
	if (p(n)) n.forEach((n) => Kc(e, t, n));
	else if (n ??= "", t.startsWith("--")) Gc.test(n) ? e.setProperty(t, n.replace(Gc, ""), "important") : e.setProperty(t, n);
	else {
		let r = Yc(e, t);
		Gc.test(n) ? e.setProperty(O(r), n.replace(Gc, ""), "important") : e[r] = n;
	}
}
var qc = [
	"Webkit",
	"Moz",
	"ms"
], Jc = {};
function Yc(e, t) {
	let n = Jc[t];
	if (n) return n;
	let r = D(t);
	if (r !== "filter" && r in e) return Jc[t] = r;
	r = ae(r);
	for (let n = 0; n < qc.length; n++) {
		let i = qc[n] + r;
		if (i in e) return Jc[t] = i;
	}
	return t;
}
function Xc(e, t, n, r) {
	return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && y(r) && n === r;
}
var Zc = "http://www.w3.org/1999/xlink";
function Qc(e, t, n, r, i, a = xe(t)) {
	r && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(Zc, t.slice(6, t.length)) : e.setAttributeNS(Zc, t, n) : n == null || a && !Se(n) ? e.removeAttribute(t) : e.setAttribute(t, a ? "" : b(n) ? String(n) : n);
}
function $c(e, t, n, r, i) {
	if (t === "innerHTML" || t === "textContent") {
		n != null && (e[t] = t === "innerHTML" ? sc(n) : n);
		return;
	}
	let a = e.tagName;
	if (t === "value" && a !== "PROGRESS" && !a.includes("-")) {
		let r = a === "OPTION" ? e.getAttribute("value") || "" : e.value, i = n == null ? e.type === "checkbox" ? "on" : "" : String(n);
		(r !== i || !("_value" in e)) && (e.value = i), n ?? e.removeAttribute(t), e._value = n;
		return;
	}
	let o = !1;
	if (n === "" || n == null) {
		let r = typeof e[t];
		r === "boolean" ? n = Se(n) : n == null && r === "string" ? (n = "", o = !0) : r === "number" && (n = 0, o = !0);
	}
	try {
		e[t] = n;
	} catch {}
	o && e.removeAttribute(i || t);
}
function el(e, t, n, r) {
	e.addEventListener(t, n, r);
}
function tl(e, t, n, r) {
	e.removeEventListener(t, n, r);
}
var nl = /* @__PURE__ */ Symbol("_vei");
function rl(e, t, n, r, i = null) {
	let a = e[nl] || (e[nl] = {}), o = a[t];
	if (r && o) o.value = r;
	else {
		let [n, s] = ol(t);
		r ? el(e, n, a[t] = ul(r, i), s) : o && (tl(e, n, o, s), a[t] = void 0);
	}
}
var il = /(Once|Passive|Capture)$/, al = /^on:?(?:Once|Passive|Capture)$/;
function ol(e) {
	let t, n;
	for (; (n = e.match(il)) && !al.test(e);) t ||= {}, e = e.slice(0, e.length - n[1].length), t[n[1].toLowerCase()] = !0;
	return [e[2] === ":" ? e.slice(3) : O(e.slice(2)), t];
}
var sl = 0, cl = /* @__PURE__ */ Promise.resolve(), ll = () => sl ||= (cl.then(() => sl = 0), Date.now());
function ul(e, t) {
	let n = (e) => {
		if (!e._vts) e._vts = Date.now();
		else if (e._vts <= n.attached) return;
		let r = n.value;
		if (p(r)) {
			let n = e.stopImmediatePropagation;
			e.stopImmediatePropagation = () => {
				n.call(e), e._stopped = !0;
			};
			let i = r.slice(), a = [e];
			for (let n = 0; n < i.length && !e._stopped; n++) {
				let e = i[n];
				e && Vn(e, t, 5, a);
			}
		} else Vn(r, t, 5, [e]);
	};
	return n.value = e, n.attached = ll(), n;
}
var dl = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, fl = (e, t, n, r, i, a) => {
	let o = i === "svg";
	t === "class" ? Nc(e, r, o) : t === "style" ? Wc(e, n, r) : s(t) ? c(t) || rl(e, t, n, r, a) : (t[0] === "." ? (t = t.slice(1), 1) : t[0] === "^" ? (t = t.slice(1), 0) : pl(e, t, r, o)) ? ($c(e, t, r), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Qc(e, t, r, o, a, t !== "value")) : e._isVueCE && (ml(e, t) || e._def.__asyncLoader && (/[A-Z]/.test(t) || !y(r))) ? $c(e, D(t), r, a, t) : (t === "true-value" ? e._trueValue = r : t === "false-value" && (e._falseValue = r), Qc(e, t, r, o));
};
function pl(e, t, n, r) {
	if (r) return !!(t === "innerHTML" || t === "textContent" || t in e && dl(t) && v(n));
	if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA") return !1;
	if (t === "width" || t === "height") {
		let t = e.tagName;
		if (t === "IMG" || t === "VIDEO" || t === "CANVAS" || t === "SOURCE") return !1;
	}
	return dl(t) && y(n) ? !1 : t in e;
}
function ml(e, t) {
	let n = e._def.props;
	if (!n) return !1;
	let r = D(t);
	return Array.isArray(n) ? n.some((e) => D(e) === r) : Object.keys(n).some((e) => D(e) === r);
}
var hl = {};
// @__NO_SIDE_EFFECTS__
function gl(e, t, n) {
	let r = /* @__PURE__ */ V(e, t);
	T(r) && (r = l({}, r, t));
	class i extends yl {
		constructor(e) {
			super(r, e, n);
		}
	}
	return i.def = r, i;
}
var _l = /* @__NO_SIDE_EFFECTS__ */ ((e, t) => /* @__PURE__ */ gl(e, t, du)), vl = typeof HTMLElement < "u" ? HTMLElement : class {}, yl = class e extends vl {
	constructor(e, t = {}, n = uu) {
		super(), this._def = e, this._props = t, this._createApp = n, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && n !== uu ? this._root = this.shadowRoot : e.shadowRoot === !1 ? this._root = this : (this.attachShadow(l({}, e.shadowRootOptions, { mode: "open" })), this._root = this.shadowRoot);
	}
	connectedCallback() {
		if (!this.isConnected) return;
		!this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
		let t = this;
		for (; t &&= t.assignedSlot || t.parentNode || t.host;) if (t instanceof e) {
			this._parent = t;
			break;
		}
		this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
			if (this._pendingResolve = void 0, this.isConnected) return this._resolveDef();
		}) : this._resolveDef());
	}
	_setParent(e = this._parent) {
		e && (this._instance.parent = e._instance, this._inheritParentContext(e));
	}
	_inheritParentContext(e = this._parent) {
		e && this._app && Object.setPrototypeOf(this._app._context.provides, e._instance.provides);
	}
	disconnectedCallback() {
		this._connected = !1, Zn(() => {
			this._connected || (this._ob &&= (this._ob.disconnect(), null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets &&= (this._teleportTargets.clear(), void 0));
		});
	}
	_processMutations(e) {
		for (let t of e) this._setAttr(t.attributeName);
	}
	_resolveDef() {
		if (this._pendingResolve) return this._pendingResolve;
		for (let e = 0; e < this.attributes.length; e++) this._setAttr(this.attributes[e].name);
		this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
		let e = (e, t = !1) => {
			this._resolved = !0, this._pendingResolve = void 0;
			let { props: n, styles: r } = e, i;
			if (n && !p(n)) for (let e in n) {
				let t = n[e];
				(t === Number || t && t.type === Number) && (e in this._props && (this._props[e] = le(this._props[e])), (i ||= /* @__PURE__ */ Object.create(null))[D(e)] = !0);
			}
			this._numberProps = i, this._resolveProps(e), this.shadowRoot && this._applyStyles(r), this._mount(e);
		}, t = this._def.__asyncLoader;
		if (t) return this._pendingResolve = t().then((t) => {
			t.configureApp = this._def.configureApp, e(this._def = t, !0);
		}), this._pendingResolve;
		e(this._def);
	}
	_mount(e) {
		this._app = this._createApp(e), this._inheritParentContext(), e.configureApp && e.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
		let t = this._instance && this._instance.exposed;
		if (t) for (let e in t) f(this, e) || Object.defineProperty(this, e, { get: () => L(t[e]) });
	}
	_resolveProps(e) {
		let { props: t } = e, n = p(t) ? t : Object.keys(t || {});
		for (let e of Object.keys(this)) e[0] !== "_" && n.includes(e) && this._setProp(e, this[e]);
		for (let e of n.map(D)) Object.defineProperty(this, e, {
			get() {
				return this._getProp(e);
			},
			set(t) {
				this._setProp(e, t, !0, !this._patching);
			}
		});
	}
	_setAttr(e) {
		if (e.startsWith("data-v-")) return;
		let t = this.hasAttribute(e), n = t ? this.getAttribute(e) : hl, r = D(e);
		t && this._numberProps && this._numberProps[r] && (n = le(n)), this._setProp(r, n, !1, !0);
	}
	_getProp(e) {
		return this._props[e];
	}
	_setProp(e, t, n = !0, r = !1) {
		if (t !== this._props[e] && (this._dirty = !0, t === hl ? delete this._props[e] : (this._props[e] = t, e === "key" && this._app && (this._app._ceVNode.key = t)), r && this._instance && this._update(), n)) {
			let n = this._ob;
			n && (this._processMutations(n.takeRecords()), n.disconnect()), t === !0 ? this.setAttribute(O(e), "") : typeof t == "string" || typeof t == "number" ? this.setAttribute(O(e), t + "") : t || this.removeAttribute(O(e)), n && n.observe(this, { attributes: !0 });
		}
	}
	_update() {
		let e = this._createVNode();
		this._app && (e.appContext = this._app._context), cu(e, this._root);
	}
	_createVNode() {
		let e = {};
		this.shadowRoot || (e.onVnodeMounted = e.onVnodeUpdated = this._renderSlots.bind(this));
		let t = Y(this._def, l(e, this._props));
		return this._instance || (t.ce = (e) => {
			this._instance = e, e.ce = this, e.isCE = !0;
			let t = (e, t) => {
				this.dispatchEvent(new CustomEvent(e, T(t[0]) ? l({ detail: t }, t[0]) : { detail: t }));
			};
			e.emit = (e, ...n) => {
				t(e, n), O(e) !== e && t(O(e), n);
			}, this._setParent();
		}), t;
	}
	_applyStyles(e, t, n) {
		if (!e) return;
		if (t) {
			if (t === this._def || this._styleChildren.has(t)) return;
			this._styleChildren.add(t);
		}
		let r = this._nonce, i = this.shadowRoot, a = n ? this._getStyleAnchor(n) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(i), o = null;
		for (let s = e.length - 1; s >= 0; s--) {
			let c = document.createElement("style");
			r && c.setAttribute("nonce", r), c.textContent = e[s], i.insertBefore(c, o || a), o = c, s === 0 && (n || this._styleAnchors.set(this._def, c), t && this._styleAnchors.set(t, c));
		}
	}
	_getStyleAnchor(e) {
		if (!e) return null;
		let t = this._styleAnchors.get(e);
		return t && t.parentNode === this.shadowRoot ? t : (t && this._styleAnchors.delete(e), null);
	}
	_getRootStyleInsertionAnchor(e) {
		for (let t = 0; t < e.childNodes.length; t++) {
			let n = e.childNodes[t];
			if (!(n instanceof HTMLStyleElement)) return n;
		}
		return null;
	}
	_parseSlots() {
		let e = this._slots = {}, t;
		for (; t = this.firstChild;) {
			let n = t.nodeType === 1 && t.getAttribute("slot") || "default";
			(e[n] || (e[n] = [])).push(t), this.removeChild(t);
		}
	}
	_renderSlots() {
		let e = this._getSlots(), t = this._instance.type.__scopeId;
		for (let n = 0; n < e.length; n++) {
			let r = e[n], i = r.getAttribute("name") || "default", a = this._slots[i], o = r.parentNode;
			if (a) for (let e of a) {
				if (t && e.nodeType === 1) {
					let n = t + "-s", r = document.createTreeWalker(e, 1);
					e.setAttribute(n, "");
					let i;
					for (; i = r.nextNode();) i.setAttribute(n, "");
				}
				o.insertBefore(e, r);
			}
			else for (; r.firstChild;) o.insertBefore(r.firstChild, r);
			o.removeChild(r);
		}
	}
	_getSlots() {
		let e = [this];
		this._teleportTargets && e.push(...this._teleportTargets);
		let t = /* @__PURE__ */ new Set();
		for (let n of e) {
			let e = n.querySelectorAll("slot");
			for (let n = 0; n < e.length; n++) t.add(e[n]);
		}
		return Array.from(t);
	}
	_injectChildStyle(e, t) {
		this._applyStyles(e.styles, e, t);
	}
	_beginPatch() {
		this._patching = !0, this._dirty = !1;
	}
	_endPatch() {
		this._patching = !1, this._dirty && this._instance && this._update();
	}
	_hasShadowRoot() {
		return this._def.shadowRoot !== !1;
	}
	_removeChildStyle(e) {}
};
function bl(e) {
	let t = Q();
	return t && t.ce || null;
}
function xl() {
	let e = bl();
	return e && e.shadowRoot;
}
function Sl(e = "$style") {
	{
		let t = Q();
		if (!t) return r;
		let n = t.type.__cssModules;
		return n && n[e] || r;
	}
}
var Cl = /* @__PURE__ */ new WeakMap(), wl = /* @__PURE__ */ new WeakMap(), Tl = /* @__PURE__ */ Symbol("_moveCb"), El = /* @__PURE__ */ Symbol("_enterCb"), Dl = /* @__PURE__ */ ((e) => (delete e.props.mode, e))({
	name: "TransitionGroup",
	props: /* @__PURE__ */ l({}, _c, {
		tag: String,
		moveClass: String
	}),
	setup(e, { slots: t }) {
		let n = Q(), r = Ur(), i, a;
		return Xi(() => {
			if (!i.length) return;
			let t = e.moveClass || `${e.name || "v"}-move`;
			if (!Ml(i[0].el, n.vnode.el, t)) {
				i = [];
				return;
			}
			i.forEach(Ol), i.forEach(kl);
			let r = i.filter(Al);
			Mc(n.vnode.el), r.forEach((e) => {
				let n = e.el, r = n.style;
				wc(n, t), r.transform = r.webkitTransform = r.transitionDuration = "";
				let i = n[Tl] = (e) => {
					e && e.target !== n || (!e || e.propertyName.endsWith("transform")) && (n.removeEventListener("transitionend", i), n[Tl] = null, Tc(n, t));
				};
				n.addEventListener("transitionend", i);
			}), i = [];
		}), () => {
			let o = /* @__PURE__ */ P(e), s = xc(o), c = o.tag || U;
			if (i = [], a) for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.el && t.el instanceof Element && !t.el[Fc] && (i.push(t), ei(t, Zr(t, s, r, n)), Cl.set(t, jl(t.el)));
			}
			a = t.default ? ti(t.default()) : [];
			for (let e = 0; e < a.length; e++) {
				let t = a[e];
				t.key != null && ei(t, Zr(t, s, r, n));
			}
			return Y(c, null, a);
		};
	}
});
function Ol(e) {
	let t = e.el;
	t[Tl] && t[Tl](), t[El] && t[El]();
}
function kl(e) {
	wl.set(e, jl(e.el));
}
function Al(e) {
	let t = Cl.get(e), n = wl.get(e), r = t.left - n.left, i = t.top - n.top;
	if (r || i) {
		let t = e.el, n = t.style, a = t.getBoundingClientRect(), o = 1, s = 1;
		return t.offsetWidth && (o = a.width / t.offsetWidth), t.offsetHeight && (s = a.height / t.offsetHeight), (!Number.isFinite(o) || o === 0) && (o = 1), (!Number.isFinite(s) || s === 0) && (s = 1), Math.abs(o - 1) < .01 && (o = 1), Math.abs(s - 1) < .01 && (s = 1), n.transform = n.webkitTransform = `translate(${r / o}px,${i / s}px)`, n.transitionDuration = "0s", e;
	}
}
function jl(e) {
	let t = e.getBoundingClientRect();
	return {
		left: t.left,
		top: t.top
	};
}
function Ml(e, t, n) {
	let r = e.cloneNode(), i = e[hc];
	i && i.forEach((e) => {
		e.split(/\s+/).forEach((e) => e && r.classList.remove(e));
	}), n.split(/\s+/).forEach((e) => e && r.classList.add(e)), r.style.display = "none";
	let a = t.nodeType === 1 ? t : t.parentNode;
	a.appendChild(r);
	let { hasTransform: o } = kc(r);
	return a.removeChild(r), o;
}
var Nl = (e) => {
	let t = e.props["onUpdate:modelValue"] || !1;
	return p(t) ? (e) => oe(t, e) : t;
};
function Pl(e) {
	e.target.composing = !0;
}
function Fl(e) {
	let t = e.target;
	t.composing && (t.composing = !1, t.dispatchEvent(new Event("input")));
}
var Il = /* @__PURE__ */ Symbol("_assign"), Ll = /* @__PURE__ */ Symbol("_initialValue");
function Rl(e, t, n) {
	return t && (e = e.trim()), n && (e = ce(e)), e;
}
var zl = {
	created(e, { modifiers: { lazy: t, trim: n, number: r } }, i) {
		e.parentNode && (e.type === "text" ? e[Ll] = e.defaultValue.replace(/[\r\n]/g, "") : e.type === "textarea" && (e[Ll] = e.defaultValue.replace(/\r\n?/g, "\n"))), e[Il] = Nl(i);
		let a = r || i.props && i.props.type === "number";
		el(e, t ? "change" : "input", (t) => {
			t.target.composing || e[Il](Rl(e.value, n, a));
		}), (n || a) && el(e, "change", () => {
			e.value = Rl(e.value, n, a);
		}), t || (el(e, "compositionstart", Pl), el(e, "compositionend", Fl), el(e, "change", Fl));
	},
	mounted(e, { value: t, modifiers: { trim: n, number: r } }) {
		let i = t ?? "", a = e[Ll];
		delete e[Ll], a !== void 0 && (e.type === "text" || e.type === "textarea") && e.value !== a ? e[Il](Rl(e.value, n, r)) : e.value = i;
	},
	beforeUpdate(e, { value: t, oldValue: n, modifiers: { lazy: r, trim: i, number: a } }, o) {
		if (e[Il] = Nl(o), e.composing) return;
		let s = (a || e.type === "number") && !/^0\d/.test(e.value) ? ce(e.value) : e.value, c = t ?? "";
		if (s === c) return;
		let l = e.getRootNode();
		(l instanceof Document || l instanceof ShadowRoot) && l.activeElement === e && e.type !== "range" && (r && t === n || i && e.value.trim() === c) || (e.value = c);
	}
}, Bl = {
	deep: !0,
	created(e, t, n) {
		e[Il] = Nl(n), el(e, "change", () => {
			let t = e._modelValue, n = Kl(e), r = e.checked, i = e[Il];
			if (p(t)) {
				let e = Oe(t, n), a = e !== -1;
				if (r && !a) i(t.concat(n));
				else if (!r && a) {
					let n = [...t];
					n.splice(e, 1), i(n);
				}
			} else if (h(t)) {
				let e = new Set(t);
				r ? e.add(n) : e.delete(n), i(e);
			} else i(ql(e, r));
		});
	},
	mounted: Vl,
	beforeUpdate(e, t, n) {
		e[Il] = Nl(n), Vl(e, t, n);
	}
};
function Vl(e, { value: t, oldValue: n }, r) {
	e._modelValue = t;
	let i;
	if (p(t)) i = Oe(t, r.props.value) > -1;
	else if (h(t)) i = t.has(r.props.value);
	else {
		if (t === n) return;
		i = De(t, ql(e, !0));
	}
	e.checked !== i && (e.checked = i);
}
var Hl = {
	created(e, { value: t }, n) {
		e.checked = De(t, n.props.value), e[Il] = Nl(n), el(e, "change", () => {
			e[Il](Kl(e));
		});
	},
	beforeUpdate(e, { value: t, oldValue: n }, r) {
		e[Il] = Nl(r), t !== n && (e.checked = De(t, r.props.value));
	}
}, Ul = {
	deep: !0,
	created(e, { value: t, modifiers: { number: n } }, r) {
		e._modelValue = t, el(e, "change", () => {
			let t = Array.prototype.filter.call(e.options, (e) => e.selected).map((e) => n ? ce(Kl(e)) : Kl(e)), r = e.multiple, i = r ? h(e._modelValue) ? new Set(t) : t : t[0], a = e._pendingValue = [r, r ? p(i) ? t.slice() : t : i];
			try {
				e[Il](i);
			} finally {
				Zn(() => {
					e._pendingValue === a && (e._pendingValue = void 0);
				});
			}
		}), e[Il] = Nl(r);
	},
	mounted(e, { value: t }) {
		Gl(e, t);
	},
	beforeUpdate(e, { value: t }, n) {
		e._modelValue = t, e[Il] = Nl(n);
	},
	updated(e, { value: t }) {
		let n = e._pendingValue;
		e._pendingValue = void 0, (!n || n[0] !== e.multiple || !Wl(t, n[1], n[0])) && Gl(e, t);
	}
};
function Wl(e, t, n) {
	if (!n || p(e)) return De(e, t);
	if (h(e)) {
		if (e.size !== t.length) return !1;
		for (let n of t) if (!e.has(n)) return !1;
		return !0;
	}
	return !1;
}
function Gl(e, t) {
	let n = e.multiple, r = p(t);
	if (!n || r || h(t)) {
		for (let i = 0, a = e.options.length; i < a; i++) {
			let a = e.options[i], o = Kl(a);
			if (n) {
				if (r) {
					let e = typeof o;
					a.selected = e === "string" || e === "number" ? t.some((e) => String(e) === String(o)) : Oe(t, o) > -1;
				} else a.selected = t.has(o);
			} else if (De(Kl(a), t)) {
				e.selectedIndex !== i && (e.selectedIndex = i);
				return;
			}
		}
		!n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
	}
}
function Kl(e) {
	return "_value" in e ? e._value : e.value;
}
function ql(e, t) {
	let n = t ? "_trueValue" : "_falseValue";
	return n in e ? e[n] : t;
}
var Jl = {
	created(e, t, n) {
		Xl(e, t, n, null, "created");
	},
	mounted(e, t, n) {
		Xl(e, t, n, null, "mounted");
	},
	beforeUpdate(e, t, n, r) {
		Xl(e, t, n, r, "beforeUpdate");
	},
	updated(e, t, n, r) {
		Xl(e, t, n, r, "updated");
	}
};
function Yl(e, t) {
	switch (e) {
		case "SELECT": return Ul;
		case "TEXTAREA": return zl;
		default: switch (t) {
			case "checkbox": return Bl;
			case "radio": return Hl;
			default: return zl;
		}
	}
}
function Xl(e, t, n, r, i) {
	let a = Yl(e.tagName, n.props && n.props.type)[i];
	a && a(e, t, n, r);
}
function Zl() {
	zl.getSSRProps = ({ value: e }) => ({ value: e }), Hl.getSSRProps = ({ value: e }, t) => {
		if (t.props && De(t.props.value, e)) return { checked: !0 };
	}, Bl.getSSRProps = ({ value: e }, t) => {
		if (p(e)) {
			if (t.props && Oe(e, t.props.value) > -1) return { checked: !0 };
		} else if (h(e)) {
			if (t.props && e.has(t.props.value)) return { checked: !0 };
		} else if (e) return { checked: !0 };
	}, Jl.getSSRProps = (e, t) => {
		if (typeof t.type != "string") return;
		let n = Yl(t.type.toUpperCase(), t.props && t.props.type);
		if (n.getSSRProps) return n.getSSRProps(e, t);
	};
}
var Ql = [
	"ctrl",
	"shift",
	"alt",
	"meta"
], $l = {
	stop: (e) => e.stopPropagation(),
	prevent: (e) => e.preventDefault(),
	self: (e) => e.target !== e.currentTarget,
	ctrl: (e) => !e.ctrlKey,
	shift: (e) => !e.shiftKey,
	alt: (e) => !e.altKey,
	meta: (e) => !e.metaKey,
	left: (e) => "button" in e && e.button !== 0,
	middle: (e) => "button" in e && e.button !== 1,
	right: (e) => "button" in e && e.button !== 2,
	exact: (e, t) => Ql.some((n) => e[`${n}Key`] && !t.includes(n))
}, eu = (e, t) => {
	if (!e) return e;
	let n = e._withMods ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n, ...r) => {
		for (let e = 0; e < t.length; e++) {
			let r = $l[t[e]];
			if (r && r(n, t)) return;
		}
		return e(n, ...r);
	}));
}, tu = {
	esc: "escape",
	space: " ",
	up: "arrow-up",
	left: "arrow-left",
	right: "arrow-right",
	down: "arrow-down",
	delete: "backspace"
}, nu = (e, t) => {
	let n = e._withKeys ||= {}, r = t.join(".");
	return n[r] || (n[r] = ((n) => {
		if (!("key" in n)) return;
		let r = O(n.key);
		if (t.some((e) => e === r || tu[e] === r)) return e(n);
	}));
}, ru = /* @__PURE__ */ l({ patchProp: fl }, fc), iu, au = !1;
function ou() {
	return iu ||= Po(ru);
}
function su() {
	return iu = au ? iu : Fo(ru), au = !0, iu;
}
var cu = ((...e) => {
	ou().render(...e);
}), lu = ((...e) => {
	su().hydrate(...e);
}), uu = ((...e) => {
	let t = ou().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let r = pu(e);
		if (!r) return;
		let i = t._component;
		!v(i) && !i.render && !i.template && (i.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
		let a = n(r, !1, fu(r));
		return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
	}, t;
}), du = ((...e) => {
	let t = su().createApp(...e), { mount: n } = t;
	return t.mount = (e) => {
		let t = pu(e);
		if (t) return n(t, !0, fu(t));
	}, t;
});
function fu(e) {
	if (e instanceof SVGElement) return "svg";
	if (typeof MathMLElement == "function" && e instanceof MathMLElement) return "mathml";
}
function pu(e) {
	return y(e) ? document.querySelector(e) : e;
}
var mu = !1, hu = () => {
	mu || (mu = !0, Zl(), Rc());
}, gu = /* @__PURE__ */ t({
	BaseTransition: () => Yr,
	BaseTransitionPropsValidators: () => Gr,
	Comment: () => W,
	DeprecationTypes: () => null,
	EffectScope: () => Ne,
	ErrorCodes: () => Rn,
	ErrorTypeStrings: () => tc,
	Fragment: () => U,
	KeepAlive: () => Li,
	ReactiveEffect: () => Re,
	Static: () => as,
	Suspense: () => qo,
	Teleport: () => Rr,
	Text: () => is,
	TrackOpTypes: () => Tn,
	Transition: () => vc,
	TransitionGroup: () => Dl,
	TriggerOpTypes: () => En,
	VueElement: () => yl,
	assertNumber: () => Ln,
	callWithAsyncErrorHandling: () => Vn,
	callWithErrorHandling: () => Bn,
	camelize: () => D,
	capitalize: () => ae,
	cloneVNode: () => ys,
	compatUtils: () => null,
	compile: () => _u,
	computed: () => $,
	createApp: () => uu,
	createBlock: () => q,
	createCommentVNode: () => Z,
	createElementBlock: () => K,
	createElementVNode: () => J,
	createHydrationRenderer: () => Fo,
	createPropsRestProxy: () => Pa,
	createRenderer: () => Po,
	createSSRApp: () => du,
	createSlots: () => fa,
	createStaticVNode: () => bs,
	createTextVNode: () => X,
	createVNode: () => Y,
	customRef: () => _n,
	defineAsyncComponent: () => Pi,
	defineComponent: () => V,
	defineCustomElement: () => gl,
	defineEmits: () => Sa,
	defineExpose: () => Ca,
	defineModel: () => Ea,
	defineOptions: () => wa,
	defineProps: () => xa,
	defineSSRCustomElement: () => _l,
	defineSlots: () => Ta,
	devtools: () => nc,
	effect: () => Ze,
	effectScope: () => Pe,
	getCurrentInstance: () => Q,
	getCurrentScope: () => Fe,
	getCurrentWatcher: () => An,
	getTransitionRawChildren: () => ti,
	guardReactiveProps: () => vs,
	h: () => Ys,
	handleError: () => Hn,
	hasInjectionContext: () => vr,
	hydrate: () => lu,
	hydrateOnIdle: () => Di,
	hydrateOnInteraction: () => ji,
	hydrateOnMediaQuery: () => Ai,
	hydrateOnVisible: () => ki,
	initCustomFormatter: () => Xs,
	initDirectivesForSSR: () => hu,
	inject: () => _r,
	isMemoSame: () => Qs,
	isProxy: () => an,
	isReactive: () => tn,
	isReadonly: () => nn,
	isRef: () => F,
	isRuntimeOnly: () => Hs,
	isShallow: () => rn,
	isVNode: () => fs,
	markRaw: () => on,
	mergeDefaults: () => Ma,
	mergeModels: () => Na,
	mergeProps: () => ws,
	nextTick: () => Zn,
	nodeOps: () => fc,
	normalizeClass: () => ve,
	normalizeProps: () => ye,
	normalizeStyle: () => pe,
	onActivated: () => zi,
	onBeforeMount: () => qi,
	onBeforeUnmount: () => Zi,
	onBeforeUpdate: () => Yi,
	onDeactivated: () => Bi,
	onErrorCaptured: () => na,
	onMounted: () => Ji,
	onRenderTracked: () => ta,
	onRenderTriggered: () => ea,
	onScopeDispose: () => Ie,
	onServerPrefetch: () => $i,
	onUnmounted: () => Qi,
	onUpdated: () => Xi,
	onWatcherCleanup: () => jn,
	openBlock: () => G,
	patchProp: () => fl,
	popScopeId: () => pr,
	provide: () => gr,
	proxyRefs: () => hn,
	pushScopeId: () => fr,
	queuePostFlushCb: () => tr,
	reactive: () => Xt,
	readonly: () => Qt,
	ref: () => I,
	registerRuntimeCompiler: () => Vs,
	render: () => cu,
	renderList: () => da,
	renderSlot: () => pa,
	resolveComponent: () => aa,
	resolveDirective: () => ca,
	resolveDynamicComponent: () => sa,
	resolveFilter: () => null,
	resolveTransitionHooks: () => Zr,
	setBlockTracking: () => us,
	setDevtoolsHook: () => rc,
	setTransitionHooks: () => ei,
	shallowReactive: () => Zt,
	shallowReadonly: () => $t,
	shallowRef: () => ln,
	ssrContextKey: () => yr,
	ssrUtils: () => ic,
	stop: () => Qe,
	toDisplayString: () => j,
	toHandlerKey: () => k,
	toHandlers: () => ha,
	toRaw: () => P,
	toRef: () => xn,
	toRefs: () => vn,
	toValue: () => pn,
	transformVNodeArgs: () => ms,
	triggerRef: () => fn,
	unref: () => L,
	useAttrs: () => ka,
	useCssModule: () => Sl,
	useCssVars: () => Bc,
	useHost: () => bl,
	useId: () => ni,
	useModel: () => to,
	useSSRContext: () => br,
	useShadowRoot: () => xl,
	useSlots: () => Oa,
	useTemplateRef: () => ii,
	useTransitionState: () => Ur,
	vModelCheckbox: () => Bl,
	vModelDynamic: () => Jl,
	vModelRadio: () => Hl,
	vModelSelect: () => Ul,
	vModelText: () => zl,
	vShow: () => Ic,
	version: () => $s,
	warn: () => ec,
	watch: () => B,
	watchEffect: () => xr,
	watchPostEffect: () => Sr,
	watchSyncEffect: () => Cr,
	withAsyncContext: () => Fa,
	withCtx: () => R,
	withDefaults: () => Da,
	withDirectives: () => z,
	withKeys: () => nu,
	withMemo: () => Zs,
	withModifiers: () => eu,
	withScopeId: () => mr
}), _u = () => {};
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/shared/createContext.js
function vu(e, t) {
	let n = typeof e == "string" && !t ? `${e}Context` : t, r = Symbol(n);
	return [(t) => {
		let n = _r(r, t);
		if (n || n === null) return n;
		throw Error(`Injection \`${r.toString()}\` not found. Component must be used within ${Array.isArray(e) ? `one of the following components: ${e.join(", ")}` : `\`${e}\``}`);
	}, (e) => (gr(r, e), e)];
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/shared/getActiveElement.js
function yu() {
	let e = document.activeElement;
	if (e == null) return null;
	for (; e != null && e.shadowRoot != null && e.shadowRoot.activeElement != null;) e = e.shadowRoot.activeElement;
	return e;
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/shared/handleAndDispatchCustomEvent.js
function bu(e, t, n) {
	let r = n.originalEvent.target, i = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && r.addEventListener(e, t, { once: !0 }), r.dispatchEvent(i);
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/shared/nullish.js
function xu(e) {
	return e == null;
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/@vueuse+shared@14.4.0_vue@3.5.43/node_modules/@vueuse/shared/dist/index.js
function Su(e, t) {
	return Fe() ? (Ie(e, t), !0) : !1;
}
function Cu(e) {
	let t = !1, n, r = Pe(!0);
	return ((...i) => (t ||= (n = r.run(() => e(...i)), !0), n));
}
var wu = typeof window < "u" && typeof document < "u";
typeof WorkerGlobalScope < "u" && globalThis instanceof WorkerGlobalScope;
var Tu = (e) => e !== void 0, Eu = Object.prototype.toString, Du = (e) => Eu.call(e) === "[object Object]", Ou = /* #__PURE__ */ ku();
function ku() {
	var e, t;
	return wu && !!((e = window) != null && (e = e.navigator) != null && e.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((t = window) == null || (t = t.navigator) == null ? void 0 : t.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window?.navigator.userAgent));
}
function Au(e) {
	return Array.isArray(e) ? e : [e];
}
function ju(e) {
	return e || Q();
}
function Mu(e) {
	if (!wu) return e;
	let t = 0, n, r, i = () => {
		--t, r && t <= 0 && (r.stop(), n = void 0, r = void 0);
	};
	return ((...a) => (t += 1, r || (r = Pe(!0), n = r.run(() => e(...a))), Su(i), n));
}
function Nu(e, t) {
	ju(t) && Zi(e, t);
}
function Pu(e, t, n) {
	return B(e, t, {
		...n,
		immediate: !0
	});
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/@vueuse+core@14.4.0_vue@3.5.43/node_modules/@vueuse/core/dist/index.js
var Fu = wu ? window : void 0;
wu && window.document, wu && window.navigator, wu && window.location;
function Iu(e) {
	let t = pn(e);
	return t?.$el ?? t;
}
function Lu(...e) {
	let t = (e, t, n, r) => (e.addEventListener(t, n, r), () => e.removeEventListener(t, n, r)), n = $(() => {
		let t = Au(pn(e[0])).filter((e) => e != null);
		return t.every((e) => typeof e != "string") ? t : void 0;
	});
	return Pu(() => [
		n.value?.map((e) => Iu(e)) ?? [Fu].filter((e) => e != null),
		Au(pn(n.value ? e[1] : e[0])),
		Au(L(n.value ? e[2] : e[1])),
		pn(n.value ? e[3] : e[2])
	], ([e, n, r, i], a, o) => {
		if (!e?.length || !n?.length || !r?.length) return;
		let s = Du(i) ? { ...i } : i, c = e.flatMap((e) => n.flatMap((n) => r.map((r) => t(e, n, r, s))));
		o(() => {
			c.forEach((e) => e());
		});
	}, { flush: "post" });
}
function Ru() {
	let e = /* @__PURE__ */ ln(!1), t = Q();
	return t && Ji(() => {
		e.value = !0;
	}, t), e;
}
function zu(e) {
	return typeof e == "function" ? e : typeof e == "string" ? (t) => t.key === e : Array.isArray(e) ? (t) => e.includes(t.key) : () => !0;
}
function Bu(...e) {
	let t, n, r = {};
	e.length === 3 ? (t = e[0], n = e[1], r = e[2]) : e.length === 2 ? typeof e[1] == "object" ? (t = !0, n = e[0], r = e[1]) : (t = e[0], n = e[1]) : (t = !0, n = e[0]);
	let { target: i = Fu, eventName: a = "keydown", passive: o = !1, dedupe: s = !1 } = r, c = zu(t);
	return Lu(i, a, (e) => {
		e.repeat && pn(s) || c(e) && n(e);
	}, o);
}
function Vu(e) {
	return JSON.parse(JSON.stringify(e));
}
function Hu(e, t, n, r = {}) {
	var i, a;
	let { clone: o = !1, passive: s = !1, eventName: c, deep: l = !1, defaultValue: u, shouldEmit: d } = r, f = Q(), p = n || f?.emit || (f == null || (i = f.$emit) == null ? void 0 : i.bind(f)) || (f == null || (a = f.proxy) == null || (a = a.$emit) == null ? void 0 : a.bind(f?.proxy)), m = c;
	t ||= "modelValue", m ||= `update:${t.toString()}`;
	let h = (e) => o ? typeof o == "function" ? o(e) : Vu(e) : e, g = () => Tu(e[t]) ? h(e[t]) : u, _ = (e) => {
		d ? d(e) && p(m, e) : p(m, e);
	};
	if (s) {
		let n = /* @__PURE__ */ I(g()), r = !1;
		return B(() => e[t], (e) => {
			r || (r = !0, n.value = h(e), Zn(() => r = !1));
		}), B(n, (n) => {
			!r && (n !== e[t] || l) && _(n);
		}, { deep: l }), n;
	}
	return $({
		get() {
			return g();
		},
		set(e) {
			_(e);
		}
	});
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/shared/renderSlotFragments.js
function Uu(e) {
	return e ? e.flatMap((e) => e.type === U ? Uu(e.children) : [e]) : [];
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/ConfigProvider/ConfigProvider.js
var [Wu, Gu] = /*#__PURE__*/ vu("ConfigProvider"), Ku = /*#__PURE__*/ Xt({
	layersRoot: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	originalBodyPointerEvents: void 0,
	branches: /* @__PURE__ */ new Set()
});
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/defu@6.1.7/node_modules/defu/dist/defu.mjs
function qu(e) {
	if (typeof e != "object" || !e) return !1;
	let t = Object.getPrototypeOf(e);
	return t !== null && t !== Object.prototype && Object.getPrototypeOf(t) !== null || Symbol.iterator in e ? !1 : Symbol.toStringTag in e ? Object.prototype.toString.call(e) === "[object Module]" : !0;
}
function Ju(e, t, n = ".", r) {
	if (!qu(t)) return Ju(e, {}, n, r);
	let i = { ...t };
	for (let t of Object.keys(e)) {
		if (t === "__proto__" || t === "constructor") continue;
		let a = e[t];
		a != null && (r && r(i, t, a, n) || (i[t] = Array.isArray(a) && Array.isArray(i[t]) ? [...a, ...i[t]] : qu(a) && qu(i[t]) ? Ju(a, i[t], (n ? `${n}.` : "") + t.toString(), r) : a));
	}
	return i;
}
function Yu(e) {
	return (...t) => t.reduce((t, n) => Ju(t, n, "", e), {});
}
var Xu = Yu(), Zu = Mu(() => {
	let e = /* @__PURE__ */ I(/* @__PURE__ */ new Map()), t = /* @__PURE__ */ I(), n = $(() => {
		for (let t of e.value.values()) if (t) return !0;
		return !1;
	}), r = Wu({ scrollBody: /* @__PURE__ */ I(!0) }), i = null, a = () => {
		document.body.style.paddingRight = "", document.body.style.marginRight = "", Ku.layersWithOutsidePointerEventsDisabled.size === 0 && (document.body.style.pointerEvents = ""), document.documentElement.style.removeProperty("--scrollbar-width"), document.body.style.overflow = t.value ?? "", Ou && i?.(), t.value = void 0;
	};
	return B(n, (e, o) => {
		if (!wu) return;
		if (!e) {
			o && a();
			return;
		}
		t.value === void 0 && (t.value = document.body.style.overflow);
		let s = window.innerWidth - document.documentElement.clientWidth, c = {
			padding: s,
			margin: 0
		}, l = r.scrollBody?.value ? typeof r.scrollBody.value == "object" ? Xu({
			padding: r.scrollBody.value.padding === !0 ? s : r.scrollBody.value.padding,
			margin: r.scrollBody.value.margin === !0 ? s : r.scrollBody.value.margin
		}, c) : c : {
			padding: 0,
			margin: 0
		};
		s > 0 && (document.body.style.paddingRight = typeof l.padding == "number" ? `${l.padding}px` : String(l.padding), document.body.style.marginRight = typeof l.margin == "number" ? `${l.margin}px` : String(l.margin), document.documentElement.style.setProperty("--scrollbar-width", `${s}px`), document.body.style.overflow = "hidden"), Ou && (i = Lu(document, "touchmove", (e) => ed(e), { passive: !1 })), Zn(() => {
			n.value && (document.body.style.pointerEvents = "none", document.body.style.overflow = "hidden");
		});
	}, {
		immediate: !0,
		flush: "sync"
	}), e;
});
function Qu(e) {
	let t = Math.random().toString(36).substring(2, 7), n = Zu();
	n.value.set(t, e ?? !1);
	let r = $({
		get: () => n.value.get(t) ?? !1,
		set: (e) => n.value.set(t, e)
	});
	return Nu(() => {
		n.value.delete(t);
	}), r;
}
function $u(e) {
	let t = window.getComputedStyle(e);
	if (t.overflowX === "scroll" || t.overflowY === "scroll" || t.overflowX === "auto" && e.clientWidth < e.scrollWidth || t.overflowY === "auto" && e.clientHeight < e.scrollHeight) return !0;
	{
		let t = e.parentNode;
		return !(t instanceof Element) || t.tagName === "BODY" ? !1 : $u(t);
	}
}
function ed(e) {
	let t = e || window.event, n = t.target;
	return n instanceof Element && $u(n) ? !1 : t.touches.length > 1 || (t.preventDefault && t.cancelable && t.preventDefault(), !1);
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/shared/useEmitAsProps.js
function td(e) {
	let t = Q(), n = t?.type.emits, r = {};
	return n?.length || console.warn(`No emitted event found. Please check component: ${t?.type.__name}`), n?.forEach((t) => {
		r[k(D(t))] = (...n) => e(t, ...n);
	}), r;
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/shared/useForwardExpose.js
function nd() {
	let e = Q(), t = /* @__PURE__ */ I(), n = $(() => r());
	Xi(() => {
		n.value !== r() && fn(t);
	});
	function r() {
		return t.value && "$el" in t.value && ["#text", "#comment"].includes(t.value.$el.nodeName) ? t.value.$el.nextElementSibling : Iu(t);
	}
	let i = Object.assign({}, e.exposed), a = {};
	for (let t in e.props) Object.defineProperty(a, t, {
		enumerable: !0,
		configurable: !0,
		get: () => e.props[t]
	});
	if (Object.keys(i).length > 0) for (let e in i) Object.defineProperty(a, e, {
		enumerable: !0,
		configurable: !0,
		get: () => i[e]
	});
	Object.defineProperty(a, "$el", {
		enumerable: !0,
		configurable: !0,
		get: () => e.vnode.el
	}), e.exposed = a;
	function o(n) {
		if (t.value = n, n && (Object.defineProperty(a, "$el", {
			enumerable: !0,
			configurable: !0,
			get: () => n instanceof Element ? n : n.$el
		}), !(n instanceof Element) && !Object.hasOwn(n, "$el"))) {
			let t = n.$.exposed, r = Object.assign({}, a);
			for (let e in t) Object.defineProperty(r, e, {
				enumerable: !0,
				configurable: !0,
				get: () => t[e]
			});
			e.exposed = r;
		}
	}
	return {
		forwardRef: o,
		currentRef: t,
		currentElement: n
	};
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/aria-hidden@1.2.6/node_modules/aria-hidden/dist/es2015/index.js
var rd = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, id = /* @__PURE__ */ new WeakMap(), ad = /* @__PURE__ */ new WeakMap(), od = {}, sd = 0, cd = function(e) {
	return e && (e.host || cd(e.parentNode));
}, ld = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = cd(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, ud = function(e, t, n, r) {
	var i = ld(t, Array.isArray(e) ? e : [e]);
	od[n] || (od[n] = /* @__PURE__ */ new WeakMap());
	var a = od[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		e && !s.has(e) && (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		e && !c.has(e) && Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (id.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				id.set(e, c), a.set(e, l), o.push(e), c === 1 && i && ad.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), sd++, function() {
		o.forEach(function(e) {
			var t = id.get(e) - 1, i = a.get(e) - 1;
			id.set(e, t), a.set(e, i), t || (ad.has(e) || e.removeAttribute(r), ad.delete(e)), i || e.removeAttribute(n);
		}), sd--, sd || (id = /* @__PURE__ */ new WeakMap(), id = /* @__PURE__ */ new WeakMap(), ad = /* @__PURE__ */ new WeakMap(), od = {});
	};
}, dd = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || rd(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), ud(r, i, n, "aria-hidden")) : function() {
		return null;
	};
};
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/shared/useHideOthers.js
function fd(e) {
	let t;
	B(() => Iu(e), (e) => {
		let n = !1;
		try {
			n = !!e?.closest("[popover]:not(:popover-open)");
		} catch {}
		e && !n ? t = dd(e) : t && t();
	}), Qi(() => {
		t && t();
	});
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/shared/useId.js
var pd = 0;
function md(e, t = "reka") {
	if (e) return e;
	let n, r = Wu({ useId: void 0 });
	return n = r.useId ? r.useId() : "useId" in gu ? ni?.() : `${++pd}`, t ? `${t}-${n}` : n;
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/shared/useStateMachine.js
function hd(e, t) {
	let n = /* @__PURE__ */ I(e);
	function r(e) {
		return t[n.value][e] ?? n.value;
	}
	return {
		state: n,
		dispatch: (e) => {
			n.value = r(e);
		}
	};
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/Presence/usePresence.js
function gd(e, t) {
	let n = /* @__PURE__ */ I({}), r = /* @__PURE__ */ I("none"), i = /* @__PURE__ */ I(e), a = e.value ? "mounted" : "unmounted", o, s = t.value?.ownerDocument.defaultView ?? Fu, { state: c, dispatch: l } = hd(a, {
		mounted: {
			UNMOUNT: "unmounted",
			ANIMATION_OUT: "unmountSuspended"
		},
		unmountSuspended: {
			MOUNT: "mounted",
			ANIMATION_END: "unmounted"
		},
		unmounted: { MOUNT: "mounted" }
	}), u = (e) => {
		if (wu) {
			let n = new CustomEvent(e, {
				bubbles: !1,
				cancelable: !1
			});
			t.value?.dispatchEvent(n);
		}
	};
	B(e, async (e, i) => {
		let a = i !== e;
		if (await Zn(), a) {
			let a = r.value, o = _d(t.value);
			e ? (l("MOUNT"), u("enter"), o === "none" && u("after-enter")) : o === "none" || o === "undefined" || n.value?.display === "none" ? (l("UNMOUNT"), u("leave"), u("after-leave")) : i && a !== o ? (l("ANIMATION_OUT"), u("leave")) : (l("UNMOUNT"), u("after-leave"));
		}
	}, { immediate: !0 });
	let d = (e) => {
		if (e.target !== t.value) return;
		let n = _d(t.value), r = n.includes(CSS.escape(e.animationName)), a = c.value === "mounted" ? "enter" : "leave";
		if (r && (u(`after-${a}`), l("ANIMATION_END"), !i.value)) {
			let e = t.value.style.animationFillMode;
			t.value.style.animationFillMode = "forwards", o = s?.setTimeout(() => {
				t.value?.style.animationFillMode === "forwards" && (t.value.style.animationFillMode = e);
			});
		}
		n === "none" && l("ANIMATION_END");
	}, f = (e) => {
		e.target === t.value && (r.value = _d(t.value));
	}, p = B(t, (e, t) => {
		e ? (n.value = getComputedStyle(e), e.addEventListener("animationstart", f), e.addEventListener("animationcancel", d), e.addEventListener("animationend", d)) : (l("ANIMATION_END"), o !== void 0 && s?.clearTimeout(o), t?.removeEventListener("animationstart", f), t?.removeEventListener("animationcancel", d), t?.removeEventListener("animationend", d));
	}, { immediate: !0 }), m = B(c, () => {
		let e = _d(t.value);
		r.value = c.value === "mounted" ? e : "none";
	});
	return Qi(() => {
		p(), m(), t.value && (t.value.removeEventListener("animationstart", f), t.value.removeEventListener("animationcancel", d), t.value.removeEventListener("animationend", d)), o !== void 0 && s?.clearTimeout(o);
	}), { isPresent: $(() => ["mounted", "unmountSuspended"].includes(c.value)) };
}
function _d(e) {
	return e && getComputedStyle(e).animationName || "none";
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/Presence/Presence.js
var vd = /*#__PURE__*/ V({
	name: "Presence",
	props: {
		present: {
			type: Boolean,
			required: !0
		},
		forceMount: { type: Boolean }
	},
	slots: {},
	setup(e, { slots: t, expose: n }) {
		let { present: r, forceMount: i } = /* @__PURE__ */ vn(e), a = /* @__PURE__ */ I(), { isPresent: o } = gd(r, a);
		n({ present: o });
		let s = t.default({ present: o.value });
		s = Uu(s || []);
		let c = Q();
		if (s && s?.length > 1) {
			let e = c?.parent?.type.name ? `<${c.parent.type.name} />` : "component";
			throw Error([
				`Detected an invalid children for \`${e}\` for  \`Presence\` component.`,
				"",
				"Note: Presence works similarly to `v-if` directly, but it waits for animation/transition to finished before unmounting. So it expect only one direct child of valid VNode type.",
				"You can apply a few solutions:",
				["Provide a single child element so that `presence` directive attach correctly.", "Ensure the first child is an actual element instead of a raw text node or comment node."].map((e) => `  - ${e}`).join("\n")
			].join("\n"));
		}
		return () => i.value || r.value || o.value ? Ys(t.default({ present: o.value })[0], { ref: (e) => {
			let t = Iu(e);
			return t?.hasAttribute === void 0 || (t?.hasAttribute("data-reka-popper-content-wrapper") ? a.value = t.firstElementChild : a.value = t), t;
		} }) : null;
	}
}), yd = /*#__PURE__*/ V({
	name: "PrimitiveSlot",
	inheritAttrs: !1,
	setup(e, { attrs: t, slots: n }) {
		return () => {
			if (!n.default) return null;
			let e = Uu(n.default()), r = e.findIndex((e) => e.type !== W);
			if (r === -1) return e;
			let i = e[r];
			delete i.props?.ref;
			let a = i.props ? ws(t, i.props) : t, o = ys({
				...i,
				props: {}
			}, a);
			return e.length === 1 ? o : (e[r] = o, e);
		};
	}
}), bd = [
	"area",
	"img",
	"input"
], xd = /*#__PURE__*/ V({
	name: "Primitive",
	inheritAttrs: !1,
	props: {
		asChild: {
			type: Boolean,
			default: !1
		},
		as: {
			type: [String, Object],
			default: "div"
		}
	},
	setup(e, { attrs: t, slots: n }) {
		let r = e.asChild ? "template" : e.as;
		return typeof r == "string" && bd.includes(r) ? () => Ys(r, t) : r === "template" ? () => Ys(yd, t, { default: n.default }) : () => Ys(e.as, t, { default: n.default });
	}
}), [Sd, Cd] = /*#__PURE__*/ vu("DialogRoot"), wd = /* @__PURE__ */ V({
	inheritAttrs: !1,
	__name: "DialogRoot",
	props: {
		open: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		defaultOpen: {
			type: Boolean,
			required: !1,
			default: !1
		},
		modal: {
			type: Boolean,
			required: !1,
			default: !0
		},
		unmountOnHide: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: ["update:open"],
	setup(e, { emit: t }) {
		let n = e, r = Hu(n, "open", t, {
			defaultValue: n.defaultOpen,
			passive: n.open === void 0
		}), i = /* @__PURE__ */ I(), a = /* @__PURE__ */ I(), { modal: o, unmountOnHide: s } = /* @__PURE__ */ vn(n);
		return Cd({
			open: r,
			modal: o,
			unmountOnHide: s,
			openModal: () => {
				r.value = !0;
			},
			onOpenChange: (e) => {
				r.value = e;
			},
			onOpenToggle: () => {
				r.value = !r.value;
			},
			contentId: "",
			titleId: "",
			descriptionId: "",
			triggerElement: i,
			contentElement: a
		}), (e, t) => pa(e.$slots, "default", {
			open: L(r),
			close: () => r.value = !1
		});
	}
}), Td = /* @__PURE__ */ V({
	__name: "DialogClose",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "button"
		}
	},
	setup(e) {
		let t = e;
		nd();
		let n = Sd();
		return (e, r) => (G(), q(L(xd), ws(t, {
			type: e.as === "button" ? "button" : void 0,
			onClick: r[0] ||= (e) => L(n).onOpenChange(!1)
		}), {
			default: R(() => [pa(e.$slots, "default")]),
			_: 3
		}, 16, ["type"]));
	}
}), Ed = "dismissableLayer.pointerDownOutside", Dd = "dismissableLayer.focusOutside";
function Od(e, t) {
	if (!(t instanceof Element)) return !1;
	if (e.contains(t)) return !0;
	let n = t.closest("[data-dismissable-layer]"), r = e.dataset.dismissableLayer === "" ? e : e.querySelector("[data-dismissable-layer]"), i = Array.from(e.ownerDocument.querySelectorAll("[data-dismissable-layer]"));
	return !!(n && (r === n || i.indexOf(r) < i.indexOf(n)));
}
function kd(e, t, n = !0) {
	let r = t?.value?.ownerDocument ?? globalThis?.document, i = /* @__PURE__ */ I(!1), a = /* @__PURE__ */ I(() => {});
	return xr((o) => {
		if (!wu || !pn(n)) return;
		let s = async (n) => {
			let o = n.target;
			if (t?.value && o) {
				if (Od(t.value, o)) {
					r.removeEventListener("click", a.value), i.value = !1;
					return;
				}
				if (n.target && !i.value) {
					let t = { originalEvent: n };
					function i() {
						bu(Ed, e, t);
					}
					n.pointerType === "touch" ? (r.removeEventListener("click", a.value), a.value = i, r.addEventListener("click", a.value, { once: !0 })) : i();
				} else r.removeEventListener("click", a.value);
				i.value = !1;
			}
		}, c = window.setTimeout(() => {
			r.addEventListener("pointerdown", s);
		}, 0);
		o(() => {
			window.clearTimeout(c), r.removeEventListener("pointerdown", s), r.removeEventListener("click", a.value);
		});
	}), { onPointerDownCapture: () => {
		pn(n) && (i.value = !0);
	} };
}
function Ad(e, t, n = !0) {
	let r = t?.value?.ownerDocument ?? globalThis?.document, i = /* @__PURE__ */ I(!1);
	return xr((a) => {
		if (!wu || !pn(n)) return;
		let o = async (n) => {
			if (!t?.value) return;
			await Zn(), await Zn();
			let r = n.target;
			t.value && r && !Od(t.value, r) && n.target && !i.value && bu(Dd, e, { originalEvent: n });
		};
		r.addEventListener("focusin", o), a(() => r.removeEventListener("focusin", o));
	}), {
		onFocusCapture: () => {
			pn(n) && (i.value = !0);
		},
		onBlurCapture: () => {
			pn(n) && (i.value = !1);
		}
	};
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/DismissableLayer/DismissableLayer.js
var jd = /* @__PURE__ */ V({
	__name: "DismissableLayer",
	props: {
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"dismiss"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, { forwardRef: i, currentElement: a } = nd(), o = $(() => a.value?.ownerDocument ?? globalThis.document), s = $(() => Ku.layersRoot), c = $(() => a.value ? Array.from(s.value).indexOf(a.value) : -1), l = $(() => Ku.layersWithOutsidePointerEventsDisabled.size > 0), u = $(() => {
			let e = Array.from(s.value), [t] = [...Ku.layersWithOutsidePointerEventsDisabled].slice(-1), n = e.indexOf(t);
			return c.value >= n;
		}), d = kd(async (e) => {
			let t = [...Ku.branches].some((t) => t?.contains(e.target));
			n.present && u.value && !t && (r("pointerDownOutside", e), r("interactOutside", e), await Zn(), e.defaultPrevented || r("dismiss"));
		}, a, () => n.present), f = Ad((e) => {
			let t = [...Ku.branches].some((t) => t?.contains(e.target));
			n.present && !t && (r("focusOutside", e), r("interactOutside", e), e.defaultPrevented || r("dismiss"));
		}, a);
		return Bu("Escape", (e) => {
			n.present && c.value === s.value.size - 1 && (r("escapeKeyDown", e), e.defaultPrevented || r("dismiss"));
		}), B([
			a,
			() => n.disableOutsidePointerEvents,
			() => n.present
		], ([e, t, n], r, i) => {
			e && n && t && (Ku.layersWithOutsidePointerEventsDisabled.size === 0 && (Ku.originalBodyPointerEvents = o.value.body.style.pointerEvents, o.value.body.style.pointerEvents = "none"), Ku.layersWithOutsidePointerEventsDisabled.add(e), i(() => {
				Ku.layersWithOutsidePointerEventsDisabled.delete(e), Ku.layersWithOutsidePointerEventsDisabled.size === 0 && !xu(Ku.originalBodyPointerEvents) && (o.value.body.style.pointerEvents = Ku.originalBodyPointerEvents);
			}));
		}, { immediate: !0 }), B([a, () => n.present], ([e, t], n, r) => {
			e && t && (s.value.add(e), r(() => {
				s.value.delete(e);
			}));
		}, { immediate: !0 }), xr((e) => {
			e(() => {
				a.value && (s.value.delete(a.value), Ku.layersWithOutsidePointerEventsDisabled.delete(a.value));
			});
		}), (e, t) => (G(), q(L(xd), {
			ref: L(i),
			"as-child": e.asChild,
			as: e.as,
			"data-dismissable-layer": "",
			style: pe({ pointerEvents: l.value ? u.value ? "auto" : "none" : void 0 }),
			onFocusCapture: L(f).onFocusCapture,
			onBlurCapture: L(f).onBlurCapture,
			onPointerdownCapture: L(d).onPointerDownCapture
		}, {
			default: R(() => [pa(e.$slots, "default")]),
			_: 3
		}, 8, [
			"as-child",
			"as",
			"style",
			"onFocusCapture",
			"onBlurCapture",
			"onPointerdownCapture"
		]));
	}
}), Md = Cu(() => /* @__PURE__ */ I([]));
function Nd() {
	let e = Md();
	return {
		add(t) {
			let n = e.value[0];
			t !== n && n?.pause(), e.value = Pd(e.value, t), e.value.unshift(t);
		},
		remove(t) {
			e.value = Pd(e.value, t), e.value[0]?.resume();
		}
	};
}
function Pd(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/FocusScope/utils.js
var Fd = "focusScope.autoFocusOnMount", Id = "focusScope.autoFocusOnUnmount", Ld = {
	bubbles: !1,
	cancelable: !0
};
function Rd(e, { select: t = !1 } = {}) {
	let n = yu();
	for (let r of e) if (Wd(r, { select: t }), yu() !== n) return !0;
}
function zd(e) {
	let t = Bd(e);
	return [Vd(t, e), Vd(t.reverse(), e)];
}
function Bd(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: (e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	} });
	for (; n.nextNode();) t.push(n.currentNode);
	return t;
}
function Vd(e, t) {
	for (let n of e) if (!Hd(n, { upTo: t })) return n;
}
function Hd(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
function Ud(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
function Wd(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = yu();
		e.focus({ preventScroll: !0 }), e !== n && Ud(e) && t && e.select();
	}
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/FocusScope/FocusScope.js
var Gd = /* @__PURE__ */ V({
	__name: "FocusScope",
	props: {
		loop: {
			type: Boolean,
			required: !1,
			default: !1
		},
		trapped: {
			type: Boolean,
			required: !1,
			default: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: ["mountAutoFocus", "unmountAutoFocus"],
	setup(e, { emit: t }) {
		let n = e, r = t, { currentRef: i, currentElement: a } = nd(), o = /* @__PURE__ */ I(null), s = Nd(), c = /*#__PURE__*/ Xt({
			paused: !1,
			pause() {
				this.paused = !0;
			},
			resume() {
				this.paused = !1;
			}
		});
		xr((e) => {
			if (!wu) return;
			let t = a.value;
			if (!n.trapped) return;
			function r(e) {
				if (c.paused || !t) return;
				let n = e.target;
				t.contains(n) ? o.value = n : Wd(o.value, { select: !0 });
			}
			function i(e) {
				if (c.paused || !t) return;
				let n = e.relatedTarget;
				n !== null && (t.contains(n) || Wd(o.value, { select: !0 }));
			}
			function s(e) {
				let n = o.value;
				if (n === null || !e.some((e) => e.removedNodes.length > 0)) return;
				let r = yu();
				r && t.contains(r) || t.contains(n) || Wd(t);
			}
			document.addEventListener("focusin", r), document.addEventListener("focusout", i);
			let l = new MutationObserver(s);
			t && l.observe(t, {
				childList: !0,
				subtree: !0
			}), e(() => {
				document.removeEventListener("focusin", r), document.removeEventListener("focusout", i), l.disconnect();
			});
		});
		function l(e, t) {
			let n = new CustomEvent(Fd, Ld), i = (e) => r("mountAutoFocus", e);
			e.addEventListener(Fd, i), e.dispatchEvent(n), e.removeEventListener(Fd, i), n.defaultPrevented || (Rd(Bd(e), { select: !0 }), yu() === t && Wd(e));
		}
		xr(async (e) => {
			let t = a.value;
			if (await Zn(), !t) return;
			n.present !== !1 && s.add(c);
			let i = yu();
			!t.contains(i) && n.present !== !1 && l(t, i), e(() => {
				let e = new CustomEvent(Id, Ld), n = (e) => {
					r("unmountAutoFocus", e);
				};
				t.addEventListener(Id, n), t.dispatchEvent(e), t.setAttribute("data-focus-scope-unmounting", ""), setTimeout(() => {
					e.defaultPrevented || Wd(i ?? document.body, { select: !0 }), t.removeEventListener(Id, n), s.remove(c), t.removeAttribute("data-focus-scope-unmounting");
				}, 0);
			});
		}), B(() => n.present, async (e, t) => {
			if (!wu) return;
			if (e === !1 && t === !0) {
				s.remove(c);
				return;
			}
			if (e !== !0 || t !== !1) return;
			s.add(c), await Zn();
			let n = a.value;
			if (!n) return;
			let r = yu();
			n.contains(r) || l(n, r);
		});
		function u(e) {
			if (!n.loop && !n.trapped || c.paused) return;
			let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, r = yu();
			if (t && r) {
				let t = e.currentTarget, [i, a] = zd(t);
				i && a ? !e.shiftKey && r === a ? (e.preventDefault(), n.loop && Wd(i, { select: !0 })) : e.shiftKey && r === i && (e.preventDefault(), n.loop && Wd(a, { select: !0 })) : r === t && e.preventDefault();
			}
		}
		return (e, t) => (G(), q(L(xd), {
			ref_key: "currentRef",
			ref: i,
			tabindex: "-1",
			"as-child": e.asChild,
			as: e.as,
			onKeydown: u
		}, {
			default: R(() => [pa(e.$slots, "default")]),
			_: 3
		}, 8, ["as-child", "as"]));
	}
}), Kd = ["Enter", " "], qd = [
	"ArrowDown",
	"PageUp",
	"Home"
], Jd = [
	"ArrowUp",
	"PageDown",
	"End"
];
[...qd, ...Jd], [...Kd], [...Kd];
function Yd(e) {
	return e ? "open" : "closed";
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/reka-ui@2.10.5_vue@3.5.43/node_modules/reka-ui/dist/Dialog/DialogContentImpl.js
var Xd = /* @__PURE__ */ V({
	__name: "DialogContentImpl",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Sd(), { forwardRef: a, currentElement: o } = nd();
		return i.titleId ||= md(void 0, "reka-dialog-title"), i.descriptionId ||= md(void 0, "reka-dialog-description"), Ji(() => {
			i.contentElement = o, yu() !== document.body && (i.triggerElement.value = yu());
		}), (e, t) => (G(), q(L(Gd), {
			"as-child": "",
			loop: "",
			trapped: n.trapFocus,
			present: n.present,
			onMountAutoFocus: t[5] ||= (e) => r("openAutoFocus", e),
			onUnmountAutoFocus: t[6] ||= (e) => r("closeAutoFocus", e)
		}, {
			default: R(() => [Y(L(jd), ws({
				id: L(i).contentId,
				ref: L(a),
				as: e.as,
				"as-child": e.asChild,
				present: n.present,
				"disable-outside-pointer-events": e.disableOutsidePointerEvents,
				role: "dialog",
				"aria-describedby": L(i).descriptionId,
				"aria-labelledby": L(i).titleId,
				"data-state": L(Yd)(L(i).open.value)
			}, e.$attrs, {
				onDismiss: t[0] ||= (e) => L(i).onOpenChange(!1),
				onEscapeKeyDown: t[1] ||= (e) => r("escapeKeyDown", e),
				onFocusOutside: t[2] ||= (e) => r("focusOutside", e),
				onInteractOutside: t[3] ||= (e) => r("interactOutside", e),
				onPointerDownOutside: t[4] ||= (e) => r("pointerDownOutside", e)
			}), {
				default: R(() => [pa(e.$slots, "default")]),
				_: 3
			}, 16, [
				"id",
				"as",
				"as-child",
				"present",
				"disable-outside-pointer-events",
				"aria-describedby",
				"aria-labelledby",
				"data-state"
			])]),
			_: 3
		}, 8, ["trapped", "present"]));
	}
}), Zd = /* @__PURE__ */ V({
	__name: "DialogContentModal",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: !0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Sd(), a = td(r), { forwardRef: o, currentElement: s } = nd();
		fd($(() => n.present ? s.value : void 0));
		let c = $(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return B(() => n.present, (e, t) => {
			!e && t && i.triggerElement.value?.focus();
		}), (e, t) => (G(), q(Xd, ws({
			...c.value,
			...L(a)
		}, {
			ref: L(o),
			present: e.present,
			"trap-focus": L(i).open.value,
			"disable-outside-pointer-events": n.disableOutsidePointerEvents,
			onCloseAutoFocus: t[0] ||= (e) => {
				e.defaultPrevented || (e.preventDefault(), L(i).triggerElement.value?.focus());
			},
			onPointerDownOutside: t[1] ||= (e) => {
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0;
				(t.button === 2 || n) && e.preventDefault();
			},
			onFocusOutside: t[2] ||= (e) => {
				e.preventDefault();
			}
		}), {
			default: R(() => [pa(e.$slots, "default")]),
			_: 3
		}, 16, [
			"present",
			"trap-focus",
			"disable-outside-pointer-events"
		]));
	}
}), Qd = /* @__PURE__ */ V({
	__name: "DialogContentNonModal",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		trapFocus: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !0
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = td(t);
		nd();
		let i = Sd(), a = /* @__PURE__ */ I(!1), o = /* @__PURE__ */ I(!1), s = $(() => {
			let { present: e, ...t } = n;
			return t;
		});
		return B(() => n.present, (e, t) => {
			!e && t && (a.value || i.triggerElement.value?.focus(), a.value = !1, o.value = !1);
		}), (e, t) => (G(), q(Xd, ws({
			...s.value,
			...L(r)
		}, {
			present: e.present,
			"trap-focus": !1,
			"disable-outside-pointer-events": !1,
			onCloseAutoFocus: t[0] ||= (e) => {
				e.defaultPrevented || (a.value || L(i).triggerElement.value?.focus(), e.preventDefault()), a.value = !1, o.value = !1;
			},
			onInteractOutside: t[1] ||= (e) => {
				e.defaultPrevented || (a.value = !0, e.detail.originalEvent.type === "pointerdown" && (o.value = !0));
				let t = e.target;
				L(i).triggerElement.value?.contains(t) && e.preventDefault(), e.detail.originalEvent.type === "focusin" && o.value && e.preventDefault();
			}
		}), {
			default: R(() => [pa(e.$slots, "default")]),
			_: 3
		}, 16, ["present"]));
	}
}), $d = /* @__PURE__ */ V({
	__name: "DialogContent",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		disableOutsidePointerEvents: {
			type: Boolean,
			required: !1,
			default: void 0
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	emits: [
		"escapeKeyDown",
		"pointerDownOutside",
		"focusOutside",
		"interactOutside",
		"openAutoFocus",
		"closeAutoFocus"
	],
	setup(e, { emit: t }) {
		let n = e, r = t, i = Sd(), a = td(r), { forwardRef: o } = nd(), s = $(() => n.forceMount || !i.unmountOnHide.value);
		return (e, t) => (G(), q(L(vd), {
			present: L(i).open.value,
			"force-mount": s.value
		}, {
			default: R(({ present: t }) => [L(i).modal.value ? z((G(), q(Zd, ws({
				key: 0,
				ref: L(o),
				present: !s.value || t
			}, {
				...n,
				...L(a),
				...e.$attrs
			}), {
				default: R(() => [pa(e.$slots, "default")]),
				_: 2
			}, 1040, ["present"])), [[Ic, e.forceMount || L(i).unmountOnHide.value || t]]) : z((G(), q(Qd, ws({
				key: 1,
				ref: L(o),
				present: !s.value || t
			}, {
				...n,
				...L(a),
				...e.$attrs
			}), {
				default: R(() => [pa(e.$slots, "default")]),
				_: 2
			}, 1040, ["present"])), [[Ic, e.forceMount || L(i).unmountOnHide.value || t]])]),
			_: 3
		}, 8, ["present", "force-mount"]));
	}
}), ef = /* @__PURE__ */ V({
	__name: "DialogDescription",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "p"
		}
	},
	setup(e) {
		let t = e;
		nd();
		let n = Sd();
		return (e, r) => (G(), q(L(xd), ws(t, { id: L(n).descriptionId }), {
			default: R(() => [pa(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), tf = /* @__PURE__ */ V({
	__name: "DialogOverlayImpl",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		},
		present: {
			type: Boolean,
			required: !1,
			default: !0
		}
	},
	setup(e) {
		let t = e, n = Sd(), r = Qu(t.present);
		return B(() => t.present, (e) => r.value = e), nd(), (e, t) => (G(), q(L(xd), {
			as: e.as,
			"as-child": e.asChild,
			"data-state": L(n).open.value ? "open" : "closed",
			style: { "pointer-events": "auto" },
			onPointerdown: t[0] ||= eu(() => {}, [
				"left",
				"self",
				"prevent"
			])
		}, {
			default: R(() => [pa(e.$slots, "default")]),
			_: 3
		}, 8, [
			"as",
			"as-child",
			"data-state"
		]));
	}
}), nf = /* @__PURE__ */ V({
	__name: "DialogOverlay",
	props: {
		forceMount: {
			type: Boolean,
			required: !1
		},
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = Sd(), { forwardRef: r } = nd(), i = $(() => t.forceMount || !n.unmountOnHide.value);
		return (e, t) => L(n)?.modal.value ? (G(), q(L(vd), {
			key: 0,
			present: L(n).open.value,
			"force-mount": i.value
		}, {
			default: R(({ present: t }) => [z(Y(tf, ws(e.$attrs, {
				ref: L(r),
				as: e.as,
				"as-child": e.asChild,
				present: !i.value || t
			}), {
				default: R(() => [pa(e.$slots, "default")]),
				_: 2
			}, 1040, [
				"as",
				"as-child",
				"present"
			]), [[Ic, e.forceMount || L(n).unmountOnHide.value || t]])]),
			_: 3
		}, 8, ["present", "force-mount"])) : Z("v-if", !0);
	}
}), rf = /* @__PURE__ */ V({
	__name: "Teleport",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e, n = Wu({}), r = $(() => t.to ?? n.teleportTo?.value ?? "body"), i = Ru();
		return (e, t) => L(i) || e.forceMount ? (G(), q(Rr, {
			key: 0,
			to: r.value,
			disabled: e.disabled,
			defer: e.defer
		}, [pa(e.$slots, "default")], 8, [
			"to",
			"disabled",
			"defer"
		])) : Z("v-if", !0);
	}
}), af = /* @__PURE__ */ V({
	__name: "DialogPortal",
	props: {
		to: {
			type: null,
			required: !1
		},
		disabled: {
			type: Boolean,
			required: !1
		},
		defer: {
			type: Boolean,
			required: !1
		},
		forceMount: {
			type: Boolean,
			required: !1
		}
	},
	setup(e) {
		let t = e;
		return (e, n) => (G(), q(L(rf), ye(vs(t)), {
			default: R(() => [pa(e.$slots, "default")]),
			_: 3
		}, 16));
	}
}), of = /* @__PURE__ */ V({
	__name: "DialogTitle",
	props: {
		asChild: {
			type: Boolean,
			required: !1
		},
		as: {
			type: null,
			required: !1,
			default: "h2"
		}
	},
	setup(e) {
		let t = e, n = Sd();
		return nd(), (e, r) => (G(), q(L(xd), ws(t, { id: L(n).titleId }), {
			default: R(() => [pa(e.$slots, "default")]),
			_: 3
		}, 16, ["id"]));
	}
}), sf = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	"stroke-width": 2,
	"stroke-linecap": "round",
	"stroke-linejoin": "round"
}, cf = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim();
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/@lucide+vue@1.49.0_vue@3.5.43/node_modules/@lucide/vue/dist/esm/shared/src/build/buildLucideIconNode.mjs
function lf(e) {
	return e != null;
}
function uf(e, t = {}) {
	let n = t.attributeNames ?? {}, r = (e) => n[e] ?? e, i = e.size ?? e.width ?? sf.width, a = e.size ?? e.height ?? sf.height, o = e.aliases?.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => `lucide-${e}`) ?? [], s = [...e.name ? [`lucide-${e.name}`] : [], ...o], c = t.className?.split(" ").filter(Boolean) ?? [], l = t.includeDefaultClasses === !1 ? cf(...c) : cf("lucide", ...s, ...c), u = t.absoluteStrokeWidth ? Number(t.strokeWidth ?? sf["stroke-width"]) * Number(e.size ?? e.width ?? sf.width) / Number(t.size ?? t.width ?? sf.width) : t.strokeWidth ?? sf["stroke-width"];
	return [
		"svg",
		{
			...Object.entries(sf).reduce((e, [t, n]) => (e[r(t)] = n, e), {}),
			..."color" in t && t.color && { [r("stroke")]: t.color },
			..."size" in t && lf(t.size) && {
				[r("width")]: t.size,
				[r("height")]: t.size
			},
			..."width" in t && lf(t.width) && { [r("width")]: t.width },
			..."height" in t && lf(t.height) && { [r("height")]: t.height },
			[r("stroke-width")]: u,
			...l && { [r("class")]: l },
			[r("viewBox")]: `0 0 ${i} ${a}`,
			...t.hasA11yProp === !1 ? { [r("aria-hidden")]: "true" } : {},
			..."attributes" in t && t.attributes
		},
		e.node.map((e) => {
			let [n, i, a] = e, o = t.nonScalingStroke ? {
				[r("vector-effect")]: "non-scaling-stroke",
				...i
			} : i;
			return a ? [
				n,
				o,
				a
			] : [n, o];
		})
	];
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/@lucide+vue@1.49.0_vue@3.5.43/node_modules/@lucide/vue/dist/esm/shared/src/utils/hasA11yProp.mjs
var df = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, ff = (e) => e === "", pf = (e) => e?.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), mf = /* @__PURE__ */ Symbol("lucide-icons");
function hf() {
	return _r(mf, {});
}
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/@lucide+vue@1.49.0_vue@3.5.43/node_modules/@lucide/vue/dist/esm/Icon.mjs
var gf = ({ name: e, iconNode: t, "icon-node": n, icon: r = {
	name: e && pf(e),
	node: t ?? n ?? [],
	size: 24,
	aliases: []
}, absoluteStrokeWidth: i, "absolute-stroke-width": a, nonScalingStroke: o, "non-scaling-stroke": s, strokeWidth: c, "stroke-width": l, size: u, width: d = u, height: f = u, color: p, ...m }, { slots: h }) => {
	let { size: g, color: _, strokeWidth: v = 2, absoluteStrokeWidth: y = !1, nonScalingStroke: b = !1, class: x = "" } = hf(), S = ff(i) || ff(a) || i === !0 || a === !0 || y === !0, C = ff(o) || ff(s) || o === !0 || s === !0 || b === !0;
	delete m.class;
	let w = h.default?.(), [, ee, T = []] = uf(r, {
		color: p ?? _,
		width: d ?? u ?? g,
		height: f ?? u ?? g,
		strokeWidth: c ?? l ?? v,
		absoluteStrokeWidth: S,
		nonScalingStroke: C,
		className: x,
		hasA11yProp: w != null && w.length > 0 || df(m),
		attributes: m
	});
	return Ys("svg", ee, [...T.map(([e, t]) => Ys(e, t)), ...w ?? []]);
};
//#endregion
//#region ../../../../../携程旅行AI_UI_V6_1_20261003/china-travel-companion/frontend/node_modules/.pnpm/@lucide+vue@1.49.0_vue@3.5.43/node_modules/@lucide/vue/dist/esm/createLucideIcon.mjs
function _f(e, t = []) {
	let n = typeof e == "string" ? {
		name: e,
		node: t
	} : e;
	return (e, { slots: t }) => Ys(gf, {
		...e,
		icon: n
	}, t.default ? { default: t.default } : void 0);
}
var vf = _f({
	name: "arrow-right",
	size: 24,
	node: [["path", {
		d: "M5 12h14",
		key: "1ays0h"
	}], ["path", {
		d: "m12 5 7 7-7 7",
		key: "xquz4c"
	}]]
}), yf = _f({
	name: "check",
	size: 24,
	node: [["path", {
		d: "M20 6 9 17l-5-5",
		key: "1gmf2c"
	}]]
}), bf = _f({
	name: "circle-alert",
	size: 24,
	node: [
		["circle", {
			cx: "12",
			cy: "12",
			r: "10",
			key: "1mglay"
		}],
		["line", {
			x1: "12",
			x2: "12",
			y1: "8",
			y2: "12",
			key: "1pkeuh"
		}],
		["line", {
			x1: "12",
			x2: "12.01",
			y1: "16",
			y2: "16",
			key: "4dfq90"
		}]
	],
	aliases: ["alert-circle"]
}), xf = _f({
	name: "download",
	size: 24,
	node: [
		["path", {
			d: "M12 15V3",
			key: "m9g1x1"
		}],
		["path", {
			d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
			key: "ih7n3h"
		}],
		["path", {
			d: "m7 10 5 5 5-5",
			key: "brsn70"
		}]
	]
}), Sf = _f({
	name: "list-checks",
	size: 24,
	node: [
		["path", {
			d: "M13 5h8",
			key: "a7qcls"
		}],
		["path", {
			d: "M13 12h8",
			key: "h98zly"
		}],
		["path", {
			d: "M13 19h8",
			key: "c3s6r1"
		}],
		["path", {
			d: "m3 17 2 2 4-4",
			key: "1jhpwq"
		}],
		["path", {
			d: "m3 7 2 2 4-4",
			key: "1obspn"
		}]
	]
}), Cf = _f({
	name: "loader-circle",
	size: 24,
	node: [["path", {
		d: "M21 12a9 9 0 1 1-6.219-8.56",
		key: "13zald"
	}]],
	aliases: ["loader-2"]
}), wf = _f({
	name: "map-pin",
	size: 24,
	node: [["path", {
		d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
		key: "1r0f0z"
	}], ["circle", {
		cx: "12",
		cy: "10",
		r: "3",
		key: "ilqhr7"
	}]]
}), Tf = _f({
	name: "rotate-ccw",
	size: 24,
	node: [["path", {
		d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",
		key: "1357e3"
	}], ["path", {
		d: "M3 3v5h5",
		key: "1xhq8a"
	}]]
}), Ef = _f({
	name: "route",
	size: 24,
	node: [
		["circle", {
			cx: "6",
			cy: "19",
			r: "3",
			key: "1kj8tv"
		}],
		["path", {
			d: "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",
			key: "1d8sl"
		}],
		["circle", {
			cx: "18",
			cy: "5",
			r: "3",
			key: "gq8acd"
		}]
	]
}), Df = _f({
	name: "save",
	size: 24,
	node: [
		["path", {
			d: "M15.2 3a2 2 0 0 1 1.4.6l3.8 3.8a2 2 0 0 1 .6 1.4V19a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2z",
			key: "1c8476"
		}],
		["path", {
			d: "M17 21v-7a1 1 0 0 0-1-1H8a1 1 0 0 0-1 1v7",
			key: "1ydtos"
		}],
		["path", {
			d: "M7 3v4a1 1 0 0 0 1 1h7",
			key: "t51u73"
		}]
	]
}), Of = _f({
	name: "x",
	size: 24,
	node: [["path", {
		d: "M18 6 6 18",
		key: "1bl5f8"
	}], ["path", {
		d: "m6 6 12 12",
		key: "d8bk6v"
	}]]
}), kf = "tripstep-agent-v1:", Af = new TextEncoder();
function jf() {
	return {
		date: "",
		people: 1,
		city: "",
		origin: "",
		destination: "",
		arrival_time: "",
		departure_time: "",
		arrival_next_day: !1,
		budget_cny: null,
		transport: "transit",
		meal_place: "",
		meal_minutes: 45,
		travel_minutes: null,
		include_meal: !1
	};
}
function Mf(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Nf(e) {
	return typeof e == "string" ? e.replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/g, "").slice(0, 4e3) : "";
}
function Pf(e) {
	return typeof e == "string" ? e.replace(/[\u0000-\u001f\u007f]/g, " ").replace(/\s+/g, " ").trim().slice(0, 160) : "";
}
function Ff(e) {
	if (typeof e == "number") return Number.isFinite(e) ? e : null;
	if (typeof e != "string" || !/^-?(?:\d+(?:\.\d+)?|\.\d+)$/.test(e.trim())) return null;
	let t = Number(e.trim());
	return Number.isFinite(t) ? t : null;
}
function If(e, t, n, r, i = !1) {
	let a = Ff(e);
	return a !== null && a >= t && a <= n && (!i || Number.isInteger(a)) ? a : r;
}
function Lf(e) {
	if (typeof e != "string" || !/^\d{4}-\d{2}-\d{2}$/.test(e)) return !1;
	let [t, n, r] = e.split("-").map(Number);
	return t < 1 || n < 1 || n > 12 || r < 1 ? !1 : r <= [
		31,
		t % 4 == 0 && (t % 100 != 0 || t % 400 == 0) ? 29 : 28,
		31,
		30,
		31,
		30,
		31,
		31,
		30,
		31,
		30,
		31
	][n - 1];
}
function Rf(e) {
	return typeof e == "string" && /^(?:[01]\d|2[0-3]):[0-5]\d$/.test(e);
}
function zf(e) {
	let t = Mf(e) ? e : {}, n = jf();
	return {
		date: Lf(t.date) ? t.date : "",
		people: If(t.people, 1, 20, n.people, !0),
		city: Pf(t.city),
		origin: Pf(t.origin),
		destination: Pf(t.destination),
		arrival_time: Rf(t.arrival_time) ? t.arrival_time : "",
		departure_time: Rf(t.departure_time) ? t.departure_time : "",
		arrival_next_day: t.arrival_next_day === !0,
		budget_cny: If(t.budget_cny, 0, 1e6, null),
		transport: ["transit", "walking"].includes(t.transport) ? t.transport : n.transport,
		meal_place: Pf(t.meal_place),
		meal_minutes: If(t.meal_minutes, 0, 240, n.meal_minutes, !0),
		travel_minutes: If(t.travel_minutes, 1, 1440, null, !0),
		include_meal: t.include_meal === !0
	};
}
function Bf() {
	return {
		version: 1,
		goal: "",
		constraints: jf(),
		confirmed: null,
		exported: null,
		updatedAt: ""
	};
}
function Vf(e) {
	if (typeof e != "string" || !e.trim() || e.length > 160 || /[\u0000-\u001f\u007f]/.test(e)) throw Error("invalid_scope");
	return kf + encodeURIComponent(e);
}
function Hf(e) {
	let t = Mf(e) ? e : {}, n = typeof t.updatedAt == "string" && /^\d{4}-\d{2}-\d{2}T.+(?:Z|[+-]\d{2}:\d{2})$/.test(t.updatedAt) && Number.isFinite(Date.parse(t.updatedAt)) ? t.updatedAt : "";
	return {
		version: 1,
		goal: Nf(t.goal),
		constraints: zf(t.constraints),
		updatedAt: n
	};
}
function Uf(e, t = "guest") {
	let n = Bf(), r;
	try {
		r = Vf(t);
	} catch {
		return {
			state: n,
			error: "invalid_scope"
		};
	}
	if (!e || typeof e.getItem != "function") return {
		state: n,
		error: "storage_unavailable"
	};
	let i;
	try {
		i = e.getItem(r);
	} catch {
		return {
			state: n,
			error: "storage_unavailable"
		};
	}
	if (i == null) return {
		state: n,
		error: ""
	};
	let a;
	try {
		a = JSON.parse(i);
	} catch {
		return {
			state: n,
			error: "storage_invalid"
		};
	}
	return Mf(a) ? a.version === 1 ? !Mf(a.constraints) || typeof a.goal != "string" ? {
		state: n,
		error: "storage_invalid"
	} : {
		state: {
			...n,
			...Hf(a)
		},
		error: ""
	} : {
		state: n,
		error: "storage_version_unsupported"
	} : {
		state: n,
		error: "storage_invalid"
	};
}
function Wf(e, t, n = "guest") {
	let r;
	try {
		r = Vf(n);
	} catch {
		return {
			ok: !1,
			error: "invalid_scope"
		};
	}
	if (!e || typeof e.setItem != "function") return {
		ok: !1,
		error: "storage_unavailable"
	};
	try {
		let n = Hf(t);
		return n.updatedAt = (/* @__PURE__ */ new Date()).toISOString(), e.setItem(r, JSON.stringify(n)), {
			ok: !0,
			error: ""
		};
	} catch {
		return {
			ok: !1,
			error: "storage_write_failed"
		};
	}
}
function Gf(e) {
	let t = 14695981039346656037n;
	for (let n of Af.encode(e)) t = BigInt.asUintN(64, (t ^ BigInt(n)) * 1099511628211n);
	return t.toString(16).padStart(16, "0");
}
function Kf(e) {
	return e === null || typeof e == "string" || typeof e == "boolean" ? e : typeof e == "number" ? Number.isFinite(e) ? e : "invalid_number" : e === void 0 ? "undefined" : "invalid_value";
}
function qf(e, t) {
	let n = jf(), r = Mf(t) ? t : {}, i = Object.fromEntries(Object.entries(n).map(([e, t]) => [e, Kf(Object.hasOwn(r, e) ? r[e] : t)]));
	return "ts1-" + Gf(JSON.stringify({
		goal: typeof e == "string" ? e : "",
		constraints: i
	}));
}
function Jf(e) {
	return String(e).replace(/\\/g, "\\\\").replace(/\r\n|\r|\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");
}
function Yf(e) {
	let t = [], n = "", r = 0;
	for (let i of e) {
		let e = Af.encode(i).length;
		r + e > 75 && (t.push(n), n = " ", r = 1), n += i, r += e;
	}
	return t.push(n), t.join("\r\n");
}
function Xf(e) {
	let t = e.toISOString();
	if (!/^\d{4}-/.test(t)) throw Error("invalid_calendar_date");
	return t.slice(0, 19).replace(/[-:]/g, "") + "Z";
}
var Zf = {
	map_estimate: "地图接口预计",
	amap: "地图接口预计",
	user_estimate: "用户手动估算",
	manual: "用户手动估算",
	not_checked: "尚未查询"
};
function Qf(e) {
	if (typeof e != "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}.*(?:Z|[+-]\d{2}:\d{2})$/.test(e)) return "";
	let t = Date.parse(e);
	return Number.isFinite(t) ? new Date(t + 288e5).toISOString().slice(0, 16).replace("T", " ") + "（北京时间）" : "";
}
function $f(e, t) {
	let n = Mf(e) ? e : {}, r = Mf(n.schedule) ? n.schedule : {}, i = Pf(n.mealName) || t.meal_place, a = [];
	t.include_meal && i && a.push("计划餐厅：" + i + "（请自行核对营业和预约情况）。");
	for (let [e, t] of [
		["departure_at", "行程出发"],
		["arrival_at", "预计到达"],
		["deadline_at", "最晚到达"]
	]) {
		let n = Qf(r[e]);
		n && a.push(t + "：" + n + "。");
	}
	for (let [e, t] of [
		["travel_minutes", "交通预计"],
		["meal_minutes", "用餐预留"],
		["total_minutes", "合计预计"]
	]) {
		let n = If(r[e], 0, 10080, null);
		n !== null && a.push(t + "：" + n + " 分钟。");
	}
	return a;
}
function ep({ goal: e = "", constraints: t, planId: n = "", source: r = "not_checked", verified: i = !1, reviewed: a = !1, generatedAt: o, itinerary: s } = {}) {
	let c = Mf(t) ? t : {}, l = zf(c);
	if (!l.date) throw Error("invalid_calendar_date");
	if (!l.destination) throw Error("missing_calendar_destination");
	if (c.arrival_time && !Rf(c.arrival_time) || c.departure_time && !Rf(c.departure_time)) throw Error("invalid_calendar_time");
	let u = l.arrival_time || l.departure_time;
	if (!u) throw Error("missing_calendar_time");
	let d = /* @__PURE__ */ new Date(l.date + "T" + u + ":00+08:00");
	l.arrival_time && l.arrival_next_day && (d = new Date(d.getTime() + 864e5));
	let f = new Date(d.getTime() + 36e5), p = o ? new Date(o) : /* @__PURE__ */ new Date();
	if (!Number.isFinite(d.getTime()) || !Number.isFinite(p.getTime())) throw Error("invalid_calendar_date");
	let m = typeof n == "string" ? n.slice(0, 200) : "", h = "tripstep-" + Gf(qf(e, l) + ":" + m) + "@tripstep.local", g = [
		"行程提醒，不代表已预约、购票或付款。",
		"本文件仅为目的地到达提醒，不是完整路线导航。",
		"路线来源：" + (Object.hasOwn(Zf, r) ? Zf[r] : Pf(r) || Zf.not_checked) + "。",
		a === !0 ? "用户已核对行程条件；实际交通及预约结果仍需确认。" : "计划草稿，行程条件尚待用户核对。",
		["user_estimate", "manual"].includes(r) ? "路线时长为用户手动估算，未经地图核验。" : i === !0 && ["map_estimate", "amap"].includes(r) ? "路线时长来自地图接口的预计结果，实际交通可能变化。" : "路线结果尚未核验。",
		"人数：" + l.people + "。",
		...l.origin ? ["出发地：" + l.origin + "。"] : [],
		...l.departure_time ? ["计划出发：" + l.date + " " + l.departure_time + "（北京时间）。"] : [],
		...l.budget_cny === null ? [] : ["预算：人民币 " + l.budget_cny + " 元。"],
		...$f(s, l)
	].join("\n"), _ = [
		"BEGIN:VCALENDAR",
		"VERSION:2.0",
		"PRODID:-//TripStep//Travel Planner//ZH",
		"CALSCALE:GREGORIAN",
		"METHOD:PUBLISH",
		"BEGIN:VEVENT",
		"UID:" + h,
		"DTSTAMP:" + Xf(p),
		"DTSTART:" + Xf(d),
		"DTEND:" + Xf(f),
		"SUMMARY:" + Jf("TripStep · " + (Nf(e).trim() || "前往" + l.destination)),
		"LOCATION:" + Jf(l.destination),
		"DESCRIPTION:" + Jf(g),
		"STATUS:TENTATIVE",
		"SEQUENCE:0",
		"END:VEVENT",
		"END:VCALENDAR"
	];
	return {
		filename: "TripStep-" + l.date + ".ics",
		content: _.map(Yf).join("\r\n") + "\r\n",
		uid: h
	};
}
//#endregion
//#region src/components/JourneyPlanner.vue
var tp = ["aria-label", "aria-expanded"], np = { class: "journey-heading" }, rp = {
	key: 0,
	class: "journey-loading",
	role: "status"
}, ip = {
	key: 1,
	class: "journey-grid"
}, ap = ["aria-label"], op = { class: "journey-hint" }, sp = { class: "journey-fields" }, cp = ["disabled"], lp = ["disabled"], up = { class: "journey-wide" }, dp = ["disabled", "placeholder"], fp = { class: "journey-wide" }, pp = ["disabled", "placeholder"], mp = { class: "journey-wide" }, hp = ["disabled", "placeholder"], gp = ["disabled"], _p = ["disabled"], vp = { class: "journey-checkbox journey-wide" }, yp = ["disabled"], bp = ["disabled", "placeholder"], xp = ["disabled"], Sp = { value: "transit" }, Cp = { value: "walking" }, wp = { class: "journey-checkbox journey-wide" }, Tp = ["disabled"], Ep = {
	key: 0,
	class: "journey-wide"
}, Dp = ["disabled", "placeholder"], Op = { key: 1 }, kp = ["disabled"], Ap = { class: "journey-wide journey-manual" }, jp = [
	"disabled",
	"aria-label",
	"placeholder"
], Mp = { id: "journey-manual-note" }, Np = { class: "journey-memory-actions" }, Pp = ["disabled"], Fp = ["disabled"], Ip = ["aria-label"], Lp = {
	key: 0,
	class: "journey-capabilities"
}, Rp = ["disabled"], zp = { for: "journey-goal" }, Bp = ["disabled", "placeholder"], Vp = { class: "journey-hint" }, Hp = { class: "journey-run-actions" }, Up = ["disabled"], Wp = ["disabled"], Gp = {
	key: 1,
	class: "journey-error",
	role: "alert"
}, Kp = {
	key: 2,
	class: "journey-notice",
	role: "status"
}, qp = { class: "journey-status" }, Jp = {
	key: 0,
	class: "journey-warning",
	role: "status"
}, Yp = {
	key: 1,
	class: "journey-questions"
}, Xp = { class: "journey-task-list" }, Zp = { key: 1 }, Qp = { key: 0 }, $p = { key: 0 }, em = {
	key: 2,
	class: "journey-conflicts"
}, tm = ["onClick", "disabled"], nm = {
	key: 3,
	class: "journey-trace"
}, rm = { key: 0 }, im = {
	key: 4,
	class: "journey-timing"
}, am = { key: 0 }, om = { class: "journey-confirmation" }, sm = { class: "journey-summary" }, cm = { class: "journey-checkbox" }, lm = ["disabled"], um = { class: "journey-run-actions" }, dm = ["disabled"], fm = ["disabled"], pm = {
	key: 0,
	class: "journey-hint"
}, mm = {
	key: 4,
	class: "journey-empty"
}, hm = {
	__name: "JourneyPlanner",
	props: { uiLang: String },
	setup(e, { expose: t }) {
		let n = e, r = (e, t) => n.uiLang === "zh" ? t : e, i = /* @__PURE__ */ I(!1), a = /* @__PURE__ */ I(!1), o = /* @__PURE__ */ I(!1), s = /* @__PURE__ */ I(""), c = /* @__PURE__ */ Xt(jf()), l = /* @__PURE__ */ I(null), u = /* @__PURE__ */ I(""), d = /* @__PURE__ */ I(""), f = /* @__PURE__ */ I(!1), p = /* @__PURE__ */ I(!1), m = /* @__PURE__ */ I(""), h = /* @__PURE__ */ I(""), g = /* @__PURE__ */ I(""), _ = /* @__PURE__ */ I(null), v = /* @__PURE__ */ I(null), y = /* @__PURE__ */ I(""), b = 0, x = $(() => qf(s.value, c)), S = $(() => !!l.value && x.value !== u.value), C = $(() => l.value?.conflicts || []), w = $(() => !!l.value && l.value.status === "checked" && ["map_estimate", "user_estimate"].includes(l.value.verification) && !!l.value.schedule?.arrival_at && !S.value && !C.value.length && !!c.date && !!c.destination && !!(c.arrival_time || c.departure_time) && !(l.value.missing || []).length), ee = $(() => x.value + "|" + (l.value?.plan_id || "") + "|" + (l.value?.verification || "")), T = $(() => d.value === ee.value && !!d.value && !S.value), E = $(() => l.value?.verification === "map_estimate" ? r("Map estimate", "地图查询估计") : l.value?.verification === "user_estimate" ? r("Your manual estimate", "用户手动估算") : r("Route not verified", "路线尚未核验")), te = $(() => (l.value?.tasks || []).map((e) => e.id === "confirm" ? {
			...e,
			status: T.value ? "done" : e.status
		} : e.id === "itinerary" ? {
			...e,
			status: p.value ? "completed" : T.value ? "ready" : e.status,
			detail: p.value ? r("Calendar file generated; download started. Import and booking are still up to you.", "已生成日历并发起下载，尚未确认导入，也没有进行预约。") : e.detail
		} : e));
		function ne(e) {
			return e ? new Intl.DateTimeFormat(n.uiLang === "zh" ? "zh-CN" : "en-GB", {
				timeZone: "Asia/Shanghai",
				month: "2-digit",
				day: "2-digit",
				hour: "2-digit",
				minute: "2-digit",
				hour12: !1
			}).format(new Date(e)) : "—";
		}
		let re = {
			date: ["Date", "日期"],
			people: ["People", "人数"],
			city: ["City", "城市"],
			origin: ["Starting point", "出发地"],
			destination: ["Destination", "目的地"],
			arrival_time: ["Arrive by", "最晚到达时间"],
			departure_time: ["Depart at", "出发时间"],
			budget_cny: ["Total budget (CNY)", "总预算（元）"]
		};
		function D(e) {
			return re[e] ? r(...re[e]) : e;
		}
		function ie() {
			l.value = null, u.value = "", d.value = "", p.value = !1, f.value = !1;
		}
		B(x, () => {
			d.value = "", p.value = !1, f.value = !1;
		});
		function O(e) {
			return e?.state || e?.workspace || e || {};
		}
		function ae() {
			return r("Browser memory is unavailable. You can continue with a temporary draft.", "浏览器记忆暂不可用，可以继续使用临时草稿。");
		}
		function k(e) {
			let t = O(e);
			s.value = typeof t.goal == "string" ? t.goal : "", y.value = "", Object.assign(c, jf(), zf(t.constraints || {})), ie(), e?.error && (g.value = ae());
		}
		async function A(e, t) {
			let n = await fetch("/api/trip-agent/" + e, {
				method: t === void 0 ? "GET" : "POST",
				credentials: "same-origin",
				cache: "no-store",
				...t === void 0 ? {} : {
					headers: { "Content-Type": "application/json" },
					body: JSON.stringify(t)
				}
			}), i = await n.json();
			if (!n.ok) throw Error(typeof i.detail == "string" ? i.detail : r("Could not process this request.", "暂时无法处理此请求。"));
			return i;
		}
		async function oe() {
			let e = await fetch("/api/account/me", {
				credentials: "same-origin",
				cache: "no-store"
			});
			if (e.status === 401) return "guest";
			if (!e.ok) throw Error("identity_unavailable");
			let t = await e.json();
			if (typeof t.id != "string" || !t.id) throw Error("identity_unavailable");
			return t.id;
		}
		async function se() {
			try {
				let e = await oe();
				return e === _.value || (_.value = e, k(Uf(window.localStorage, e)), g.value = r("Account changed. Review the saved conditions before continuing.", "账号已变化，请核对对应的旅行条件后继续。"), !1);
			} catch {
				let e = _.value !== null;
				return _.value = null, e && (s.value = "", Object.assign(c, jf()), ie()), g.value = r("Account status unavailable. Use a new temporary draft; no account memory will be saved.", "无法确认账号状态，请使用新的临时草稿，不保存或读取账号记忆。"), !e;
			}
		}
		B(i, async (e) => {
			let t = ++b;
			if (e) {
				o.value = !0, m.value = "", h.value = "", g.value = "", v.value = null, ie(), s.value = "", Object.assign(c, jf());
				try {
					let e = await oe();
					if (t !== b || !i.value) return;
					_.value = e;
					let n = Uf(window.localStorage, _.value);
					k(n), g.value = n?.error ? ae() : r("Conditions are stored only in this browser, separately for each account.", "条件仅保存在当前浏览器，并按账号分开。");
				} catch {
					if (t !== b || !i.value) return;
					_.value = null, g.value = r("Saved memory could not be loaded. You can use a temporary draft.", "暂时无法读取记忆，可以使用临时草稿。");
				} finally {
					t === b && (o.value = !1);
				}
				try {
					let e = await A("capabilities");
					t === b && i.value && (v.value = e);
				} catch {
					t === b && i.value && (m.value = r("Planner service is unavailable. Please start the updated backend.", "行程服务暂时不可用，请启动更新后的后端。"));
				}
			}
		});
		function ce() {
			if (_.value !== null) try {
				let e = Wf(window.localStorage, {
					version: 1,
					goal: s.value,
					constraints: { ...c }
				}, _.value);
				g.value = e?.ok === !1 ? ae() : r("Conditions saved in this browser.", "旅行条件已保存在当前浏览器。");
			} catch {
				g.value = r("Browser storage is unavailable; this draft is temporary.", "浏览器存储不可用，当前草稿仅临时保留。");
			}
		}
		async function le() {
			await se() && ce();
		}
		async function ue() {
			await se() && (s.value = "", Object.assign(c, jf()), ie(), ce(), h.value = r("Travel conditions cleared.", "已清空旅行条件。"));
		}
		async function de() {
			if (!await se()) return;
			let e = Object.fromEntries([
				"date",
				"people",
				"city",
				"budget_cny",
				"transport"
			].map((e) => [e, c[e]]));
			s.value = "", y.value = "", Object.assign(c, jf(), e), ie(), ce(), h.value = r("New task: date, people, city, budget and transport are retained. Review the new locations and times.", "已开启新任务，沿用日期、人数、城市、预算和交通偏好。请重新确认地点与时间。");
		}
		async function fe(e = "plan") {
			if (a.value || o.value || !await se()) return;
			if (!s.value.trim()) {
				m.value = r("Describe a travel goal first.", "请先描述旅行目标。");
				return;
			}
			a.value = !0, m.value = "", h.value = "";
			let t = ++b, n = x.value, g = {
				goal: s.value,
				constraints: zf({ ...c }),
				parse_goal: e === "plan" && s.value !== y.value
			};
			try {
				let a = await A(e, g);
				if (t !== b || !i.value) return;
				if (x.value !== n) {
					m.value = r("Conditions changed during the request. Run the check again.", "查询期间条件已变化，请重新拆解或核验。");
					return;
				}
				a.constraints && Object.assign(c, jf(), zf(a.constraints)), g.parse_goal && (y.value = s.value), l.value = a, u.value = qf(s.value, c), d.value = "", p.value = !1, f.value = !1, ce();
			} catch (e) {
				t === b && (m.value = e.message);
			} finally {
				a.value = !1;
			}
		}
		function pe(e) {
			Object.assign(c, zf({
				...c,
				...e.patch
			})), h.value = r("Alternative applied. Check the updated plan before confirming.", "已应用备选条件，请重新核验后再确认。");
		}
		async function me() {
			await se() && w.value && f.value && (d.value = ee.value, h.value = r("Conditions confirmed for a reminder. This is not a booking.", "已确认行程提醒条件，不代表已预约或购票。"));
		}
		async function he() {
			if (await se() && T.value && w.value) try {
				let e = ep({
					goal: s.value,
					constraints: { ...c },
					planId: l.value.plan_id,
					source: l.value.verification || "not_checked",
					verified: l.value.verification === "map_estimate",
					reviewed: T.value,
					itinerary: {
						schedule: l.value.schedule,
						mealName: l.value.selected_meal?.name
					}
				}), t = typeof e == "string" ? e : e.content, n = URL.createObjectURL(new Blob([t], { type: "text/calendar;charset=utf-8" })), i = document.createElement("a");
				i.href = n, i.download = e.filename || "TripStep.ics", document.body.append(i), i.click(), i.remove(), setTimeout(() => URL.revokeObjectURL(n), 1e3), p.value = !0, h.value = r("Calendar download started. Re-downloading uses the same event ID. No ticket has been booked.", "已发起日历下载，重复下载使用同一事件编号。尚未预约或购票。");
			} catch (e) {
				m.value = e.message;
			}
		}
		function ge(e) {
			let t = {
				needs_input: ["Needs details", "待补充条件"],
				ready_to_check: ["Ready to check", "待核验"],
				needs_configuration: ["Waiting for API", "待配置 API"],
				conflict: ["Schedule conflict", "发现时间冲突"],
				checked: ["Check complete", "核验完成"],
				pending: ["Pending", "待处理"],
				done: ["Done", "已完成"],
				completed: ["Done", "已完成"],
				blocked: ["Waiting", "等待条件"],
				needs_confirmation: ["Needs confirmation", "待用户确认"],
				ready: ["Ready", "已就绪"],
				waiting: ["Waiting", "等待条件"]
			};
			return t[e] ? r(...t[e]) : e;
		}
		function _e(e) {
			return typeof e == "string" ? e : e?.message || e?.detail || "";
		}
		function ye(e) {
			return e === "estimated" ? r("Manually estimated", "手动估计") : ge(e);
		}
		return t({ show: () => {
			i.value = !0;
		} }), (t, n) => (G(), K(U, null, [J("button", {
			class: "journey-launch",
			type: "button",
			onClick: n[0] ||= (e) => i.value = !0,
			"aria-label": r("Open journey agent", "打开行程智能体"),
			"aria-expanded": i.value,
			"aria-haspopup": "dialog"
		}, [Y(L(Ef), { size: 17 }), J("span", null, j(r("Journey agent", "行程智能体")), 1)], 8, tp), Y(L(wd), {
			open: i.value,
			"onUpdate:open": n[19] ||= (e) => i.value = e
		}, {
			default: R(() => [Y(L(af), null, {
				default: R(() => [Y(L(nf), { class: "journey-overlay" }), Y(L($d), {
					class: "journey-panel",
					lang: e.uiLang,
					dir: e.uiLang === "ar" ? "rtl" : "ltr"
				}, {
					default: R(() => [J("header", np, [J("div", null, [
						n[20] ||= J("span", { class: "journey-kicker" }, "TRIPSTEP · JOURNEY AGENT", -1),
						Y(L(of), null, {
							default: R(() => [X(j(r("One goal. A plan you can act on.", "把旅行目标，一步步办成。")), 1)]),
							_: 1
						}),
						Y(L(ef), null, {
							default: R(() => [X(j(r("Remember conditions, break down tasks, check conflicts, and confirm your reminder.", "记住条件、拆解任务、核验冲突，再确认你的行程提醒。")), 1)]),
							_: 1
						})
					]), Y(L(Td), {
						class: "journey-close",
						"aria-label": r("Close journey agent", "关闭行程智能体")
					}, {
						default: R(() => [Y(L(Of), { size: 20 })]),
						_: 1
					}, 8, ["aria-label"])]), o.value ? (G(), K("div", rp, [Y(L(Cf), {
						size: 20,
						class: "spin"
					}), X(j(r("Loading your local draft…", "正在读取本机草稿…")), 1)])) : (G(), K("div", ip, [J("section", {
						class: "journey-memory",
						"aria-label": r("Travel conditions", "旅行条件")
					}, [
						J("h3", null, [Y(L(Df), { size: 16 }), X(j(r("Travel memory", "旅行记忆")), 1)]),
						J("p", op, j(g.value), 1),
						J("div", sp, [
							J("label", null, [X(j(D("date")), 1), z(J("input", {
								"onUpdate:modelValue": n[1] ||= (e) => c.date = e,
								type: "date",
								disabled: a.value
							}, null, 8, cp), [[zl, c.date]])]),
							J("label", null, [X(j(D("people")), 1), z(J("input", {
								"onUpdate:modelValue": n[2] ||= (e) => c.people = e,
								type: "number",
								min: "1",
								max: "20",
								disabled: a.value
							}, null, 8, lp), [[
								zl,
								c.people,
								void 0,
								{ number: !0 }
							]])]),
							J("label", up, [X(j(D("city")), 1), z(J("input", {
								"onUpdate:modelValue": n[3] ||= (e) => c.city = e,
								disabled: a.value,
								placeholder: r("e.g. Shanghai", "例如：上海"),
								maxlength: "80"
							}, null, 8, dp), [[zl, c.city]])]),
							J("label", fp, [X(j(D("origin")), 1), z(J("input", {
								"onUpdate:modelValue": n[4] ||= (e) => c.origin = e,
								disabled: a.value,
								placeholder: r("Hotel or landmark", "酒店或地标名称"),
								maxlength: "160"
							}, null, 8, pp), [[zl, c.origin]])]),
							J("label", mp, [X(j(D("destination")), 1), z(J("input", {
								"onUpdate:modelValue": n[5] ||= (e) => c.destination = e,
								disabled: a.value,
								placeholder: r("Where are you going?", "想去哪里？"),
								maxlength: "160"
							}, null, 8, hp), [[zl, c.destination]])]),
							J("label", null, [X(j(D("departure_time")), 1), z(J("input", {
								"onUpdate:modelValue": n[6] ||= (e) => c.departure_time = e,
								type: "time",
								disabled: a.value
							}, null, 8, gp), [[zl, c.departure_time]])]),
							J("label", null, [X(j(D("arrival_time")), 1), z(J("input", {
								"onUpdate:modelValue": n[7] ||= (e) => c.arrival_time = e,
								type: "time",
								disabled: a.value
							}, null, 8, _p), [[zl, c.arrival_time]])]),
							J("label", vp, [z(J("input", {
								"onUpdate:modelValue": n[8] ||= (e) => c.arrival_next_day = e,
								type: "checkbox",
								disabled: a.value
							}, null, 8, yp), [[Bl, c.arrival_next_day]]), X(j(r("Arrival is the following day", "到达时间在次日")), 1)]),
							J("label", null, [X(j(D("budget_cny")), 1), z(J("input", {
								"onUpdate:modelValue": n[9] ||= (e) => c.budget_cny = e,
								type: "number",
								min: "0",
								disabled: a.value,
								placeholder: r("Optional", "选填")
							}, null, 8, bp), [[
								zl,
								c.budget_cny,
								void 0,
								{ number: !0 }
							]])]),
							J("label", null, [X(j(r("Transport", "交通偏好")), 1), z(J("select", {
								"onUpdate:modelValue": n[10] ||= (e) => c.transport = e,
								disabled: a.value
							}, [J("option", Sp, j(r("Public transport", "公共交通")), 1), J("option", Cp, j(r("Walking", "步行")), 1)], 8, xp), [[Ul, c.transport]])]),
							J("label", wp, [z(J("input", {
								"onUpdate:modelValue": n[11] ||= (e) => c.include_meal = e,
								type: "checkbox",
								disabled: a.value
							}, null, 8, Tp), [[Bl, c.include_meal]]), X(j(r("Have a meal before arrival", "到达前安排用餐")), 1)]),
							c.include_meal ? (G(), K("label", Ep, [X(j(r("Selected restaurant (optional)", "指定餐厅（选填）")), 1), z(J("input", {
								"onUpdate:modelValue": n[12] ||= (e) => c.meal_place = e,
								disabled: a.value,
								maxlength: "160",
								placeholder: r("Leave empty to compare nearby candidates", "留空时比较附近候选")
							}, null, 8, Dp), [[zl, c.meal_place]])])) : Z("", !0),
							c.include_meal ? (G(), K("label", Op, [X(j(r("Meal time (min)", "用餐时长（分钟）")), 1), z(J("input", {
								"onUpdate:modelValue": n[13] ||= (e) => c.meal_minutes = e,
								type: "number",
								min: "0",
								max: "240",
								disabled: a.value
							}, null, 8, kp), [[
								zl,
								c.meal_minutes,
								void 0,
								{ number: !0 }
							]])])) : Z("", !0),
							J("label", Ap, [
								X(j(r("Manual travel estimate (min, optional)", "手动估算路程（分钟，选填）")), 1),
								z(J("input", {
									"onUpdate:modelValue": n[14] ||= (e) => c.travel_minutes = e,
									type: "number",
									min: "1",
									max: "1440",
									disabled: a.value,
									"aria-label": r("Manual travel estimate (min, optional)", "手动估算路程（分钟，选填）"),
									"aria-describedby": "journey-manual-note",
									placeholder: r("Without a map API, enter your own estimate", "未配地图 API 时，可填写自己的估算")
								}, null, 8, jp), [[
									zl,
									c.travel_minutes,
									void 0,
									{ number: !0 }
								]]),
								J("small", Mp, j(r("A manual estimate is never presented as a map query.", "手动估算不会显示为真实地图查询。")), 1)
							])
						]),
						J("div", Np, [J("button", {
							type: "button",
							onClick: le,
							disabled: a.value
						}, [Y(L(Df), { size: 14 }), X(j(r("Save", "保存条件")), 1)], 8, Pp), J("button", {
							type: "button",
							onClick: ue,
							disabled: a.value
						}, [Y(L(Tf), { size: 14 }), X(j(r("Clear", "清空条件")), 1)], 8, Fp)])
					], 8, ap), J("section", {
						class: "journey-work",
						"aria-label": r("Plan and checks", "任务与核验")
					}, [
						v.value ? (G(), K("div", Lp, [
							J("span", { class: ve({ available: v.value.map_configured }) }, [Y(L(wf), { size: 13 }), X(j(v.value.map_configured ? r("Map connected", "地图已配置") : r("Map API not configured", "地图 API 待配置")), 1)], 2),
							J("span", null, j(r("Structured planning available", "可使用结构化规划")), 1),
							J("button", {
								type: "button",
								class: "journey-new-task",
								onClick: de,
								disabled: a.value
							}, j(r("New task · keep preferences", "新任务 · 沿用偏好")), 9, Rp)
						])) : Z("", !0),
						J("form", {
							class: "journey-goal",
							onSubmit: n[17] ||= eu((e) => fe("plan"), ["prevent"])
						}, [
							J("label", zp, j(r("What would you like to get done?", "这次想办成什么？")), 1),
							z(J("textarea", {
								id: "journey-goal",
								"onUpdate:modelValue": n[15] ||= (e) => s.value = e,
								rows: "3",
								maxlength: "1500",
								disabled: a.value,
								placeholder: r("Tomorrow, two people: have lunch before visiting the Oriental Pearl Tower. Arrive by 14:00.", "例如：明天两个人，去东方明珠前吃午饭，下午两点前到。")
							}, null, 8, Bp), [[zl, s.value]]),
							J("p", Vp, j(r("Add another task or correct a detail. Saved conditions carry over until you change them.", "继续描述新任务，或纠正某个条件；已保存的旅行条件会沿用。")), 1),
							J("div", Hp, [J("button", {
								class: "journey-primary",
								type: "submit",
								disabled: a.value
							}, [a.value ? (G(), q(L(Cf), {
								key: 0,
								class: "spin",
								size: 16
							})) : (G(), q(L(Sf), {
								key: 1,
								size: 16
							})), X(j(r("Build task plan", "拆解任务")), 1)], 8, Up), J("button", {
								type: "button",
								onClick: n[16] ||= (e) => fe("check"),
								disabled: a.value
							}, [Y(L(Ef), { size: 16 }), X(j(r("Check timing & route", "核验时间与路线")), 1)], 8, Wp)])
						], 32),
						m.value ? (G(), K("p", Gp, j(m.value), 1)) : Z("", !0),
						h.value ? (G(), K("p", Kp, j(h.value), 1)) : Z("", !0),
						l.value ? (G(), K(U, { key: 3 }, [
							J("div", qp, [J("strong", null, j(ge(l.value.status)), 1), J("span", null, j(E.value), 1)]),
							S.value ? (G(), K("p", Jp, j(r("Conditions changed. Run the check again before confirming.", "条件已变化，原核验结果已失效，请重新核验。")), 1)) : Z("", !0),
							l.value.missing?.length ? (G(), K("section", Yp, [
								J("h3", null, j(r("A few details are still needed", "还需要确认这些信息")), 1),
								(G(!0), K(U, null, da(l.value.questions, (e) => (G(), K("p", { key: e }, j(e), 1))), 128)),
								(G(!0), K(U, null, da(l.value.missing, (e) => (G(), K("span", {
									class: "journey-missing",
									key: e
								}, j(D(e)), 1))), 128))
							])) : Z("", !0),
							J("ol", Xp, [(G(!0), K(U, null, da(te.value, (e) => (G(), K("li", { key: e.id }, [
								J("span", { class: ve(["journey-step-dot", e.status]) }, [["done", "completed"].includes(e.status) ? (G(), q(L(yf), {
									key: 0,
									size: 13
								})) : (G(), K("span", Zp))], 2),
								J("div", null, [J("strong", null, j(e.label), 1), e.detail ? (G(), K("p", Qp, j(e.detail), 1)) : Z("", !0)]),
								J("small", null, j(ye(e.status)), 1)
							]))), 128))]),
							(G(!0), K(U, null, da(l.value.observations, (e, t) => (G(), K("div", {
								class: "journey-observation",
								key: "o" + t
							}, [Y(L(yf), { size: 14 }), J("p", null, [X(j(_e(e)), 1), e.source ? (G(), K("small", $p, j(e.source), 1)) : Z("", !0)])]))), 128)),
							(G(!0), K(U, null, da(l.value.warnings, (e, t) => (G(), K("div", {
								class: "journey-warning",
								role: "status",
								key: "w" + t
							}, [Y(L(bf), { size: 15 }), J("span", null, j(_e(e)), 1)]))), 128)),
							C.value.length ? (G(), K("section", em, [
								J("h3", null, [Y(L(bf), { size: 17 }), X(j(r("This plan needs adjusting", "这个安排需要调整")), 1)]),
								(G(!0), K(U, null, da(C.value, (e) => (G(), K("p", { key: e.code }, j(e.message), 1))), 128)),
								(G(!0), K(U, null, da(l.value.alternatives, (e) => (G(), K("button", {
									key: e.id,
									type: "button",
									onClick: (t) => pe(e),
									disabled: a.value || S.value
								}, [J("span", null, [J("strong", null, j(e.label), 1), J("small", null, j(e.detail) + " · " + j(e.verified ? r("Checked estimate", "估计已核验") : r("Re-check required", "应用后需重新核验")), 1)]), Y(L(vf), { size: 16 })], 8, tm))), 128))
							])) : Z("", !0),
							l.value.tool_trace?.length ? (G(), K("details", nm, [J("summary", null, j(r("Tools and results", "工具调用记录")), 1), (G(!0), K(U, null, da(l.value.tool_trace, (e, t) => (G(), K("p", { key: t }, [X(j(e.tool || e.name) + " · " + j(e.status), 1), e.message ? (G(), K("span", rm, " · " + j(e.message), 1)) : Z("", !0)]))), 128))])) : Z("", !0),
							l.value.schedule ? (G(), K("section", im, [
								J("h3", null, j(r("Check the actual schedule", "核对预计安排（北京时间）")), 1),
								J("p", null, j(r("Depart", "出发")) + "：" + j(ne(l.value.schedule.departure_at)) + " → " + j(r("Estimated arrival", "预计到达")) + "：" + j(ne(l.value.schedule.arrival_at)), 1),
								J("p", null, j(r("Arrive by", "最晚到达")) + "：" + j(ne(l.value.schedule.deadline_at)) + " · " + j(r("Travel", "交通")) + " " + j(l.value.schedule.travel_minutes) + " " + j(r("min", "分钟")) + " · " + j(r("Meal", "用餐")) + " " + j(l.value.schedule.meal_minutes) + " " + j(r("min", "分钟")), 1),
								l.value.selected_meal ? (G(), K("p", am, j(r("Selected restaurant", "选定餐厅")) + "：" + j(l.value.selected_meal.name), 1)) : Z("", !0),
								J("small", null, j(r("The calendar exports a destination arrival reminder. It does not create a reservation.", "日历导出目的地到达提醒，不创建预约。")), 1)
							])) : Z("", !0),
							J("section", om, [
								J("h3", null, j(r("Review & confirm", "核对并确认")), 1),
								J("div", sm, [
									J("strong", null, j(c.destination || r("Destination needed", "待补充目的地")), 1),
									J("span", null, j(c.date) + " · " + j(c.departure_time || "—") + " → " + j(c.arrival_time || "—") + j(c.arrival_next_day ? r(" (next day)", "（次日）") : "") + " · " + j(c.people) + " " + j(r("people", "人")), 1),
									J("small", null, j(E.value) + " · " + j(r("No booking or payment has been made.", "尚未预约或付款。")), 1)
								]),
								J("label", cm, [z(J("input", {
									type: "checkbox",
									"onUpdate:modelValue": n[18] ||= (e) => f.value = e,
									disabled: !w.value || a.value
								}, null, 8, lm), [[Bl, f.value]]), X(j(r("I have reviewed these conditions. Create a reminder, not a booking.", "我已核对条件，生成的是行程提醒，不是预约凭证。")), 1)]),
								J("div", um, [J("button", {
									type: "button",
									onClick: me,
									disabled: !w.value || !f.value || a.value
								}, [Y(L(yf), { size: 16 }), X(j(T.value ? r("Confirmed", "条件已确认") : r("Confirm reminder", "确认行程提醒")), 1)], 8, dm), J("button", {
									class: "journey-primary",
									type: "button",
									onClick: he,
									disabled: !T.value || !w.value || a.value
								}, [Y(L(xf), { size: 16 }), X(j(p.value ? r("Download again", "重新下载日历") : r("Download calendar", "下载日历")), 1)], 8, fm)]),
								w.value ? Z("", !0) : (G(), K("p", pm, j(r("Complete the conditions and resolve conflicts before confirming. Without an API, a manually reviewed reminder can still be created.", "请先补齐条件、解决冲突并核验。未配 API 时，也可用手动估算生成经你核对的提醒。")), 1))
							])
						], 64)) : (G(), K("div", mm, [
							Y(L(Ef), { size: 34 }),
							J("h3", null, j(r("Your conditions, connected.", "让每一步，都接得上。")), 1),
							J("p", null, j(r("Start with a goal. We will identify missing details, split the work into steps and show what can be checked.", "描述目标后，会补问缺失信息、拆解执行步骤，并标明哪些条件已核验、哪些仍待处理。")), 1)
						]))
					], 8, Ip)]))]),
					_: 1
				}, 8, ["lang", "dir"])]),
				_: 1
			})]),
			_: 1
		}, 8, ["open"])], 64));
	}
};
//#endregion
//#region src/entry.js
function gm() {
	return (document.documentElement.lang || "en").toLowerCase().startsWith("zh") ? "zh" : "en";
}
function _m() {
	if (document.getElementById("tripstep-journey-widget")) return;
	let e = document.createElement("div");
	e.id = "tripstep-journey-widget", document.body.append(e);
	let t = /* @__PURE__ */ I(gm()), n = /* @__PURE__ */ I(null), r = new MutationObserver(() => {
		t.value = gm();
	});
	r.observe(document.documentElement, {
		attributes: !0,
		attributeFilter: ["lang"]
	});
	let i = uu({ render: () => Ys(hm, {
		uiLang: t.value,
		ref: n
	}) });
	i.mount(e), window.TripStepJourney = Object.freeze({
		open() {
			n.value?.show();
		},
		destroy() {
			r.disconnect(), i.unmount(), e.remove(), delete window.TripStepJourney;
		}
	});
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", _m, { once: !0 }) : _m();
//#endregion
