// node_modules/@lit/reactive-element/css-tag.js
var e = globalThis, t = e.ShadowRoot && (e.ShadyCSS === void 0 || e.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, n = Symbol(), r = /* @__PURE__ */ new WeakMap(), i = class {
	constructor(e, t, r) {
		if (this._$cssResult$ = !0, r !== n) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, n = this.t;
		if (t && e === void 0) {
			let t = n !== void 0 && n.length === 1;
			t && (e = r.get(n)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), t && r.set(n, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, a = (e) => new i(typeof e == "string" ? e : e + "", void 0, n), o = (e, ...t) => new i(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, n), s = (n, r) => {
	if (t) n.adoptedStyleSheets = r.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let t of r) {
		let r = document.createElement("style"), i = e.litNonce;
		i !== void 0 && r.setAttribute("nonce", i), r.textContent = t.cssText, n.appendChild(r);
	}
}, c = t ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return a(t);
})(e) : e, { is: l, defineProperty: u, getOwnPropertyDescriptor: d, getOwnPropertyNames: f, getOwnPropertySymbols: p, getPrototypeOf: m } = Object, h = globalThis, g = h.trustedTypes, _ = g ? g.emptyScript : "", v = h.reactiveElementPolyfillSupport, y = (e, t) => e, b = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? _ : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, x = (e, t) => !l(e, t), S = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	useDefault: !1,
	hasChanged: x
};
Symbol.metadata ??= Symbol("metadata"), h.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var C = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = S) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && u(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = d(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? S;
	}
	static _$Ei() {
		if (this.hasOwnProperty(y("elementProperties"))) return;
		let e = m(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(y("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(y("properties"))) {
			let e = this.properties, t = [...f(e), ...p(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(c(e));
		} else e !== void 0 && t.push(c(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return s(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? b : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? b : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? x)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			e = this.shouldUpdate(t), e ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
C.elementStyles = [], C.shadowRootOptions = { mode: "open" }, C[y("elementProperties")] = /* @__PURE__ */ new Map(), C[y("finalized")] = /* @__PURE__ */ new Map(), v?.({ ReactiveElement: C }), (h.reactiveElementVersions ??= []).push("2.1.2");
// node_modules/lit-html/lit-html.js
var w = globalThis, T = (e) => e, E = w.trustedTypes, ee = E ? E.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, te = "$lit$", D = `lit$${Math.random().toFixed(9).slice(2)}$`, ne = "?" + D, re = `<${ne}>`, O = document, k = () => O.createComment(""), A = (e) => e === null || typeof e != "object" && typeof e != "function", ie = Array.isArray, ae = (e) => ie(e) || typeof e?.[Symbol.iterator] == "function", j = "[ 	\n\f\r]", M = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, oe = /-->/g, se = />/g, N = RegExp(`>|${j}(?:([^\\s"'>=/]+)(${j}*=${j}*(?:[^ \t\n\f\r"'\`<>=]|("|')|))|$)`, "g"), ce = /'/g, le = /"/g, ue = /^(?:script|style|textarea|title)$/i, P = ((e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}))(1), F = Symbol.for("lit-noChange"), I = Symbol.for("lit-nothing"), de = /* @__PURE__ */ new WeakMap(), L = O.createTreeWalker(O, 129);
function fe(e, t) {
	if (!ie(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ee === void 0 ? t : ee.createHTML(t);
}
var pe = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = M;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, c = o.exec(n), c !== null);) u = o.lastIndex, o === M ? c[1] === "!--" ? o = oe : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = N) : (ue.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = N) : o = se : o === N ? c[0] === ">" ? (o = i ?? M, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? N : c[3] === "\"" ? le : ce) : o === le || o === ce ? o = N : o === oe || o === se ? o = M : (o = N, i = void 0);
		let d = o === N && e[t + 1].startsWith("/>") ? " " : "";
		a += o === M ? n + re : l >= 0 ? (r.push(s), n.slice(0, l) + te + n.slice(l) + D + d) : n + D + (l === -2 ? t : d);
	}
	return [fe(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, R = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = pe(t, n);
		if (this.el = e.createElement(l, r), L.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = L.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(te)) {
					let t = u[o++], n = i.getAttribute(e).split(D), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? he : r[1] === "?" ? ge : r[1] === "@" ? _e : V
					}), i.removeAttribute(e);
				} else e.startsWith(D) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (ue.test(i.tagName)) {
					let e = i.textContent.split(D), t = e.length - 1;
					if (t > 0) {
						i.textContent = E ? E.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], k()), L.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], k());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ne) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(D, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += D.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = O.createElement("template");
		return n.innerHTML = e, n;
	}
};
function z(e, t, n = e, r) {
	if (t === F) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = A(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e), i._$AT(e, n, r)), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = z(e, i._$AS(e, t.values), i, r)), t;
}
var me = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? O).importNode(t, !0);
		L.currentNode = r;
		let i = L.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new B(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new ve(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = L.nextNode(), a++);
		}
		return L.currentNode = O, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, B = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = I, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = z(this, e, t), A(e) ? e === I || e == null || e === "" ? (this._$AH !== I && this._$AR(), this._$AH = I) : e !== this._$AH && e !== F && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ae(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== I && A(this._$AH) ? this._$AA.nextSibling.data = e : this.T(O.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = R.createElement(fe(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new me(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = de.get(e.strings);
		return t === void 0 && de.set(e.strings, t = new R(e)), t;
	}
	k(t) {
		ie(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(k()), this.O(k()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = T(e).nextSibling;
			T(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, V = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = I, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = I;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = z(this, e, t, 0), a = !A(e) || e !== this._$AH && e !== F, a && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) s = z(this, r[n + o], t, o), s === F && (s = this._$AH[o]), a ||= !A(s) || s !== this._$AH[o], s === I ? e = I : e !== I && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === I ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, he = class extends V {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === I ? void 0 : e;
	}
}, ge = class extends V {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== I);
	}
}, _e = class extends V {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = z(this, e, t, 0) ?? I) === F) return;
		let n = this._$AH, r = e === I && n !== I || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== I && (n === I || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, ve = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		z(this, e);
	}
}, ye = w.litHtmlPolyfillSupport;
ye?.(R, B), (w.litHtmlVersions ??= []).push("3.3.3");
var be = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new B(t.insertBefore(k(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, H = globalThis, U = class extends C {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = be(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return F;
	}
};
U._$litElement$ = !0, U.finalized = !0, H.litElementHydrateSupport?.({ LitElement: U });
var xe = H.litElementPolyfillSupport;
xe?.({ LitElement: U }), (H.litElementVersions ??= []).push("4.2.2");
// node_modules/@lit/reactive-element/decorators/custom-element.js
var Se = (e) => (t, n) => {
	n === void 0 ? customElements.define(e, t) : n.addInitializer(() => {
		customElements.define(e, t);
	});
}, Ce = {
	attribute: !0,
	type: String,
	converter: b,
	reflect: !1,
	hasChanged: x
}, we = (e = Ce, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
function W(e) {
	return (t, n) => typeof n == "object" ? we(e, t, n) : ((e, t, n) => {
		let r = t.hasOwnProperty(n);
		return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
	})(e, t, n);
}
// node_modules/@lit/reactive-element/decorators/state.js
function G(e) {
	return W({
		...e,
		state: !0,
		attribute: !1
	});
}
// src/templates/secure.ts
var Te = {
	name: "SECURE",
	defaultIcon: "mdi:shield-check",
	styles: o`
    /* SECURE remains static (no flashing) with a green theme-aware accent color */
    .severity-secure,
    .template-secure {
      --template-accent-color: var(
        --success-color,
        var(--label-badge-green, #22c55e)
      );
      --surface-tint: 12%;
      --facet-alpha-strong: 18%;
      --facet-alpha-soft: 10%;
    }
  `
}, K = {
	name: "INFO",
	defaultIcon: "mdi:information-outline",
	styles: o`
    /* INFO remains static (no flashing) and adapts to HA theme info/primary/icon colors */
    .severity-info,
    .template-info {
      --template-accent-color: var(
        --info-color,
        var(--primary-color, var(--label-badge-blue, #38bdf8))
      );
      --surface-tint: 10%;
      --facet-alpha-strong: 16%;
      --facet-alpha-soft: 8%;
    }
  `
}, Ee = {
	name: "WARNING",
	defaultIcon: "mdi:alert",
	styles: o`
    .severity-warning,
    .template-warning {
      --template-accent-color: var(
        --warning-color,
        var(--state-active-color, var(--label-badge-yellow, #f59e0b))
      );
      --surface-tint: 14%;
      --facet-alpha-strong: 22%;
      --facet-alpha-soft: 12%;
      animation: origami-warning-flash 3.8s infinite ease-in-out;
    }

    .severity-warning .icon-wrap ha-icon,
    .template-warning .icon-wrap ha-icon {
      animation: origami-warning-icon 3.8s infinite ease-in-out;
    }

    @keyframes origami-warning-flash {
      0%, 100% {
        background-color: color-mix(in srgb, var(--template-accent-color) 10%, var(--base-surface));
        box-shadow: inset 0 0 0 0 transparent;
      }
      50% {
        background-color: color-mix(in srgb, var(--template-accent-color) 26%, var(--base-surface));
        box-shadow: inset 0 0 18px color-mix(in srgb, var(--template-accent-color) 28%, transparent);
      }
    }

    @keyframes origami-warning-icon {
      0%, 100% {
        opacity: 0.82;
        transform: scale(0.97);
      }
      50% {
        opacity: 1;
        transform: scale(1.06);
      }
    }
  `
}, De = {
	name: "CRITICAL",
	defaultIcon: "mdi:shield-alert",
	styles: o`
    .severity-critical,
    .template-critical {
      --template-accent-color: var(
        --error-color,
        var(--label-badge-red, #ef4444)
      );
      --surface-tint: 18%;
      --facet-alpha-strong: 28%;
      --facet-alpha-soft: 16%;
      animation: origami-critical-flash 2.6s infinite ease-in-out;
    }

    .severity-critical .icon-wrap ha-icon,
    .template-critical .icon-wrap ha-icon {
      animation: origami-critical-icon 2.6s infinite ease-in-out;
    }

    @keyframes origami-critical-flash {
      0%, 100% {
        background-color: color-mix(in srgb, var(--template-accent-color) 12%, var(--base-surface));
        box-shadow: inset 0 0 0 0 transparent;
      }
      50% {
        background-color: color-mix(in srgb, var(--template-accent-color) 34%, var(--base-surface));
        box-shadow: inset 0 0 24px color-mix(in srgb, var(--template-accent-color) 42%, transparent);
      }
    }

    @keyframes origami-critical-icon {
      0%, 100% {
        opacity: 0.8;
        transform: scale(0.95);
      }
      50% {
        opacity: 1;
        transform: scale(1.1);
      }
    }
  `
}, Oe = {
	name: "GLASS",
	defaultIcon: "mdi:blur",
	styles: o`
    .template-glass {
      --template-accent-color: var(
        --primary-color,
        var(--info-color, #38bdf8)
      );
    }

    .theme-glass,
    .template-glass {
      --surface-tint: 8%;
      background: color-mix(in srgb, var(--template-accent-color, #38bdf8) 10%, color-mix(in srgb, var(--base-surface) 72%, transparent));
      backdrop-filter: blur(14px) saturate(140%);
      -webkit-backdrop-filter: blur(14px) saturate(140%);
      border: 1px solid color-mix(in srgb, var(--template-accent-color, #38bdf8) 32%, rgba(255, 255, 255, 0.22));
      box-shadow:
        inset 0 1px 0 rgba(255, 255, 255, 0.25),
        0 8px 24px rgba(0, 0, 0, 0.14);
      padding-bottom: 14px;
    }

    .theme-glass::before,
    .template-glass::before {
      background: linear-gradient(
        125deg,
        rgba(255, 255, 255, 0.12) 0%,
        transparent 42%
      );
    }

    .theme-glass .bottom-ribbon,
    .template-glass .bottom-ribbon {
      display: none;
    }

    .theme-glass .icon-wrap,
    .template-glass .icon-wrap {
      border-radius: 50%;
    }
  `
}, ke = {
	name: "MINIMAL",
	defaultIcon: "mdi:bell-outline",
	styles: o`
    .template-minimal {
      --template-accent-color: var(
        --primary-color,
        var(--secondary-text-color, #64748b)
      );
    }

    .theme-minimal,
    .template-minimal {
      background: var(--base-surface);
      border: 1px solid var(--divider-color, rgba(128, 128, 128, 0.2));
      border-left: 4px solid var(--template-accent-color, #64748b);
      box-shadow: none;
      padding: 12px 16px;
    }

    .theme-minimal::before,
    .template-minimal::before {
      display: none;
    }

    .theme-minimal .bottom-ribbon,
    .template-minimal .bottom-ribbon {
      display: none;
    }

    .theme-minimal .icon-wrap,
    .template-minimal .icon-wrap {
      background: color-mix(in srgb, var(--template-accent-color, #64748b) 12%, transparent);
      box-shadow: none;
    }
  `
}, Ae = {
	name: "NEON",
	defaultIcon: "mdi:lightning-bolt",
	styles: o`
    .template-neon {
      --template-accent-color: var(
        --accent-color,
        var(--primary-color, #a855f7)
      );
    }

    .theme-neon,
    .template-neon {
      --surface-tint: 16%;
      --facet-alpha-strong: 24%;
      --facet-alpha-soft: 14%;
      border: 1px solid color-mix(in srgb, var(--template-accent-color, #a855f7) 65%, transparent);
      box-shadow:
        0 0 14px color-mix(in srgb, var(--template-accent-color, #a855f7) 28%, transparent),
        inset 0 0 18px color-mix(in srgb, var(--template-accent-color, #a855f7) 16%, transparent);
    }

    .theme-neon .icon-wrap,
    .template-neon .icon-wrap {
      box-shadow: 0 0 12px color-mix(in srgb, var(--template-accent-color, #a855f7) 40%, transparent);
      animation: neon-icon-glow 2.8s infinite ease-in-out;
    }

    .theme-neon .bottom-ribbon,
    .template-neon .bottom-ribbon {
      background: linear-gradient(
        90deg,
        var(--template-accent-color, #a855f7),
        color-mix(in srgb, var(--template-accent-color, #a855f7) 55%, #ffffff),
        var(--template-accent-color, #a855f7)
      );
      box-shadow: 0 0 10px var(--template-accent-color, #a855f7);
    }

    @keyframes neon-icon-glow {
      0%, 100% {
        box-shadow: 0 0 8px color-mix(in srgb, var(--template-accent-color) 32%, transparent);
      }
      50% {
        box-shadow: 0 0 16px color-mix(in srgb, var(--template-accent-color) 60%, transparent);
      }
    }
  `
}, je = {
	name: "STRIPE",
	defaultIcon: "mdi:alert-rhombus-outline",
	styles: o`
    .template-stripe {
      --template-accent-color: var(
        --warning-color,
        var(--state-active-color, #f59e0b)
      );
    }

    .theme-stripe,
    .template-stripe {
      --surface-tint: 12%;
      --facet-alpha-strong: 18%;
      --facet-alpha-soft: 8%;
    }

    .theme-stripe::before,
    .template-stripe::before {
      background: repeating-linear-gradient(
        -45deg,
        transparent,
        transparent 12px,
        color-mix(in srgb, var(--template-accent-color, #f59e0b) 8%, transparent) 12px,
        color-mix(in srgb, var(--template-accent-color, #f59e0b) 8%, transparent) 24px
      );
    }

    .theme-stripe .bottom-ribbon,
    .template-stripe .bottom-ribbon {
      height: 7px;
      background: repeating-linear-gradient(
        -45deg,
        var(--template-accent-color, #f59e0b),
        var(--template-accent-color, #f59e0b) 10px,
        color-mix(in srgb, var(--template-accent-color, #f59e0b) 40%, var(--base-surface)) 10px,
        color-mix(in srgb, var(--template-accent-color, #f59e0b) 40%, var(--base-surface)) 20px
      );
    }
  `
}, Me = o`
  :host {
    display: block;
    --base-surface: var(--ha-card-background, var(--card-background-color, #1e293b));
    --base-icon-theme: var(--state-icon-color, var(--paper-item-icon-color, var(--primary-text-color, #f8fafc)));
  }

  .banner-wrapper {
    position: relative;
    filter: drop-shadow(0 4px 10px rgba(0, 0, 0, 0.16));
    transition: transform 0.18s cubic-bezier(0.22, 1, 0.36, 1), filter 0.18s ease;
  }

  .banner-wrapper:hover {
    transform: translateY(-1px);
  }

  .banner-wrapper:active {
    transform: scale(0.988);
  }

  .banner {
    position: relative;
    display: flex;
    align-items: center;
    gap: 14px;
    padding: 13px 18px 18px 16px;
    border-radius: var(--ha-card-border-radius, 12px);
    cursor: pointer;
    user-select: none;
    -webkit-tap-highlight-color: transparent;
    overflow: hidden;

    /* Multi-faceted origami paper planes tinted by HA theme + template accent */
    background:
      linear-gradient(
        135deg,
        color-mix(in srgb, var(--template-accent-color) var(--facet-alpha-strong, 18%), transparent) 0%,
        transparent 50%
      ),
      linear-gradient(
        225deg,
        color-mix(in srgb, var(--template-accent-color) var(--facet-alpha-soft, 10%), transparent) 0%,
        transparent 58%
      ),
      color-mix(in srgb, var(--template-accent-color) var(--surface-tint, 12%), var(--base-surface));

    box-shadow:
      inset 0 1px 0 color-mix(in srgb, var(--template-accent-color) 28%, rgba(255, 255, 255, 0.12)),
      inset 0 0 0 1px color-mix(in srgb, var(--template-accent-color) 22%, transparent);
  }

  /* Subtle diagonal origami paper crease across the surface */
  .banner::before {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(
      118deg,
      transparent 44%,
      color-mix(in srgb, var(--template-accent-color) 14%, rgba(255, 255, 255, 0.05)) 44.3%,
      transparent 45%
    );
    pointer-events: none;
  }

  /* Bottom origami ribbon / tape strip in the color of the alert */
  .bottom-ribbon {
    position: absolute;
    left: 0;
    right: 0;
    bottom: 0;
    height: 6px;
    background: linear-gradient(
      90deg,
      var(--template-accent-color) 0%,
      color-mix(in srgb, var(--template-accent-color) 82%, #ffffff) 35%,
      var(--template-accent-color) 72%,
      color-mix(in srgb, var(--template-accent-color) 70%, #000000) 100%
    );
    box-shadow: 0 -1px 6px color-mix(in srgb, var(--template-accent-color) 45%, transparent);
    pointer-events: none;
    z-index: 2;
  }

  /* Folded tape accent crease on the bottom ribbon */
  .bottom-ribbon::after {
    content: '';
    position: absolute;
    top: -3px;
    left: 18px;
    width: 44px;
    height: 6px;
    background: var(--template-accent-color);
    clip-path: polygon(6px 0, calc(100% - 6px) 0, 100% 100%, 0 100%);
    box-shadow: 0 -1px 3px rgba(0, 0, 0, 0.2);
  }

  /* Folded geometric origami medallion for the icon */
  .icon-wrap {
    position: relative;
    display: flex;
    align-items: center;
    justify-content: center;
    width: 42px;
    height: 42px;
    flex-shrink: 0;
    clip-path: polygon(22% 0%, 100% 0%, 100% 78%, 78% 100%, 0% 100%, 0% 22%);
    background: linear-gradient(
      145deg,
      color-mix(in srgb, var(--template-accent-color) 28%, var(--base-surface)),
      color-mix(in srgb, var(--template-accent-color) 12%, var(--base-surface))
    );
    box-shadow: inset 0 0 0 1px color-mix(in srgb, var(--template-accent-color) 45%, transparent);
  }

  /* Theme-aware icon color: blends HA theme icon color with template accent (or explicit override) */
  .icon-wrap ha-icon {
    --mdc-icon-size: 24px;
    color: var(
      --custom-icon-color,
      var(
        --guardian-icon-color,
        color-mix(in srgb, var(--template-accent-color) 72%, var(--base-icon-theme) 28%)
      )
    );
    filter: drop-shadow(0 1px 4px color-mix(in srgb, var(--template-accent-color) 45%, transparent));
    transition: color 0.25s ease, transform 0.25s ease;
  }

  .content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: 3px;
    flex: 1;
    min-width: 0;
  }

  .badge-row {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 6px;
    width: 100%;
  }

  .badge {
    display: inline-block;
    padding: 2px 10px 2px 7px;
    font-size: 0.66rem;
    font-weight: 800;
    letter-spacing: 0.08em;
    text-transform: uppercase;
    color: var(--template-accent-color);
    background: color-mix(in srgb, var(--template-accent-color) 18%, var(--base-surface));
    clip-path: polygon(0 0, calc(100% - 6px) 0, 100% 100%, 0 100%);
  }

  .last-changed-badge {
    display: inline-flex;
    align-items: center;
    gap: 4px;
    padding: 2px 8px;
    font-size: 0.65rem;
    font-weight: 700;
    letter-spacing: 0.03em;
    color: var(--secondary-text-color, #cbd5e1);
    background: color-mix(in srgb, var(--template-accent-color) 10%, var(--base-surface));
    border: 1px solid color-mix(in srgb, var(--template-accent-color) 26%, transparent);
    border-radius: 4px;
  }

  .message {
    width: 100%;
    font-size: 0.95rem;
    font-weight: 600;
    letter-spacing: 0.01em;
    color: var(--primary-text-color, #f3f4f6);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  /* On-Hold action choice overlay (Snooze 30m / Dismiss) */
  .hold-menu-overlay {
    position: absolute;
    inset: 0;
    z-index: 5;
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 10px;
    padding: 0 16px 6px 16px;
    background: color-mix(in srgb, var(--base-surface) 92%, #000000 8%);
    backdrop-filter: blur(6px);
    animation: fadeInHoldMenu 0.15s ease-out;
  }

  @keyframes fadeInHoldMenu {
    from {
      opacity: 0;
      transform: scale(0.98);
    }
    to {
      opacity: 1;
      transform: scale(1);
    }
  }

  .hold-menu-label {
    font-size: 0.78rem;
    font-weight: 700;
    color: var(--secondary-text-color, #cbd5e1);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  .hold-menu-actions {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-shrink: 0;
  }

  .hold-btn {
    cursor: pointer;
    border-radius: 6px;
    font-size: 0.76rem;
    font-weight: 700;
    padding: 6px 11px;
    border: 1px solid transparent;
    transition: transform 0.12s ease, filter 0.12s ease;
  }

  .hold-btn:hover {
    filter: brightness(1.12);
  }

  .hold-btn:active {
    transform: scale(0.96);
  }

  .hold-btn-snooze {
    background: color-mix(in srgb, var(--warning-color, #f59e0b) 22%, var(--base-surface));
    color: var(--warning-color, #fbbf24);
    border-color: color-mix(in srgb, var(--warning-color, #f59e0b) 45%, transparent);
  }

  .hold-btn-dismiss {
    background: color-mix(in srgb, var(--error-color, #ef4444) 22%, var(--base-surface));
    color: var(--error-color, #f87171);
    border-color: color-mix(in srgb, var(--error-color, #ef4444) 45%, transparent);
  }

  .hold-btn-cancel {
    background: rgba(255, 255, 255, 0.08);
    color: var(--primary-text-color, #f3f4f6);
    border-color: rgba(255, 255, 255, 0.14);
  }
`, Ne = {
	SECURE: Te,
	INFO: K,
	WARNING: Ee,
	CRITICAL: De,
	GLASS: Oe,
	MINIMAL: ke,
	NEON: Ae,
	STRIPE: je
}, Pe = {
	SECURE: Te,
	INFO: K,
	WARNING: Ee,
	CRITICAL: De
}, Fe = /* @__PURE__ */ new Set([
	"ORIGAMI",
	"GLASS",
	"MINIMAL",
	"NEON",
	"STRIPE"
]);
function Ie(e) {
	let t = (e || "ORIGAMI").toUpperCase();
	return Fe.has(t) ? t : "ORIGAMI";
}
function Le(e, t) {
	let n = (t || "INFO").toUpperCase(), r = n === "GLASS" || n === "MINIMAL" || n === "NEON" || n === "STRIPE";
	return e && Fe.has(e.toUpperCase()) ? {
		theme: e.toUpperCase(),
		severity: Pe[r ? n === "STRIPE" ? "WARNING" : "INFO" : n] || K
	} : r ? {
		theme: n,
		severity: n === "STRIPE" ? Ee : K
	} : {
		theme: "ORIGAMI",
		severity: Pe[n] || K
	};
}
// src/chime.ts
var q = null;
function Re() {
	if (typeof window > "u") return null;
	let e = window.AudioContext || window.webkitAudioContext;
	return e ? (q ||= new e(), q.state === "suspended" && q.resume().catch(() => {}), q) : null;
}
function J(e, t, n, r, i = "sine", a = .22) {
	let o = e.createOscillator(), s = e.createGain();
	o.type = i, o.frequency.setValueAtTime(t, e.currentTime + n);
	let c = e.currentTime + n, l = c + r;
	s.gain.setValueAtTime(1e-4, c), s.gain.linearRampToValueAtTime(a, c + .018), s.gain.exponentialRampToValueAtTime(1e-4, l), o.connect(s), s.connect(e.destination), o.start(c), o.stop(l + .02);
}
function Y(e) {
	return !e || e === "none" ? "none" : e === !0 || e === "soft_chime" ? "soft_chime" : e === "double_beep" ? "double_beep" : e === "urgent_alarm" ? "urgent_alarm" : "none";
}
function X(e) {
	let t = Y(e);
	if (t !== "none") try {
		let e = Re();
		if (!e) return;
		t === "soft_chime" ? (J(e, 523.25, 0, .28, "sine", .2), J(e, 783.99, .14, .45, "triangle", .22)) : t === "double_beep" ? (J(e, 880, 0, .11, "sine", .22), J(e, 880, .16, .14, "sine", .22)) : t === "urgent_alarm" && (J(e, 987.77, 0, .14, "sawtooth", .16), J(e, 1318.51, .15, .14, "sawtooth", .18), J(e, 987.77, .3, .14, "sawtooth", .16), J(e, 1318.51, .45, .22, "sawtooth", .2));
	} catch {}
}
// \0@oxc-project+runtime@0.156.0/helpers/esm/decorate.js
function Z(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/editor.ts
var ze = {
	P1: 1,
	P2: 2,
	P3: 3,
	P4: 4
}, Be = [
	{
		value: "P1",
		label: "P1 — Highest"
	},
	{
		value: "P2",
		label: "P2 — High"
	},
	{
		value: "P3",
		label: "P3 — Medium"
	},
	{
		value: "P4",
		label: "P4 — Low"
	}
], Ve = [
	{
		value: "ORIGAMI",
		label: "Origami (Folded Paper)"
	},
	{
		value: "GLASS",
		label: "Glass (Frosted Blur)"
	},
	{
		value: "MINIMAL",
		label: "Minimal (Left Accent)"
	},
	{
		value: "NEON",
		label: "Neon (Glowing Cyber)"
	},
	{
		value: "STRIPE",
		label: "Stripe (Caution Stripes)"
	}
], He = [
	{
		value: "CRITICAL",
		label: "Critical (Red · Flash)"
	},
	{
		value: "WARNING",
		label: "Warning (Amber · Flash)"
	},
	{
		value: "SECURE",
		label: "Green (Secure · Static)"
	},
	{
		value: "INFO",
		label: "Info (Blue · Static)"
	}
], Ue = [
	{
		value: "equals",
		label: "Equals (=)"
	},
	{
		value: "not_equals",
		label: "Not Equal (≠)"
	},
	{
		value: "contains",
		label: "Contains"
	},
	{
		value: "gt",
		label: "Greater Than (>)"
	},
	{
		value: "gte",
		label: "Greater or Equal (≥)"
	},
	{
		value: "lt",
		label: "Less Than (<)"
	},
	{
		value: "lte",
		label: "Less or Equal (≤)"
	}
], We = [
	{
		value: "none",
		label: "None (Silent)"
	},
	{
		value: "soft_chime",
		label: "Soft Chime"
	},
	{
		value: "double_beep",
		label: "Double Beep"
	},
	{
		value: "urgent_alarm",
		label: "Urgent Alarm"
	}
], Ge = {
	binary_sensor: [
		"on",
		"off",
		"unavailable",
		"unknown"
	],
	switch: [
		"on",
		"off",
		"unavailable"
	],
	light: [
		"on",
		"off",
		"unavailable"
	],
	input_boolean: ["on", "off"],
	fan: [
		"on",
		"off",
		"unavailable"
	],
	alarm_control_panel: [
		"disarmed",
		"armed_home",
		"armed_away",
		"armed_night",
		"armed_vacation",
		"armed_custom_bypass",
		"pending",
		"arming",
		"triggered",
		"unavailable"
	],
	lock: [
		"locked",
		"unlocked",
		"locking",
		"unlocking",
		"jammed",
		"open",
		"opening",
		"unavailable"
	],
	cover: [
		"open",
		"closed",
		"opening",
		"closing",
		"stopped",
		"unavailable"
	],
	person: [
		"home",
		"not_home",
		"unavailable"
	],
	device_tracker: [
		"home",
		"not_home",
		"unavailable"
	],
	media_player: [
		"playing",
		"paused",
		"idle",
		"standby",
		"off",
		"on",
		"buffering",
		"unavailable"
	],
	climate: [
		"off",
		"heat",
		"cool",
		"heat_cool",
		"auto",
		"dry",
		"fan_only",
		"unavailable"
	],
	weather: [
		"clear-night",
		"cloudy",
		"exceptional",
		"fog",
		"hail",
		"lightning",
		"lightning-rainy",
		"partlycloudy",
		"pouring",
		"rainy",
		"snowy",
		"snowy-rainy",
		"sunny",
		"windy",
		"windy-variant"
	],
	sun: ["above_horizon", "below_horizon"],
	vacuum: [
		"cleaning",
		"docked",
		"idle",
		"paused",
		"returning",
		"error",
		"unavailable"
	],
	water_heater: [
		"off",
		"eco",
		"electric",
		"performance",
		"high_demand",
		"heat_pump",
		"gas"
	]
}, Q = class extends U {
	constructor(...e) {
		super(...e), this.expandedRuleIndex = 0, this.revealPasscodes = !1, this.defaultSchemaCache = /* @__PURE__ */ new Map(), this.triggeredSchemaCache = /* @__PURE__ */ new Map(), this.ruleSchemaCache = /* @__PURE__ */ new Map(), this.computeLabel = (e) => e.label || e.name, this.computeHelper = (e) => e.helper || "", this.overallSchema = [{
			name: "",
			type: "grid",
			schema: [{
				name: "theme",
				label: "Card Theme",
				helper: "Visual style applied to all alert cards",
				selector: { select: {
					mode: "dropdown",
					options: Ve
				} }
			}, {
				name: "show_last_changed",
				label: "Show Last Changed Time",
				selector: { boolean: {} }
			}]
		}];
	}
	connectedCallback() {
		super.connectedCallback(), this.ensureHaComponentsLoaded();
	}
	async ensureHaComponentsLoaded() {
		if (!(customElements.get("ha-form") && customElements.get("ha-entity-picker"))) try {
			let e = window.loadCardHelpers;
			typeof e == "function" && (await (await (await e()).createCardElement({
				type: "entities",
				entities: []
			}))?.constructor?.getConfigElement?.(), this.requestUpdate());
		} catch {}
	}
	setConfig(e) {
		let t = Array.isArray(e?.alerts) ? e.alerts.map((e) => ({ ...e })) : [];
		this.config = {
			...e,
			theme: Ie(e?.theme),
			show_last_changed: e?.show_last_changed ?? !0,
			show_default_alert: e?.show_default_alert ?? !0,
			default_alert: {
				template: "SECURE",
				message: "All Secured",
				icon: "mdi:shield-check",
				...e?.default_alert || {}
			},
			alerts: t
		}, this.expandedRuleIndex !== null && this.expandedRuleIndex >= 0 && this.expandedRuleIndex >= t.length && (this.expandedRuleIndex = t.length > 0 ? 0 : null);
	}
	toggleAccordion(e) {
		this.expandedRuleIndex = this.expandedRuleIndex === e ? null : e;
	}
	sortAlertsByPriority(e, t) {
		let n = e.map((e, t) => ({
			rule: e,
			idx: t
		}));
		n.sort((e, t) => {
			let n = ze[(e.rule.priority || "P2").toUpperCase()] ?? 2, r = ze[(t.rule.priority || "P2").toUpperCase()] ?? 2;
			return n === r ? e.idx - t.idx : n - r;
		});
		let r = t === void 0 ? this.expandedRuleIndex : n.findIndex((e) => e.idx === t);
		return {
			sorted: n.map((e) => e.rule),
			newActiveIndex: r === -1 ? this.expandedRuleIndex : r
		};
	}
	emitConfigChanged(e) {
		this.config = e, this.dispatchEvent(new CustomEvent("config-changed", {
			detail: { config: e },
			bubbles: !0,
			composed: !0
		}));
	}
	normalizeRuleEntities(e) {
		if (Array.isArray(e.entities)) {
			let t = e.entities.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => e.trim());
			if (t.length > 0) return Array.from(new Set(t));
		}
		return typeof e.entity == "string" && e.entity.trim() !== "" ? [e.entity.trim()] : [];
	}
	normalizeRuleStates(e) {
		let t = [];
		return Array.isArray(e.states) && t.push(...e.states), Array.isArray(e.state) ? t.push(...e.state) : e.state !== void 0 && e.state !== null && String(e.state).trim() !== "" && t.push(e.state), Array.from(new Set(t.map((e) => String(e).trim()).filter((e) => e !== "")));
	}
	normalizeDurationObject(e) {
		if (!e) return {
			hours: 0,
			minutes: 0,
			seconds: 0
		};
		if (typeof e == "number") {
			let t = Math.max(0, Math.floor(e));
			return {
				hours: Math.floor(t / 3600),
				minutes: Math.floor(t % 3600 / 60),
				seconds: t % 60
			};
		}
		if (typeof e == "string") {
			let t = e.trim(), n = t.match(/^(\d+):(\d{1,2})(?::(\d{1,2}))?$/);
			if (n) {
				let e = n[3] !== void 0;
				return {
					hours: e ? Number(n[1]) : 0,
					minutes: Number(e ? n[2] : n[1]),
					seconds: Number(e ? n[3] : n[2])
				};
			}
			let r = Number(t);
			return !Number.isNaN(r) && r > 0 ? this.normalizeDurationObject(r) : {
				hours: 0,
				minutes: 0,
				seconds: 0
			};
		}
		return {
			hours: Number(e.hours || 0),
			minutes: Number(e.minutes || 0),
			seconds: Number(e.seconds || 0)
		};
	}
	isZeroDuration(e) {
		return !e || !Number(e.days || 0) && !Number(e.hours || 0) && !Number(e.minutes || 0) && !Number(e.seconds || 0) && !Number(e.milliseconds || 0);
	}
	getStateOptionsForEntities(e, t) {
		let n = /* @__PURE__ */ new Set(), r = [], i = (e, t) => {
			let i = String(e).trim();
			i && !n.has(i) && (n.add(i), r.push({
				value: i,
				label: t || i
			}));
		};
		for (let e of t) i(e);
		let a = !1;
		for (let t of e) {
			let e = (t || "").trim(), n = e ? this.hass?.states?.[e] : void 0;
			if (n) {
				n.state !== void 0 && n.state !== null && i(String(n.state).trim());
				let e = n.attributes || {}, t = [
					e.options,
					e.hvac_modes,
					e.preset_modes,
					e.operation_list,
					e.fan_modes,
					e.swing_modes,
					e.effect_list,
					e.source_list
				];
				for (let e of t) if (Array.isArray(e)) for (let t of e) i(String(t));
			}
			let r = e.includes(".") ? e.split(".")[0] : "";
			if (r && Ge[r]) {
				a = !0;
				for (let e of Ge[r]) i(e);
			}
			if ((r === "person" || r === "device_tracker") && this.hass?.states) for (let [e, t] of Object.entries(this.hass.states)) e.startsWith("zone.") && e !== "zone.home" && t?.attributes?.friendly_name && i(String(t.attributes.friendly_name));
		}
		if (!a) for (let e of [
			"on",
			"off",
			"triggered",
			"disarmed",
			"open",
			"closed",
			"home",
			"not_home",
			"unavailable"
		]) i(e);
		return r;
	}
	onOverallFormChanged(e) {
		if (e.stopPropagation(), !this.config) return;
		let t = e.detail?.value;
		t && this.emitConfigChanged({
			...this.config,
			type: this.config.type || "custom:guardian-alerts-card",
			theme: Ie(t.theme),
			show_last_changed: t.show_last_changed !== !1
		});
	}
	getDefaultAlertSchema(e, t) {
		let n = `${e}:${t}`, r = this.defaultSchemaCache.get(n);
		if (r) return r;
		let i = [{
			name: "show_default_alert",
			label: "Show \"All Secured\" banner when no alerts are active",
			selector: { boolean: {} }
		}];
		return e && (i.push({
			name: "",
			type: "grid",
			schema: [{
				name: "message",
				label: "Message",
				selector: { text: {} }
			}, {
				name: "template",
				label: "Color",
				selector: { select: {
					mode: "dropdown",
					options: He
				} }
			}]
		}, {
			name: "",
			type: "grid",
			schema: [{
				name: "icon",
				label: "Icon",
				selector: { icon: { placeholder: "mdi:shield-check" } }
			}, {
				name: "keypad_enabled",
				label: "Show Keypad Button",
				selector: { boolean: {} }
			}]
		}), t && i.push({
			name: "",
			type: "grid",
			schema: [{
				name: "keypad_arm_script",
				label: "Arm Script",
				selector: { entity: { domain: "script" } }
			}, {
				name: "keypad_away_script",
				label: "Arm Away Script (Optional)",
				selector: { entity: { domain: "script" } }
			}]
		}, {
			name: "keypad_entity",
			label: "Alarm Status Entity (Optional)",
			helper: "Tracks live Disarmed / Armed status",
			selector: { entity: { domain: "alarm_control_panel" } }
		}, {
			name: "",
			type: "grid",
			schema: [{
				name: "keypad_chime",
				label: "Arm / Away Chime",
				selector: { select: {
					mode: "dropdown",
					options: We
				} }
			}, {
				name: "keypad_arm_delay",
				label: "Arm Delay (s)",
				selector: { number: {
					min: 0,
					max: 300,
					step: 1,
					mode: "box",
					unit_of_measurement: "s"
				} }
			}]
		})), this.defaultSchemaCache.set(n, i), i;
	}
	getTriggeredAlarmSchema(e) {
		let t = this.triggeredSchemaCache.get(e);
		if (t) return t;
		let n = [{
			name: "triggered_enabled",
			label: "Show Disarm Card when alarm is triggered",
			selector: { boolean: {} }
		}];
		return e && n.push({
			name: "",
			type: "grid",
			schema: [{
				name: "triggered_disarm_script",
				label: "Disarm Script",
				selector: { entity: { domain: "script" } }
			}, {
				name: "triggered_entity",
				label: "Alarm Status Entity (Optional)",
				selector: { entity: { domain: "alarm_control_panel" } }
			}]
		}, {
			name: "",
			type: "grid",
			schema: [{
				name: "triggered_message",
				label: "Message",
				selector: { text: {} }
			}, {
				name: "triggered_template",
				label: "Color",
				selector: { select: {
					mode: "dropdown",
					options: He
				} }
			}]
		}, {
			name: "",
			type: "grid",
			schema: [{
				name: "triggered_icon",
				label: "Icon",
				selector: { icon: { placeholder: "mdi:shield-alert" } }
			}, {
				name: "triggered_chime",
				label: "Disarm Chime",
				selector: { select: {
					mode: "dropdown",
					options: We
				} }
			}]
		}), this.triggeredSchemaCache.set(e, n), n;
	}
	getRuleSchema(e, t, n, r) {
		let i = e.join(","), a = this.getStateOptionsForEntities(e, n), o = a.map((e) => e.value).join("|"), s = `${i}::${t}::${r || ""}::${o}`, c = this.ruleSchemaCache.get(s);
		if (c) return c;
		let l = r ? `Trigger States (Now: ${r})` : "Trigger States", u = [
			{
				name: "",
				type: "grid",
				schema: [{
					name: "priority",
					label: "Priority",
					selector: { select: {
						mode: "dropdown",
						options: Be
					} }
				}, {
					name: "template",
					label: "Color",
					selector: { select: {
						mode: "dropdown",
						options: He
					} }
				}]
			},
			{
				name: "entities",
				label: "Entities to Monitor",
				required: !0,
				selector: { entity: { multiple: !0 } }
			},
			{
				name: "",
				type: "grid",
				schema: [{
					name: "operator",
					label: "Condition",
					selector: { select: {
						mode: "dropdown",
						options: Ue
					} }
				}, {
					name: "states",
					label: l,
					required: !0,
					selector: { select: {
						multiple: !0,
						custom_value: !0,
						mode: "dropdown",
						options: a
					} }
				}]
			},
			{
				name: "",
				type: "grid",
				schema: [{
					name: "for",
					label: "Delay (For)",
					selector: { duration: {} }
				}, {
					name: "chime",
					label: "Chime",
					selector: { select: {
						mode: "dropdown",
						options: We
					} }
				}]
			},
			{
				name: "",
				type: "grid",
				schema: [{
					name: "icon",
					label: `Icon (default: ${t})`,
					selector: { icon: { placeholder: t } }
				}, {
					name: "message",
					label: "Custom Message (Optional)",
					selector: { text: {} }
				}]
			}
		];
		return this.ruleSchemaCache.set(s, u), u;
	}
	onDefaultAlertFormChanged(e) {
		if (e.stopPropagation(), !this.config) return;
		let t = e.detail?.value;
		if (!t) return;
		let n = t.show_default_alert !== !1, r = this.config.default_alert?.keypad || {}, i = {
			...r,
			enabled: t.keypad_enabled !== !1,
			arm_delay: Math.max(0, Math.floor(Number(t.keypad_arm_delay ?? r.arm_delay ?? 0))),
			chime: Y(t.keypad_chime ?? r.chime)
		};
		delete i.arm_value, delete i.away_value, delete i.disarm_value, t.keypad_entity && String(t.keypad_entity).trim() !== "" ? i.entity = String(t.keypad_entity).trim() : delete i.entity, t.keypad_arm_script && String(t.keypad_arm_script).trim() !== "" ? i.arm_script = String(t.keypad_arm_script).trim() : delete i.arm_script, t.keypad_away_script && String(t.keypad_away_script).trim() !== "" ? i.away_script = String(t.keypad_away_script).trim() : delete i.away_script, delete i.arm_automation, delete i.away_automation;
		let a = {
			...this.config.default_alert || {},
			template: t.template || "SECURE",
			message: t.message ?? "All Secured",
			icon: t.icon || "mdi:shield-check",
			keypad: i
		};
		delete a.entity, this.emitConfigChanged({
			...this.config,
			type: this.config.type || "custom:guardian-alerts-card",
			show_default_alert: n,
			default_alert: a
		});
	}
	onTriggeredAlarmFormChanged(e) {
		if (e.stopPropagation(), !this.config) return;
		let t = e.detail?.value;
		if (!t) return;
		let n = this.config.triggered_alarm || {}, r = Y(n.chime), i = Y(t.triggered_chime ?? r);
		i !== r && i !== "none" && X(i);
		let a = {
			...n,
			enabled: t.triggered_enabled !== !1,
			template: t.triggered_template || "CRITICAL",
			message: t.triggered_message ?? "Alarm Triggered",
			icon: t.triggered_icon || "mdi:shield-alert",
			chime: i
		};
		t.triggered_entity && String(t.triggered_entity).trim() !== "" ? a.entity = String(t.triggered_entity).trim() : delete a.entity, t.triggered_disarm_script && String(t.triggered_disarm_script).trim() !== "" ? a.disarm_script = String(t.triggered_disarm_script).trim() : delete a.disarm_script, delete a.disarm_automation, this.emitConfigChanged({
			...this.config,
			type: this.config.type || "custom:guardian-alerts-card",
			triggered_alarm: a
		});
	}
	updateTriggeredPasscodes(e) {
		if (!this.config) return;
		let t = this.config.triggered_alarm || {};
		this.emitConfigChanged({
			...this.config,
			type: this.config.type || "custom:guardian-alerts-card",
			triggered_alarm: {
				...t,
				passcodes: e
			}
		});
	}
	addPasscode() {
		let e = this.config?.triggered_alarm?.passcodes || [];
		this.updateTriggeredPasscodes([...e, ""]);
	}
	updatePasscode(e, t) {
		let n = t.replace(/\D/g, "").slice(0, 4), r = [...this.config?.triggered_alarm?.passcodes || []];
		r[e] = n, this.updateTriggeredPasscodes(r);
	}
	removePasscode(e) {
		let t = this.config?.triggered_alarm?.passcodes || [];
		this.updateTriggeredPasscodes(t.filter((t, n) => n !== e));
	}
	onRuleFormChanged(e, t) {
		if (t.stopPropagation(), !this.config) return;
		let n = t.detail?.value;
		if (!n) return;
		let r = this.config.alerts[e], i = (r?.priority || "P2").toUpperCase(), a = (n.priority || i).toUpperCase(), o = Y(r?.chime), s = Y(n.chime);
		s !== o && s !== "none" && X(s);
		let c = this.config.alerts.map((t, r) => {
			if (r !== e) return t;
			let i = Array.isArray(n.entities) ? n.entities.map((e) => String(e).trim()).filter(Boolean) : typeof n.entities == "string" && n.entities.trim() !== "" ? [n.entities.trim()] : [], o = Array.isArray(n.states) ? n.states.map((e) => String(e).trim()).filter(Boolean) : n.states !== void 0 && String(n.states).trim() !== "" ? [String(n.states).trim()] : [], c = {
				...t,
				priority: a,
				operator: n.operator || t.operator || "equals",
				state: o.length === 1 ? o[0] : o,
				template: (n.template || t.template || "INFO").toUpperCase(),
				message: n.message ?? t.message ?? ""
			};
			return i.length === 1 ? (c.entity = i[0], delete c.entities) : (c.entities = i, delete c.entity), delete c.states, n.for && !this.isZeroDuration(n.for) ? c.for = {
				hours: Number(n.for.hours || 0),
				minutes: Number(n.for.minutes || 0),
				seconds: Number(n.for.seconds || 0)
			} : (delete c.for, delete c.duration), s === "none" ? delete c.chime : c.chime = s, n.icon && n.icon.trim() !== "" ? c.icon = n.icon.trim() : delete c.icon, c;
		}), l = c;
		if (a !== i) {
			let { sorted: t, newActiveIndex: n } = this.sortAlertsByPriority(c, e);
			l = t, this.expandedRuleIndex = n;
		}
		this.emitConfigChanged({
			...this.config,
			type: this.config.type || "custom:guardian-alerts-card",
			alerts: l
		});
	}
	addRule() {
		if (!this.config) return;
		let e = this.config.alerts || [], t = {
			priority: "P2",
			entities: [],
			state: [],
			operator: "equals",
			template: "WARNING",
			chime: "none",
			message: ""
		}, n = [...e, t], { sorted: r, newActiveIndex: i } = this.sortAlertsByPriority(n, n.length - 1);
		this.expandedRuleIndex = i, this.emitConfigChanged({
			...this.config,
			type: this.config.type || "custom:guardian-alerts-card",
			alerts: r
		});
	}
	removeRule(e, t) {
		if (t.stopPropagation(), !this.config) return;
		let n = this.config.alerts.filter((t, n) => n !== e);
		this.expandedRuleIndex === e ? this.expandedRuleIndex = n.length > 0 ? 0 : null : this.expandedRuleIndex !== null && this.expandedRuleIndex > e && --this.expandedRuleIndex, this.emitConfigChanged({
			...this.config,
			type: this.config.type || "custom:guardian-alerts-card",
			alerts: n
		});
	}
	renderExpansionPanel(e) {
		let { index: t, isOpen: n, icon: r, iconColorVar: i, badge: a, badgeClass: o, title: s, subtitle: c, actions: l, content: u } = e, d = P`
      <div slot="header" class="panel-header">
        <ha-icon
          class="panel-icon"
          .icon=${r}
          style=${i ? `color: ${i};` : ""}
        ></ha-icon>
        <div class="panel-header-text">
          <div class="panel-title-row">
            ${a ? P`<span class="priority-badge ${o || ""}">${a}</span>` : I}
            <span class="panel-title">${s}</span>
          </div>
          ${c ? P`<span class="panel-subtitle">${c}</span>` : I}
        </div>
        ${l ? P`<div class="panel-actions" @click=${(e) => e.stopPropagation()}>${l}</div>` : I}
      </div>
    `;
		return customElements.get("ha-expansion-panel") ? P`
        <ha-expansion-panel
          outlined
          .expanded=${n}
          @expanded-changed=${(e) => {
			let n = !!e.detail?.expanded;
			n && this.expandedRuleIndex !== t ? this.expandedRuleIndex = t : !n && this.expandedRuleIndex === t && (this.expandedRuleIndex = null);
		}}
        >
          ${d}
          <div class="panel-content">${n ? u : I}</div>
        </ha-expansion-panel>
      ` : P`
      <div class="ha-panel ${n ? "expanded" : ""}">
        <div class="ha-panel-header" @click=${() => this.toggleAccordion(t)}>
          ${d}
          <ha-icon
            class="ha-panel-chevron ${n ? "open" : ""}"
            icon="mdi:chevron-down"
          ></ha-icon>
        </div>
        ${n ? P`<div class="panel-content ha-panel-body">${u}</div>` : I}
      </div>
    `;
	}
	renderDeleteIconButton(e, t) {
		return customElements.get("ha-icon-button") ? P`
        <ha-icon-button
          class="delete-icon-btn"
          .label=${e}
          title=${e}
          @click=${t}
        >
          <ha-icon icon="mdi:delete-outline"></ha-icon>
        </ha-icon-button>
      ` : P`
      <button
        type="button"
        class="ha-icon-btn delete-icon-btn"
        title=${e}
        aria-label=${e}
        @click=${t}
      >
        <ha-icon icon="mdi:delete-outline"></ha-icon>
      </button>
    `;
	}
	render() {
		if (!this.config) return I;
		let e = this.config.show_default_alert !== !1, t = this.config.default_alert?.keypad, n = t?.enabled !== !1, r = this.expandedRuleIndex === -1, i = {
			show_default_alert: e,
			message: this.config.default_alert?.message ?? "All Secured",
			template: (this.config.default_alert?.template || "SECURE").toUpperCase(),
			icon: this.config.default_alert?.icon || "mdi:shield-check",
			keypad_enabled: n,
			keypad_arm_script: t?.arm_script || "",
			keypad_away_script: t?.away_script || "",
			keypad_entity: t?.entity || "",
			keypad_arm_delay: Math.max(0, Math.floor(Number(t?.arm_delay ?? 0))),
			keypad_chime: Y(t?.chime)
		}, a = this.config.triggered_alarm, o = a?.enabled !== !1, s = a?.passcodes || [], c = this.expandedRuleIndex === -2, l = {
			triggered_enabled: o,
			triggered_disarm_script: a?.disarm_script || "",
			triggered_entity: a?.entity || "",
			triggered_message: a?.message ?? "Alarm Triggered",
			triggered_template: (a?.template || "CRITICAL").toUpperCase(),
			triggered_icon: a?.icon || "mdi:shield-alert",
			triggered_chime: Y(a?.chime)
		}, u = [e ? "Enabled" : "Disabled"];
		e && n && u.push(t?.arm_script ? `Arm: ${t.arm_script}` : "Keypad enabled");
		let d = [o ? "Enabled" : "Disabled"];
		o && a?.disarm_script && d.push(`Disarm: ${a.disarm_script}`);
		let f = {
			theme: Ie(this.config.theme),
			show_last_changed: this.config.show_last_changed !== !1
		};
		return P`
      <div class="editor-container">
        <!-- Overall Card Configuration -->
        <div class="section-label">Overall</div>
        <div class="overall-card">
          <ha-form
            .hass=${this.hass}
            .data=${f}
            .schema=${this.overallSchema}
            .computeLabel=${this.computeLabel}
            .computeHelper=${this.computeHelper}
            @value-changed=${(e) => this.onOverallFormChanged(e)}
          ></ha-form>
        </div>

        <div class="section-label">Security &amp; Alarm</div>
        <!-- Default "All Secured" Rule Card (Collapsible) -->
        ${this.renderExpansionPanel({
			index: -1,
			isOpen: r,
			icon: i.icon || "mdi:shield-check",
			iconColorVar: "var(--success-color, #22c55e)",
			badge: "DEFAULT",
			badgeClass: "badge-secure",
			title: i.message || "All Secured",
			subtitle: u.join(" · "),
			content: P`
            <ha-form
              .hass=${this.hass}
              .data=${i}
              .schema=${this.getDefaultAlertSchema(e, n)}
              .computeLabel=${this.computeLabel}
              .computeHelper=${this.computeHelper}
              @value-changed=${(e) => this.onDefaultAlertFormChanged(e)}
            ></ha-form>
          `
		})}

        <!-- Triggered Alarm Disarm Card (Collapsible) -->
        ${this.renderExpansionPanel({
			index: -2,
			isOpen: c,
			icon: l.triggered_icon || "mdi:shield-alert",
			iconColorVar: "var(--error-color, #ef4444)",
			badge: "TRIGGERED",
			badgeClass: "badge-triggered",
			title: l.triggered_message || "Alarm Triggered",
			subtitle: d.join(" · "),
			content: P`
            <ha-form
              .hass=${this.hass}
              .data=${l}
              .schema=${this.getTriggeredAlarmSchema(o)}
              .computeLabel=${this.computeLabel}
              .computeHelper=${this.computeHelper}
              @value-changed=${(e) => this.onTriggeredAlarmFormChanged(e)}
            ></ha-form>

            ${o ? P`
                  <div class="passcodes-section">
                    <div class="passcodes-header">
                      <div class="passcodes-title-group">
                        <span class="passcodes-title">Disarm Passcodes</span>
                        <span class="passcodes-hint">
                          Optional local passcodes (numbers only, max 4 digits) required to disarm. Leave empty to disarm without a card passcode.
                        </span>
                      </div>
                      <div class="passcodes-header-actions">
                        <button
                          type="button"
                          class="ha-action-btn"
                          @click=${() => this.revealPasscodes = !this.revealPasscodes}
                        >
                          <ha-icon icon=${this.revealPasscodes ? "mdi:eye-off" : "mdi:eye"}></ha-icon>
                          <span>${this.revealPasscodes ? "Hide" : "Show"}</span>
                        </button>
                        <button
                          type="button"
                          class="ha-action-btn primary"
                          @click=${() => this.addPasscode()}
                        >
                          <ha-icon icon="mdi:plus"></ha-icon>
                          <span>Add Passcode</span>
                        </button>
                      </div>
                    </div>

                    ${s.length > 0 ? P`
                          <div class="passcodes-list">
                            ${s.map((e, t) => P`
                                <div class="passcode-row">
                                  <input
                                    class="passcode-input"
                                    type=${this.revealPasscodes ? "text" : "password"}
                                    inputmode="numeric"
                                    pattern="[0-9]*"
                                    maxlength="4"
                                    placeholder="4-digit PIN #${t + 1}"
                                    .value=${e}
                                    @input=${(e) => {
				let n = e.target, r = n.value.replace(/\D/g, "").slice(0, 4);
				n.value !== r && (n.value = r), this.updatePasscode(t, r);
			}}
                                  />
                                  ${this.renderDeleteIconButton("Remove passcode", () => this.removePasscode(t))}
                                </div>
                              `)}
                          </div>
                        ` : I}
                  </div>
                ` : I}
          `
		})}

        <div class="section-header-row">
          <div class="section-label">Alert Rules (${this.config.alerts.length})</div>
        </div>
        <!-- Collapsible Alert Rules List (Only 1 open at a time) -->
        ${this.config.alerts.map((e, t) => {
			let n = this.expandedRuleIndex === t, r = (e.priority || "P2").toUpperCase(), { severity: i } = Le(this.config?.theme, e.template || e.severity), a = this.normalizeRuleEntities(e), o = this.normalizeRuleStates(e), s = Y(e.chime), c = a[0], l = c ? this.hass?.states?.[c] : void 0, u = l?.attributes?.friendly_name || c || `Alert Rule #${t + 1}`, d = l?.attributes?.unit_of_measurement, f = l?.state === void 0 ? void 0 : `${l.state}${d ? ` ${d}` : ""}`, p = {
				priority: r,
				entities: a,
				operator: e.operator || "equals",
				states: o,
				for: this.normalizeDurationObject(e.for ?? e.duration),
				template: i.name,
				chime: s,
				icon: e.icon || "",
				message: e.message || ""
			}, m = [a.length === 0 ? "No entity selected" : a.length === 1 ? a[0] : `${a[0]} +${a.length - 1} more`];
			o.length > 0 && m.push(`[${o.join(", ")}]`), s !== "none" && m.push(`Chime: ${s}`);
			let h = i.name === "CRITICAL" ? "var(--error-color, #ef4444)" : i.name === "WARNING" ? "var(--warning-color, #f59e0b)" : i.name === "SECURE" ? "var(--success-color, #22c55e)" : "var(--info-color, #03a9f4)", g = i.name === "SECURE" ? "GREEN" : i.name;
			return this.renderExpansionPanel({
				index: t,
				isOpen: n,
				icon: e.icon?.trim() || i.defaultIcon,
				iconColorVar: h,
				badge: r,
				badgeClass: `priority-${r.toLowerCase()}`,
				title: `${u} · ${g}`,
				subtitle: m.join(" · "),
				actions: this.renderDeleteIconButton("Remove rule", (e) => this.removeRule(t, e)),
				content: P`
              <ha-form
                .hass=${this.hass}
                .data=${p}
                .schema=${this.getRuleSchema(a, i.defaultIcon, o, f)}
                .computeLabel=${this.computeLabel}
                .computeHelper=${this.computeHelper}
                @value-changed=${(e) => this.onRuleFormChanged(t, e)}
              ></ha-form>
            `
			});
		})}

        <div class="editor-footer">
          ${customElements.get("ha-button") ? P`
                <ha-button appearance="filled" @click=${() => this.addRule()}>
                  <ha-icon slot="start" icon="mdi:plus"></ha-icon>
                  Add Alert Rule
                </ha-button>
              ` : P`
                <button type="button" class="ha-btn-primary" @click=${() => this.addRule()}>
                  <ha-icon icon="mdi:plus"></ha-icon>
                  <span>Add Alert Rule</span>
                </button>
              `}
        </div>
      </div>
    `;
	}
	static {
		this.styles = o`
    :host {
      display: block;
      color: var(--primary-text-color);
      font-family: var(--ha-font-family-body, var(--mdc-typography-font-family, inherit));
    }

    .editor-container {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 4px 0;
    }

    .section-header-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      margin-top: 6px;
    }

    .section-label {
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.08em;
      text-transform: uppercase;
      color: var(--secondary-text-color);
      padding: 4px 2px 0 2px;
    }

    .overall-card {
      padding: 12px 14px;
      border-radius: var(--ha-card-border-radius, 12px);
      border: 1px solid var(--outline-color, var(--divider-color, rgba(0, 0, 0, 0.12)));
      background: var(--ha-card-background, var(--card-background-color, transparent));
    }

    ha-expansion-panel {
      --expansion-panel-summary-padding: 0 12px;
      --expansion-panel-content-padding: 0;
      border-radius: var(--ha-card-border-radius, 12px);
      background: var(--ha-card-background, var(--card-background-color, transparent));
    }

    .ha-panel {
      background: var(--ha-card-background, var(--card-background-color, transparent));
      border: 1px solid var(--outline-color, var(--divider-color, rgba(0, 0, 0, 0.12)));
      border-radius: var(--ha-card-border-radius, 12px);
      overflow: hidden;
      transition: border-color 0.2s ease;
    }

    .ha-panel.expanded {
      border-color: var(--primary-color);
    }

    .ha-panel-header {
      display: flex;
      align-items: center;
      justify-content: space-between;
      padding: 8px 12px;
      cursor: pointer;
      user-select: none;
      gap: 8px;
    }

    .ha-panel-header:hover {
      background: color-mix(in srgb, var(--primary-text-color) 4%, transparent);
    }

    .ha-panel-chevron {
      color: var(--secondary-text-color);
      transition: transform 0.2s ease;
      flex-shrink: 0;
    }

    .ha-panel-chevron.open {
      transform: rotate(180deg);
    }

    .panel-header {
      display: flex;
      align-items: center;
      gap: 12px;
      min-width: 0;
      flex: 1;
      padding: 8px 0;
    }

    .panel-icon {
      color: var(--secondary-text-color);
      flex-shrink: 0;
      --mdc-icon-size: 22px;
    }

    .panel-header-text {
      display: flex;
      flex-direction: column;
      gap: 2px;
      min-width: 0;
      flex: 1;
    }

    .panel-title-row {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }

    .panel-title {
      font-weight: 500;
      font-size: 14px;
      line-height: 20px;
      color: var(--primary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .panel-subtitle {
      font-size: 12px;
      line-height: 16px;
      color: var(--secondary-text-color);
      white-space: nowrap;
      overflow: hidden;
      text-overflow: ellipsis;
    }

    .panel-actions {
      display: flex;
      align-items: center;
      flex-shrink: 0;
    }

    .panel-content {
      padding: 8px 16px 16px 16px;
      display: flex;
      flex-direction: column;
      gap: 16px;
    }

    .ha-panel-body {
      border-top: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
      padding-top: 14px;
    }

    .priority-badge {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 11px;
      font-weight: 600;
      letter-spacing: 0.03em;
      flex-shrink: 0;
    }

    .priority-p1,
    .badge-triggered {
      background: color-mix(in srgb, var(--error-color, #db4437) 14%, transparent);
      color: var(--error-color, #db4437);
    }

    .priority-p2 {
      background: color-mix(in srgb, var(--warning-color, #ffa600) 16%, transparent);
      color: var(--warning-color, #d97706);
    }

    .priority-p3 {
      background: color-mix(in srgb, var(--info-color, #03a9f4) 14%, transparent);
      color: var(--info-color, #03a9f4);
    }

    .priority-p4 {
      background: color-mix(in srgb, var(--secondary-text-color) 14%, transparent);
      color: var(--secondary-text-color);
    }

    .badge-secure {
      background: color-mix(in srgb, var(--success-color, #43a047) 14%, transparent);
      color: var(--success-color, #43a047);
    }

    .delete-icon-btn {
      color: var(--secondary-text-color);
      --mdc-icon-button-size: 36px;
      --mdc-icon-size: 20px;
    }

    .delete-icon-btn:hover {
      color: var(--error-color, #db4437);
    }

    .ha-icon-btn {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 36px;
      height: 36px;
      padding: 0;
      border: none;
      border-radius: 50%;
      background: transparent;
      cursor: pointer;
      color: var(--secondary-text-color);
      transition: background-color 0.15s ease, color 0.15s ease;
    }

    .ha-icon-btn:hover {
      background: color-mix(in srgb, var(--primary-text-color) 8%, transparent);
    }

    .editor-footer {
      display: flex;
      justify-content: flex-start;
      padding-top: 4px;
    }

    .ha-btn-primary {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      cursor: pointer;
      border: none;
      border-radius: var(--ha-button-border-radius, 20px);
      background: var(--primary-color, #03a9f4);
      color: var(--text-primary-color, #ffffff);
      padding: 8px 16px;
      font-size: 14px;
      font-weight: 500;
      font-family: inherit;
      transition: filter 0.15s ease;
    }

    .ha-btn-primary:hover {
      filter: brightness(1.06);
    }

    .ha-btn-primary ha-icon {
      --mdc-icon-size: 18px;
    }

    .ha-action-btn {
      display: inline-flex;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      background: transparent;
      color: var(--primary-text-color);
      border: 1px solid var(--outline-color, var(--divider-color, rgba(0, 0, 0, 0.16)));
      border-radius: 16px;
      padding: 4px 10px;
      font-size: 12px;
      font-weight: 500;
      font-family: inherit;
      transition: background-color 0.15s ease;
    }

    .ha-action-btn:hover {
      background: color-mix(in srgb, var(--primary-text-color) 6%, transparent);
    }

    .ha-action-btn.primary {
      color: var(--primary-color, #03a9f4);
      border-color: color-mix(in srgb, var(--primary-color, #03a9f4) 40%, transparent);
    }

    .ha-action-btn.primary:hover {
      background: color-mix(in srgb, var(--primary-color, #03a9f4) 10%, transparent);
    }

    .ha-action-btn ha-icon {
      --mdc-icon-size: 16px;
    }

    .passcodes-section {
      display: flex;
      flex-direction: column;
      gap: 10px;
      padding: 12px;
      border-radius: var(--ha-card-border-radius, 8px);
      background: var(--secondary-background-color, color-mix(in srgb, var(--primary-text-color) 4%, transparent));
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.12));
    }

    .passcodes-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 10px;
      flex-wrap: wrap;
    }

    .passcodes-title-group {
      display: flex;
      flex-direction: column;
      gap: 2px;
      flex: 1;
      min-width: 180px;
    }

    .passcodes-title {
      font-size: 14px;
      font-weight: 500;
      color: var(--primary-text-color);
    }

    .passcodes-hint {
      font-size: 12px;
      color: var(--secondary-text-color);
    }

    .passcodes-header-actions {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .passcodes-list {
      display: flex;
      flex-direction: column;
      gap: 8px;
    }

    .passcode-row {
      display: flex;
      align-items: center;
      gap: 8px;
    }

    .passcode-input {
      flex: 1;
      padding: 8px 12px;
      border-radius: 4px;
      border: 1px solid var(--divider-color, rgba(0, 0, 0, 0.2));
      background: var(--card-background-color, var(--primary-background-color, transparent));
      color: var(--primary-text-color);
      font-size: 14px;
      font-family: inherit;
    }

    .passcode-input:focus {
      outline: none;
      border-color: var(--primary-color, #03a9f4);
    }
  `;
	}
};
Z([W({ attribute: !1 })], Q.prototype, "hass", void 0), Z([G()], Q.prototype, "config", void 0), Z([G()], Q.prototype, "expandedRuleIndex", void 0), Z([G()], Q.prototype, "revealPasscodes", void 0), Q = Z([Se("guardian-alerts-card-editor")], Q);
// src/guardian-alerts-card.ts
var Ke = {
	P1: 1,
	P2: 2,
	P3: 3,
	P4: 4
};
window.customCards = window.customCards || [], window.customCards.some((e) => e.type === "guardian-alerts-card") || window.customCards.push({
	type: "guardian-alerts-card",
	name: "Guardian Alerts Card",
	description: "Origami-styled security & status alert banners with multi-entity monitoring, chime notifications, last-changed badge, and on-hold snooze/dismiss.",
	preview: !0
});
var $ = class extends U {
	constructor(...e) {
		super(...e), this.holdMenuKey = null, this.keypadOpen = !1, this.disarmKeypadOpen = !0, this.keypadCode = "", this.keypadFeedback = null, this.armDelayRemaining = 0, this.armDelayMode = null, this.isHolding = !1, this.activeEntryKeys = /* @__PURE__ */ new Set(), this.matchedSinceMap = /* @__PURE__ */ new Map(), this.durationTimers = /* @__PURE__ */ new Map(), this.dismissedEntryKeys = /* @__PURE__ */ new Set(), this.snoozedUntilMap = /* @__PURE__ */ new Map(), this.snoozeTimers = /* @__PURE__ */ new Map(), this.hasInitializedStates = !1, this.wasAlarmTriggered = !1, this.handleVisibilityOrFocus = () => {
			document.visibilityState !== "hidden" && (this.evaluateRules(), this.requestUpdate());
		};
	}
	connectedCallback() {
		super.connectedCallback(), this.relativeTimeInterval = window.setInterval(() => {
			this.evaluateRules(), this.requestUpdate();
		}, 15e3), document.addEventListener("visibilitychange", this.handleVisibilityOrFocus), window.addEventListener("focus", this.handleVisibilityOrFocus);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this.relativeTimeInterval !== void 0 && (window.clearInterval(this.relativeTimeInterval), this.relativeTimeInterval = void 0), document.removeEventListener("visibilitychange", this.handleVisibilityOrFocus), window.removeEventListener("focus", this.handleVisibilityOrFocus), this.clearAllTimers();
	}
	clearAllTimers() {
		window.clearTimeout(this.holdTimeout), window.clearTimeout(this.keypadFeedbackTimer), window.clearInterval(this.armDelayInterval), this.armDelayInterval = void 0;
		for (let e of this.durationTimers.values()) window.clearTimeout(e);
		this.durationTimers.clear();
		for (let e of this.snoozeTimers.values()) window.clearTimeout(e);
		this.snoozeTimers.clear();
	}
	clearSnoozeForEntry(e) {
		this.snoozedUntilMap.delete(e);
		let t = this.snoozeTimers.get(e);
		t !== void 0 && (window.clearTimeout(t), this.snoozeTimers.delete(e));
	}
	static getConfigElement() {
		return document.createElement("guardian-alerts-card-editor");
	}
	static getStubConfig() {
		return {
			type: "custom:guardian-alerts-card",
			theme: "ORIGAMI",
			show_last_changed: !0,
			show_default_alert: !0,
			default_alert: {
				template: "SECURE",
				message: "All Secured",
				icon: "mdi:shield-check"
			},
			alerts: [{
				entities: [],
				state: [],
				operator: "equals",
				priority: "P1",
				template: "WARNING",
				chime: "none",
				message: ""
			}]
		};
	}
	setConfig(e) {
		if (!e) throw Error("Invalid configuration");
		this.clearAllTimers(), this.config = {
			...e,
			alerts: Array.isArray(e.alerts) ? e.alerts : []
		}, this.holdMenuKey = null, this.closeKeypad(), this.disarmKeypadOpen = !0, this.armDelayRemaining = 0, this.armDelayMode = null, this.activeEntryKeys.clear(), this.matchedSinceMap.clear(), this.dismissedEntryKeys.clear(), this.snoozedUntilMap.clear(), this.hasInitializedStates = !1, this.wasAlarmTriggered = !1;
	}
	getMonitoredEntities(e) {
		if (Array.isArray(e.entities)) {
			let t = e.entities.filter((e) => typeof e == "string" && e.trim() !== "").map((e) => e.trim());
			if (t.length > 0) return Array.from(new Set(t));
		}
		return typeof e.entity == "string" && e.entity.trim() !== "" ? [e.entity.trim()] : [];
	}
	getTargetStates(e) {
		let t = [];
		return Array.isArray(e.states) && t.push(...e.states), Array.isArray(e.state) ? t.push(...e.state) : e.state !== void 0 && e.state !== null && String(e.state).trim() !== "" && t.push(e.state), Array.from(new Set(t.map((e) => String(e).trim()).filter((e) => e !== "")));
	}
	parseDurationMs(e) {
		if (e == null || e === "") return 0;
		if (typeof e == "number") return Number.isFinite(e) ? Math.max(0, e * 1e3) : 0;
		if (typeof e == "string") {
			let t = e.trim();
			if (!t) return 0;
			if (/^\d+(\.\d+)?$/.test(t)) return Math.max(0, Number(t) * 1e3);
			let n = t.match(/^(\d+):(\d{1,2})(?::(\d{1,2}))?$/);
			if (n) {
				let e = n[3] !== void 0, t = e ? Number(n[1]) : 0, r = Number(e ? n[2] : n[1]), i = Number(e ? n[3] : n[2]);
				return Math.max(0, ((t * 60 + r) * 60 + i) * 1e3);
			}
			let r = t.match(/^(\d+(?:\.\d+)?)\s*(ms|s|sec|m|min|h|hr|d)$/i);
			if (r) {
				let e = Number(r[1]), t = r[2].toLowerCase();
				if (t === "ms") return e;
				if (t === "s" || t === "sec") return e * 1e3;
				if (t === "m" || t === "min") return e * 6e4;
				if (t === "h" || t === "hr") return e * 36e5;
				if (t === "d") return e * 864e5;
			}
			return 0;
		}
		if (typeof e == "object") {
			let t = Number(e.days || 0), n = Number(e.hours || 0), r = Number(e.minutes || 0), i = Number(e.seconds || 0), a = Number(e.milliseconds || 0);
			return Math.max(0, (((t * 24 + n) * 60 + r) * 60 + i) * 1e3 + a);
		}
		return 0;
	}
	getEntryKey(e, t, n) {
		let r = this.getTargetStates(e).map((e) => e.toLowerCase()).join("|");
		return `${t}::${n}::${e.operator || "equals"}::${r}::${this.parseDurationMs(e.for ?? e.duration)}`;
	}
	matchesSingleExpected(e, t, n) {
		if (n === "contains") return e.toLowerCase().includes(t.toLowerCase());
		if (n === "gt" || n === "gte" || n === "lt" || n === "lte") {
			let r = Number(e), i = Number(t.trim());
			return e === "" || t.trim() === "" || Number.isNaN(r) || Number.isNaN(i) ? !1 : n === "gt" ? r > i : n === "gte" ? r >= i : n === "lt" ? r < i : r <= i;
		}
		let r = t.match(/^(>=|<=|!=|==|>|<)\s*(.+)$/);
		if (r) {
			let [, t, n] = r, i = Number(e), a = Number(n);
			if (e !== "" && n.trim() !== "" && !Number.isNaN(i) && !Number.isNaN(a)) {
				if (t === ">") return i > a;
				if (t === ">=") return i >= a;
				if (t === "<") return i < a;
				if (t === "<=") return i <= a;
				if (t === "==") return i === a;
				if (t === "!=") return i !== a;
			}
			if (t === "!=") return e.toLowerCase() !== n.trim().toLowerCase();
			if (t === "==") return e.toLowerCase() === n.trim().toLowerCase();
		}
		let i = Number(e), a = Number(t);
		return e !== "" && !Number.isNaN(i) && !Number.isNaN(a) ? i === a : e.toLowerCase() === t.toLowerCase();
	}
	doesEntityMatchRule(e, t) {
		if (!t) return !1;
		let n = this.getTargetStates(e);
		if (n.length === 0) return !1;
		let r = this.hass?.states?.[t];
		if (!r || r.state === void 0 || r.state === null) return !1;
		let i = String(r.state).trim(), a = e.operator || "equals";
		return a === "not_equals" ? n.every((e) => !this.matchesSingleExpected(i, e, "equals")) : n.some((e) => this.matchesSingleExpected(i, e, a));
	}
	isEntityEntryActive(e, t, n) {
		let r = this.getEntryKey(e, t, n);
		if (!this.doesEntityMatchRule(e, n)) {
			this.matchedSinceMap.delete(r);
			let e = this.durationTimers.get(r);
			return e !== void 0 && (window.clearTimeout(e), this.durationTimers.delete(r)), !1;
		}
		let i = this.parseDurationMs(e.for ?? e.duration);
		if (i <= 0) return !0;
		let a = Date.now(), o = this.hass?.states?.[n], s = o?.last_changed ? Date.parse(o.last_changed) : NaN, c = Number.isNaN(s) ? NaN : Math.min(a, s), l = this.matchedSinceMap.get(r);
		l === void 0 ? (l = Number.isNaN(c) ? a : c, this.matchedSinceMap.set(r, l)) : !Number.isNaN(c) && c < l && (l = c, this.matchedSinceMap.set(r, l));
		let u = a - l;
		if (u >= i) {
			let e = this.durationTimers.get(r);
			return e !== void 0 && (window.clearTimeout(e), this.durationTimers.delete(r)), !0;
		}
		if (!this.durationTimers.has(r)) {
			let e = Math.max(20, i - u + 25), t = window.setTimeout(() => {
				this.durationTimers.delete(r), this.evaluateRules(), this.requestUpdate();
			}, e);
			this.durationTimers.set(r, t);
		}
		return !1;
	}
	isEntrySuppressed(e) {
		if (this.dismissedEntryKeys.has(e)) return !0;
		let t = this.snoozedUntilMap.get(e);
		if (t !== void 0) {
			if (Date.now() < t) return !0;
			this.clearSnoozeForEntry(e);
		}
		return !1;
	}
	evaluateRules() {
		if (!this.hass || !this.config) return;
		let e = /* @__PURE__ */ new Set();
		(this.config.alerts || []).forEach((t, n) => {
			let r = this.getMonitoredEntities(t);
			for (let i of r) {
				let r = this.getEntryKey(t, n, i);
				this.isEntityEntryActive(t, n, i) ? (e.add(r), this.hasInitializedStates && !this.activeEntryKeys.has(r) && !this.isEntrySuppressed(r) && t.chime && t.chime !== "none" && X(t.chime)) : (this.dismissedEntryKeys.delete(r), this.clearSnoozeForEntry(r), this.holdMenuKey === r && (this.holdMenuKey = null));
			}
		}), this.activeEntryKeys = e, this.hasInitializedStates = !0;
	}
	formatMessage(e, t) {
		let n = (e.message || "").trim();
		if (!t) return n;
		let r = this.hass?.states?.[t], i = r?.state ?? "", a = r?.attributes?.friendly_name || t;
		return n ? n.replace(/\{\{\s*state\s*\}\}/g, String(i)).replace(/\{\{\s*entity\s*\}\}/g, t).replace(/\{\{\s*(?:name|friendly_name)\s*\}\}/g, String(a)) : r ? `${a} is ${i}` : String(a);
	}
	formatLastChanged(e) {
		if (!e) return null;
		let t = this.hass?.states?.[e]?.last_changed;
		if (!t) return null;
		let n = Date.parse(t);
		if (Number.isNaN(n)) return null;
		let r = Math.max(0, Math.floor((Date.now() - n) / 1e3)), i = new Date(n).toLocaleString();
		if (r < 15) return {
			relative: "Just now",
			full: i
		};
		if (r < 60) return {
			relative: `${r}s ago`,
			full: i
		};
		let a = Math.floor(r / 60);
		if (a < 60) return {
			relative: `${a}m ago`,
			full: i
		};
		let o = Math.floor(a / 60), s = a % 60;
		return o < 24 ? {
			relative: s > 0 ? `${o}h ${s}m ago` : `${o}h ago`,
			full: i
		} : {
			relative: `${Math.floor(o / 24)}d ago`,
			full: i
		};
	}
	willUpdate(e) {
		if (super.willUpdate(e), this.hass && this.config && (e.has("hass") || e.has("config"))) {
			this.evaluateRules();
			let e = this.config.triggered_alarm, t = e?.enabled !== !1, n = e?.entity?.trim() || this.config.default_alert?.keypad?.entity?.trim(), r = !!(t && n && this.getKeypadStateInfo(n).isTriggered);
			r && !this.wasAlarmTriggered ? (this.disarmKeypadOpen = !0, this.keypadCode = "", this.keypadFeedback = null) : !r && this.wasAlarmTriggered && (this.keypadCode = "", this.keypadFeedback = null), this.wasAlarmTriggered = r;
		}
	}
	onBannerPointerDown(e) {
		e && this.holdMenuKey !== e && (this.isHolding = !1, window.clearTimeout(this.holdTimeout), this.holdTimeout = window.setTimeout(() => {
			this.isHolding = !0, this.holdMenuKey = e;
		}, 450));
	}
	onBannerPointerUp(e, t) {
		window.clearTimeout(this.holdTimeout), this.isHolding ? this.isHolding = !1 : t && this.holdMenuKey === t || e && window.dispatchEvent(new CustomEvent("hass-more-info", {
			bubbles: !0,
			composed: !0,
			detail: { entityId: e }
		}));
	}
	onBannerPointerCancel() {
		window.clearTimeout(this.holdTimeout), this.isHolding = !1;
	}
	onBannerContextMenu(e, t) {
		t && (e.preventDefault(), window.clearTimeout(this.holdTimeout), this.isHolding = !1, this.holdMenuKey = t);
	}
	handleDismiss(e, t) {
		t.stopPropagation(), this.dismissedEntryKeys.add(e), this.holdMenuKey === e && (this.holdMenuKey = null), this.requestUpdate();
	}
	handleSnooze30m(e, t) {
		t.stopPropagation(), this.clearSnoozeForEntry(e), this.snoozedUntilMap.set(e, Date.now() + 18e5);
		let n = window.setTimeout(() => {
			this.snoozeTimers.delete(e), this.snoozedUntilMap.delete(e), this.requestUpdate();
		}, 1800050);
		this.snoozeTimers.set(e, n), this.holdMenuKey === e && (this.holdMenuKey = null), this.requestUpdate();
	}
	handleCancelHoldMenu(e) {
		e.stopPropagation(), this.holdMenuKey = null;
	}
	closeKeypad() {
		window.clearTimeout(this.keypadFeedbackTimer), this.keypadOpen = !1, this.disarmKeypadOpen = !1, this.keypadCode = "", this.keypadFeedback = null;
	}
	toggleKeypad(e) {
		e.stopPropagation(), this.keypadOpen ? this.closeKeypad() : (this.keypadOpen = !0, this.keypadCode = "", this.keypadFeedback = null);
	}
	toggleDisarmKeypad(e) {
		e.stopPropagation(), this.disarmKeypadOpen ? (this.disarmKeypadOpen = !1, this.keypadCode = "", this.keypadFeedback = null) : (this.disarmKeypadOpen = !0, this.keypadCode = "", this.keypadFeedback = null);
	}
	appendKeypadDigit(e) {
		!/^\d$/.test(e) || this.keypadCode.length >= 4 || (this.keypadFeedback?.type === "error" && (this.keypadFeedback = null), this.keypadCode = `${this.keypadCode}${e}`);
	}
	backspaceKeypad() {
		this.keypadCode.length > 0 && (this.keypadCode = this.keypadCode.slice(0, -1));
	}
	clearKeypadCode() {
		this.keypadCode = "", this.keypadFeedback = null;
	}
	setKeypadFeedback(e, t) {
		window.clearTimeout(this.keypadFeedbackTimer), this.keypadFeedback = {
			type: e,
			text: t
		}, this.keypadFeedbackTimer = window.setTimeout(() => {
			this.keypadFeedback = null;
		}, 2800);
	}
	cancelArmDelay(e) {
		this.armDelayInterval !== void 0 && (window.clearInterval(this.armDelayInterval), this.armDelayInterval = void 0), this.armDelayRemaining = 0, this.armDelayMode = null, e && this.setKeypadFeedback("success", e);
	}
	getKeypadStateInfo(e) {
		let t = e?.trim(), n = t ? this.hass?.states?.[t] : void 0, r = n?.state, i = r?.toLowerCase(), a = t?.startsWith("alarm_control_panel.") ?? !1, o = i === "arming", s = i === "triggered", c = i === "pending" || s, l = i !== void 0 && (i === "armed" || i.startsWith("armed") || i === "away" || i === "on" || i === "locked"), u = l || o || c, d = {
			disarmed: "Disarmed",
			armed_home: "Armed Home",
			armed_away: "Armed Away",
			armed_night: "Armed Night",
			armed_vacation: "Armed Vacation",
			armed_custom_bypass: "Armed Custom",
			arming: "Arming",
			pending: "Pending",
			triggered: "Triggered"
		}, f = i && a && d[i] ? d[i] : r, p = n?.attributes || {}, m = typeof p.code_format == "string" && p.code_format ? p.code_format : void 0, h = !!p.code_arm_required, g = Number(p.supported_features ?? 0);
		return {
			rawState: r,
			formattedState: f,
			isAlarmPanel: a,
			isArmed: l,
			isArming: o,
			isTriggered: s,
			isPendingOrTriggered: c,
			canDisarm: u,
			codeFormat: m,
			codeArmRequired: h,
			supportsArmHome: !a || g === 0 || !!(g & 1),
			supportsArmAway: !a || g === 0 || !!(g & 2)
		};
	}
	async handleKeypadAction(e) {
		let t = this.config?.default_alert?.keypad, n = t?.entity?.trim(), r = t?.arm_script?.trim(), i = t?.away_script?.trim(), a = e === "away" && i || r, o = this.getKeypadStateInfo(n);
		if (!a && !n) {
			this.keypadCode = "", this.setKeypadFeedback("error", "Select an arm script in card settings");
			return;
		}
		if (this.armDelayRemaining > 0) {
			this.cancelArmDelay("Arming cancelled");
			return;
		}
		if (!a && o.isAlarmPanel && o.codeFormat && o.codeArmRequired && !this.keypadCode) {
			this.setKeypadFeedback("error", "Enter passcode");
			return;
		}
		let s = Math.max(0, Math.floor(Number(t?.arm_delay || 0)));
		if (s > 0) {
			let r = this.keypadCode;
			this.keypadCode = "", this.keypadFeedback = null, this.armDelayMode = e, this.armDelayRemaining = s, this.armDelayInterval = window.setInterval(() => {
				if (this.armDelayRemaining <= 1) {
					let i = this.armDelayMode || e;
					this.cancelArmDelay(), this.executeKeypadAction(i, a, n, r, t?.chime);
				} else --this.armDelayRemaining;
			}, 1e3);
		} else await this.executeKeypadAction(e, a, n, this.keypadCode, t?.chime);
	}
	async handleDisarmAction(e) {
		let t = this.config?.triggered_alarm, n = t?.disarm_script?.trim(), r = e?.trim() || t?.entity?.trim() || this.config?.default_alert?.keypad?.entity?.trim(), i = this.getKeypadStateInfo(r), a = (t?.passcodes || []).map((e) => String(e).replace(/\D/g, "").slice(0, 4)).filter((e) => e.length > 0);
		a.length > 0 && !a.includes(this.keypadCode) ? (this.keypadCode = "", this.setKeypadFeedback("error", "Invalid passcode")) : a.length === 0 && !n && i.isAlarmPanel && i.codeFormat && !this.keypadCode ? this.setKeypadFeedback("error", "Enter passcode") : !n && !r ? (this.keypadCode = "", this.setKeypadFeedback("error", "Select a disarm script in Triggered Alarm settings")) : (this.armDelayRemaining > 0 && this.cancelArmDelay(), await this.executeKeypadAction("disarm", n, r, this.keypadCode, t?.chime));
	}
	async executeKeypadAction(e, t, n, r, i) {
		if (t) {
			let e = i ?? this.config?.default_alert?.keypad?.chime;
			try {
				await this.hass.callService("script", "turn_on", { entity_id: t }), e && e !== "none" && X(e), this.closeKeypad();
			} catch (e) {
				this.keypadCode = "";
				let t = e && typeof e == "object" && "message" in e && typeof e.message == "string" ? e.message : "Failed to run script";
				this.setKeypadFeedback("error", t);
			}
		} else n && await this.executeKeypadService(e, n, r, i);
	}
	async executeKeypadService(e, t, n, r) {
		let i = r ?? this.config?.default_alert?.keypad?.chime, a = e === "arm" ? "armed" : e === "away" ? "away" : "disarmed", o = t.split(".")[0], s = e === "arm" || e === "away";
		try {
			if (o === "input_text" || o === "text") await this.hass.callService(o, "set_value", {
				entity_id: t,
				value: a
			});
			else if (o === "input_select" || o === "select") await this.hass.callService(o, "select_option", {
				entity_id: t,
				option: a
			});
			else if (o === "input_boolean" || o === "switch" || o === "light") await this.hass.callService(o, s ? "turn_on" : "turn_off", { entity_id: t });
			else if (o === "lock") await this.hass.callService("lock", s ? "lock" : "unlock", { entity_id: t });
			else if (o === "alarm_control_panel") {
				let r = e === "arm" ? "alarm_arm_home" : e === "away" ? "alarm_arm_away" : "alarm_disarm";
				await this.hass.callService("alarm_control_panel", r, {
					entity_id: t,
					...n ? { code: n } : {}
				});
			} else await this.hass.callService(o, "set_value", {
				entity_id: t,
				value: a
			});
			i && i !== "none" && X(i), this.closeKeypad();
		} catch (e) {
			this.keypadCode = "";
			let t = e && typeof e == "object" && "message" in e && typeof e.message == "string" ? e.message : "Failed to update alarm";
			this.setKeypadFeedback("error", t);
		}
	}
	renderKeypadGrid() {
		return P`
      <div class="keypad-grid">
        ${[
			"1",
			"2",
			"3",
			"4",
			"5",
			"6",
			"7",
			"8",
			"9"
		].map((e) => P`
            <button
              type="button"
              class="keypad-key"
              @click=${() => this.appendKeypadDigit(e)}
            >
              ${e}
            </button>
          `)}
        <button
          type="button"
          class="keypad-key keypad-key-secondary"
          title="Clear"
          @click=${() => this.clearKeypadCode()}
        >
          ✕
        </button>
        <button
          type="button"
          class="keypad-key"
          @click=${() => this.appendKeypadDigit("0")}
        >
          0
        </button>
        <button
          type="button"
          class="keypad-key keypad-key-secondary"
          title="Backspace"
          @click=${() => this.backspaceKeypad()}
        >
          ⌫
        </button>
      </div>
    `;
	}
	renderKeypadDropdown() {
		let e = this.config?.default_alert?.keypad, t = e?.entity?.trim(), n = e?.arm_script?.trim(), r = e?.away_script?.trim(), i = this.getKeypadStateInfo(t), a = "•".repeat(this.keypadCode.length), o = !!n || !r && i.supportsArmHome, s = !!r || !n && i.supportsArmAway, c = !n && !r && i.isAlarmPanel && !!i.codeFormat && i.codeArmRequired, l = this.armDelayRemaining === 0 && c;
		return P`
      <div
        class="keypad-dropdown"
        @pointerdown=${(e) => e.stopPropagation()}
        @pointerup=${(e) => e.stopPropagation()}
        @click=${(e) => e.stopPropagation()}
      >
        <div class="keypad-status-bar">
          <div class="keypad-code-display ${this.keypadFeedback?.type === "error" ? "error" : ""}">
            ${this.keypadCode.length > 0 ? P`<span class="keypad-dots">${a}</span>` : P`<span class="keypad-placeholder">
                  ${c ? "Enter code to arm" : o && s ? "Select Arm or Away" : "Ready to arm"}
                </span>`}
          </div>
          ${this.armDelayRemaining > 0 ? P`
                <span class="keypad-feedback arming">
                  ${this.armDelayMode === "away" ? "Away" : "Arming"} in ${this.armDelayRemaining}s
                </span>
              ` : this.keypadFeedback ? P`
                  <span class="keypad-feedback ${this.keypadFeedback.type}">
                    ${this.keypadFeedback.text}
                  </span>
                ` : i.formattedState === void 0 ? I : P`<span class="keypad-entity-state">${i.formattedState}</span>`}
        </div>

        ${this.armDelayRemaining > 0 ? P`
              <div class="keypad-actions single">
                <button
                  type="button"
                  class="keypad-action-btn keypad-arm-btn"
                  @click=${() => this.cancelArmDelay("Arming cancelled")}
                >
                  <ha-icon icon="mdi:close-circle-outline"></ha-icon>
                  <span>Cancel (${this.armDelayRemaining}s)</span>
                </button>
              </div>
            ` : P`
              <div class="keypad-actions ${o && s ? "" : "single"}">
                ${o ? P`
                      <button
                        type="button"
                        class="keypad-action-btn keypad-arm-btn"
                        @click=${() => void this.handleKeypadAction("arm")}
                      >
                        <ha-icon icon="mdi:shield-lock"></ha-icon>
                        <span>Arm</span>
                      </button>
                    ` : I}
                ${s ? P`
                      <button
                        type="button"
                        class="keypad-action-btn keypad-away-btn"
                        @click=${() => void this.handleKeypadAction("away")}
                      >
                        <ha-icon icon="mdi:home-export-outline"></ha-icon>
                        <span>Away</span>
                      </button>
                    ` : I}
              </div>
            `}

        ${l ? this.renderKeypadGrid() : I}
      </div>
    `;
	}
	renderDisarmKeypadDropdown(e) {
		let t = this.config?.triggered_alarm, n = t?.disarm_script?.trim(), r = this.getKeypadStateInfo(e), i = (t?.passcodes || []).some((e) => String(e).trim().length > 0), a = "•".repeat(this.keypadCode.length), o = i || !n && r.isAlarmPanel && !!r.codeFormat;
		return P`
      <div
        class="keypad-dropdown"
        @pointerdown=${(e) => e.stopPropagation()}
        @pointerup=${(e) => e.stopPropagation()}
        @click=${(e) => e.stopPropagation()}
      >
        <div class="keypad-status-bar">
          <div class="keypad-code-display ${this.keypadFeedback?.type === "error" ? "error" : ""}">
            ${this.keypadCode.length > 0 ? P`<span class="keypad-dots">${a}</span>` : P`<span class="keypad-placeholder">
                  ${o ? "Enter code to disarm" : "Ready to disarm"}
                </span>`}
          </div>
          ${this.keypadFeedback ? P`
                <span class="keypad-feedback ${this.keypadFeedback.type}">
                  ${this.keypadFeedback.text}
                </span>
              ` : r.formattedState === void 0 ? I : P`<span class="keypad-entity-state">${r.formattedState}</span>`}
        </div>

        <div class="keypad-actions single">
          <button
            type="button"
            class="keypad-action-btn keypad-disarm-btn"
            @click=${() => void this.handleDisarmAction(e)}
          >
            <ha-icon icon="mdi:shield-off"></ha-icon>
            <span>Disarm</span>
          </button>
        </div>

        ${o ? this.renderKeypadGrid() : I}
      </div>
    `;
	}
	render() {
		if (!this.hass || !this.config) return I;
		let e = [];
		(this.config.alerts || []).forEach((t, n) => {
			let r = this.getMonitoredEntities(t);
			for (let i of r) {
				let r = this.getEntryKey(t, n, i);
				this.isEntityEntryActive(t, n, i) && !this.isEntrySuppressed(r) && e.push({
					kind: "alert",
					rule: t,
					index: n,
					entityId: i,
					key: r
				});
			}
		}), e.sort((e, t) => {
			let n = Ke[(e.rule.priority || "P2").toUpperCase()] ?? 2, r = Ke[(t.rule.priority || "P2").toUpperCase()] ?? 2;
			return n === r ? (e.index ?? 0) - (t.index ?? 0) : n - r;
		});
		let t = e, n = this.config.default_alert?.keypad, r = n?.enabled !== !1, i = n?.entity?.trim(), a = i ? this.getKeypadStateInfo(i) : void 0, o = this.config.show_default_alert !== !1, s = this.config.triggered_alarm, c = s?.enabled !== !1, l = s?.entity?.trim() || i, u = l ? this.getKeypadStateInfo(l) : void 0, d = u?.isTriggered ?? !1, f = i || l, p = f ? this.getKeypadStateInfo(f) : void 0, m = (p?.canDisarm ?? !1) && !(p?.isTriggered ?? !1), h = () => {
			let e = this.config.default_alert;
			return {
				kind: "secure",
				index: null,
				key: null,
				entityId: "",
				rule: {
					entity: "",
					state: "",
					template: e?.template || "SECURE",
					message: e?.message || "All Secured",
					icon: e?.icon || "mdi:shield-check",
					icon_color: e?.icon_color
				}
			};
		}, g = () => {
			let e = this.config.default_alert;
			return {
				kind: "armed",
				index: null,
				key: null,
				entityId: f || "",
				rule: {
					entity: f || "",
					state: "armed",
					template: e?.template || "SECURE",
					message: "System Armed",
					icon: "mdi:shield-lock",
					icon_color: e?.icon_color
				}
			};
		}, _ = () => ({
			kind: "triggered",
			index: null,
			key: null,
			entityId: l || "",
			rule: {
				entity: l || "",
				state: "triggered",
				template: s?.template || "CRITICAL",
				message: s?.message || "Alarm Triggered",
				icon: s?.icon || "mdi:shield-alert",
				icon_color: s?.icon_color
			}
		});
		if (c && d) t = [_(), ...t];
		else if (t.length === 0) {
			if (!o) return I;
			t = r && m ? [g()] : [h()];
		}
		return P`
      <div class="card-container">
        ${t.map(({ kind: e, rule: t, index: n, entityId: i, key: o }) => {
			let { theme: s, severity: c } = Le(this.config.theme, t.template || t.severity), d = t.icon?.trim() || c.defaultIcon, m = n === null ? null : (t.priority || "P2").toUpperCase(), h = m ? `${m} · ${c.name}` : c.name, g = this.config.show_last_changed !== !1 && n !== null ? this.formatLastChanged(i) : null, _ = o !== null && this.holdMenuKey === o, v = e === "secure", y = e === "armed", b = e === "triggered", x = v && r, S = y && r, C = v ? a : y ? p : b ? u : void 0, w = C?.formattedState, T = C?.isArmed ?? !1, E = (C?.isArming ?? !1) || (C?.isPendingOrTriggered ?? !1);
			return P`
            <div class="banner-wrapper ${(x || S) && this.keypadOpen || b && this.disarmKeypadOpen ? "keypad-open" : ""}">
              <div
                class="banner theme-${s.toLowerCase()} severity-${c.name.toLowerCase()}"
                style=${t.icon_color ? `--custom-icon-color: ${t.icon_color};` : ""}
                title=${n === null ? "" : "Hold to Snooze or Dismiss"}
                @pointerdown=${() => this.onBannerPointerDown(o)}
                @pointerup=${() => this.onBannerPointerUp(i, o)}
                @pointercancel=${() => this.onBannerPointerCancel()}
                @pointerleave=${() => this.onBannerPointerCancel()}
                @contextmenu=${(e) => this.onBannerContextMenu(e, o)}
              >
                <div class="icon-wrap">
                  <ha-icon .icon="${d}"></ha-icon>
                </div>
                <div class="content">
                  <div class="badge-row">
                    <span class="badge">${h}</span>
                    ${g ? P`
                          <span
                            class="last-changed-badge"
                            title="Last changed: ${g.full}"
                          >
                            🕒 ${g.relative}
                          </span>
                        ` : I}
                  </div>
                  <span class="message">${this.formatMessage(t, i)}</span>
                </div>

                ${v && (x || this.armDelayRemaining > 0 || w !== void 0) || y || b ? P`
                      <div class="secure-right-controls">
                        ${v && this.armDelayRemaining > 0 ? P`
                              <span class="alarm-status-badge arming">
                                ⏳ Arming in ${this.armDelayRemaining}s
                              </span>
                            ` : w === void 0 ? I : P`
                                <span
                                  class="alarm-status-badge ${E ? "arming" : T ? "armed" : "disarmed"}"
                                >
                                  ${C?.isArming ? "⏳" : C?.isPendingOrTriggered ? "⚠️" : T ? "🔒" : "🔓"} ${w}
                                </span>
                              `}
                        ${x || S ? P`
                              <button
                                type="button"
                                class="keypad-toggle-btn ${this.keypadOpen ? "active" : ""}"
                                title=${this.keypadOpen ? S ? "Close Disarm Keypad" : "Close Keypad" : S ? "Open Disarm Keypad" : "Open Arm / Away Keypad"}
                                aria-label=${this.keypadOpen ? S ? "Close Disarm Keypad" : "Close Keypad" : S ? "Open Disarm Keypad" : "Open Arm / Away Keypad"}
                                aria-expanded=${this.keypadOpen ? "true" : "false"}
                                @pointerdown=${(e) => e.stopPropagation()}
                                @pointerup=${(e) => e.stopPropagation()}
                                @click=${(e) => this.toggleKeypad(e)}
                              >
                                <ha-icon icon="mdi:dialpad"></ha-icon>
                              </button>
                            ` : b ? P`
                                <button
                                  type="button"
                                  class="keypad-toggle-btn ${this.disarmKeypadOpen ? "active" : ""}"
                                  title=${this.disarmKeypadOpen ? "Close Disarm Keypad" : "Open Disarm Keypad"}
                                  aria-label=${this.disarmKeypadOpen ? "Close Disarm Keypad" : "Open Disarm Keypad"}
                                  aria-expanded=${this.disarmKeypadOpen ? "true" : "false"}
                                  @pointerdown=${(e) => e.stopPropagation()}
                                  @pointerup=${(e) => e.stopPropagation()}
                                  @click=${(e) => this.toggleDisarmKeypad(e)}
                                >
                                  <ha-icon icon="mdi:dialpad"></ha-icon>
                                </button>
                              ` : I}
                      </div>
                    ` : I}

                ${_ && o ? P`
                      <div
                        class="hold-menu-overlay"
                        @pointerdown=${(e) => e.stopPropagation()}
                        @pointerup=${(e) => e.stopPropagation()}
                        @click=${(e) => e.stopPropagation()}
                      >
                        <span class="hold-menu-label">Alert Action:</span>
                        <div class="hold-menu-actions">
                          <button
                            type="button"
                            class="hold-btn hold-btn-snooze"
                            @click=${(e) => this.handleSnooze30m(o, e)}
                          >
                            ⏱️ Snooze 30m
                          </button>
                          <button
                            type="button"
                            class="hold-btn hold-btn-dismiss"
                            @click=${(e) => this.handleDismiss(o, e)}
                          >
                            ✕ Dismiss
                          </button>
                          <button
                            type="button"
                            class="hold-btn hold-btn-cancel"
                            @click=${(e) => this.handleCancelHoldMenu(e)}
                          >
                            Cancel
                          </button>
                        </div>
                      </div>
                    ` : I}

                <span class="bottom-ribbon" aria-hidden="true"></span>
              </div>

              ${x && this.keypadOpen ? this.renderKeypadDropdown() : S && this.keypadOpen || b && this.disarmKeypadOpen ? this.renderDisarmKeypadDropdown(y ? f : l) : I}
            </div>
          `;
		})}
      </div>
    `;
	}
	static {
		this.styles = [
			Me,
			...Object.values(Ne).map((e) => e.styles),
			o`
      .card-container {
        display: flex;
        flex-direction: column;
        gap: 10px;
      }

      .banner-wrapper.keypad-open:hover,
      .banner-wrapper.keypad-open:active {
        transform: none;
      }

      .secure-right-controls {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        gap: 8px;
        flex-shrink: 0;
      }

      .keypad-toggle-btn {
        position: relative;
        z-index: 2;
        display: flex;
        align-items: center;
        justify-content: center;
        width: 38px;
        height: 38px;
        flex-shrink: 0;
        border-radius: 10px;
        border: 1px solid color-mix(in srgb, var(--template-accent-color, #22c55e) 35%, transparent);
        background: color-mix(in srgb, var(--template-accent-color, #22c55e) 16%, var(--base-surface));
        color: var(--primary-text-color, #f8fafc);
        cursor: pointer;
        transition: transform 0.14s ease, background 0.16s ease, border-color 0.16s ease;
      }

      .keypad-toggle-btn ha-icon {
        --mdc-icon-size: 20px;
      }

      .keypad-toggle-btn:hover {
        background: color-mix(in srgb, var(--template-accent-color, #22c55e) 26%, var(--base-surface));
        border-color: color-mix(in srgb, var(--template-accent-color, #22c55e) 60%, transparent);
      }

      .keypad-toggle-btn:active {
        transform: scale(0.94);
      }

      .keypad-toggle-btn.active {
        background: color-mix(in srgb, var(--template-accent-color, #22c55e) 32%, var(--base-surface));
        border-color: var(--template-accent-color, #22c55e);
      }

      .keypad-dropdown {
        margin-top: 6px;
        padding: 14px;
        border-radius: var(--ha-card-border-radius, 12px);
        background: color-mix(in srgb, #22c55e 8%, var(--base-surface));
        border: 1px solid color-mix(in srgb, #22c55e 28%, rgba(255, 255, 255, 0.12));
        box-shadow: 0 8px 20px rgba(0, 0, 0, 0.22);
        display: flex;
        flex-direction: column;
        gap: 12px;
        animation: keypadSlideDown 0.16s ease-out;
      }

      @keyframes keypadSlideDown {
        from {
          opacity: 0;
          transform: translateY(-6px);
        }
        to {
          opacity: 1;
          transform: translateY(0);
        }
      }

      .keypad-status-bar {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        padding: 8px 12px;
        border-radius: 8px;
        background: rgba(0, 0, 0, 0.22);
        border: 1px solid rgba(255, 255, 255, 0.1);
        min-height: 24px;
      }

      .keypad-code-display {
        font-size: 1rem;
        font-weight: 700;
        color: var(--primary-text-color, #f8fafc);
        letter-spacing: 0.22em;
      }

      .keypad-code-display.error {
        animation: keypadShake 0.28s ease;
      }

      @keyframes keypadShake {
        0%,
        100% {
          transform: translateX(0);
        }
        25% {
          transform: translateX(-4px);
        }
        75% {
          transform: translateX(4px);
        }
      }

      .keypad-placeholder {
        font-size: 0.78rem;
        font-weight: 600;
        letter-spacing: 0.02em;
        color: var(--secondary-text-color, #94a3b8);
      }

      .keypad-feedback {
        font-size: 0.75rem;
        font-weight: 700;
        letter-spacing: 0.02em;
        white-space: nowrap;
      }

      .keypad-feedback.error {
        color: var(--error-color, #f87171);
      }

      .keypad-feedback.success {
        color: var(--success-color, #4ade80);
      }

      .keypad-feedback.arming {
        color: var(--warning-color, #fbbf24);
      }

      .alarm-status-badge {
        display: inline-flex;
        align-items: center;
        gap: 4px;
        padding: 2px 8px;
        font-size: 0.65rem;
        font-weight: 800;
        letter-spacing: 0.05em;
        text-transform: uppercase;
        border-radius: 4px;
        border: 1px solid transparent;
      }

      .alarm-status-badge.armed {
        color: var(--warning-color, #fbbf24);
        background: color-mix(in srgb, var(--warning-color, #f59e0b) 18%, var(--base-surface));
        border-color: color-mix(in srgb, var(--warning-color, #f59e0b) 42%, transparent);
      }

      .alarm-status-badge.disarmed {
        color: var(--success-color, #4ade80);
        background: color-mix(in srgb, var(--success-color, #22c55e) 16%, var(--base-surface));
        border-color: color-mix(in srgb, var(--success-color, #22c55e) 38%, transparent);
      }

      .alarm-status-badge.arming {
        color: var(--warning-color, #fbbf24);
        background: color-mix(in srgb, var(--warning-color, #f59e0b) 20%, var(--base-surface));
        border-color: color-mix(in srgb, var(--warning-color, #f59e0b) 45%, transparent);
      }

      .keypad-entity-state {
        font-size: 0.72rem;
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.05em;
        padding: 2px 8px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.08);
        color: var(--secondary-text-color, #cbd5e1);
      }

      .keypad-actions {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 8px;
      }

      .keypad-actions.single {
        grid-template-columns: 1fr;
      }

      .keypad-action-btn {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 7px;
        padding: 10px 12px;
        border-radius: 8px;
        font-size: 0.85rem;
        font-weight: 700;
        cursor: pointer;
        border: 1px solid transparent;
        transition: filter 0.14s ease, transform 0.1s ease;
      }

      .keypad-action-btn ha-icon {
        --mdc-icon-size: 18px;
      }

      .keypad-action-btn:hover {
        filter: brightness(1.12);
      }

      .keypad-action-btn:active {
        transform: scale(0.97);
      }

      .keypad-arm-btn {
        background: color-mix(in srgb, var(--warning-color, #f59e0b) 22%, var(--base-surface));
        color: var(--warning-color, #fbbf24);
        border-color: color-mix(in srgb, var(--warning-color, #f59e0b) 48%, transparent);
      }

      .keypad-away-btn {
        background: color-mix(in srgb, var(--error-color, #ef4444) 22%, var(--base-surface));
        color: var(--error-color, #f87171);
        border-color: color-mix(in srgb, var(--error-color, #ef4444) 48%, transparent);
      }

      .keypad-disarm-btn {
        background: color-mix(in srgb, var(--success-color, #22c55e) 22%, var(--base-surface));
        color: var(--success-color, #4ade80);
        border-color: color-mix(in srgb, var(--success-color, #22c55e) 48%, transparent);
      }

      .keypad-grid {
        display: grid;
        grid-template-columns: repeat(3, 1fr);
        gap: 8px;
      }

      .keypad-key {
        height: 42px;
        border-radius: 8px;
        border: 1px solid rgba(255, 255, 255, 0.12);
        background: rgba(255, 255, 255, 0.06);
        color: var(--primary-text-color, #f8fafc);
        font-size: 1rem;
        font-weight: 700;
        cursor: pointer;
        transition: background 0.12s ease, transform 0.1s ease;
      }

      .keypad-key:hover {
        background: rgba(255, 255, 255, 0.13);
      }

      .keypad-key:active {
        transform: scale(0.95);
      }

      .keypad-key-secondary {
        font-size: 0.9rem;
        color: var(--secondary-text-color, #cbd5e1);
        background: rgba(255, 255, 255, 0.03);
      }
    `
		];
	}
};
Z([W({ attribute: !1 })], $.prototype, "hass", void 0), Z([G()], $.prototype, "config", void 0), Z([G()], $.prototype, "holdMenuKey", void 0), Z([G()], $.prototype, "keypadOpen", void 0), Z([G()], $.prototype, "disarmKeypadOpen", void 0), Z([G()], $.prototype, "keypadCode", void 0), Z([G()], $.prototype, "keypadFeedback", void 0), Z([G()], $.prototype, "armDelayRemaining", void 0), Z([G()], $.prototype, "armDelayMode", void 0), $ = Z([Se("guardian-alerts-card")], $);
export { $ as GuardianAlertsCard };
