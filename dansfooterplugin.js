(function(){"use strict";try{if(typeof document<"u"){var o=document.createElement("style");o.appendChild(document.createTextNode('#custom-footer{min-height:100px;padding:1.25em 0 10px;border-top-style:solid;border-top-color:#00a7d4;border-top-width:2px;color:#003a49}#custom-footer a{color:#fff}#custom-footer .row:nth-child(2n){position:relative;top:-30px}#custom-footer a{color:inherit}#custom-footer a:hover{text-decoration:none}#custom-footer ul{list-style-type:none;margin-left:0;padding-left:0}#custom-footer ul li{margin:5px 0}#custom-footer .h1{font-size:1em;margin-top:0;margin-bottom:10px;line-height:1.56em;letter-spacing:normal;color:#dc241f;font-family:Glegoo,Georgia,Times New Roman,serif}#custom-footer .headless-column{margin-top:34px}#custom-footer .more:after{content:"  ›››"}')),document.head.appendChild(o)}}catch(e){console.error("vite-plugin-css-injected-by-js",e)}})();
import ye from "react";
var M = { exports: {} }, P = {};
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var we;
function sr() {
  if (we) return P;
  we = 1;
  var T = ye, k = Symbol.for("react.element"), V = Symbol.for("react.fragment"), w = Object.prototype.hasOwnProperty, A = T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner, F = { key: !0, ref: !0, __self: !0, __source: !0 };
  function O(b, f, j) {
    var h, g = {}, _ = null, N = null;
    j !== void 0 && (_ = "" + j), f.key !== void 0 && (_ = "" + f.key), f.ref !== void 0 && (N = f.ref);
    for (h in f) w.call(f, h) && !F.hasOwnProperty(h) && (g[h] = f[h]);
    if (b && b.defaultProps) for (h in f = b.defaultProps, f) g[h] === void 0 && (g[h] = f[h]);
    return { $$typeof: k, type: b, key: _, ref: N, props: g, _owner: A.current };
  }
  return P.Fragment = V, P.jsx = O, P.jsxs = O, P;
}
var D = {};
/**
 * @license React
 * react-jsx-runtime.development.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var je;
function lr() {
  return je || (je = 1, process.env.NODE_ENV !== "production" && (function() {
    var T = ye, k = Symbol.for("react.element"), V = Symbol.for("react.portal"), w = Symbol.for("react.fragment"), A = Symbol.for("react.strict_mode"), F = Symbol.for("react.profiler"), O = Symbol.for("react.provider"), b = Symbol.for("react.context"), f = Symbol.for("react.forward_ref"), j = Symbol.for("react.suspense"), h = Symbol.for("react.suspense_list"), g = Symbol.for("react.memo"), _ = Symbol.for("react.lazy"), N = Symbol.for("react.offscreen"), K = Symbol.iterator, Ce = "@@iterator";
    function Te(e) {
      if (e === null || typeof e != "object")
        return null;
      var r = K && e[K] || e[Ce];
      return typeof r == "function" ? r : null;
    }
    var R = T.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
    function v(e) {
      {
        for (var r = arguments.length, n = new Array(r > 1 ? r - 1 : 0), a = 1; a < r; a++)
          n[a - 1] = arguments[a];
        ke("error", e, n);
      }
    }
    function ke(e, r, n) {
      {
        var a = R.ReactDebugCurrentFrame, s = a.getStackAddendum();
        s !== "" && (r += "%s", n = n.concat([s]));
        var l = n.map(function(o) {
          return String(o);
        });
        l.unshift("Warning: " + r), Function.prototype.apply.call(console[e], console, l);
      }
    }
    var Oe = !1, Se = !1, Pe = !1, De = !1, Ae = !1, X;
    X = Symbol.for("react.module.reference");
    function Fe(e) {
      return !!(typeof e == "string" || typeof e == "function" || e === w || e === F || Ae || e === A || e === j || e === h || De || e === N || Oe || Se || Pe || typeof e == "object" && e !== null && (e.$$typeof === _ || e.$$typeof === g || e.$$typeof === O || e.$$typeof === b || e.$$typeof === f || // This needs to include all possible module reference object
      // types supported by any Flight configuration anywhere since
      // we don't know which Flight build this will end up being used
      // with.
      e.$$typeof === X || e.getModuleId !== void 0));
    }
    function Ne(e, r, n) {
      var a = e.displayName;
      if (a)
        return a;
      var s = r.displayName || r.name || "";
      return s !== "" ? n + "(" + s + ")" : n;
    }
    function Z(e) {
      return e.displayName || "Context";
    }
    function x(e) {
      if (e == null)
        return null;
      if (typeof e.tag == "number" && v("Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."), typeof e == "function")
        return e.displayName || e.name || null;
      if (typeof e == "string")
        return e;
      switch (e) {
        case w:
          return "Fragment";
        case V:
          return "Portal";
        case F:
          return "Profiler";
        case A:
          return "StrictMode";
        case j:
          return "Suspense";
        case h:
          return "SuspenseList";
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case b:
            var r = e;
            return Z(r) + ".Consumer";
          case O:
            var n = e;
            return Z(n._context) + ".Provider";
          case f:
            return Ne(e, e.render, "ForwardRef");
          case g:
            var a = e.displayName || null;
            return a !== null ? a : x(e.type) || "Memo";
          case _: {
            var s = e, l = s._payload, o = s._init;
            try {
              return x(o(l));
            } catch {
              return null;
            }
          }
        }
      return null;
    }
    var E = Object.assign, S = 0, Q, ee, re, ne, te, ae, ie;
    function oe() {
    }
    oe.__reactDisabledLog = !0;
    function Ie() {
      {
        if (S === 0) {
          Q = console.log, ee = console.info, re = console.warn, ne = console.error, te = console.group, ae = console.groupCollapsed, ie = console.groupEnd;
          var e = {
            configurable: !0,
            enumerable: !0,
            value: oe,
            writable: !0
          };
          Object.defineProperties(console, {
            info: e,
            log: e,
            warn: e,
            error: e,
            group: e,
            groupCollapsed: e,
            groupEnd: e
          });
        }
        S++;
      }
    }
    function We() {
      {
        if (S--, S === 0) {
          var e = {
            configurable: !0,
            enumerable: !0,
            writable: !0
          };
          Object.defineProperties(console, {
            log: E({}, e, {
              value: Q
            }),
            info: E({}, e, {
              value: ee
            }),
            warn: E({}, e, {
              value: re
            }),
            error: E({}, e, {
              value: ne
            }),
            group: E({}, e, {
              value: te
            }),
            groupCollapsed: E({}, e, {
              value: ae
            }),
            groupEnd: E({}, e, {
              value: ie
            })
          });
        }
        S < 0 && v("disabledDepth fell below zero. This is a bug in React. Please file an issue.");
      }
    }
    var U = R.ReactCurrentDispatcher, B;
    function I(e, r, n) {
      {
        if (B === void 0)
          try {
            throw Error();
          } catch (s) {
            var a = s.stack.trim().match(/\n( *(at )?)/);
            B = a && a[1] || "";
          }
        return `
` + B + e;
      }
    }
    var q = !1, W;
    {
      var $e = typeof WeakMap == "function" ? WeakMap : Map;
      W = new $e();
    }
    function se(e, r) {
      if (!e || q)
        return "";
      {
        var n = W.get(e);
        if (n !== void 0)
          return n;
      }
      var a;
      q = !0;
      var s = Error.prepareStackTrace;
      Error.prepareStackTrace = void 0;
      var l;
      l = U.current, U.current = null, Ie();
      try {
        if (r) {
          var o = function() {
            throw Error();
          };
          if (Object.defineProperty(o.prototype, "props", {
            set: function() {
              throw Error();
            }
          }), typeof Reflect == "object" && Reflect.construct) {
            try {
              Reflect.construct(o, []);
            } catch (m) {
              a = m;
            }
            Reflect.construct(e, [], o);
          } else {
            try {
              o.call();
            } catch (m) {
              a = m;
            }
            e.call(o.prototype);
          }
        } else {
          try {
            throw Error();
          } catch (m) {
            a = m;
          }
          e();
        }
      } catch (m) {
        if (m && a && typeof m.stack == "string") {
          for (var i = m.stack.split(`
`), d = a.stack.split(`
`), u = i.length - 1, c = d.length - 1; u >= 1 && c >= 0 && i[u] !== d[c]; )
            c--;
          for (; u >= 1 && c >= 0; u--, c--)
            if (i[u] !== d[c]) {
              if (u !== 1 || c !== 1)
                do
                  if (u--, c--, c < 0 || i[u] !== d[c]) {
                    var p = `
` + i[u].replace(" at new ", " at ");
                    return e.displayName && p.includes("<anonymous>") && (p = p.replace("<anonymous>", e.displayName)), typeof e == "function" && W.set(e, p), p;
                  }
                while (u >= 1 && c >= 0);
              break;
            }
        }
      } finally {
        q = !1, U.current = l, We(), Error.prepareStackTrace = s;
      }
      var C = e ? e.displayName || e.name : "", Ee = C ? I(C) : "";
      return typeof e == "function" && W.set(e, Ee), Ee;
    }
    function Le(e, r, n) {
      return se(e, !1);
    }
    function Ye(e) {
      var r = e.prototype;
      return !!(r && r.isReactComponent);
    }
    function $(e, r, n) {
      if (e == null)
        return "";
      if (typeof e == "function")
        return se(e, Ye(e));
      if (typeof e == "string")
        return I(e);
      switch (e) {
        case j:
          return I("Suspense");
        case h:
          return I("SuspenseList");
      }
      if (typeof e == "object")
        switch (e.$$typeof) {
          case f:
            return Le(e.render);
          case g:
            return $(e.type, r, n);
          case _: {
            var a = e, s = a._payload, l = a._init;
            try {
              return $(l(s), r, n);
            } catch {
            }
          }
        }
      return "";
    }
    var L = Object.prototype.hasOwnProperty, le = {}, ue = R.ReactDebugCurrentFrame;
    function Y(e) {
      if (e) {
        var r = e._owner, n = $(e.type, e._source, r ? r.type : null);
        ue.setExtraStackFrame(n);
      } else
        ue.setExtraStackFrame(null);
    }
    function Me(e, r, n, a, s) {
      {
        var l = Function.call.bind(L);
        for (var o in e)
          if (l(e, o)) {
            var i = void 0;
            try {
              if (typeof e[o] != "function") {
                var d = Error((a || "React class") + ": " + n + " type `" + o + "` is invalid; it must be a function, usually from the `prop-types` package, but received `" + typeof e[o] + "`.This often happens because of typos such as `PropTypes.function` instead of `PropTypes.func`.");
                throw d.name = "Invariant Violation", d;
              }
              i = e[o](r, o, a, n, null, "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED");
            } catch (u) {
              i = u;
            }
            i && !(i instanceof Error) && (Y(s), v("%s: type specification of %s `%s` is invalid; the type checker function must return `null` or an `Error` but returned a %s. You may have forgotten to pass an argument to the type checker creator (arrayOf, instanceOf, objectOf, oneOf, oneOfType, and shape all require an argument).", a || "React class", n, o, typeof i), Y(null)), i instanceof Error && !(i.message in le) && (le[i.message] = !0, Y(s), v("Failed %s type: %s", n, i.message), Y(null));
          }
      }
    }
    var Ve = Array.isArray;
    function J(e) {
      return Ve(e);
    }
    function Ue(e) {
      {
        var r = typeof Symbol == "function" && Symbol.toStringTag, n = r && e[Symbol.toStringTag] || e.constructor.name || "Object";
        return n;
      }
    }
    function Be(e) {
      try {
        return ce(e), !1;
      } catch {
        return !0;
      }
    }
    function ce(e) {
      return "" + e;
    }
    function fe(e) {
      if (Be(e))
        return v("The provided key is an unsupported type %s. This value must be coerced to a string before before using it here.", Ue(e)), ce(e);
    }
    var de = R.ReactCurrentOwner, qe = {
      key: !0,
      ref: !0,
      __self: !0,
      __source: !0
    }, ve, he;
    function Je(e) {
      if (L.call(e, "ref")) {
        var r = Object.getOwnPropertyDescriptor(e, "ref").get;
        if (r && r.isReactWarning)
          return !1;
      }
      return e.ref !== void 0;
    }
    function ze(e) {
      if (L.call(e, "key")) {
        var r = Object.getOwnPropertyDescriptor(e, "key").get;
        if (r && r.isReactWarning)
          return !1;
      }
      return e.key !== void 0;
    }
    function Ge(e, r) {
      typeof e.ref == "string" && de.current;
    }
    function He(e, r) {
      {
        var n = function() {
          ve || (ve = !0, v("%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", r));
        };
        n.isReactWarning = !0, Object.defineProperty(e, "key", {
          get: n,
          configurable: !0
        });
      }
    }
    function Ke(e, r) {
      {
        var n = function() {
          he || (he = !0, v("%s: `ref` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://reactjs.org/link/special-props)", r));
        };
        n.isReactWarning = !0, Object.defineProperty(e, "ref", {
          get: n,
          configurable: !0
        });
      }
    }
    var Xe = function(e, r, n, a, s, l, o) {
      var i = {
        // This tag allows us to uniquely identify this as a React Element
        $$typeof: k,
        // Built-in properties that belong on the element
        type: e,
        key: r,
        ref: n,
        props: o,
        // Record the component responsible for creating this element.
        _owner: l
      };
      return i._store = {}, Object.defineProperty(i._store, "validated", {
        configurable: !1,
        enumerable: !1,
        writable: !0,
        value: !1
      }), Object.defineProperty(i, "_self", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: a
      }), Object.defineProperty(i, "_source", {
        configurable: !1,
        enumerable: !1,
        writable: !1,
        value: s
      }), Object.freeze && (Object.freeze(i.props), Object.freeze(i)), i;
    };
    function Ze(e, r, n, a, s) {
      {
        var l, o = {}, i = null, d = null;
        n !== void 0 && (fe(n), i = "" + n), ze(r) && (fe(r.key), i = "" + r.key), Je(r) && (d = r.ref, Ge(r, s));
        for (l in r)
          L.call(r, l) && !qe.hasOwnProperty(l) && (o[l] = r[l]);
        if (e && e.defaultProps) {
          var u = e.defaultProps;
          for (l in u)
            o[l] === void 0 && (o[l] = u[l]);
        }
        if (i || d) {
          var c = typeof e == "function" ? e.displayName || e.name || "Unknown" : e;
          i && He(o, c), d && Ke(o, c);
        }
        return Xe(e, i, d, s, a, de.current, o);
      }
    }
    var z = R.ReactCurrentOwner, pe = R.ReactDebugCurrentFrame;
    function y(e) {
      if (e) {
        var r = e._owner, n = $(e.type, e._source, r ? r.type : null);
        pe.setExtraStackFrame(n);
      } else
        pe.setExtraStackFrame(null);
    }
    var G;
    G = !1;
    function H(e) {
      return typeof e == "object" && e !== null && e.$$typeof === k;
    }
    function ge() {
      {
        if (z.current) {
          var e = x(z.current.type);
          if (e)
            return `

Check the render method of \`` + e + "`.";
        }
        return "";
      }
    }
    function Qe(e) {
      return "";
    }
    var me = {};
    function er(e) {
      {
        var r = ge();
        if (!r) {
          var n = typeof e == "string" ? e : e.displayName || e.name;
          n && (r = `

Check the top-level render call using <` + n + ">.");
        }
        return r;
      }
    }
    function be(e, r) {
      {
        if (!e._store || e._store.validated || e.key != null)
          return;
        e._store.validated = !0;
        var n = er(r);
        if (me[n])
          return;
        me[n] = !0;
        var a = "";
        e && e._owner && e._owner !== z.current && (a = " It was passed a child from " + x(e._owner.type) + "."), y(e), v('Each child in a list should have a unique "key" prop.%s%s See https://reactjs.org/link/warning-keys for more information.', n, a), y(null);
      }
    }
    function _e(e, r) {
      {
        if (typeof e != "object")
          return;
        if (J(e))
          for (var n = 0; n < e.length; n++) {
            var a = e[n];
            H(a) && be(a, r);
          }
        else if (H(e))
          e._store && (e._store.validated = !0);
        else if (e) {
          var s = Te(e);
          if (typeof s == "function" && s !== e.entries)
            for (var l = s.call(e), o; !(o = l.next()).done; )
              H(o.value) && be(o.value, r);
        }
      }
    }
    function rr(e) {
      {
        var r = e.type;
        if (r == null || typeof r == "string")
          return;
        var n;
        if (typeof r == "function")
          n = r.propTypes;
        else if (typeof r == "object" && (r.$$typeof === f || // Note: Memo only checks outer props here.
        // Inner props are checked in the reconciler.
        r.$$typeof === g))
          n = r.propTypes;
        else
          return;
        if (n) {
          var a = x(r);
          Me(n, e.props, "prop", a, e);
        } else if (r.PropTypes !== void 0 && !G) {
          G = !0;
          var s = x(r);
          v("Component %s declared `PropTypes` instead of `propTypes`. Did you misspell the property assignment?", s || "Unknown");
        }
        typeof r.getDefaultProps == "function" && !r.getDefaultProps.isReactClassApproved && v("getDefaultProps is only used on classic React.createClass definitions. Use a static property named `defaultProps` instead.");
      }
    }
    function nr(e) {
      {
        for (var r = Object.keys(e.props), n = 0; n < r.length; n++) {
          var a = r[n];
          if (a !== "children" && a !== "key") {
            y(e), v("Invalid prop `%s` supplied to `React.Fragment`. React.Fragment can only have `key` and `children` props.", a), y(null);
            break;
          }
        }
        e.ref !== null && (y(e), v("Invalid attribute `ref` supplied to `React.Fragment`."), y(null));
      }
    }
    function xe(e, r, n, a, s, l) {
      {
        var o = Fe(e);
        if (!o) {
          var i = "";
          (e === void 0 || typeof e == "object" && e !== null && Object.keys(e).length === 0) && (i += " You likely forgot to export your component from the file it's defined in, or you might have mixed up default and named imports.");
          var d = Qe();
          d ? i += d : i += ge();
          var u;
          e === null ? u = "null" : J(e) ? u = "array" : e !== void 0 && e.$$typeof === k ? (u = "<" + (x(e.type) || "Unknown") + " />", i = " Did you accidentally export a JSX literal instead of a component?") : u = typeof e, v("React.jsx: type is invalid -- expected a string (for built-in components) or a class/function (for composite components) but got: %s.%s", u, i);
        }
        var c = Ze(e, r, n, s, l);
        if (c == null)
          return c;
        if (o) {
          var p = r.children;
          if (p !== void 0)
            if (a)
              if (J(p)) {
                for (var C = 0; C < p.length; C++)
                  _e(p[C], e);
                Object.freeze && Object.freeze(p);
              } else
                v("React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead.");
            else
              _e(p, e);
        }
        return e === w ? nr(c) : rr(c), c;
      }
    }
    function tr(e, r, n) {
      return xe(e, r, n, !0);
    }
    function ar(e, r, n) {
      return xe(e, r, n, !1);
    }
    var ir = ar, or = tr;
    D.Fragment = w, D.jsx = ir, D.jsxs = or;
  })()), D;
}
var Re;
function ur() {
  return Re || (Re = 1, process.env.NODE_ENV === "production" ? M.exports = sr() : M.exports = lr()), M.exports;
}
var t = ur();
const fr = ({ message: T }) => /* @__PURE__ */ t.jsx("div", { id: "custom-footer", children: /* @__PURE__ */ t.jsx("div", { className: "container", children: /* @__PURE__ */ t.jsxs("div", { className: "row", children: [
  /* @__PURE__ */ t.jsxs("div", { style: { display: "none" }, children: [
    "message: ",
    T
  ] }),
  " ",
  /* @__PURE__ */ t.jsxs("div", { className: "col-lg-3 col-md-3 col-sm-6", children: [
    /* @__PURE__ */ t.jsx("div", { className: "h1", children: "Contact and Support" }),
    /* @__PURE__ */ t.jsxs("ul", { className: "services", children: [
      /* @__PURE__ */ t.jsx("li", { children: /* @__PURE__ */ t.jsx("a", { href: "https://dans.knaw.nl/en/contact/", target: "_blank", children: "Contact" }) }),
      /* @__PURE__ */ t.jsx("li", { children: /* @__PURE__ */ t.jsx("a", { href: "https://dans.knaw.nl/en/using-data-stations/", target: "_blank", children: "Using the Services" }) }),
      /* @__PURE__ */ t.jsx("li", { children: /* @__PURE__ */ t.jsx("a", { href: "https://dans.knaw.nl/en/legal-information/", target: "_blank", children: "Legal Information" }) }),
      /* @__PURE__ */ t.jsx("li", { children: /* @__PURE__ */ t.jsx("a", { href: "https://dans.knaw.nl/en/privacy-declaration/", target: "_blank", children: "Privacy" }) }),
      /* @__PURE__ */ t.jsx("li", { children: /* @__PURE__ */ t.jsx("a", { href: "https://dans.knaw.nl/en/disclaimer/", target: "_blank", children: "Disclaimer" }) })
    ] })
  ] }),
  /* @__PURE__ */ t.jsxs("div", { className: "col-lg-3 col-md-3 col-sm-6", children: [
    /* @__PURE__ */ t.jsx("div", { className: "h1", children: "About DANS" }),
    /* @__PURE__ */ t.jsxs("ul", { children: [
      /* @__PURE__ */ t.jsx("li", { children: /* @__PURE__ */ t.jsx("a", { href: "https://dans.knaw.nl/en/about/", target: "_blank", children: "Mission" }) }),
      /* @__PURE__ */ t.jsx("li", { children: /* @__PURE__ */ t.jsx("a", { href: "https://dans.knaw.nl/en/about/team/", target: "_blank", children: "Our Team" }) }),
      /* @__PURE__ */ t.jsx("li", { children: /* @__PURE__ */ t.jsx("a", { href: "https://dans.knaw.nl/en/working-for-dans/", target: "_blank", children: "Working for DANS" }) })
    ] })
  ] }),
  /* @__PURE__ */ t.jsxs("div", { className: "col-lg-3 col-md-3 col-sm-6", children: [
    /* @__PURE__ */ t.jsx("div", { className: "h1", children: "Follow Us" }),
    /* @__PURE__ */ t.jsxs("ul", { children: [
      /* @__PURE__ */ t.jsx("li", { children: /* @__PURE__ */ t.jsx(
        "a",
        {
          href: "https://dans.email-provider.eu/memberforms/subscribe/standalone/form/?a=vzl9su9xiv&l=yy3ox9lfh8",
          target: "_blank",
          children: /* @__PURE__ */ t.jsxs("span", { className: "footer_icons nieuwsbrief", children: [
            /* @__PURE__ */ t.jsxs("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", xmlns: "http://www.w3.org/2000/svg", children: [
              /* @__PURE__ */ t.jsx("rect", { width: "24", height: "24", rx: "4", fill: "#E5E7EB" }),
              /* @__PURE__ */ t.jsx("path", { d: "M4 7.5V16.5C4 17.3284 4.67157 18 5.5 18H18.5C19.3284 18 20 17.3284 20 16.5V7.5C20 6.67157 19.3284 6 18.5 6H5.5C4.67157 6 4 6.67157 4 7.5ZM5.5 7.5L12 12.5L18.5 7.5", stroke: "#00A7D4", strokeWidth: "1.5", strokeLinecap: "round", strokeLinejoin: "round" })
            ] }),
            "Newsletter DataLink"
          ] })
        }
      ) }),
      /* @__PURE__ */ t.jsx("li", { children: /* @__PURE__ */ t.jsx("a", { href: "https://www.youtube.com/user/DANSDataArchiving", target: "_blank", children: /* @__PURE__ */ t.jsxs("span", { className: "footer_icons", children: [
        /* @__PURE__ */ t.jsxs("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "none", "aria-hidden": "true", xmlns: "http://www.w3.org/2000/svg", children: [
          /* @__PURE__ */ t.jsx("rect", { width: "24", height: "24", rx: "4", fill: "#E5E7EB" }),
          /* @__PURE__ */ t.jsx("path", { d: "M19.615 7.217c-.215-.81-.85-1.445-1.66-1.66C16.61 5.25 12 5.25 12 5.25s-4.61 0-5.955.307c-.81.215-1.445.85-1.66 1.66C4.08 8.563 4.08 12 4.08 12s0 3.437.305 4.783c.215.81.85 1.445 1.66 1.66C7.39 18.75 12 18.75 12 18.75s4.61 0 5.955-.307c.81-.215 1.445-.85 1.66-1.66.305-1.346.305-4.783.305-4.783s0-3.437-.305-4.783z", fill: "#FF0000" }),
          /* @__PURE__ */ t.jsx("path", { d: "M10.5 15.02V8.98L15.5 12l-5 3.02z", fill: "#00A7D4" })
        ] }),
        "YouTube"
      ] }) }) }),
      /* @__PURE__ */ t.jsx("li", { children: /* @__PURE__ */ t.jsx("a", { href: "https://twitter.com/dans_knaw_nwo", target: "_blank", children: /* @__PURE__ */ t.jsxs("span", { className: "footer_icons", children: [
        /* @__PURE__ */ t.jsx("svg", { width: "20", height: "18", viewBox: "0 0 20 18", fill: "none", xmlns: "http://www.w3.org/2000/svg", children: /* @__PURE__ */ t.jsx("path", { "fill-rule": "evenodd", "clip-rule": "evenodd", d: "M20 2.5125C19.2651 2.85385 18.4739 3.08469 17.644 3.18783C18.4915 2.65739 19.1419 1.81629 19.4483 0.81434C18.6547 1.30549 17.7778 1.6628 16.841 1.85435C16.0944 1.02062 15.0273 0.5 13.8463 0.5C11.5819 0.5 9.74467 2.42163 9.74467 4.79144C9.74467 5.12788 9.77989 5.4545 9.85032 5.76884C6.4401 5.58957 3.41727 3.88281 1.39226 1.28339C1.03891 1.91943 0.836995 2.65739 0.836995 3.44323C0.836995 4.93142 1.56131 6.24525 2.66244 7.01513C1.99096 6.99426 1.35704 6.79903 0.802956 6.47978V6.53257C0.802956 8.6126 2.21752 10.3476 4.09579 10.7405C3.75183 10.8412 3.38909 10.8915 3.01462 10.8915C2.75048 10.8915 2.49222 10.8658 2.24218 10.8154C2.76457 12.5197 4.27892 13.7611 6.07501 13.7943C4.671 14.946 2.90074 15.6324 0.979042 15.6324C0.647998 15.6324 0.320479 15.6127 0 15.5735C1.81605 16.7891 3.9737 17.5 6.28984 17.5C13.8381 17.5 17.9644 10.9615 17.9644 5.28996C17.9644 5.10332 17.9609 4.91668 17.9539 4.73373C18.7556 4.12838 19.4518 3.37324 20 2.5125Z", fill: "#00A7D4" }) }),
        " Twitter"
      ] }) }) })
    ] })
  ] }),
  /* @__PURE__ */ t.jsx("div", { className: "col-lg-3 col-md-3 col-sm-6", children: /* @__PURE__ */ t.jsx("div", { className: "headless-column", children: /* @__PURE__ */ t.jsxs("p", { children: [
    "DANS is an institute of ",
    /* @__PURE__ */ t.jsx("br", {}),
    /* @__PURE__ */ t.jsx("a", { href: "https://www.knaw.nl/en", target: "_blank", children: /* @__PURE__ */ t.jsx("strong", { children: "KNAW" }) }),
    "and",
    /* @__PURE__ */ t.jsx("a", { href: "https://www.nwo.nl/en", target: "_blank", children: /* @__PURE__ */ t.jsx("strong", { children: "NWO" }) })
  ] }) }) })
] }) }) });
export {
  fr as default
};
