(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const i of document.querySelectorAll('link[rel="modulepreload"]')) r(i);
  new MutationObserver((i) => {
    for (const a of i)
      if (a.type === "childList")
        for (const o of a.addedNodes) o.tagName === "LINK" && o.rel === "modulepreload" && r(o);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(i) {
    const a = {};
    return (
      i.integrity && (a.integrity = i.integrity),
      i.referrerPolicy && (a.referrerPolicy = i.referrerPolicy),
      i.crossOrigin === "use-credentials"
        ? (a.credentials = "include")
        : i.crossOrigin === "anonymous"
          ? (a.credentials = "omit")
          : (a.credentials = "same-origin"),
      a
    );
  }
  function r(i) {
    if (i.ep) return;
    i.ep = !0;
    const a = n(i);
    fetch(i.href, a);
  }
})();
function D0(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default") ? e.default : e;
}
var Pf = { exports: {} },
  Bs = {},
  Ef = { exports: {} },
  z = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var ui = Symbol.for("react.element"),
  A0 = Symbol.for("react.portal"),
  I0 = Symbol.for("react.fragment"),
  R0 = Symbol.for("react.strict_mode"),
  V0 = Symbol.for("react.profiler"),
  L0 = Symbol.for("react.provider"),
  _0 = Symbol.for("react.context"),
  z0 = Symbol.for("react.forward_ref"),
  F0 = Symbol.for("react.suspense"),
  H0 = Symbol.for("react.memo"),
  B0 = Symbol.for("react.lazy"),
  Kc = Symbol.iterator;
function O0(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (Kc && e[Kc]) || e["@@iterator"]), typeof e == "function" ? e : null);
}
var Df = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {},
  },
  Af = Object.assign,
  If = {};
function ar(e, t, n) {
  ((this.props = e), (this.context = t), (this.refs = If), (this.updater = n || Df));
}
ar.prototype.isReactComponent = {};
ar.prototype.setState = function (e, t) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, e, t, "setState");
};
ar.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Rf() {}
Rf.prototype = ar.prototype;
function bl(e, t, n) {
  ((this.props = e), (this.context = t), (this.refs = If), (this.updater = n || Df));
}
var jl = (bl.prototype = new Rf());
jl.constructor = bl;
Af(jl, ar.prototype);
jl.isPureReactComponent = !0;
var qc = Array.isArray,
  Vf = Object.prototype.hasOwnProperty,
  Nl = { current: null },
  Lf = { key: !0, ref: !0, __self: !0, __source: !0 };
function _f(e, t, n) {
  var r,
    i = {},
    a = null,
    o = null;
  if (t != null)
    for (r in (t.ref !== void 0 && (o = t.ref), t.key !== void 0 && (a = "" + t.key), t))
      Vf.call(t, r) && !Lf.hasOwnProperty(r) && (i[r] = t[r]);
  var l = arguments.length - 2;
  if (l === 1) i.children = n;
  else if (1 < l) {
    for (var c = Array(l), u = 0; u < l; u++) c[u] = arguments[u + 2];
    i.children = c;
  }
  if (e && e.defaultProps) for (r in ((l = e.defaultProps), l)) i[r] === void 0 && (i[r] = l[r]);
  return { $$typeof: ui, type: e, key: a, ref: o, props: i, _owner: Nl.current };
}
function U0(e, t) {
  return { $$typeof: ui, type: e.type, key: t, ref: e.ref, props: e.props, _owner: e._owner };
}
function kl(e) {
  return typeof e == "object" && e !== null && e.$$typeof === ui;
}
function $0(e) {
  var t = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (n) {
      return t[n];
    })
  );
}
var Jc = /\/+/g;
function ua(e, t) {
  return typeof e == "object" && e !== null && e.key != null ? $0("" + e.key) : t.toString(36);
}
function Ui(e, t, n, r, i) {
  var a = typeof e;
  (a === "undefined" || a === "boolean") && (e = null);
  var o = !1;
  if (e === null) o = !0;
  else
    switch (a) {
      case "string":
      case "number":
        o = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case ui:
          case A0:
            o = !0;
        }
    }
  if (o)
    return (
      (o = e),
      (i = i(o)),
      (e = r === "" ? "." + ua(o, 0) : r),
      qc(i)
        ? ((n = ""),
          e != null && (n = e.replace(Jc, "$&/") + "/"),
          Ui(i, t, n, "", function (u) {
            return u;
          }))
        : i != null &&
          (kl(i) &&
            (i = U0(
              i,
              n +
                (!i.key || (o && o.key === i.key) ? "" : ("" + i.key).replace(Jc, "$&/") + "/") +
                e,
            )),
          t.push(i)),
      1
    );
  if (((o = 0), (r = r === "" ? "." : r + ":"), qc(e)))
    for (var l = 0; l < e.length; l++) {
      a = e[l];
      var c = r + ua(a, l);
      o += Ui(a, t, n, c, i);
    }
  else if (((c = O0(e)), typeof c == "function"))
    for (e = c.call(e), l = 0; !(a = e.next()).done;)
      ((a = a.value), (c = r + ua(a, l++)), (o += Ui(a, t, n, c, i)));
  else if (a === "object")
    throw (
      (t = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (t === "[object Object]" ? "object with keys {" + Object.keys(e).join(", ") + "}" : t) +
          "). If you meant to render a collection of children, use an array instead.",
      )
    );
  return o;
}
function ji(e, t, n) {
  if (e == null) return e;
  var r = [],
    i = 0;
  return (
    Ui(e, r, "", "", function (a) {
      return t.call(n, a, i++);
    }),
    r
  );
}
function W0(e) {
  if (e._status === -1) {
    var t = e._result;
    ((t = t()),
      t.then(
        function (n) {
          (e._status === 0 || e._status === -1) && ((e._status = 1), (e._result = n));
        },
        function (n) {
          (e._status === 0 || e._status === -1) && ((e._status = 2), (e._result = n));
        },
      ),
      e._status === -1 && ((e._status = 0), (e._result = t)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var ke = { current: null },
  $i = { transition: null },
  G0 = { ReactCurrentDispatcher: ke, ReactCurrentBatchConfig: $i, ReactCurrentOwner: Nl };
function zf() {
  throw Error("act(...) is not supported in production builds of React.");
}
z.Children = {
  map: ji,
  forEach: function (e, t, n) {
    ji(
      e,
      function () {
        t.apply(this, arguments);
      },
      n,
    );
  },
  count: function (e) {
    var t = 0;
    return (
      ji(e, function () {
        t++;
      }),
      t
    );
  },
  toArray: function (e) {
    return (
      ji(e, function (t) {
        return t;
      }) || []
    );
  },
  only: function (e) {
    if (!kl(e))
      throw Error("React.Children.only expected to receive a single React element child.");
    return e;
  },
};
z.Component = ar;
z.Fragment = I0;
z.Profiler = V0;
z.PureComponent = bl;
z.StrictMode = R0;
z.Suspense = F0;
z.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = G0;
z.act = zf;
z.cloneElement = function (e, t, n) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " + e + ".",
    );
  var r = Af({}, e.props),
    i = e.key,
    a = e.ref,
    o = e._owner;
  if (t != null) {
    if (
      (t.ref !== void 0 && ((a = t.ref), (o = Nl.current)),
      t.key !== void 0 && (i = "" + t.key),
      e.type && e.type.defaultProps)
    )
      var l = e.type.defaultProps;
    for (c in t)
      Vf.call(t, c) &&
        !Lf.hasOwnProperty(c) &&
        (r[c] = t[c] === void 0 && l !== void 0 ? l[c] : t[c]);
  }
  var c = arguments.length - 2;
  if (c === 1) r.children = n;
  else if (1 < c) {
    l = Array(c);
    for (var u = 0; u < c; u++) l[u] = arguments[u + 2];
    r.children = l;
  }
  return { $$typeof: ui, type: e.type, key: i, ref: a, props: r, _owner: o };
};
z.createContext = function (e) {
  return (
    (e = {
      $$typeof: _0,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null,
    }),
    (e.Provider = { $$typeof: L0, _context: e }),
    (e.Consumer = e)
  );
};
z.createElement = _f;
z.createFactory = function (e) {
  var t = _f.bind(null, e);
  return ((t.type = e), t);
};
z.createRef = function () {
  return { current: null };
};
z.forwardRef = function (e) {
  return { $$typeof: z0, render: e };
};
z.isValidElement = kl;
z.lazy = function (e) {
  return { $$typeof: B0, _payload: { _status: -1, _result: e }, _init: W0 };
};
z.memo = function (e, t) {
  return { $$typeof: H0, type: e, compare: t === void 0 ? null : t };
};
z.startTransition = function (e) {
  var t = $i.transition;
  $i.transition = {};
  try {
    e();
  } finally {
    $i.transition = t;
  }
};
z.unstable_act = zf;
z.useCallback = function (e, t) {
  return ke.current.useCallback(e, t);
};
z.useContext = function (e) {
  return ke.current.useContext(e);
};
z.useDebugValue = function () {};
z.useDeferredValue = function (e) {
  return ke.current.useDeferredValue(e);
};
z.useEffect = function (e, t) {
  return ke.current.useEffect(e, t);
};
z.useId = function () {
  return ke.current.useId();
};
z.useImperativeHandle = function (e, t, n) {
  return ke.current.useImperativeHandle(e, t, n);
};
z.useInsertionEffect = function (e, t) {
  return ke.current.useInsertionEffect(e, t);
};
z.useLayoutEffect = function (e, t) {
  return ke.current.useLayoutEffect(e, t);
};
z.useMemo = function (e, t) {
  return ke.current.useMemo(e, t);
};
z.useReducer = function (e, t, n) {
  return ke.current.useReducer(e, t, n);
};
z.useRef = function (e) {
  return ke.current.useRef(e);
};
z.useState = function (e) {
  return ke.current.useState(e);
};
z.useSyncExternalStore = function (e, t, n) {
  return ke.current.useSyncExternalStore(e, t, n);
};
z.useTransition = function () {
  return ke.current.useTransition();
};
z.version = "18.3.1";
Ef.exports = z;
var N = Ef.exports;
const on = D0(N);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var X0 = N,
  Y0 = Symbol.for("react.element"),
  Z0 = Symbol.for("react.fragment"),
  K0 = Object.prototype.hasOwnProperty,
  q0 = X0.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  J0 = { key: !0, ref: !0, __self: !0, __source: !0 };
function Ff(e, t, n) {
  var r,
    i = {},
    a = null,
    o = null;
  (n !== void 0 && (a = "" + n),
    t.key !== void 0 && (a = "" + t.key),
    t.ref !== void 0 && (o = t.ref));
  for (r in t) K0.call(t, r) && !J0.hasOwnProperty(r) && (i[r] = t[r]);
  if (e && e.defaultProps) for (r in ((t = e.defaultProps), t)) i[r] === void 0 && (i[r] = t[r]);
  return { $$typeof: Y0, type: e, key: a, ref: o, props: i, _owner: q0.current };
}
Bs.Fragment = Z0;
Bs.jsx = Ff;
Bs.jsxs = Ff;
Pf.exports = Bs;
var s = Pf.exports,
  Hf = { exports: {} },
  Le = {},
  Bf = { exports: {} },
  Of = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function t(P, V) {
    var L = P.length;
    P.push(V);
    e: for (; 0 < L;) {
      var Y = (L - 1) >>> 1,
        le = P[Y];
      if (0 < i(le, V)) ((P[Y] = V), (P[L] = le), (L = Y));
      else break e;
    }
  }
  function n(P) {
    return P.length === 0 ? null : P[0];
  }
  function r(P) {
    if (P.length === 0) return null;
    var V = P[0],
      L = P.pop();
    if (L !== V) {
      P[0] = L;
      e: for (var Y = 0, le = P.length, wi = le >>> 1; Y < wi;) {
        var en = 2 * (Y + 1) - 1,
          ca = P[en],
          tn = en + 1,
          bi = P[tn];
        if (0 > i(ca, L))
          tn < le && 0 > i(bi, ca)
            ? ((P[Y] = bi), (P[tn] = L), (Y = tn))
            : ((P[Y] = ca), (P[en] = L), (Y = en));
        else if (tn < le && 0 > i(bi, L)) ((P[Y] = bi), (P[tn] = L), (Y = tn));
        else break e;
      }
    }
    return V;
  }
  function i(P, V) {
    var L = P.sortIndex - V.sortIndex;
    return L !== 0 ? L : P.id - V.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var a = performance;
    e.unstable_now = function () {
      return a.now();
    };
  } else {
    var o = Date,
      l = o.now();
    e.unstable_now = function () {
      return o.now() - l;
    };
  }
  var c = [],
    u = [],
    d = 1,
    h = null,
    f = 3,
    x = !1,
    y = !1,
    w = !1,
    k = typeof setTimeout == "function" ? setTimeout : null,
    g = typeof clearTimeout == "function" ? clearTimeout : null,
    m = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function p(P) {
    for (var V = n(u); V !== null;) {
      if (V.callback === null) r(u);
      else if (V.startTime <= P) (r(u), (V.sortIndex = V.expirationTime), t(c, V));
      else break;
      V = n(u);
    }
  }
  function v(P) {
    if (((w = !1), p(P), !y))
      if (n(c) !== null) ((y = !0), vi(j));
      else {
        var V = n(u);
        V !== null && te(v, V.startTime - P);
      }
  }
  function j(P, V) {
    ((y = !1), w && ((w = !1), g(S), (S = -1)), (x = !0));
    var L = f;
    try {
      for (p(V), h = n(c); h !== null && (!(h.expirationTime > V) || (P && !G()));) {
        var Y = h.callback;
        if (typeof Y == "function") {
          ((h.callback = null), (f = h.priorityLevel));
          var le = Y(h.expirationTime <= V);
          ((V = e.unstable_now()),
            typeof le == "function" ? (h.callback = le) : h === n(c) && r(c),
            p(V));
        } else r(c);
        h = n(c);
      }
      if (h !== null) var wi = !0;
      else {
        var en = n(u);
        (en !== null && te(v, en.startTime - V), (wi = !1));
      }
      return wi;
    } finally {
      ((h = null), (f = L), (x = !1));
    }
  }
  var C = !1,
    M = null,
    S = -1,
    R = 5,
    I = -1;
  function G() {
    return !(e.unstable_now() - I < R);
  }
  function De() {
    if (M !== null) {
      var P = e.unstable_now();
      I = P;
      var V = !0;
      try {
        V = M(!0, P);
      } finally {
        V ? _() : ((C = !1), (M = null));
      }
    } else C = !1;
  }
  var _;
  if (typeof m == "function")
    _ = function () {
      m(De);
    };
  else if (typeof MessageChannel < "u") {
    var O = new MessageChannel(),
      Ye = O.port2;
    ((O.port1.onmessage = De),
      (_ = function () {
        Ye.postMessage(null);
      }));
  } else
    _ = function () {
      k(De, 0);
    };
  function vi(P) {
    ((M = P), C || ((C = !0), _()));
  }
  function te(P, V) {
    S = k(function () {
      P(e.unstable_now());
    }, V);
  }
  ((e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (P) {
      P.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      y || x || ((y = !0), vi(j));
    }),
    (e.unstable_forceFrameRate = function (P) {
      0 > P || 125 < P
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (R = 0 < P ? Math.floor(1e3 / P) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return f;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return n(c);
    }),
    (e.unstable_next = function (P) {
      switch (f) {
        case 1:
        case 2:
        case 3:
          var V = 3;
          break;
        default:
          V = f;
      }
      var L = f;
      f = V;
      try {
        return P();
      } finally {
        f = L;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (P, V) {
      switch (P) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          P = 3;
      }
      var L = f;
      f = P;
      try {
        return V();
      } finally {
        f = L;
      }
    }),
    (e.unstable_scheduleCallback = function (P, V, L) {
      var Y = e.unstable_now();
      switch (
        (typeof L == "object" && L !== null
          ? ((L = L.delay), (L = typeof L == "number" && 0 < L ? Y + L : Y))
          : (L = Y),
        P)
      ) {
        case 1:
          var le = -1;
          break;
        case 2:
          le = 250;
          break;
        case 5:
          le = 1073741823;
          break;
        case 4:
          le = 1e4;
          break;
        default:
          le = 5e3;
      }
      return (
        (le = L + le),
        (P = {
          id: d++,
          callback: V,
          priorityLevel: P,
          startTime: L,
          expirationTime: le,
          sortIndex: -1,
        }),
        L > Y
          ? ((P.sortIndex = L),
            t(u, P),
            n(c) === null && P === n(u) && (w ? (g(S), (S = -1)) : (w = !0), te(v, L - Y)))
          : ((P.sortIndex = le), t(c, P), y || x || ((y = !0), vi(j))),
        P
      );
    }),
    (e.unstable_shouldYield = G),
    (e.unstable_wrapCallback = function (P) {
      var V = f;
      return function () {
        var L = f;
        f = V;
        try {
          return P.apply(this, arguments);
        } finally {
          f = L;
        }
      };
    }));
})(Of);
Bf.exports = Of;
var Q0 = Bf.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var eg = N,
  Ve = Q0;
function T(e) {
  for (
    var t = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, n = 1;
    n < arguments.length;
    n++
  )
    t += "&args[]=" + encodeURIComponent(arguments[n]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    t +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Uf = new Set(),
  Hr = {};
function Sn(e, t) {
  (qn(e, t), qn(e + "Capture", t));
}
function qn(e, t) {
  for (Hr[e] = t, e = 0; e < t.length; e++) Uf.add(t[e]);
}
var yt = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  Qa = Object.prototype.hasOwnProperty,
  tg =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  Qc = {},
  eu = {};
function ng(e) {
  return Qa.call(eu, e) ? !0 : Qa.call(Qc, e) ? !1 : tg.test(e) ? (eu[e] = !0) : ((Qc[e] = !0), !1);
}
function rg(e, t, n, r) {
  if (n !== null && n.type === 0) return !1;
  switch (typeof t) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : n !== null
          ? !n.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function ig(e, t, n, r) {
  if (t === null || typeof t > "u" || rg(e, t, n, r)) return !0;
  if (r) return !1;
  if (n !== null)
    switch (n.type) {
      case 3:
        return !t;
      case 4:
        return t === !1;
      case 5:
        return isNaN(t);
      case 6:
        return isNaN(t) || 1 > t;
    }
  return !1;
}
function Se(e, t, n, r, i, a, o) {
  ((this.acceptsBooleans = t === 2 || t === 3 || t === 4),
    (this.attributeName = r),
    (this.attributeNamespace = i),
    (this.mustUseProperty = n),
    (this.propertyName = e),
    (this.type = t),
    (this.sanitizeURL = a),
    (this.removeEmptyString = o));
}
var me = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    me[e] = new Se(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"],
].forEach(function (e) {
  var t = e[0];
  me[t] = new Se(t, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  me[e] = new Se(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function (e) {
  me[e] = new Se(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    me[e] = new Se(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  me[e] = new Se(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  me[e] = new Se(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  me[e] = new Se(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  me[e] = new Se(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var Sl = /[\-:]([a-z])/g;
function Cl(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Sl, Cl);
    me[t] = new Se(t, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var t = e.replace(Sl, Cl);
    me[t] = new Se(t, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var t = e.replace(Sl, Cl);
  me[t] = new Se(t, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  me[e] = new Se(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
me.xlinkHref = new Se("xlinkHref", 1, !1, "xlink:href", "http://www.w3.org/1999/xlink", !0, !1);
["src", "href", "action", "formAction"].forEach(function (e) {
  me[e] = new Se(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function Tl(e, t, n, r) {
  var i = me.hasOwnProperty(t) ? me[t] : null;
  (i !== null
    ? i.type !== 0
    : r || !(2 < t.length) || (t[0] !== "o" && t[0] !== "O") || (t[1] !== "n" && t[1] !== "N")) &&
    (ig(t, n, i, r) && (n = null),
    r || i === null
      ? ng(t) && (n === null ? e.removeAttribute(t) : e.setAttribute(t, "" + n))
      : i.mustUseProperty
        ? (e[i.propertyName] = n === null ? (i.type === 3 ? !1 : "") : n)
        : ((t = i.attributeName),
          (r = i.attributeNamespace),
          n === null
            ? e.removeAttribute(t)
            : ((i = i.type),
              (n = i === 3 || (i === 4 && n === !0) ? "" : "" + n),
              r ? e.setAttributeNS(r, t, n) : e.setAttribute(t, n))));
}
var Nt = eg.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  Ni = Symbol.for("react.element"),
  Mn = Symbol.for("react.portal"),
  Pn = Symbol.for("react.fragment"),
  Ml = Symbol.for("react.strict_mode"),
  eo = Symbol.for("react.profiler"),
  $f = Symbol.for("react.provider"),
  Wf = Symbol.for("react.context"),
  Pl = Symbol.for("react.forward_ref"),
  to = Symbol.for("react.suspense"),
  no = Symbol.for("react.suspense_list"),
  El = Symbol.for("react.memo"),
  Ct = Symbol.for("react.lazy"),
  Gf = Symbol.for("react.offscreen"),
  tu = Symbol.iterator;
function fr(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (tu && e[tu]) || e["@@iterator"]), typeof e == "function" ? e : null);
}
var J = Object.assign,
  da;
function br(e) {
  if (da === void 0)
    try {
      throw Error();
    } catch (n) {
      var t = n.stack.trim().match(/\n( *(at )?)/);
      da = (t && t[1]) || "";
    }
  return (
    `
` +
    da +
    e
  );
}
var fa = !1;
function ha(e, t) {
  if (!e || fa) return "";
  fa = !0;
  var n = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (t)
      if (
        ((t = function () {
          throw Error();
        }),
        Object.defineProperty(t.prototype, "props", {
          set: function () {
            throw Error();
          },
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(t, []);
        } catch (u) {
          var r = u;
        }
        Reflect.construct(e, [], t);
      } else {
        try {
          t.call();
        } catch (u) {
          r = u;
        }
        e.call(t.prototype);
      }
    else {
      try {
        throw Error();
      } catch (u) {
        r = u;
      }
      e();
    }
  } catch (u) {
    if (u && r && typeof u.stack == "string") {
      for (
        var i = u.stack.split(`
`),
          a = r.stack.split(`
`),
          o = i.length - 1,
          l = a.length - 1;
        1 <= o && 0 <= l && i[o] !== a[l];
      )
        l--;
      for (; 1 <= o && 0 <= l; o--, l--)
        if (i[o] !== a[l]) {
          if (o !== 1 || l !== 1)
            do
              if ((o--, l--, 0 > l || i[o] !== a[l])) {
                var c =
                  `
` + i[o].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    c.includes("<anonymous>") &&
                    (c = c.replace("<anonymous>", e.displayName)),
                  c
                );
              }
            while (1 <= o && 0 <= l);
          break;
        }
    }
  } finally {
    ((fa = !1), (Error.prepareStackTrace = n));
  }
  return (e = e ? e.displayName || e.name : "") ? br(e) : "";
}
function sg(e) {
  switch (e.tag) {
    case 5:
      return br(e.type);
    case 16:
      return br("Lazy");
    case 13:
      return br("Suspense");
    case 19:
      return br("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((e = ha(e.type, !1)), e);
    case 11:
      return ((e = ha(e.type.render, !1)), e);
    case 1:
      return ((e = ha(e.type, !0)), e);
    default:
      return "";
  }
}
function ro(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Pn:
      return "Fragment";
    case Mn:
      return "Portal";
    case eo:
      return "Profiler";
    case Ml:
      return "StrictMode";
    case to:
      return "Suspense";
    case no:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case Wf:
        return (e.displayName || "Context") + ".Consumer";
      case $f:
        return (e._context.displayName || "Context") + ".Provider";
      case Pl:
        var t = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = t.displayName || t.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case El:
        return ((t = e.displayName || null), t !== null ? t : ro(e.type) || "Memo");
      case Ct:
        ((t = e._payload), (e = e._init));
        try {
          return ro(e(t));
        } catch {}
    }
  return null;
}
function ag(e) {
  var t = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (t.displayName || "Context") + ".Consumer";
    case 10:
      return (t._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = t.render),
        (e = e.displayName || e.name || ""),
        t.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return t;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return ro(t);
    case 8:
      return t === Ml ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof t == "function") return t.displayName || t.name || null;
      if (typeof t == "string") return t;
  }
  return null;
}
function Ot(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Xf(e) {
  var t = e.type;
  return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
}
function og(e) {
  var t = Xf(e) ? "checked" : "value",
    n = Object.getOwnPropertyDescriptor(e.constructor.prototype, t),
    r = "" + e[t];
  if (
    !e.hasOwnProperty(t) &&
    typeof n < "u" &&
    typeof n.get == "function" &&
    typeof n.set == "function"
  ) {
    var i = n.get,
      a = n.set;
    return (
      Object.defineProperty(e, t, {
        configurable: !0,
        get: function () {
          return i.call(this);
        },
        set: function (o) {
          ((r = "" + o), a.call(this, o));
        },
      }),
      Object.defineProperty(e, t, { enumerable: n.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (o) {
          r = "" + o;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[t]);
        },
      }
    );
  }
}
function ki(e) {
  e._valueTracker || (e._valueTracker = og(e));
}
function Yf(e) {
  if (!e) return !1;
  var t = e._valueTracker;
  if (!t) return !0;
  var n = t.getValue(),
    r = "";
  return (
    e && (r = Xf(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== n ? (t.setValue(e), !0) : !1
  );
}
function ss(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u")) return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function io(e, t) {
  var n = t.checked;
  return J({}, t, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: n ?? e._wrapperState.initialChecked,
  });
}
function nu(e, t) {
  var n = t.defaultValue == null ? "" : t.defaultValue,
    r = t.checked != null ? t.checked : t.defaultChecked;
  ((n = Ot(t.value != null ? t.value : n)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: n,
      controlled: t.type === "checkbox" || t.type === "radio" ? t.checked != null : t.value != null,
    }));
}
function Zf(e, t) {
  ((t = t.checked), t != null && Tl(e, "checked", t, !1));
}
function so(e, t) {
  Zf(e, t);
  var n = Ot(t.value),
    r = t.type;
  if (n != null)
    r === "number"
      ? ((n === 0 && e.value === "") || e.value != n) && (e.value = "" + n)
      : e.value !== "" + n && (e.value = "" + n);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  (t.hasOwnProperty("value")
    ? ao(e, t.type, n)
    : t.hasOwnProperty("defaultValue") && ao(e, t.type, Ot(t.defaultValue)),
    t.checked == null && t.defaultChecked != null && (e.defaultChecked = !!t.defaultChecked));
}
function ru(e, t, n) {
  if (t.hasOwnProperty("value") || t.hasOwnProperty("defaultValue")) {
    var r = t.type;
    if (!((r !== "submit" && r !== "reset") || (t.value !== void 0 && t.value !== null))) return;
    ((t = "" + e._wrapperState.initialValue),
      n || t === e.value || (e.value = t),
      (e.defaultValue = t));
  }
  ((n = e.name),
    n !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    n !== "" && (e.name = n));
}
function ao(e, t, n) {
  (t !== "number" || ss(e.ownerDocument) !== e) &&
    (n == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + n && (e.defaultValue = "" + n));
}
var jr = Array.isArray;
function $n(e, t, n, r) {
  if (((e = e.options), t)) {
    t = {};
    for (var i = 0; i < n.length; i++) t["$" + n[i]] = !0;
    for (n = 0; n < e.length; n++)
      ((i = t.hasOwnProperty("$" + e[n].value)),
        e[n].selected !== i && (e[n].selected = i),
        i && r && (e[n].defaultSelected = !0));
  } else {
    for (n = "" + Ot(n), t = null, i = 0; i < e.length; i++) {
      if (e[i].value === n) {
        ((e[i].selected = !0), r && (e[i].defaultSelected = !0));
        return;
      }
      t !== null || e[i].disabled || (t = e[i]);
    }
    t !== null && (t.selected = !0);
  }
}
function oo(e, t) {
  if (t.dangerouslySetInnerHTML != null) throw Error(T(91));
  return J({}, t, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue,
  });
}
function iu(e, t) {
  var n = t.value;
  if (n == null) {
    if (((n = t.children), (t = t.defaultValue), n != null)) {
      if (t != null) throw Error(T(92));
      if (jr(n)) {
        if (1 < n.length) throw Error(T(93));
        n = n[0];
      }
      t = n;
    }
    (t == null && (t = ""), (n = t));
  }
  e._wrapperState = { initialValue: Ot(n) };
}
function Kf(e, t) {
  var n = Ot(t.value),
    r = Ot(t.defaultValue);
  (n != null &&
    ((n = "" + n),
    n !== e.value && (e.value = n),
    t.defaultValue == null && e.defaultValue !== n && (e.defaultValue = n)),
    r != null && (e.defaultValue = "" + r));
}
function su(e) {
  var t = e.textContent;
  t === e._wrapperState.initialValue && t !== "" && t !== null && (e.value = t);
}
function qf(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function lo(e, t) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? qf(t)
    : e === "http://www.w3.org/2000/svg" && t === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
}
var Si,
  Jf = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (t, n, r, i) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(t, n, r, i);
          });
        }
      : e;
  })(function (e, t) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e) e.innerHTML = t;
    else {
      for (
        Si = Si || document.createElement("div"),
          Si.innerHTML = "<svg>" + t.valueOf().toString() + "</svg>",
          t = Si.firstChild;
        e.firstChild;
      )
        e.removeChild(e.firstChild);
      for (; t.firstChild;) e.appendChild(t.firstChild);
    }
  });
function Br(e, t) {
  if (t) {
    var n = e.firstChild;
    if (n && n === e.lastChild && n.nodeType === 3) {
      n.nodeValue = t;
      return;
    }
  }
  e.textContent = t;
}
var Tr = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0,
  },
  lg = ["Webkit", "ms", "Moz", "O"];
Object.keys(Tr).forEach(function (e) {
  lg.forEach(function (t) {
    ((t = t + e.charAt(0).toUpperCase() + e.substring(1)), (Tr[t] = Tr[e]));
  });
});
function Qf(e, t, n) {
  return t == null || typeof t == "boolean" || t === ""
    ? ""
    : n || typeof t != "number" || t === 0 || (Tr.hasOwnProperty(e) && Tr[e])
      ? ("" + t).trim()
      : t + "px";
}
function eh(e, t) {
  e = e.style;
  for (var n in t)
    if (t.hasOwnProperty(n)) {
      var r = n.indexOf("--") === 0,
        i = Qf(n, t[n], r);
      (n === "float" && (n = "cssFloat"), r ? e.setProperty(n, i) : (e[n] = i));
    }
}
var cg = J(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0,
  },
);
function co(e, t) {
  if (t) {
    if (cg[e] && (t.children != null || t.dangerouslySetInnerHTML != null)) throw Error(T(137, e));
    if (t.dangerouslySetInnerHTML != null) {
      if (t.children != null) throw Error(T(60));
      if (typeof t.dangerouslySetInnerHTML != "object" || !("__html" in t.dangerouslySetInnerHTML))
        throw Error(T(61));
    }
    if (t.style != null && typeof t.style != "object") throw Error(T(62));
  }
}
function uo(e, t) {
  if (e.indexOf("-") === -1) return typeof t.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var fo = null;
function Dl(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var ho = null,
  Wn = null,
  Gn = null;
function au(e) {
  if ((e = hi(e))) {
    if (typeof ho != "function") throw Error(T(280));
    var t = e.stateNode;
    t && ((t = Gs(t)), ho(e.stateNode, e.type, t));
  }
}
function th(e) {
  Wn ? (Gn ? Gn.push(e) : (Gn = [e])) : (Wn = e);
}
function nh() {
  if (Wn) {
    var e = Wn,
      t = Gn;
    if (((Gn = Wn = null), au(e), t)) for (e = 0; e < t.length; e++) au(t[e]);
  }
}
function rh(e, t) {
  return e(t);
}
function ih() {}
var ma = !1;
function sh(e, t, n) {
  if (ma) return e(t, n);
  ma = !0;
  try {
    return rh(e, t, n);
  } finally {
    ((ma = !1), (Wn !== null || Gn !== null) && (ih(), nh()));
  }
}
function Or(e, t) {
  var n = e.stateNode;
  if (n === null) return null;
  var r = Gs(n);
  if (r === null) return null;
  n = r[t];
  e: switch (t) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      ((r = !r.disabled) ||
        ((e = e.type),
        (r = !(e === "button" || e === "input" || e === "select" || e === "textarea"))),
        (e = !r));
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (n && typeof n != "function") throw Error(T(231, t, typeof n));
  return n;
}
var mo = !1;
if (yt)
  try {
    var hr = {};
    (Object.defineProperty(hr, "passive", {
      get: function () {
        mo = !0;
      },
    }),
      window.addEventListener("test", hr, hr),
      window.removeEventListener("test", hr, hr));
  } catch {
    mo = !1;
  }
function ug(e, t, n, r, i, a, o, l, c) {
  var u = Array.prototype.slice.call(arguments, 3);
  try {
    t.apply(n, u);
  } catch (d) {
    this.onError(d);
  }
}
var Mr = !1,
  as = null,
  os = !1,
  po = null,
  dg = {
    onError: function (e) {
      ((Mr = !0), (as = e));
    },
  };
function fg(e, t, n, r, i, a, o, l, c) {
  ((Mr = !1), (as = null), ug.apply(dg, arguments));
}
function hg(e, t, n, r, i, a, o, l, c) {
  if ((fg.apply(this, arguments), Mr)) {
    if (Mr) {
      var u = as;
      ((Mr = !1), (as = null));
    } else throw Error(T(198));
    os || ((os = !0), (po = u));
  }
}
function Cn(e) {
  var t = e,
    n = e;
  if (e.alternate) for (; t.return;) t = t.return;
  else {
    e = t;
    do ((t = e), t.flags & 4098 && (n = t.return), (e = t.return));
    while (e);
  }
  return t.tag === 3 ? n : null;
}
function ah(e) {
  if (e.tag === 13) {
    var t = e.memoizedState;
    if ((t === null && ((e = e.alternate), e !== null && (t = e.memoizedState)), t !== null))
      return t.dehydrated;
  }
  return null;
}
function ou(e) {
  if (Cn(e) !== e) throw Error(T(188));
}
function mg(e) {
  var t = e.alternate;
  if (!t) {
    if (((t = Cn(e)), t === null)) throw Error(T(188));
    return t !== e ? null : e;
  }
  for (var n = e, r = t; ;) {
    var i = n.return;
    if (i === null) break;
    var a = i.alternate;
    if (a === null) {
      if (((r = i.return), r !== null)) {
        n = r;
        continue;
      }
      break;
    }
    if (i.child === a.child) {
      for (a = i.child; a;) {
        if (a === n) return (ou(i), e);
        if (a === r) return (ou(i), t);
        a = a.sibling;
      }
      throw Error(T(188));
    }
    if (n.return !== r.return) ((n = i), (r = a));
    else {
      for (var o = !1, l = i.child; l;) {
        if (l === n) {
          ((o = !0), (n = i), (r = a));
          break;
        }
        if (l === r) {
          ((o = !0), (r = i), (n = a));
          break;
        }
        l = l.sibling;
      }
      if (!o) {
        for (l = a.child; l;) {
          if (l === n) {
            ((o = !0), (n = a), (r = i));
            break;
          }
          if (l === r) {
            ((o = !0), (r = a), (n = i));
            break;
          }
          l = l.sibling;
        }
        if (!o) throw Error(T(189));
      }
    }
    if (n.alternate !== r) throw Error(T(190));
  }
  if (n.tag !== 3) throw Error(T(188));
  return n.stateNode.current === n ? e : t;
}
function oh(e) {
  return ((e = mg(e)), e !== null ? lh(e) : null);
}
function lh(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null;) {
    var t = lh(e);
    if (t !== null) return t;
    e = e.sibling;
  }
  return null;
}
var ch = Ve.unstable_scheduleCallback,
  lu = Ve.unstable_cancelCallback,
  pg = Ve.unstable_shouldYield,
  gg = Ve.unstable_requestPaint,
  ne = Ve.unstable_now,
  xg = Ve.unstable_getCurrentPriorityLevel,
  Al = Ve.unstable_ImmediatePriority,
  uh = Ve.unstable_UserBlockingPriority,
  ls = Ve.unstable_NormalPriority,
  yg = Ve.unstable_LowPriority,
  dh = Ve.unstable_IdlePriority,
  Os = null,
  ot = null;
function vg(e) {
  if (ot && typeof ot.onCommitFiberRoot == "function")
    try {
      ot.onCommitFiberRoot(Os, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var tt = Math.clz32 ? Math.clz32 : jg,
  wg = Math.log,
  bg = Math.LN2;
function jg(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - ((wg(e) / bg) | 0)) | 0);
}
var Ci = 64,
  Ti = 4194304;
function Nr(e) {
  switch (e & -e) {
    case 1:
      return 1;
    case 2:
      return 2;
    case 4:
      return 4;
    case 8:
      return 8;
    case 16:
      return 16;
    case 32:
      return 32;
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function cs(e, t) {
  var n = e.pendingLanes;
  if (n === 0) return 0;
  var r = 0,
    i = e.suspendedLanes,
    a = e.pingedLanes,
    o = n & 268435455;
  if (o !== 0) {
    var l = o & ~i;
    l !== 0 ? (r = Nr(l)) : ((a &= o), a !== 0 && (r = Nr(a)));
  } else ((o = n & ~i), o !== 0 ? (r = Nr(o)) : a !== 0 && (r = Nr(a)));
  if (r === 0) return 0;
  if (
    t !== 0 &&
    t !== r &&
    !(t & i) &&
    ((i = r & -r), (a = t & -t), i >= a || (i === 16 && (a & 4194240) !== 0))
  )
    return t;
  if ((r & 4 && (r |= n & 16), (t = e.entangledLanes), t !== 0))
    for (e = e.entanglements, t &= r; 0 < t;)
      ((n = 31 - tt(t)), (i = 1 << n), (r |= e[n]), (t &= ~i));
  return r;
}
function Ng(e, t) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return t + 250;
    case 8:
    case 16:
    case 32:
    case 64:
    case 128:
    case 256:
    case 512:
    case 1024:
    case 2048:
    case 4096:
    case 8192:
    case 16384:
    case 32768:
    case 65536:
    case 131072:
    case 262144:
    case 524288:
    case 1048576:
    case 2097152:
      return t + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function kg(e, t) {
  for (
    var n = e.suspendedLanes, r = e.pingedLanes, i = e.expirationTimes, a = e.pendingLanes;
    0 < a;
  ) {
    var o = 31 - tt(a),
      l = 1 << o,
      c = i[o];
    (c === -1 ? (!(l & n) || l & r) && (i[o] = Ng(l, t)) : c <= t && (e.expiredLanes |= l),
      (a &= ~l));
  }
}
function go(e) {
  return ((e = e.pendingLanes & -1073741825), e !== 0 ? e : e & 1073741824 ? 1073741824 : 0);
}
function fh() {
  var e = Ci;
  return ((Ci <<= 1), !(Ci & 4194240) && (Ci = 64), e);
}
function pa(e) {
  for (var t = [], n = 0; 31 > n; n++) t.push(e);
  return t;
}
function di(e, t, n) {
  ((e.pendingLanes |= t),
    t !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (t = 31 - tt(t)),
    (e[t] = n));
}
function Sg(e, t) {
  var n = e.pendingLanes & ~t;
  ((e.pendingLanes = t),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= t),
    (e.mutableReadLanes &= t),
    (e.entangledLanes &= t),
    (t = e.entanglements));
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < n;) {
    var i = 31 - tt(n),
      a = 1 << i;
    ((t[i] = 0), (r[i] = -1), (e[i] = -1), (n &= ~a));
  }
}
function Il(e, t) {
  var n = (e.entangledLanes |= t);
  for (e = e.entanglements; n;) {
    var r = 31 - tt(n),
      i = 1 << r;
    ((i & t) | (e[r] & t) && (e[r] |= t), (n &= ~i));
  }
}
var H = 0;
function hh(e) {
  return ((e &= -e), 1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1);
}
var mh,
  Rl,
  ph,
  gh,
  xh,
  xo = !1,
  Mi = [],
  It = null,
  Rt = null,
  Vt = null,
  Ur = new Map(),
  $r = new Map(),
  Mt = [],
  Cg =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " ",
    );
function cu(e, t) {
  switch (e) {
    case "focusin":
    case "focusout":
      It = null;
      break;
    case "dragenter":
    case "dragleave":
      Rt = null;
      break;
    case "mouseover":
    case "mouseout":
      Vt = null;
      break;
    case "pointerover":
    case "pointerout":
      Ur.delete(t.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      $r.delete(t.pointerId);
  }
}
function mr(e, t, n, r, i, a) {
  return e === null || e.nativeEvent !== a
    ? ((e = {
        blockedOn: t,
        domEventName: n,
        eventSystemFlags: r,
        nativeEvent: a,
        targetContainers: [i],
      }),
      t !== null && ((t = hi(t)), t !== null && Rl(t)),
      e)
    : ((e.eventSystemFlags |= r),
      (t = e.targetContainers),
      i !== null && t.indexOf(i) === -1 && t.push(i),
      e);
}
function Tg(e, t, n, r, i) {
  switch (t) {
    case "focusin":
      return ((It = mr(It, e, t, n, r, i)), !0);
    case "dragenter":
      return ((Rt = mr(Rt, e, t, n, r, i)), !0);
    case "mouseover":
      return ((Vt = mr(Vt, e, t, n, r, i)), !0);
    case "pointerover":
      var a = i.pointerId;
      return (Ur.set(a, mr(Ur.get(a) || null, e, t, n, r, i)), !0);
    case "gotpointercapture":
      return ((a = i.pointerId), $r.set(a, mr($r.get(a) || null, e, t, n, r, i)), !0);
  }
  return !1;
}
function yh(e) {
  var t = ln(e.target);
  if (t !== null) {
    var n = Cn(t);
    if (n !== null) {
      if (((t = n.tag), t === 13)) {
        if (((t = ah(n)), t !== null)) {
          ((e.blockedOn = t),
            xh(e.priority, function () {
              ph(n);
            }));
          return;
        }
      } else if (t === 3 && n.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = n.tag === 3 ? n.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Wi(e) {
  if (e.blockedOn !== null) return !1;
  for (var t = e.targetContainers; 0 < t.length;) {
    var n = yo(e.domEventName, e.eventSystemFlags, t[0], e.nativeEvent);
    if (n === null) {
      n = e.nativeEvent;
      var r = new n.constructor(n.type, n);
      ((fo = r), n.target.dispatchEvent(r), (fo = null));
    } else return ((t = hi(n)), t !== null && Rl(t), (e.blockedOn = n), !1);
    t.shift();
  }
  return !0;
}
function uu(e, t, n) {
  Wi(e) && n.delete(t);
}
function Mg() {
  ((xo = !1),
    It !== null && Wi(It) && (It = null),
    Rt !== null && Wi(Rt) && (Rt = null),
    Vt !== null && Wi(Vt) && (Vt = null),
    Ur.forEach(uu),
    $r.forEach(uu));
}
function pr(e, t) {
  e.blockedOn === t &&
    ((e.blockedOn = null),
    xo || ((xo = !0), Ve.unstable_scheduleCallback(Ve.unstable_NormalPriority, Mg)));
}
function Wr(e) {
  function t(i) {
    return pr(i, e);
  }
  if (0 < Mi.length) {
    pr(Mi[0], e);
    for (var n = 1; n < Mi.length; n++) {
      var r = Mi[n];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    It !== null && pr(It, e),
      Rt !== null && pr(Rt, e),
      Vt !== null && pr(Vt, e),
      Ur.forEach(t),
      $r.forEach(t),
      n = 0;
    n < Mt.length;
    n++
  )
    ((r = Mt[n]), r.blockedOn === e && (r.blockedOn = null));
  for (; 0 < Mt.length && ((n = Mt[0]), n.blockedOn === null);)
    (yh(n), n.blockedOn === null && Mt.shift());
}
var Xn = Nt.ReactCurrentBatchConfig,
  us = !0;
function Pg(e, t, n, r) {
  var i = H,
    a = Xn.transition;
  Xn.transition = null;
  try {
    ((H = 1), Vl(e, t, n, r));
  } finally {
    ((H = i), (Xn.transition = a));
  }
}
function Eg(e, t, n, r) {
  var i = H,
    a = Xn.transition;
  Xn.transition = null;
  try {
    ((H = 4), Vl(e, t, n, r));
  } finally {
    ((H = i), (Xn.transition = a));
  }
}
function Vl(e, t, n, r) {
  if (us) {
    var i = yo(e, t, n, r);
    if (i === null) (Sa(e, t, r, ds, n), cu(e, r));
    else if (Tg(i, e, t, n, r)) r.stopPropagation();
    else if ((cu(e, r), t & 4 && -1 < Cg.indexOf(e))) {
      for (; i !== null;) {
        var a = hi(i);
        if ((a !== null && mh(a), (a = yo(e, t, n, r)), a === null && Sa(e, t, r, ds, n), a === i))
          break;
        i = a;
      }
      i !== null && r.stopPropagation();
    } else Sa(e, t, r, null, n);
  }
}
var ds = null;
function yo(e, t, n, r) {
  if (((ds = null), (e = Dl(r)), (e = ln(e)), e !== null))
    if (((t = Cn(e)), t === null)) e = null;
    else if (((n = t.tag), n === 13)) {
      if (((e = ah(t)), e !== null)) return e;
      e = null;
    } else if (n === 3) {
      if (t.stateNode.current.memoizedState.isDehydrated)
        return t.tag === 3 ? t.stateNode.containerInfo : null;
      e = null;
    } else t !== e && (e = null);
  return ((ds = e), null);
}
function vh(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (xg()) {
        case Al:
          return 1;
        case uh:
          return 4;
        case ls:
        case yg:
          return 16;
        case dh:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var Et = null,
  Ll = null,
  Gi = null;
function wh() {
  if (Gi) return Gi;
  var e,
    t = Ll,
    n = t.length,
    r,
    i = "value" in Et ? Et.value : Et.textContent,
    a = i.length;
  for (e = 0; e < n && t[e] === i[e]; e++);
  var o = n - e;
  for (r = 1; r <= o && t[n - r] === i[a - r]; r++);
  return (Gi = i.slice(e, 1 < r ? 1 - r : void 0));
}
function Xi(e) {
  var t = e.keyCode;
  return (
    "charCode" in e ? ((e = e.charCode), e === 0 && t === 13 && (e = 13)) : (e = t),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Pi() {
  return !0;
}
function du() {
  return !1;
}
function _e(e) {
  function t(n, r, i, a, o) {
    ((this._reactName = n),
      (this._targetInst = i),
      (this.type = r),
      (this.nativeEvent = a),
      (this.target = o),
      (this.currentTarget = null));
    for (var l in e) e.hasOwnProperty(l) && ((n = e[l]), (this[l] = n ? n(a) : a[l]));
    return (
      (this.isDefaultPrevented = (
        a.defaultPrevented != null ? a.defaultPrevented : a.returnValue === !1
      )
        ? Pi
        : du),
      (this.isPropagationStopped = du),
      this
    );
  }
  return (
    J(t.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n &&
          (n.preventDefault
            ? n.preventDefault()
            : typeof n.returnValue != "unknown" && (n.returnValue = !1),
          (this.isDefaultPrevented = Pi));
      },
      stopPropagation: function () {
        var n = this.nativeEvent;
        n &&
          (n.stopPropagation
            ? n.stopPropagation()
            : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0),
          (this.isPropagationStopped = Pi));
      },
      persist: function () {},
      isPersistent: Pi,
    }),
    t
  );
}
var or = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0,
  },
  _l = _e(or),
  fi = J({}, or, { view: 0, detail: 0 }),
  Dg = _e(fi),
  ga,
  xa,
  gr,
  Us = J({}, fi, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: zl,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== gr &&
            (gr && e.type === "mousemove"
              ? ((ga = e.screenX - gr.screenX), (xa = e.screenY - gr.screenY))
              : (xa = ga = 0),
            (gr = e)),
          ga);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : xa;
    },
  }),
  fu = _e(Us),
  Ag = J({}, Us, { dataTransfer: 0 }),
  Ig = _e(Ag),
  Rg = J({}, fi, { relatedTarget: 0 }),
  ya = _e(Rg),
  Vg = J({}, or, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Lg = _e(Vg),
  _g = J({}, or, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    },
  }),
  zg = _e(_g),
  Fg = J({}, or, { data: 0 }),
  hu = _e(Fg),
  Hg = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified",
  },
  Bg = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta",
  },
  Og = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
function Ug(e) {
  var t = this.nativeEvent;
  return t.getModifierState ? t.getModifierState(e) : (e = Og[e]) ? !!t[e] : !1;
}
function zl() {
  return Ug;
}
var $g = J({}, fi, {
    key: function (e) {
      if (e.key) {
        var t = Hg[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress"
        ? ((e = Xi(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? Bg[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: zl,
    charCode: function (e) {
      return e.type === "keypress" ? Xi(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? Xi(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    },
  }),
  Wg = _e($g),
  Gg = J({}, Us, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0,
  }),
  mu = _e(Gg),
  Xg = J({}, fi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: zl,
  }),
  Yg = _e(Xg),
  Zg = J({}, or, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  Kg = _e(Zg),
  qg = J({}, Us, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0,
  }),
  Jg = _e(qg),
  Qg = [9, 13, 27, 32],
  Fl = yt && "CompositionEvent" in window,
  Pr = null;
yt && "documentMode" in document && (Pr = document.documentMode);
var ex = yt && "TextEvent" in window && !Pr,
  bh = yt && (!Fl || (Pr && 8 < Pr && 11 >= Pr)),
  pu = " ",
  gu = !1;
function jh(e, t) {
  switch (e) {
    case "keyup":
      return Qg.indexOf(t.keyCode) !== -1;
    case "keydown":
      return t.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function Nh(e) {
  return ((e = e.detail), typeof e == "object" && "data" in e ? e.data : null);
}
var En = !1;
function tx(e, t) {
  switch (e) {
    case "compositionend":
      return Nh(t);
    case "keypress":
      return t.which !== 32 ? null : ((gu = !0), pu);
    case "textInput":
      return ((e = t.data), e === pu && gu ? null : e);
    default:
      return null;
  }
}
function nx(e, t) {
  if (En)
    return e === "compositionend" || (!Fl && jh(e, t))
      ? ((e = wh()), (Gi = Ll = Et = null), (En = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(t.ctrlKey || t.altKey || t.metaKey) || (t.ctrlKey && t.altKey)) {
        if (t.char && 1 < t.char.length) return t.char;
        if (t.which) return String.fromCharCode(t.which);
      }
      return null;
    case "compositionend":
      return bh && t.locale !== "ko" ? null : t.data;
    default:
      return null;
  }
}
var rx = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0,
};
function xu(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return t === "input" ? !!rx[e.type] : t === "textarea";
}
function kh(e, t, n, r) {
  (th(r),
    (t = fs(t, "onChange")),
    0 < t.length &&
      ((n = new _l("onChange", "change", null, n, r)), e.push({ event: n, listeners: t })));
}
var Er = null,
  Gr = null;
function ix(e) {
  Vh(e, 0);
}
function $s(e) {
  var t = In(e);
  if (Yf(t)) return e;
}
function sx(e, t) {
  if (e === "change") return t;
}
var Sh = !1;
if (yt) {
  var va;
  if (yt) {
    var wa = "oninput" in document;
    if (!wa) {
      var yu = document.createElement("div");
      (yu.setAttribute("oninput", "return;"), (wa = typeof yu.oninput == "function"));
    }
    va = wa;
  } else va = !1;
  Sh = va && (!document.documentMode || 9 < document.documentMode);
}
function vu() {
  Er && (Er.detachEvent("onpropertychange", Ch), (Gr = Er = null));
}
function Ch(e) {
  if (e.propertyName === "value" && $s(Gr)) {
    var t = [];
    (kh(t, Gr, e, Dl(e)), sh(ix, t));
  }
}
function ax(e, t, n) {
  e === "focusin"
    ? (vu(), (Er = t), (Gr = n), Er.attachEvent("onpropertychange", Ch))
    : e === "focusout" && vu();
}
function ox(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown") return $s(Gr);
}
function lx(e, t) {
  if (e === "click") return $s(t);
}
function cx(e, t) {
  if (e === "input" || e === "change") return $s(t);
}
function ux(e, t) {
  return (e === t && (e !== 0 || 1 / e === 1 / t)) || (e !== e && t !== t);
}
var rt = typeof Object.is == "function" ? Object.is : ux;
function Xr(e, t) {
  if (rt(e, t)) return !0;
  if (typeof e != "object" || e === null || typeof t != "object" || t === null) return !1;
  var n = Object.keys(e),
    r = Object.keys(t);
  if (n.length !== r.length) return !1;
  for (r = 0; r < n.length; r++) {
    var i = n[r];
    if (!Qa.call(t, i) || !rt(e[i], t[i])) return !1;
  }
  return !0;
}
function wu(e) {
  for (; e && e.firstChild;) e = e.firstChild;
  return e;
}
function bu(e, t) {
  var n = wu(e);
  e = 0;
  for (var r; n;) {
    if (n.nodeType === 3) {
      if (((r = e + n.textContent.length), e <= t && r >= t)) return { node: n, offset: t - e };
      e = r;
    }
    e: {
      for (; n;) {
        if (n.nextSibling) {
          n = n.nextSibling;
          break e;
        }
        n = n.parentNode;
      }
      n = void 0;
    }
    n = wu(n);
  }
}
function Th(e, t) {
  return e && t
    ? e === t
      ? !0
      : e && e.nodeType === 3
        ? !1
        : t && t.nodeType === 3
          ? Th(e, t.parentNode)
          : "contains" in e
            ? e.contains(t)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(t) & 16)
              : !1
    : !1;
}
function Mh() {
  for (var e = window, t = ss(); t instanceof e.HTMLIFrameElement;) {
    try {
      var n = typeof t.contentWindow.location.href == "string";
    } catch {
      n = !1;
    }
    if (n) e = t.contentWindow;
    else break;
    t = ss(e.document);
  }
  return t;
}
function Hl(e) {
  var t = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    t &&
    ((t === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      t === "textarea" ||
      e.contentEditable === "true")
  );
}
function dx(e) {
  var t = Mh(),
    n = e.focusedElem,
    r = e.selectionRange;
  if (t !== n && n && n.ownerDocument && Th(n.ownerDocument.documentElement, n)) {
    if (r !== null && Hl(n)) {
      if (((t = r.start), (e = r.end), e === void 0 && (e = t), "selectionStart" in n))
        ((n.selectionStart = t), (n.selectionEnd = Math.min(e, n.value.length)));
      else if (
        ((e = ((t = n.ownerDocument || document) && t.defaultView) || window), e.getSelection)
      ) {
        e = e.getSelection();
        var i = n.textContent.length,
          a = Math.min(r.start, i);
        ((r = r.end === void 0 ? a : Math.min(r.end, i)),
          !e.extend && a > r && ((i = r), (r = a), (a = i)),
          (i = bu(n, a)));
        var o = bu(n, r);
        i &&
          o &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== i.node ||
            e.anchorOffset !== i.offset ||
            e.focusNode !== o.node ||
            e.focusOffset !== o.offset) &&
          ((t = t.createRange()),
          t.setStart(i.node, i.offset),
          e.removeAllRanges(),
          a > r
            ? (e.addRange(t), e.extend(o.node, o.offset))
            : (t.setEnd(o.node, o.offset), e.addRange(t)));
      }
    }
    for (t = [], e = n; (e = e.parentNode);)
      e.nodeType === 1 && t.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof n.focus == "function" && n.focus(), n = 0; n < t.length; n++)
      ((e = t[n]), (e.element.scrollLeft = e.left), (e.element.scrollTop = e.top));
  }
}
var fx = yt && "documentMode" in document && 11 >= document.documentMode,
  Dn = null,
  vo = null,
  Dr = null,
  wo = !1;
function ju(e, t, n) {
  var r = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
  wo ||
    Dn == null ||
    Dn !== ss(r) ||
    ((r = Dn),
    "selectionStart" in r && Hl(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = ((r.ownerDocument && r.ownerDocument.defaultView) || window).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset,
        })),
    (Dr && Xr(Dr, r)) ||
      ((Dr = r),
      (r = fs(vo, "onSelect")),
      0 < r.length &&
        ((t = new _l("onSelect", "select", null, t, n)),
        e.push({ event: t, listeners: r }),
        (t.target = Dn))));
}
function Ei(e, t) {
  var n = {};
  return (
    (n[e.toLowerCase()] = t.toLowerCase()),
    (n["Webkit" + e] = "webkit" + t),
    (n["Moz" + e] = "moz" + t),
    n
  );
}
var An = {
    animationend: Ei("Animation", "AnimationEnd"),
    animationiteration: Ei("Animation", "AnimationIteration"),
    animationstart: Ei("Animation", "AnimationStart"),
    transitionend: Ei("Transition", "TransitionEnd"),
  },
  ba = {},
  Ph = {};
yt &&
  ((Ph = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete An.animationend.animation,
    delete An.animationiteration.animation,
    delete An.animationstart.animation),
  "TransitionEvent" in window || delete An.transitionend.transition);
function Ws(e) {
  if (ba[e]) return ba[e];
  if (!An[e]) return e;
  var t = An[e],
    n;
  for (n in t) if (t.hasOwnProperty(n) && n in Ph) return (ba[e] = t[n]);
  return e;
}
var Eh = Ws("animationend"),
  Dh = Ws("animationiteration"),
  Ah = Ws("animationstart"),
  Ih = Ws("transitionend"),
  Rh = new Map(),
  Nu =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
function Kt(e, t) {
  (Rh.set(e, t), Sn(t, [e]));
}
for (var ja = 0; ja < Nu.length; ja++) {
  var Na = Nu[ja],
    hx = Na.toLowerCase(),
    mx = Na[0].toUpperCase() + Na.slice(1);
  Kt(hx, "on" + mx);
}
Kt(Eh, "onAnimationEnd");
Kt(Dh, "onAnimationIteration");
Kt(Ah, "onAnimationStart");
Kt("dblclick", "onDoubleClick");
Kt("focusin", "onFocus");
Kt("focusout", "onBlur");
Kt(Ih, "onTransitionEnd");
qn("onMouseEnter", ["mouseout", "mouseover"]);
qn("onMouseLeave", ["mouseout", "mouseover"]);
qn("onPointerEnter", ["pointerout", "pointerover"]);
qn("onPointerLeave", ["pointerout", "pointerover"]);
Sn("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
Sn(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "),
);
Sn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Sn("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
Sn("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
Sn("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
var kr =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  px = new Set("cancel close invalid load scroll toggle".split(" ").concat(kr));
function ku(e, t, n) {
  var r = e.type || "unknown-event";
  ((e.currentTarget = n), hg(r, t, void 0, e), (e.currentTarget = null));
}
function Vh(e, t) {
  t = (t & 4) !== 0;
  for (var n = 0; n < e.length; n++) {
    var r = e[n],
      i = r.event;
    r = r.listeners;
    e: {
      var a = void 0;
      if (t)
        for (var o = r.length - 1; 0 <= o; o--) {
          var l = r[o],
            c = l.instance,
            u = l.currentTarget;
          if (((l = l.listener), c !== a && i.isPropagationStopped())) break e;
          (ku(i, l, u), (a = c));
        }
      else
        for (o = 0; o < r.length; o++) {
          if (
            ((l = r[o]),
            (c = l.instance),
            (u = l.currentTarget),
            (l = l.listener),
            c !== a && i.isPropagationStopped())
          )
            break e;
          (ku(i, l, u), (a = c));
        }
    }
  }
  if (os) throw ((e = po), (os = !1), (po = null), e);
}
function U(e, t) {
  var n = t[So];
  n === void 0 && (n = t[So] = new Set());
  var r = e + "__bubble";
  n.has(r) || (Lh(t, e, 2, !1), n.add(r));
}
function ka(e, t, n) {
  var r = 0;
  (t && (r |= 4), Lh(n, e, r, t));
}
var Di = "_reactListening" + Math.random().toString(36).slice(2);
function Yr(e) {
  if (!e[Di]) {
    ((e[Di] = !0),
      Uf.forEach(function (n) {
        n !== "selectionchange" && (px.has(n) || ka(n, !1, e), ka(n, !0, e));
      }));
    var t = e.nodeType === 9 ? e : e.ownerDocument;
    t === null || t[Di] || ((t[Di] = !0), ka("selectionchange", !1, t));
  }
}
function Lh(e, t, n, r) {
  switch (vh(t)) {
    case 1:
      var i = Pg;
      break;
    case 4:
      i = Eg;
      break;
    default:
      i = Vl;
  }
  ((n = i.bind(null, t, n, e)),
    (i = void 0),
    !mo || (t !== "touchstart" && t !== "touchmove" && t !== "wheel") || (i = !0),
    r
      ? i !== void 0
        ? e.addEventListener(t, n, { capture: !0, passive: i })
        : e.addEventListener(t, n, !0)
      : i !== void 0
        ? e.addEventListener(t, n, { passive: i })
        : e.addEventListener(t, n, !1));
}
function Sa(e, t, n, r, i) {
  var a = r;
  if (!(t & 1) && !(t & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var o = r.tag;
      if (o === 3 || o === 4) {
        var l = r.stateNode.containerInfo;
        if (l === i || (l.nodeType === 8 && l.parentNode === i)) break;
        if (o === 4)
          for (o = r.return; o !== null;) {
            var c = o.tag;
            if (
              (c === 3 || c === 4) &&
              ((c = o.stateNode.containerInfo), c === i || (c.nodeType === 8 && c.parentNode === i))
            )
              return;
            o = o.return;
          }
        for (; l !== null;) {
          if (((o = ln(l)), o === null)) return;
          if (((c = o.tag), c === 5 || c === 6)) {
            r = a = o;
            continue e;
          }
          l = l.parentNode;
        }
      }
      r = r.return;
    }
  sh(function () {
    var u = a,
      d = Dl(n),
      h = [];
    e: {
      var f = Rh.get(e);
      if (f !== void 0) {
        var x = _l,
          y = e;
        switch (e) {
          case "keypress":
            if (Xi(n) === 0) break e;
          case "keydown":
          case "keyup":
            x = Wg;
            break;
          case "focusin":
            ((y = "focus"), (x = ya));
            break;
          case "focusout":
            ((y = "blur"), (x = ya));
            break;
          case "beforeblur":
          case "afterblur":
            x = ya;
            break;
          case "click":
            if (n.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            x = fu;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            x = Ig;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            x = Yg;
            break;
          case Eh:
          case Dh:
          case Ah:
            x = Lg;
            break;
          case Ih:
            x = Kg;
            break;
          case "scroll":
            x = Dg;
            break;
          case "wheel":
            x = Jg;
            break;
          case "copy":
          case "cut":
          case "paste":
            x = zg;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            x = mu;
        }
        var w = (t & 4) !== 0,
          k = !w && e === "scroll",
          g = w ? (f !== null ? f + "Capture" : null) : f;
        w = [];
        for (var m = u, p; m !== null;) {
          p = m;
          var v = p.stateNode;
          if (
            (p.tag === 5 &&
              v !== null &&
              ((p = v), g !== null && ((v = Or(m, g)), v != null && w.push(Zr(m, v, p)))),
            k)
          )
            break;
          m = m.return;
        }
        0 < w.length && ((f = new x(f, y, null, n, d)), h.push({ event: f, listeners: w }));
      }
    }
    if (!(t & 7)) {
      e: {
        if (
          ((f = e === "mouseover" || e === "pointerover"),
          (x = e === "mouseout" || e === "pointerout"),
          f && n !== fo && (y = n.relatedTarget || n.fromElement) && (ln(y) || y[vt]))
        )
          break e;
        if (
          (x || f) &&
          ((f =
            d.window === d ? d : (f = d.ownerDocument) ? f.defaultView || f.parentWindow : window),
          x
            ? ((y = n.relatedTarget || n.toElement),
              (x = u),
              (y = y ? ln(y) : null),
              y !== null && ((k = Cn(y)), y !== k || (y.tag !== 5 && y.tag !== 6)) && (y = null))
            : ((x = null), (y = u)),
          x !== y)
        ) {
          if (
            ((w = fu),
            (v = "onMouseLeave"),
            (g = "onMouseEnter"),
            (m = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((w = mu), (v = "onPointerLeave"), (g = "onPointerEnter"), (m = "pointer")),
            (k = x == null ? f : In(x)),
            (p = y == null ? f : In(y)),
            (f = new w(v, m + "leave", x, n, d)),
            (f.target = k),
            (f.relatedTarget = p),
            (v = null),
            ln(d) === u &&
              ((w = new w(g, m + "enter", y, n, d)),
              (w.target = p),
              (w.relatedTarget = k),
              (v = w)),
            (k = v),
            x && y)
          )
            t: {
              for (w = x, g = y, m = 0, p = w; p; p = Tn(p)) m++;
              for (p = 0, v = g; v; v = Tn(v)) p++;
              for (; 0 < m - p;) ((w = Tn(w)), m--);
              for (; 0 < p - m;) ((g = Tn(g)), p--);
              for (; m--;) {
                if (w === g || (g !== null && w === g.alternate)) break t;
                ((w = Tn(w)), (g = Tn(g)));
              }
              w = null;
            }
          else w = null;
          (x !== null && Su(h, f, x, w, !1), y !== null && k !== null && Su(h, k, y, w, !0));
        }
      }
      e: {
        if (
          ((f = u ? In(u) : window),
          (x = f.nodeName && f.nodeName.toLowerCase()),
          x === "select" || (x === "input" && f.type === "file"))
        )
          var j = sx;
        else if (xu(f))
          if (Sh) j = cx;
          else {
            j = ox;
            var C = ax;
          }
        else
          (x = f.nodeName) &&
            x.toLowerCase() === "input" &&
            (f.type === "checkbox" || f.type === "radio") &&
            (j = lx);
        if (j && (j = j(e, u))) {
          kh(h, j, n, d);
          break e;
        }
        (C && C(e, f, u),
          e === "focusout" &&
            (C = f._wrapperState) &&
            C.controlled &&
            f.type === "number" &&
            ao(f, "number", f.value));
      }
      switch (((C = u ? In(u) : window), e)) {
        case "focusin":
          (xu(C) || C.contentEditable === "true") && ((Dn = C), (vo = u), (Dr = null));
          break;
        case "focusout":
          Dr = vo = Dn = null;
          break;
        case "mousedown":
          wo = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          ((wo = !1), ju(h, n, d));
          break;
        case "selectionchange":
          if (fx) break;
        case "keydown":
        case "keyup":
          ju(h, n, d);
      }
      var M;
      if (Fl)
        e: {
          switch (e) {
            case "compositionstart":
              var S = "onCompositionStart";
              break e;
            case "compositionend":
              S = "onCompositionEnd";
              break e;
            case "compositionupdate":
              S = "onCompositionUpdate";
              break e;
          }
          S = void 0;
        }
      else
        En
          ? jh(e, n) && (S = "onCompositionEnd")
          : e === "keydown" && n.keyCode === 229 && (S = "onCompositionStart");
      (S &&
        (bh &&
          n.locale !== "ko" &&
          (En || S !== "onCompositionStart"
            ? S === "onCompositionEnd" && En && (M = wh())
            : ((Et = d), (Ll = "value" in Et ? Et.value : Et.textContent), (En = !0))),
        (C = fs(u, S)),
        0 < C.length &&
          ((S = new hu(S, e, null, n, d)),
          h.push({ event: S, listeners: C }),
          M ? (S.data = M) : ((M = Nh(n)), M !== null && (S.data = M)))),
        (M = ex ? tx(e, n) : nx(e, n)) &&
          ((u = fs(u, "onBeforeInput")),
          0 < u.length &&
            ((d = new hu("onBeforeInput", "beforeinput", null, n, d)),
            h.push({ event: d, listeners: u }),
            (d.data = M))));
    }
    Vh(h, t);
  });
}
function Zr(e, t, n) {
  return { instance: e, listener: t, currentTarget: n };
}
function fs(e, t) {
  for (var n = t + "Capture", r = []; e !== null;) {
    var i = e,
      a = i.stateNode;
    (i.tag === 5 &&
      a !== null &&
      ((i = a),
      (a = Or(e, n)),
      a != null && r.unshift(Zr(e, a, i)),
      (a = Or(e, t)),
      a != null && r.push(Zr(e, a, i))),
      (e = e.return));
  }
  return r;
}
function Tn(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Su(e, t, n, r, i) {
  for (var a = t._reactName, o = []; n !== null && n !== r;) {
    var l = n,
      c = l.alternate,
      u = l.stateNode;
    if (c !== null && c === r) break;
    (l.tag === 5 &&
      u !== null &&
      ((l = u),
      i
        ? ((c = Or(n, a)), c != null && o.unshift(Zr(n, c, l)))
        : i || ((c = Or(n, a)), c != null && o.push(Zr(n, c, l)))),
      (n = n.return));
  }
  o.length !== 0 && e.push({ event: t, listeners: o });
}
var gx = /\r\n?/g,
  xx = /\u0000|\uFFFD/g;
function Cu(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      gx,
      `
`,
    )
    .replace(xx, "");
}
function Ai(e, t, n) {
  if (((t = Cu(t)), Cu(e) !== t && n)) throw Error(T(425));
}
function hs() {}
var bo = null,
  jo = null;
function No(e, t) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof t.children == "string" ||
    typeof t.children == "number" ||
    (typeof t.dangerouslySetInnerHTML == "object" &&
      t.dangerouslySetInnerHTML !== null &&
      t.dangerouslySetInnerHTML.__html != null)
  );
}
var ko = typeof setTimeout == "function" ? setTimeout : void 0,
  yx = typeof clearTimeout == "function" ? clearTimeout : void 0,
  Tu = typeof Promise == "function" ? Promise : void 0,
  vx =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof Tu < "u"
        ? function (e) {
            return Tu.resolve(null).then(e).catch(wx);
          }
        : ko;
function wx(e) {
  setTimeout(function () {
    throw e;
  });
}
function Ca(e, t) {
  var n = t,
    r = 0;
  do {
    var i = n.nextSibling;
    if ((e.removeChild(n), i && i.nodeType === 8))
      if (((n = i.data), n === "/$")) {
        if (r === 0) {
          (e.removeChild(i), Wr(t));
          return;
        }
        r--;
      } else (n !== "$" && n !== "$?" && n !== "$!") || r++;
    n = i;
  } while (n);
  Wr(t);
}
function Lt(e) {
  for (; e != null; e = e.nextSibling) {
    var t = e.nodeType;
    if (t === 1 || t === 3) break;
    if (t === 8) {
      if (((t = e.data), t === "$" || t === "$!" || t === "$?")) break;
      if (t === "/$") return null;
    }
  }
  return e;
}
function Mu(e) {
  e = e.previousSibling;
  for (var t = 0; e;) {
    if (e.nodeType === 8) {
      var n = e.data;
      if (n === "$" || n === "$!" || n === "$?") {
        if (t === 0) return e;
        t--;
      } else n === "/$" && t++;
    }
    e = e.previousSibling;
  }
  return null;
}
var lr = Math.random().toString(36).slice(2),
  at = "__reactFiber$" + lr,
  Kr = "__reactProps$" + lr,
  vt = "__reactContainer$" + lr,
  So = "__reactEvents$" + lr,
  bx = "__reactListeners$" + lr,
  jx = "__reactHandles$" + lr;
function ln(e) {
  var t = e[at];
  if (t) return t;
  for (var n = e.parentNode; n;) {
    if ((t = n[vt] || n[at])) {
      if (((n = t.alternate), t.child !== null || (n !== null && n.child !== null)))
        for (e = Mu(e); e !== null;) {
          if ((n = e[at])) return n;
          e = Mu(e);
        }
      return t;
    }
    ((e = n), (n = e.parentNode));
  }
  return null;
}
function hi(e) {
  return (
    (e = e[at] || e[vt]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function In(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(T(33));
}
function Gs(e) {
  return e[Kr] || null;
}
var Co = [],
  Rn = -1;
function qt(e) {
  return { current: e };
}
function $(e) {
  0 > Rn || ((e.current = Co[Rn]), (Co[Rn] = null), Rn--);
}
function B(e, t) {
  (Rn++, (Co[Rn] = e.current), (e.current = t));
}
var Ut = {},
  ve = qt(Ut),
  Me = qt(!1),
  gn = Ut;
function Jn(e, t) {
  var n = e.type.contextTypes;
  if (!n) return Ut;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === t)
    return r.__reactInternalMemoizedMaskedChildContext;
  var i = {},
    a;
  for (a in n) i[a] = t[a];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = t),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    i
  );
}
function Pe(e) {
  return ((e = e.childContextTypes), e != null);
}
function ms() {
  ($(Me), $(ve));
}
function Pu(e, t, n) {
  if (ve.current !== Ut) throw Error(T(168));
  (B(ve, t), B(Me, n));
}
function _h(e, t, n) {
  var r = e.stateNode;
  if (((t = t.childContextTypes), typeof r.getChildContext != "function")) return n;
  r = r.getChildContext();
  for (var i in r) if (!(i in t)) throw Error(T(108, ag(e) || "Unknown", i));
  return J({}, n, r);
}
function ps(e) {
  return (
    (e = ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || Ut),
    (gn = ve.current),
    B(ve, e),
    B(Me, Me.current),
    !0
  );
}
function Eu(e, t, n) {
  var r = e.stateNode;
  if (!r) throw Error(T(169));
  (n
    ? ((e = _h(e, t, gn)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      $(Me),
      $(ve),
      B(ve, e))
    : $(Me),
    B(Me, n));
}
var ht = null,
  Xs = !1,
  Ta = !1;
function zh(e) {
  ht === null ? (ht = [e]) : ht.push(e);
}
function Nx(e) {
  ((Xs = !0), zh(e));
}
function Jt() {
  if (!Ta && ht !== null) {
    Ta = !0;
    var e = 0,
      t = H;
    try {
      var n = ht;
      for (H = 1; e < n.length; e++) {
        var r = n[e];
        do r = r(!0);
        while (r !== null);
      }
      ((ht = null), (Xs = !1));
    } catch (i) {
      throw (ht !== null && (ht = ht.slice(e + 1)), ch(Al, Jt), i);
    } finally {
      ((H = t), (Ta = !1));
    }
  }
  return null;
}
var Vn = [],
  Ln = 0,
  gs = null,
  xs = 0,
  He = [],
  Be = 0,
  xn = null,
  mt = 1,
  pt = "";
function rn(e, t) {
  ((Vn[Ln++] = xs), (Vn[Ln++] = gs), (gs = e), (xs = t));
}
function Fh(e, t, n) {
  ((He[Be++] = mt), (He[Be++] = pt), (He[Be++] = xn), (xn = e));
  var r = mt;
  e = pt;
  var i = 32 - tt(r) - 1;
  ((r &= ~(1 << i)), (n += 1));
  var a = 32 - tt(t) + i;
  if (30 < a) {
    var o = i - (i % 5);
    ((a = (r & ((1 << o) - 1)).toString(32)),
      (r >>= o),
      (i -= o),
      (mt = (1 << (32 - tt(t) + i)) | (n << i) | r),
      (pt = a + e));
  } else ((mt = (1 << a) | (n << i) | r), (pt = e));
}
function Bl(e) {
  e.return !== null && (rn(e, 1), Fh(e, 1, 0));
}
function Ol(e) {
  for (; e === gs;) ((gs = Vn[--Ln]), (Vn[Ln] = null), (xs = Vn[--Ln]), (Vn[Ln] = null));
  for (; e === xn;)
    ((xn = He[--Be]),
      (He[Be] = null),
      (pt = He[--Be]),
      (He[Be] = null),
      (mt = He[--Be]),
      (He[Be] = null));
}
var Re = null,
  Ie = null,
  X = !1,
  et = null;
function Hh(e, t) {
  var n = Oe(5, null, null, 0);
  ((n.elementType = "DELETED"),
    (n.stateNode = t),
    (n.return = e),
    (t = e.deletions),
    t === null ? ((e.deletions = [n]), (e.flags |= 16)) : t.push(n));
}
function Du(e, t) {
  switch (e.tag) {
    case 5:
      var n = e.type;
      return (
        (t = t.nodeType !== 1 || n.toLowerCase() !== t.nodeName.toLowerCase() ? null : t),
        t !== null ? ((e.stateNode = t), (Re = e), (Ie = Lt(t.firstChild)), !0) : !1
      );
    case 6:
      return (
        (t = e.pendingProps === "" || t.nodeType !== 3 ? null : t),
        t !== null ? ((e.stateNode = t), (Re = e), (Ie = null), !0) : !1
      );
    case 13:
      return (
        (t = t.nodeType !== 8 ? null : t),
        t !== null
          ? ((n = xn !== null ? { id: mt, overflow: pt } : null),
            (e.memoizedState = { dehydrated: t, treeContext: n, retryLane: 1073741824 }),
            (n = Oe(18, null, null, 0)),
            (n.stateNode = t),
            (n.return = e),
            (e.child = n),
            (Re = e),
            (Ie = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function To(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Mo(e) {
  if (X) {
    var t = Ie;
    if (t) {
      var n = t;
      if (!Du(e, t)) {
        if (To(e)) throw Error(T(418));
        t = Lt(n.nextSibling);
        var r = Re;
        t && Du(e, t) ? Hh(r, n) : ((e.flags = (e.flags & -4097) | 2), (X = !1), (Re = e));
      }
    } else {
      if (To(e)) throw Error(T(418));
      ((e.flags = (e.flags & -4097) | 2), (X = !1), (Re = e));
    }
  }
}
function Au(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;) e = e.return;
  Re = e;
}
function Ii(e) {
  if (e !== Re) return !1;
  if (!X) return (Au(e), (X = !0), !1);
  var t;
  if (
    ((t = e.tag !== 3) &&
      !(t = e.tag !== 5) &&
      ((t = e.type), (t = t !== "head" && t !== "body" && !No(e.type, e.memoizedProps))),
    t && (t = Ie))
  ) {
    if (To(e)) throw (Bh(), Error(T(418)));
    for (; t;) (Hh(e, t), (t = Lt(t.nextSibling)));
  }
  if ((Au(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e)) throw Error(T(317));
    e: {
      for (e = e.nextSibling, t = 0; e;) {
        if (e.nodeType === 8) {
          var n = e.data;
          if (n === "/$") {
            if (t === 0) {
              Ie = Lt(e.nextSibling);
              break e;
            }
            t--;
          } else (n !== "$" && n !== "$!" && n !== "$?") || t++;
        }
        e = e.nextSibling;
      }
      Ie = null;
    }
  } else Ie = Re ? Lt(e.stateNode.nextSibling) : null;
  return !0;
}
function Bh() {
  for (var e = Ie; e;) e = Lt(e.nextSibling);
}
function Qn() {
  ((Ie = Re = null), (X = !1));
}
function Ul(e) {
  et === null ? (et = [e]) : et.push(e);
}
var kx = Nt.ReactCurrentBatchConfig;
function xr(e, t, n) {
  if (((e = n.ref), e !== null && typeof e != "function" && typeof e != "object")) {
    if (n._owner) {
      if (((n = n._owner), n)) {
        if (n.tag !== 1) throw Error(T(309));
        var r = n.stateNode;
      }
      if (!r) throw Error(T(147, e));
      var i = r,
        a = "" + e;
      return t !== null && t.ref !== null && typeof t.ref == "function" && t.ref._stringRef === a
        ? t.ref
        : ((t = function (o) {
            var l = i.refs;
            o === null ? delete l[a] : (l[a] = o);
          }),
          (t._stringRef = a),
          t);
    }
    if (typeof e != "string") throw Error(T(284));
    if (!n._owner) throw Error(T(290, e));
  }
  return e;
}
function Ri(e, t) {
  throw (
    (e = Object.prototype.toString.call(t)),
    Error(
      T(31, e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e),
    )
  );
}
function Iu(e) {
  var t = e._init;
  return t(e._payload);
}
function Oh(e) {
  function t(g, m) {
    if (e) {
      var p = g.deletions;
      p === null ? ((g.deletions = [m]), (g.flags |= 16)) : p.push(m);
    }
  }
  function n(g, m) {
    if (!e) return null;
    for (; m !== null;) (t(g, m), (m = m.sibling));
    return null;
  }
  function r(g, m) {
    for (g = new Map(); m !== null;)
      (m.key !== null ? g.set(m.key, m) : g.set(m.index, m), (m = m.sibling));
    return g;
  }
  function i(g, m) {
    return ((g = Ht(g, m)), (g.index = 0), (g.sibling = null), g);
  }
  function a(g, m, p) {
    return (
      (g.index = p),
      e
        ? ((p = g.alternate),
          p !== null ? ((p = p.index), p < m ? ((g.flags |= 2), m) : p) : ((g.flags |= 2), m))
        : ((g.flags |= 1048576), m)
    );
  }
  function o(g) {
    return (e && g.alternate === null && (g.flags |= 2), g);
  }
  function l(g, m, p, v) {
    return m === null || m.tag !== 6
      ? ((m = Ra(p, g.mode, v)), (m.return = g), m)
      : ((m = i(m, p)), (m.return = g), m);
  }
  function c(g, m, p, v) {
    var j = p.type;
    return j === Pn
      ? d(g, m, p.props.children, v, p.key)
      : m !== null &&
          (m.elementType === j ||
            (typeof j == "object" && j !== null && j.$$typeof === Ct && Iu(j) === m.type))
        ? ((v = i(m, p.props)), (v.ref = xr(g, m, p)), (v.return = g), v)
        : ((v = es(p.type, p.key, p.props, null, g.mode, v)),
          (v.ref = xr(g, m, p)),
          (v.return = g),
          v);
  }
  function u(g, m, p, v) {
    return m === null ||
      m.tag !== 4 ||
      m.stateNode.containerInfo !== p.containerInfo ||
      m.stateNode.implementation !== p.implementation
      ? ((m = Va(p, g.mode, v)), (m.return = g), m)
      : ((m = i(m, p.children || [])), (m.return = g), m);
  }
  function d(g, m, p, v, j) {
    return m === null || m.tag !== 7
      ? ((m = mn(p, g.mode, v, j)), (m.return = g), m)
      : ((m = i(m, p)), (m.return = g), m);
  }
  function h(g, m, p) {
    if ((typeof m == "string" && m !== "") || typeof m == "number")
      return ((m = Ra("" + m, g.mode, p)), (m.return = g), m);
    if (typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case Ni:
          return (
            (p = es(m.type, m.key, m.props, null, g.mode, p)),
            (p.ref = xr(g, null, m)),
            (p.return = g),
            p
          );
        case Mn:
          return ((m = Va(m, g.mode, p)), (m.return = g), m);
        case Ct:
          var v = m._init;
          return h(g, v(m._payload), p);
      }
      if (jr(m) || fr(m)) return ((m = mn(m, g.mode, p, null)), (m.return = g), m);
      Ri(g, m);
    }
    return null;
  }
  function f(g, m, p, v) {
    var j = m !== null ? m.key : null;
    if ((typeof p == "string" && p !== "") || typeof p == "number")
      return j !== null ? null : l(g, m, "" + p, v);
    if (typeof p == "object" && p !== null) {
      switch (p.$$typeof) {
        case Ni:
          return p.key === j ? c(g, m, p, v) : null;
        case Mn:
          return p.key === j ? u(g, m, p, v) : null;
        case Ct:
          return ((j = p._init), f(g, m, j(p._payload), v));
      }
      if (jr(p) || fr(p)) return j !== null ? null : d(g, m, p, v, null);
      Ri(g, p);
    }
    return null;
  }
  function x(g, m, p, v, j) {
    if ((typeof v == "string" && v !== "") || typeof v == "number")
      return ((g = g.get(p) || null), l(m, g, "" + v, j));
    if (typeof v == "object" && v !== null) {
      switch (v.$$typeof) {
        case Ni:
          return ((g = g.get(v.key === null ? p : v.key) || null), c(m, g, v, j));
        case Mn:
          return ((g = g.get(v.key === null ? p : v.key) || null), u(m, g, v, j));
        case Ct:
          var C = v._init;
          return x(g, m, p, C(v._payload), j);
      }
      if (jr(v) || fr(v)) return ((g = g.get(p) || null), d(m, g, v, j, null));
      Ri(m, v);
    }
    return null;
  }
  function y(g, m, p, v) {
    for (var j = null, C = null, M = m, S = (m = 0), R = null; M !== null && S < p.length; S++) {
      M.index > S ? ((R = M), (M = null)) : (R = M.sibling);
      var I = f(g, M, p[S], v);
      if (I === null) {
        M === null && (M = R);
        break;
      }
      (e && M && I.alternate === null && t(g, M),
        (m = a(I, m, S)),
        C === null ? (j = I) : (C.sibling = I),
        (C = I),
        (M = R));
    }
    if (S === p.length) return (n(g, M), X && rn(g, S), j);
    if (M === null) {
      for (; S < p.length; S++)
        ((M = h(g, p[S], v)),
          M !== null && ((m = a(M, m, S)), C === null ? (j = M) : (C.sibling = M), (C = M)));
      return (X && rn(g, S), j);
    }
    for (M = r(g, M); S < p.length; S++)
      ((R = x(M, g, S, p[S], v)),
        R !== null &&
          (e && R.alternate !== null && M.delete(R.key === null ? S : R.key),
          (m = a(R, m, S)),
          C === null ? (j = R) : (C.sibling = R),
          (C = R)));
    return (
      e &&
        M.forEach(function (G) {
          return t(g, G);
        }),
      X && rn(g, S),
      j
    );
  }
  function w(g, m, p, v) {
    var j = fr(p);
    if (typeof j != "function") throw Error(T(150));
    if (((p = j.call(p)), p == null)) throw Error(T(151));
    for (
      var C = (j = null), M = m, S = (m = 0), R = null, I = p.next();
      M !== null && !I.done;
      S++, I = p.next()
    ) {
      M.index > S ? ((R = M), (M = null)) : (R = M.sibling);
      var G = f(g, M, I.value, v);
      if (G === null) {
        M === null && (M = R);
        break;
      }
      (e && M && G.alternate === null && t(g, M),
        (m = a(G, m, S)),
        C === null ? (j = G) : (C.sibling = G),
        (C = G),
        (M = R));
    }
    if (I.done) return (n(g, M), X && rn(g, S), j);
    if (M === null) {
      for (; !I.done; S++, I = p.next())
        ((I = h(g, I.value, v)),
          I !== null && ((m = a(I, m, S)), C === null ? (j = I) : (C.sibling = I), (C = I)));
      return (X && rn(g, S), j);
    }
    for (M = r(g, M); !I.done; S++, I = p.next())
      ((I = x(M, g, S, I.value, v)),
        I !== null &&
          (e && I.alternate !== null && M.delete(I.key === null ? S : I.key),
          (m = a(I, m, S)),
          C === null ? (j = I) : (C.sibling = I),
          (C = I)));
    return (
      e &&
        M.forEach(function (De) {
          return t(g, De);
        }),
      X && rn(g, S),
      j
    );
  }
  function k(g, m, p, v) {
    if (
      (typeof p == "object" &&
        p !== null &&
        p.type === Pn &&
        p.key === null &&
        (p = p.props.children),
      typeof p == "object" && p !== null)
    ) {
      switch (p.$$typeof) {
        case Ni:
          e: {
            for (var j = p.key, C = m; C !== null;) {
              if (C.key === j) {
                if (((j = p.type), j === Pn)) {
                  if (C.tag === 7) {
                    (n(g, C.sibling), (m = i(C, p.props.children)), (m.return = g), (g = m));
                    break e;
                  }
                } else if (
                  C.elementType === j ||
                  (typeof j == "object" && j !== null && j.$$typeof === Ct && Iu(j) === C.type)
                ) {
                  (n(g, C.sibling),
                    (m = i(C, p.props)),
                    (m.ref = xr(g, C, p)),
                    (m.return = g),
                    (g = m));
                  break e;
                }
                n(g, C);
                break;
              } else t(g, C);
              C = C.sibling;
            }
            p.type === Pn
              ? ((m = mn(p.props.children, g.mode, v, p.key)), (m.return = g), (g = m))
              : ((v = es(p.type, p.key, p.props, null, g.mode, v)),
                (v.ref = xr(g, m, p)),
                (v.return = g),
                (g = v));
          }
          return o(g);
        case Mn:
          e: {
            for (C = p.key; m !== null;) {
              if (m.key === C)
                if (
                  m.tag === 4 &&
                  m.stateNode.containerInfo === p.containerInfo &&
                  m.stateNode.implementation === p.implementation
                ) {
                  (n(g, m.sibling), (m = i(m, p.children || [])), (m.return = g), (g = m));
                  break e;
                } else {
                  n(g, m);
                  break;
                }
              else t(g, m);
              m = m.sibling;
            }
            ((m = Va(p, g.mode, v)), (m.return = g), (g = m));
          }
          return o(g);
        case Ct:
          return ((C = p._init), k(g, m, C(p._payload), v));
      }
      if (jr(p)) return y(g, m, p, v);
      if (fr(p)) return w(g, m, p, v);
      Ri(g, p);
    }
    return (typeof p == "string" && p !== "") || typeof p == "number"
      ? ((p = "" + p),
        m !== null && m.tag === 6
          ? (n(g, m.sibling), (m = i(m, p)), (m.return = g), (g = m))
          : (n(g, m), (m = Ra(p, g.mode, v)), (m.return = g), (g = m)),
        o(g))
      : n(g, m);
  }
  return k;
}
var er = Oh(!0),
  Uh = Oh(!1),
  ys = qt(null),
  vs = null,
  _n = null,
  $l = null;
function Wl() {
  $l = _n = vs = null;
}
function Gl(e) {
  var t = ys.current;
  ($(ys), (e._currentValue = t));
}
function Po(e, t, n) {
  for (; e !== null;) {
    var r = e.alternate;
    if (
      ((e.childLanes & t) !== t
        ? ((e.childLanes |= t), r !== null && (r.childLanes |= t))
        : r !== null && (r.childLanes & t) !== t && (r.childLanes |= t),
      e === n)
    )
      break;
    e = e.return;
  }
}
function Yn(e, t) {
  ((vs = e),
    ($l = _n = null),
    (e = e.dependencies),
    e !== null && e.firstContext !== null && (e.lanes & t && (Te = !0), (e.firstContext = null)));
}
function Ge(e) {
  var t = e._currentValue;
  if ($l !== e)
    if (((e = { context: e, memoizedValue: t, next: null }), _n === null)) {
      if (vs === null) throw Error(T(308));
      ((_n = e), (vs.dependencies = { lanes: 0, firstContext: e }));
    } else _n = _n.next = e;
  return t;
}
var cn = null;
function Xl(e) {
  cn === null ? (cn = [e]) : cn.push(e);
}
function $h(e, t, n, r) {
  var i = t.interleaved;
  return (
    i === null ? ((n.next = n), Xl(t)) : ((n.next = i.next), (i.next = n)),
    (t.interleaved = n),
    wt(e, r)
  );
}
function wt(e, t) {
  e.lanes |= t;
  var n = e.alternate;
  for (n !== null && (n.lanes |= t), n = e, e = e.return; e !== null;)
    ((e.childLanes |= t),
      (n = e.alternate),
      n !== null && (n.childLanes |= t),
      (n = e),
      (e = e.return));
  return n.tag === 3 ? n.stateNode : null;
}
var Tt = !1;
function Yl(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null,
  };
}
function Wh(e, t) {
  ((e = e.updateQueue),
    t.updateQueue === e &&
      (t.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects,
      }));
}
function gt(e, t) {
  return { eventTime: e, lane: t, tag: 0, payload: null, callback: null, next: null };
}
function _t(e, t, n) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), F & 2)) {
    var i = r.pending;
    return (
      i === null ? (t.next = t) : ((t.next = i.next), (i.next = t)),
      (r.pending = t),
      wt(e, n)
    );
  }
  return (
    (i = r.interleaved),
    i === null ? ((t.next = t), Xl(r)) : ((t.next = i.next), (i.next = t)),
    (r.interleaved = t),
    wt(e, n)
  );
}
function Yi(e, t, n) {
  if (((t = t.updateQueue), t !== null && ((t = t.shared), (n & 4194240) !== 0))) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Il(e, n));
  }
}
function Ru(e, t) {
  var n = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), n === r)) {
    var i = null,
      a = null;
    if (((n = n.firstBaseUpdate), n !== null)) {
      do {
        var o = {
          eventTime: n.eventTime,
          lane: n.lane,
          tag: n.tag,
          payload: n.payload,
          callback: n.callback,
          next: null,
        };
        (a === null ? (i = a = o) : (a = a.next = o), (n = n.next));
      } while (n !== null);
      a === null ? (i = a = t) : (a = a.next = t);
    } else i = a = t;
    ((n = {
      baseState: r.baseState,
      firstBaseUpdate: i,
      lastBaseUpdate: a,
      shared: r.shared,
      effects: r.effects,
    }),
      (e.updateQueue = n));
    return;
  }
  ((e = n.lastBaseUpdate),
    e === null ? (n.firstBaseUpdate = t) : (e.next = t),
    (n.lastBaseUpdate = t));
}
function ws(e, t, n, r) {
  var i = e.updateQueue;
  Tt = !1;
  var a = i.firstBaseUpdate,
    o = i.lastBaseUpdate,
    l = i.shared.pending;
  if (l !== null) {
    i.shared.pending = null;
    var c = l,
      u = c.next;
    ((c.next = null), o === null ? (a = u) : (o.next = u), (o = c));
    var d = e.alternate;
    d !== null &&
      ((d = d.updateQueue),
      (l = d.lastBaseUpdate),
      l !== o && (l === null ? (d.firstBaseUpdate = u) : (l.next = u), (d.lastBaseUpdate = c)));
  }
  if (a !== null) {
    var h = i.baseState;
    ((o = 0), (d = u = c = null), (l = a));
    do {
      var f = l.lane,
        x = l.eventTime;
      if ((r & f) === f) {
        d !== null &&
          (d = d.next =
            {
              eventTime: x,
              lane: 0,
              tag: l.tag,
              payload: l.payload,
              callback: l.callback,
              next: null,
            });
        e: {
          var y = e,
            w = l;
          switch (((f = t), (x = n), w.tag)) {
            case 1:
              if (((y = w.payload), typeof y == "function")) {
                h = y.call(x, h, f);
                break e;
              }
              h = y;
              break e;
            case 3:
              y.flags = (y.flags & -65537) | 128;
            case 0:
              if (((y = w.payload), (f = typeof y == "function" ? y.call(x, h, f) : y), f == null))
                break e;
              h = J({}, h, f);
              break e;
            case 2:
              Tt = !0;
          }
        }
        l.callback !== null &&
          l.lane !== 0 &&
          ((e.flags |= 64), (f = i.effects), f === null ? (i.effects = [l]) : f.push(l));
      } else
        ((x = {
          eventTime: x,
          lane: f,
          tag: l.tag,
          payload: l.payload,
          callback: l.callback,
          next: null,
        }),
          d === null ? ((u = d = x), (c = h)) : (d = d.next = x),
          (o |= f));
      if (((l = l.next), l === null)) {
        if (((l = i.shared.pending), l === null)) break;
        ((f = l), (l = f.next), (f.next = null), (i.lastBaseUpdate = f), (i.shared.pending = null));
      }
    } while (!0);
    if (
      (d === null && (c = h),
      (i.baseState = c),
      (i.firstBaseUpdate = u),
      (i.lastBaseUpdate = d),
      (t = i.shared.interleaved),
      t !== null)
    ) {
      i = t;
      do ((o |= i.lane), (i = i.next));
      while (i !== t);
    } else a === null && (i.shared.lanes = 0);
    ((vn |= o), (e.lanes = o), (e.memoizedState = h));
  }
}
function Vu(e, t, n) {
  if (((e = t.effects), (t.effects = null), e !== null))
    for (t = 0; t < e.length; t++) {
      var r = e[t],
        i = r.callback;
      if (i !== null) {
        if (((r.callback = null), (r = n), typeof i != "function")) throw Error(T(191, i));
        i.call(r);
      }
    }
}
var mi = {},
  lt = qt(mi),
  qr = qt(mi),
  Jr = qt(mi);
function un(e) {
  if (e === mi) throw Error(T(174));
  return e;
}
function Zl(e, t) {
  switch ((B(Jr, t), B(qr, e), B(lt, mi), (e = t.nodeType), e)) {
    case 9:
    case 11:
      t = (t = t.documentElement) ? t.namespaceURI : lo(null, "");
      break;
    default:
      ((e = e === 8 ? t.parentNode : t),
        (t = e.namespaceURI || null),
        (e = e.tagName),
        (t = lo(t, e)));
  }
  ($(lt), B(lt, t));
}
function tr() {
  ($(lt), $(qr), $(Jr));
}
function Gh(e) {
  un(Jr.current);
  var t = un(lt.current),
    n = lo(t, e.type);
  t !== n && (B(qr, e), B(lt, n));
}
function Kl(e) {
  qr.current === e && ($(lt), $(qr));
}
var Z = qt(0);
function bs(e) {
  for (var t = e; t !== null;) {
    if (t.tag === 13) {
      var n = t.memoizedState;
      if (n !== null && ((n = n.dehydrated), n === null || n.data === "$?" || n.data === "$!"))
        return t;
    } else if (t.tag === 19 && t.memoizedProps.revealOrder !== void 0) {
      if (t.flags & 128) return t;
    } else if (t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === e) break;
    for (; t.sibling === null;) {
      if (t.return === null || t.return === e) return null;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
  return null;
}
var Ma = [];
function ql() {
  for (var e = 0; e < Ma.length; e++) Ma[e]._workInProgressVersionPrimary = null;
  Ma.length = 0;
}
var Zi = Nt.ReactCurrentDispatcher,
  Pa = Nt.ReactCurrentBatchConfig,
  yn = 0,
  q = null,
  ae = null,
  ce = null,
  js = !1,
  Ar = !1,
  Qr = 0,
  Sx = 0;
function pe() {
  throw Error(T(321));
}
function Jl(e, t) {
  if (t === null) return !1;
  for (var n = 0; n < t.length && n < e.length; n++) if (!rt(e[n], t[n])) return !1;
  return !0;
}
function Ql(e, t, n, r, i, a) {
  if (
    ((yn = a),
    (q = t),
    (t.memoizedState = null),
    (t.updateQueue = null),
    (t.lanes = 0),
    (Zi.current = e === null || e.memoizedState === null ? Px : Ex),
    (e = n(r, i)),
    Ar)
  ) {
    a = 0;
    do {
      if (((Ar = !1), (Qr = 0), 25 <= a)) throw Error(T(301));
      ((a += 1), (ce = ae = null), (t.updateQueue = null), (Zi.current = Dx), (e = n(r, i)));
    } while (Ar);
  }
  if (
    ((Zi.current = Ns),
    (t = ae !== null && ae.next !== null),
    (yn = 0),
    (ce = ae = q = null),
    (js = !1),
    t)
  )
    throw Error(T(300));
  return e;
}
function ec() {
  var e = Qr !== 0;
  return ((Qr = 0), e);
}
function st() {
  var e = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
  return (ce === null ? (q.memoizedState = ce = e) : (ce = ce.next = e), ce);
}
function Xe() {
  if (ae === null) {
    var e = q.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = ae.next;
  var t = ce === null ? q.memoizedState : ce.next;
  if (t !== null) ((ce = t), (ae = e));
  else {
    if (e === null) throw Error(T(310));
    ((ae = e),
      (e = {
        memoizedState: ae.memoizedState,
        baseState: ae.baseState,
        baseQueue: ae.baseQueue,
        queue: ae.queue,
        next: null,
      }),
      ce === null ? (q.memoizedState = ce = e) : (ce = ce.next = e));
  }
  return ce;
}
function ei(e, t) {
  return typeof t == "function" ? t(e) : t;
}
function Ea(e) {
  var t = Xe(),
    n = t.queue;
  if (n === null) throw Error(T(311));
  n.lastRenderedReducer = e;
  var r = ae,
    i = r.baseQueue,
    a = n.pending;
  if (a !== null) {
    if (i !== null) {
      var o = i.next;
      ((i.next = a.next), (a.next = o));
    }
    ((r.baseQueue = i = a), (n.pending = null));
  }
  if (i !== null) {
    ((a = i.next), (r = r.baseState));
    var l = (o = null),
      c = null,
      u = a;
    do {
      var d = u.lane;
      if ((yn & d) === d)
        (c !== null &&
          (c = c.next =
            {
              lane: 0,
              action: u.action,
              hasEagerState: u.hasEagerState,
              eagerState: u.eagerState,
              next: null,
            }),
          (r = u.hasEagerState ? u.eagerState : e(r, u.action)));
      else {
        var h = {
          lane: d,
          action: u.action,
          hasEagerState: u.hasEagerState,
          eagerState: u.eagerState,
          next: null,
        };
        (c === null ? ((l = c = h), (o = r)) : (c = c.next = h), (q.lanes |= d), (vn |= d));
      }
      u = u.next;
    } while (u !== null && u !== a);
    (c === null ? (o = r) : (c.next = l),
      rt(r, t.memoizedState) || (Te = !0),
      (t.memoizedState = r),
      (t.baseState = o),
      (t.baseQueue = c),
      (n.lastRenderedState = r));
  }
  if (((e = n.interleaved), e !== null)) {
    i = e;
    do ((a = i.lane), (q.lanes |= a), (vn |= a), (i = i.next));
    while (i !== e);
  } else i === null && (n.lanes = 0);
  return [t.memoizedState, n.dispatch];
}
function Da(e) {
  var t = Xe(),
    n = t.queue;
  if (n === null) throw Error(T(311));
  n.lastRenderedReducer = e;
  var r = n.dispatch,
    i = n.pending,
    a = t.memoizedState;
  if (i !== null) {
    n.pending = null;
    var o = (i = i.next);
    do ((a = e(a, o.action)), (o = o.next));
    while (o !== i);
    (rt(a, t.memoizedState) || (Te = !0),
      (t.memoizedState = a),
      t.baseQueue === null && (t.baseState = a),
      (n.lastRenderedState = a));
  }
  return [a, r];
}
function Xh() {}
function Yh(e, t) {
  var n = q,
    r = Xe(),
    i = t(),
    a = !rt(r.memoizedState, i);
  if (
    (a && ((r.memoizedState = i), (Te = !0)),
    (r = r.queue),
    tc(qh.bind(null, n, r, e), [e]),
    r.getSnapshot !== t || a || (ce !== null && ce.memoizedState.tag & 1))
  ) {
    if (((n.flags |= 2048), ti(9, Kh.bind(null, n, r, i, t), void 0, null), ue === null))
      throw Error(T(349));
    yn & 30 || Zh(n, t, i);
  }
  return i;
}
function Zh(e, t, n) {
  ((e.flags |= 16384),
    (e = { getSnapshot: t, value: n }),
    (t = q.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }), (q.updateQueue = t), (t.stores = [e]))
      : ((n = t.stores), n === null ? (t.stores = [e]) : n.push(e)));
}
function Kh(e, t, n, r) {
  ((t.value = n), (t.getSnapshot = r), Jh(t) && Qh(e));
}
function qh(e, t, n) {
  return n(function () {
    Jh(t) && Qh(e);
  });
}
function Jh(e) {
  var t = e.getSnapshot;
  e = e.value;
  try {
    var n = t();
    return !rt(e, n);
  } catch {
    return !0;
  }
}
function Qh(e) {
  var t = wt(e, 1);
  t !== null && nt(t, e, 1, -1);
}
function Lu(e) {
  var t = st();
  return (
    typeof e == "function" && (e = e()),
    (t.memoizedState = t.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ei,
      lastRenderedState: e,
    }),
    (t.queue = e),
    (e = e.dispatch = Mx.bind(null, q, e)),
    [t.memoizedState, e]
  );
}
function ti(e, t, n, r) {
  return (
    (e = { tag: e, create: t, destroy: n, deps: r, next: null }),
    (t = q.updateQueue),
    t === null
      ? ((t = { lastEffect: null, stores: null }), (q.updateQueue = t), (t.lastEffect = e.next = e))
      : ((n = t.lastEffect),
        n === null
          ? (t.lastEffect = e.next = e)
          : ((r = n.next), (n.next = e), (e.next = r), (t.lastEffect = e))),
    e
  );
}
function em() {
  return Xe().memoizedState;
}
function Ki(e, t, n, r) {
  var i = st();
  ((q.flags |= e), (i.memoizedState = ti(1 | t, n, void 0, r === void 0 ? null : r)));
}
function Ys(e, t, n, r) {
  var i = Xe();
  r = r === void 0 ? null : r;
  var a = void 0;
  if (ae !== null) {
    var o = ae.memoizedState;
    if (((a = o.destroy), r !== null && Jl(r, o.deps))) {
      i.memoizedState = ti(t, n, a, r);
      return;
    }
  }
  ((q.flags |= e), (i.memoizedState = ti(1 | t, n, a, r)));
}
function _u(e, t) {
  return Ki(8390656, 8, e, t);
}
function tc(e, t) {
  return Ys(2048, 8, e, t);
}
function tm(e, t) {
  return Ys(4, 2, e, t);
}
function nm(e, t) {
  return Ys(4, 4, e, t);
}
function rm(e, t) {
  if (typeof t == "function")
    return (
      (e = e()),
      t(e),
      function () {
        t(null);
      }
    );
  if (t != null)
    return (
      (e = e()),
      (t.current = e),
      function () {
        t.current = null;
      }
    );
}
function im(e, t, n) {
  return ((n = n != null ? n.concat([e]) : null), Ys(4, 4, rm.bind(null, t, e), n));
}
function nc() {}
function sm(e, t) {
  var n = Xe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Jl(t, r[1]) ? r[0] : ((n.memoizedState = [e, t]), e);
}
function am(e, t) {
  var n = Xe();
  t = t === void 0 ? null : t;
  var r = n.memoizedState;
  return r !== null && t !== null && Jl(t, r[1])
    ? r[0]
    : ((e = e()), (n.memoizedState = [e, t]), e);
}
function om(e, t, n) {
  return yn & 21
    ? (rt(n, t) || ((n = fh()), (q.lanes |= n), (vn |= n), (e.baseState = !0)), t)
    : (e.baseState && ((e.baseState = !1), (Te = !0)), (e.memoizedState = n));
}
function Cx(e, t) {
  var n = H;
  ((H = n !== 0 && 4 > n ? n : 4), e(!0));
  var r = Pa.transition;
  Pa.transition = {};
  try {
    (e(!1), t());
  } finally {
    ((H = n), (Pa.transition = r));
  }
}
function lm() {
  return Xe().memoizedState;
}
function Tx(e, t, n) {
  var r = Ft(e);
  if (((n = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null }), cm(e)))
    um(t, n);
  else if (((n = $h(e, t, n, r)), n !== null)) {
    var i = Ne();
    (nt(n, e, r, i), dm(n, t, r));
  }
}
function Mx(e, t, n) {
  var r = Ft(e),
    i = { lane: r, action: n, hasEagerState: !1, eagerState: null, next: null };
  if (cm(e)) um(t, i);
  else {
    var a = e.alternate;
    if (e.lanes === 0 && (a === null || a.lanes === 0) && ((a = t.lastRenderedReducer), a !== null))
      try {
        var o = t.lastRenderedState,
          l = a(o, n);
        if (((i.hasEagerState = !0), (i.eagerState = l), rt(l, o))) {
          var c = t.interleaved;
          (c === null ? ((i.next = i), Xl(t)) : ((i.next = c.next), (c.next = i)),
            (t.interleaved = i));
          return;
        }
      } catch {
      } finally {
      }
    ((n = $h(e, t, i, r)), n !== null && ((i = Ne()), nt(n, e, r, i), dm(n, t, r)));
  }
}
function cm(e) {
  var t = e.alternate;
  return e === q || (t !== null && t === q);
}
function um(e, t) {
  Ar = js = !0;
  var n = e.pending;
  (n === null ? (t.next = t) : ((t.next = n.next), (n.next = t)), (e.pending = t));
}
function dm(e, t, n) {
  if (n & 4194240) {
    var r = t.lanes;
    ((r &= e.pendingLanes), (n |= r), (t.lanes = n), Il(e, n));
  }
}
var Ns = {
    readContext: Ge,
    useCallback: pe,
    useContext: pe,
    useEffect: pe,
    useImperativeHandle: pe,
    useInsertionEffect: pe,
    useLayoutEffect: pe,
    useMemo: pe,
    useReducer: pe,
    useRef: pe,
    useState: pe,
    useDebugValue: pe,
    useDeferredValue: pe,
    useTransition: pe,
    useMutableSource: pe,
    useSyncExternalStore: pe,
    useId: pe,
    unstable_isNewReconciler: !1,
  },
  Px = {
    readContext: Ge,
    useCallback: function (e, t) {
      return ((st().memoizedState = [e, t === void 0 ? null : t]), e);
    },
    useContext: Ge,
    useEffect: _u,
    useImperativeHandle: function (e, t, n) {
      return ((n = n != null ? n.concat([e]) : null), Ki(4194308, 4, rm.bind(null, t, e), n));
    },
    useLayoutEffect: function (e, t) {
      return Ki(4194308, 4, e, t);
    },
    useInsertionEffect: function (e, t) {
      return Ki(4, 2, e, t);
    },
    useMemo: function (e, t) {
      var n = st();
      return ((t = t === void 0 ? null : t), (e = e()), (n.memoizedState = [e, t]), e);
    },
    useReducer: function (e, t, n) {
      var r = st();
      return (
        (t = n !== void 0 ? n(t) : t),
        (r.memoizedState = r.baseState = t),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: t,
        }),
        (r.queue = e),
        (e = e.dispatch = Tx.bind(null, q, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var t = st();
      return ((e = { current: e }), (t.memoizedState = e));
    },
    useState: Lu,
    useDebugValue: nc,
    useDeferredValue: function (e) {
      return (st().memoizedState = e);
    },
    useTransition: function () {
      var e = Lu(!1),
        t = e[0];
      return ((e = Cx.bind(null, e[1])), (st().memoizedState = e), [t, e]);
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, t, n) {
      var r = q,
        i = st();
      if (X) {
        if (n === void 0) throw Error(T(407));
        n = n();
      } else {
        if (((n = t()), ue === null)) throw Error(T(349));
        yn & 30 || Zh(r, t, n);
      }
      i.memoizedState = n;
      var a = { value: n, getSnapshot: t };
      return (
        (i.queue = a),
        _u(qh.bind(null, r, a, e), [e]),
        (r.flags |= 2048),
        ti(9, Kh.bind(null, r, a, n, t), void 0, null),
        n
      );
    },
    useId: function () {
      var e = st(),
        t = ue.identifierPrefix;
      if (X) {
        var n = pt,
          r = mt;
        ((n = (r & ~(1 << (32 - tt(r) - 1))).toString(32) + n),
          (t = ":" + t + "R" + n),
          (n = Qr++),
          0 < n && (t += "H" + n.toString(32)),
          (t += ":"));
      } else ((n = Sx++), (t = ":" + t + "r" + n.toString(32) + ":"));
      return (e.memoizedState = t);
    },
    unstable_isNewReconciler: !1,
  },
  Ex = {
    readContext: Ge,
    useCallback: sm,
    useContext: Ge,
    useEffect: tc,
    useImperativeHandle: im,
    useInsertionEffect: tm,
    useLayoutEffect: nm,
    useMemo: am,
    useReducer: Ea,
    useRef: em,
    useState: function () {
      return Ea(ei);
    },
    useDebugValue: nc,
    useDeferredValue: function (e) {
      var t = Xe();
      return om(t, ae.memoizedState, e);
    },
    useTransition: function () {
      var e = Ea(ei)[0],
        t = Xe().memoizedState;
      return [e, t];
    },
    useMutableSource: Xh,
    useSyncExternalStore: Yh,
    useId: lm,
    unstable_isNewReconciler: !1,
  },
  Dx = {
    readContext: Ge,
    useCallback: sm,
    useContext: Ge,
    useEffect: tc,
    useImperativeHandle: im,
    useInsertionEffect: tm,
    useLayoutEffect: nm,
    useMemo: am,
    useReducer: Da,
    useRef: em,
    useState: function () {
      return Da(ei);
    },
    useDebugValue: nc,
    useDeferredValue: function (e) {
      var t = Xe();
      return ae === null ? (t.memoizedState = e) : om(t, ae.memoizedState, e);
    },
    useTransition: function () {
      var e = Da(ei)[0],
        t = Xe().memoizedState;
      return [e, t];
    },
    useMutableSource: Xh,
    useSyncExternalStore: Yh,
    useId: lm,
    unstable_isNewReconciler: !1,
  };
function Je(e, t) {
  if (e && e.defaultProps) {
    ((t = J({}, t)), (e = e.defaultProps));
    for (var n in e) t[n] === void 0 && (t[n] = e[n]);
    return t;
  }
  return t;
}
function Eo(e, t, n, r) {
  ((t = e.memoizedState),
    (n = n(r, t)),
    (n = n == null ? t : J({}, t, n)),
    (e.memoizedState = n),
    e.lanes === 0 && (e.updateQueue.baseState = n));
}
var Zs = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? Cn(e) === e : !1;
  },
  enqueueSetState: function (e, t, n) {
    e = e._reactInternals;
    var r = Ne(),
      i = Ft(e),
      a = gt(r, i);
    ((a.payload = t),
      n != null && (a.callback = n),
      (t = _t(e, a, i)),
      t !== null && (nt(t, e, i, r), Yi(t, e, i)));
  },
  enqueueReplaceState: function (e, t, n) {
    e = e._reactInternals;
    var r = Ne(),
      i = Ft(e),
      a = gt(r, i);
    ((a.tag = 1),
      (a.payload = t),
      n != null && (a.callback = n),
      (t = _t(e, a, i)),
      t !== null && (nt(t, e, i, r), Yi(t, e, i)));
  },
  enqueueForceUpdate: function (e, t) {
    e = e._reactInternals;
    var n = Ne(),
      r = Ft(e),
      i = gt(n, r);
    ((i.tag = 2),
      t != null && (i.callback = t),
      (t = _t(e, i, r)),
      t !== null && (nt(t, e, r, n), Yi(t, e, r)));
  },
};
function zu(e, t, n, r, i, a, o) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, a, o)
      : t.prototype && t.prototype.isPureReactComponent
        ? !Xr(n, r) || !Xr(i, a)
        : !0
  );
}
function fm(e, t, n) {
  var r = !1,
    i = Ut,
    a = t.contextType;
  return (
    typeof a == "object" && a !== null
      ? (a = Ge(a))
      : ((i = Pe(t) ? gn : ve.current),
        (r = t.contextTypes),
        (a = (r = r != null) ? Jn(e, i) : Ut)),
    (t = new t(n, a)),
    (e.memoizedState = t.state !== null && t.state !== void 0 ? t.state : null),
    (t.updater = Zs),
    (e.stateNode = t),
    (t._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = i),
      (e.__reactInternalMemoizedMaskedChildContext = a)),
    t
  );
}
function Fu(e, t, n, r) {
  ((e = t.state),
    typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, r),
    typeof t.UNSAFE_componentWillReceiveProps == "function" &&
      t.UNSAFE_componentWillReceiveProps(n, r),
    t.state !== e && Zs.enqueueReplaceState(t, t.state, null));
}
function Do(e, t, n, r) {
  var i = e.stateNode;
  ((i.props = n), (i.state = e.memoizedState), (i.refs = {}), Yl(e));
  var a = t.contextType;
  (typeof a == "object" && a !== null
    ? (i.context = Ge(a))
    : ((a = Pe(t) ? gn : ve.current), (i.context = Jn(e, a))),
    (i.state = e.memoizedState),
    (a = t.getDerivedStateFromProps),
    typeof a == "function" && (Eo(e, t, a, n), (i.state = e.memoizedState)),
    typeof t.getDerivedStateFromProps == "function" ||
      typeof i.getSnapshotBeforeUpdate == "function" ||
      (typeof i.UNSAFE_componentWillMount != "function" &&
        typeof i.componentWillMount != "function") ||
      ((t = i.state),
      typeof i.componentWillMount == "function" && i.componentWillMount(),
      typeof i.UNSAFE_componentWillMount == "function" && i.UNSAFE_componentWillMount(),
      t !== i.state && Zs.enqueueReplaceState(i, i.state, null),
      ws(e, n, i, r),
      (i.state = e.memoizedState)),
    typeof i.componentDidMount == "function" && (e.flags |= 4194308));
}
function nr(e, t) {
  try {
    var n = "",
      r = t;
    do ((n += sg(r)), (r = r.return));
    while (r);
    var i = n;
  } catch (a) {
    i =
      `
Error generating stack: ` +
      a.message +
      `
` +
      a.stack;
  }
  return { value: e, source: t, stack: i, digest: null };
}
function Aa(e, t, n) {
  return { value: e, source: null, stack: n ?? null, digest: t ?? null };
}
function Ao(e, t) {
  try {
    console.error(t.value);
  } catch (n) {
    setTimeout(function () {
      throw n;
    });
  }
}
var Ax = typeof WeakMap == "function" ? WeakMap : Map;
function hm(e, t, n) {
  ((n = gt(-1, n)), (n.tag = 3), (n.payload = { element: null }));
  var r = t.value;
  return (
    (n.callback = function () {
      (Ss || ((Ss = !0), (Oo = r)), Ao(e, t));
    }),
    n
  );
}
function mm(e, t, n) {
  ((n = gt(-1, n)), (n.tag = 3));
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var i = t.value;
    ((n.payload = function () {
      return r(i);
    }),
      (n.callback = function () {
        Ao(e, t);
      }));
  }
  var a = e.stateNode;
  return (
    a !== null &&
      typeof a.componentDidCatch == "function" &&
      (n.callback = function () {
        (Ao(e, t), typeof r != "function" && (zt === null ? (zt = new Set([this])) : zt.add(this)));
        var o = t.stack;
        this.componentDidCatch(t.value, { componentStack: o !== null ? o : "" });
      }),
    n
  );
}
function Hu(e, t, n) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Ax();
    var i = new Set();
    r.set(t, i);
  } else ((i = r.get(t)), i === void 0 && ((i = new Set()), r.set(t, i)));
  i.has(n) || (i.add(n), (e = Gx.bind(null, e, t, n)), t.then(e, e));
}
function Bu(e) {
  do {
    var t;
    if (
      ((t = e.tag === 13) && ((t = e.memoizedState), (t = t !== null ? t.dehydrated !== null : !0)),
      t)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function Ou(e, t, n, r, i) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = i), e)
    : (e === t
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (n.flags |= 131072),
          (n.flags &= -52805),
          n.tag === 1 &&
            (n.alternate === null ? (n.tag = 17) : ((t = gt(-1, 1)), (t.tag = 2), _t(n, t, 1))),
          (n.lanes |= 1)),
      e);
}
var Ix = Nt.ReactCurrentOwner,
  Te = !1;
function we(e, t, n, r) {
  t.child = e === null ? Uh(t, null, n, r) : er(t, e.child, n, r);
}
function Uu(e, t, n, r, i) {
  n = n.render;
  var a = t.ref;
  return (
    Yn(t, i),
    (r = Ql(e, t, n, r, a, i)),
    (n = ec()),
    e !== null && !Te
      ? ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~i), bt(e, t, i))
      : (X && n && Bl(t), (t.flags |= 1), we(e, t, r, i), t.child)
  );
}
function $u(e, t, n, r, i) {
  if (e === null) {
    var a = n.type;
    return typeof a == "function" &&
      !uc(a) &&
      a.defaultProps === void 0 &&
      n.compare === null &&
      n.defaultProps === void 0
      ? ((t.tag = 15), (t.type = a), pm(e, t, a, r, i))
      : ((e = es(n.type, null, r, t, t.mode, i)), (e.ref = t.ref), (e.return = t), (t.child = e));
  }
  if (((a = e.child), !(e.lanes & i))) {
    var o = a.memoizedProps;
    if (((n = n.compare), (n = n !== null ? n : Xr), n(o, r) && e.ref === t.ref))
      return bt(e, t, i);
  }
  return ((t.flags |= 1), (e = Ht(a, r)), (e.ref = t.ref), (e.return = t), (t.child = e));
}
function pm(e, t, n, r, i) {
  if (e !== null) {
    var a = e.memoizedProps;
    if (Xr(a, r) && e.ref === t.ref)
      if (((Te = !1), (t.pendingProps = r = a), (e.lanes & i) !== 0)) e.flags & 131072 && (Te = !0);
      else return ((t.lanes = e.lanes), bt(e, t, i));
  }
  return Io(e, t, n, r, i);
}
function gm(e, t, n) {
  var r = t.pendingProps,
    i = r.children,
    a = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(t.mode & 1))
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        B(Fn, Ae),
        (Ae |= n));
    else {
      if (!(n & 1073741824))
        return (
          (e = a !== null ? a.baseLanes | n : n),
          (t.lanes = t.childLanes = 1073741824),
          (t.memoizedState = { baseLanes: e, cachePool: null, transitions: null }),
          (t.updateQueue = null),
          B(Fn, Ae),
          (Ae |= e),
          null
        );
      ((t.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = a !== null ? a.baseLanes : n),
        B(Fn, Ae),
        (Ae |= r));
    }
  else
    (a !== null ? ((r = a.baseLanes | n), (t.memoizedState = null)) : (r = n),
      B(Fn, Ae),
      (Ae |= r));
  return (we(e, t, i, n), t.child);
}
function xm(e, t) {
  var n = t.ref;
  ((e === null && n !== null) || (e !== null && e.ref !== n)) &&
    ((t.flags |= 512), (t.flags |= 2097152));
}
function Io(e, t, n, r, i) {
  var a = Pe(n) ? gn : ve.current;
  return (
    (a = Jn(t, a)),
    Yn(t, i),
    (n = Ql(e, t, n, r, a, i)),
    (r = ec()),
    e !== null && !Te
      ? ((t.updateQueue = e.updateQueue), (t.flags &= -2053), (e.lanes &= ~i), bt(e, t, i))
      : (X && r && Bl(t), (t.flags |= 1), we(e, t, n, i), t.child)
  );
}
function Wu(e, t, n, r, i) {
  if (Pe(n)) {
    var a = !0;
    ps(t);
  } else a = !1;
  if ((Yn(t, i), t.stateNode === null)) (qi(e, t), fm(t, n, r), Do(t, n, r, i), (r = !0));
  else if (e === null) {
    var o = t.stateNode,
      l = t.memoizedProps;
    o.props = l;
    var c = o.context,
      u = n.contextType;
    typeof u == "object" && u !== null
      ? (u = Ge(u))
      : ((u = Pe(n) ? gn : ve.current), (u = Jn(t, u)));
    var d = n.getDerivedStateFromProps,
      h = typeof d == "function" || typeof o.getSnapshotBeforeUpdate == "function";
    (h ||
      (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
        typeof o.componentWillReceiveProps != "function") ||
      ((l !== r || c !== u) && Fu(t, o, r, u)),
      (Tt = !1));
    var f = t.memoizedState;
    ((o.state = f),
      ws(t, r, o, i),
      (c = t.memoizedState),
      l !== r || f !== c || Me.current || Tt
        ? (typeof d == "function" && (Eo(t, n, d, r), (c = t.memoizedState)),
          (l = Tt || zu(t, n, l, r, f, c, u))
            ? (h ||
                (typeof o.UNSAFE_componentWillMount != "function" &&
                  typeof o.componentWillMount != "function") ||
                (typeof o.componentWillMount == "function" && o.componentWillMount(),
                typeof o.UNSAFE_componentWillMount == "function" && o.UNSAFE_componentWillMount()),
              typeof o.componentDidMount == "function" && (t.flags |= 4194308))
            : (typeof o.componentDidMount == "function" && (t.flags |= 4194308),
              (t.memoizedProps = r),
              (t.memoizedState = c)),
          (o.props = r),
          (o.state = c),
          (o.context = u),
          (r = l))
        : (typeof o.componentDidMount == "function" && (t.flags |= 4194308), (r = !1)));
  } else {
    ((o = t.stateNode),
      Wh(e, t),
      (l = t.memoizedProps),
      (u = t.type === t.elementType ? l : Je(t.type, l)),
      (o.props = u),
      (h = t.pendingProps),
      (f = o.context),
      (c = n.contextType),
      typeof c == "object" && c !== null
        ? (c = Ge(c))
        : ((c = Pe(n) ? gn : ve.current), (c = Jn(t, c))));
    var x = n.getDerivedStateFromProps;
    ((d = typeof x == "function" || typeof o.getSnapshotBeforeUpdate == "function") ||
      (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
        typeof o.componentWillReceiveProps != "function") ||
      ((l !== h || f !== c) && Fu(t, o, r, c)),
      (Tt = !1),
      (f = t.memoizedState),
      (o.state = f),
      ws(t, r, o, i));
    var y = t.memoizedState;
    l !== h || f !== y || Me.current || Tt
      ? (typeof x == "function" && (Eo(t, n, x, r), (y = t.memoizedState)),
        (u = Tt || zu(t, n, u, r, f, y, c) || !1)
          ? (d ||
              (typeof o.UNSAFE_componentWillUpdate != "function" &&
                typeof o.componentWillUpdate != "function") ||
              (typeof o.componentWillUpdate == "function" && o.componentWillUpdate(r, y, c),
              typeof o.UNSAFE_componentWillUpdate == "function" &&
                o.UNSAFE_componentWillUpdate(r, y, c)),
            typeof o.componentDidUpdate == "function" && (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024))
          : (typeof o.componentDidUpdate != "function" ||
              (l === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 4),
            typeof o.getSnapshotBeforeUpdate != "function" ||
              (l === e.memoizedProps && f === e.memoizedState) ||
              (t.flags |= 1024),
            (t.memoizedProps = r),
            (t.memoizedState = y)),
        (o.props = r),
        (o.state = y),
        (o.context = c),
        (r = u))
      : (typeof o.componentDidUpdate != "function" ||
          (l === e.memoizedProps && f === e.memoizedState) ||
          (t.flags |= 4),
        typeof o.getSnapshotBeforeUpdate != "function" ||
          (l === e.memoizedProps && f === e.memoizedState) ||
          (t.flags |= 1024),
        (r = !1));
  }
  return Ro(e, t, n, r, a, i);
}
function Ro(e, t, n, r, i, a) {
  xm(e, t);
  var o = (t.flags & 128) !== 0;
  if (!r && !o) return (i && Eu(t, n, !1), bt(e, t, a));
  ((r = t.stateNode), (Ix.current = t));
  var l = o && typeof n.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (t.flags |= 1),
    e !== null && o
      ? ((t.child = er(t, e.child, null, a)), (t.child = er(t, null, l, a)))
      : we(e, t, l, a),
    (t.memoizedState = r.state),
    i && Eu(t, n, !0),
    t.child
  );
}
function ym(e) {
  var t = e.stateNode;
  (t.pendingContext
    ? Pu(e, t.pendingContext, t.pendingContext !== t.context)
    : t.context && Pu(e, t.context, !1),
    Zl(e, t.containerInfo));
}
function Gu(e, t, n, r, i) {
  return (Qn(), Ul(i), (t.flags |= 256), we(e, t, n, r), t.child);
}
var Vo = { dehydrated: null, treeContext: null, retryLane: 0 };
function Lo(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function vm(e, t, n) {
  var r = t.pendingProps,
    i = Z.current,
    a = !1,
    o = (t.flags & 128) !== 0,
    l;
  if (
    ((l = o) || (l = e !== null && e.memoizedState === null ? !1 : (i & 2) !== 0),
    l ? ((a = !0), (t.flags &= -129)) : (e === null || e.memoizedState !== null) && (i |= 1),
    B(Z, i & 1),
    e === null)
  )
    return (
      Mo(t),
      (e = t.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (t.mode & 1 ? (e.data === "$!" ? (t.lanes = 8) : (t.lanes = 1073741824)) : (t.lanes = 1),
          null)
        : ((o = r.children),
          (e = r.fallback),
          a
            ? ((r = t.mode),
              (a = t.child),
              (o = { mode: "hidden", children: o }),
              !(r & 1) && a !== null
                ? ((a.childLanes = 0), (a.pendingProps = o))
                : (a = Js(o, r, 0, null)),
              (e = mn(e, r, n, null)),
              (a.return = t),
              (e.return = t),
              (a.sibling = e),
              (t.child = a),
              (t.child.memoizedState = Lo(n)),
              (t.memoizedState = Vo),
              e)
            : rc(t, o))
    );
  if (((i = e.memoizedState), i !== null && ((l = i.dehydrated), l !== null)))
    return Rx(e, t, o, r, l, i, n);
  if (a) {
    ((a = r.fallback), (o = t.mode), (i = e.child), (l = i.sibling));
    var c = { mode: "hidden", children: r.children };
    return (
      !(o & 1) && t.child !== i
        ? ((r = t.child), (r.childLanes = 0), (r.pendingProps = c), (t.deletions = null))
        : ((r = Ht(i, c)), (r.subtreeFlags = i.subtreeFlags & 14680064)),
      l !== null ? (a = Ht(l, a)) : ((a = mn(a, o, n, null)), (a.flags |= 2)),
      (a.return = t),
      (r.return = t),
      (r.sibling = a),
      (t.child = r),
      (r = a),
      (a = t.child),
      (o = e.child.memoizedState),
      (o =
        o === null
          ? Lo(n)
          : { baseLanes: o.baseLanes | n, cachePool: null, transitions: o.transitions }),
      (a.memoizedState = o),
      (a.childLanes = e.childLanes & ~n),
      (t.memoizedState = Vo),
      r
    );
  }
  return (
    (a = e.child),
    (e = a.sibling),
    (r = Ht(a, { mode: "visible", children: r.children })),
    !(t.mode & 1) && (r.lanes = n),
    (r.return = t),
    (r.sibling = null),
    e !== null &&
      ((n = t.deletions), n === null ? ((t.deletions = [e]), (t.flags |= 16)) : n.push(e)),
    (t.child = r),
    (t.memoizedState = null),
    r
  );
}
function rc(e, t) {
  return (
    (t = Js({ mode: "visible", children: t }, e.mode, 0, null)),
    (t.return = e),
    (e.child = t)
  );
}
function Vi(e, t, n, r) {
  return (
    r !== null && Ul(r),
    er(t, e.child, null, n),
    (e = rc(t, t.pendingProps.children)),
    (e.flags |= 2),
    (t.memoizedState = null),
    e
  );
}
function Rx(e, t, n, r, i, a, o) {
  if (n)
    return t.flags & 256
      ? ((t.flags &= -257), (r = Aa(Error(T(422)))), Vi(e, t, o, r))
      : t.memoizedState !== null
        ? ((t.child = e.child), (t.flags |= 128), null)
        : ((a = r.fallback),
          (i = t.mode),
          (r = Js({ mode: "visible", children: r.children }, i, 0, null)),
          (a = mn(a, i, o, null)),
          (a.flags |= 2),
          (r.return = t),
          (a.return = t),
          (r.sibling = a),
          (t.child = r),
          t.mode & 1 && er(t, e.child, null, o),
          (t.child.memoizedState = Lo(o)),
          (t.memoizedState = Vo),
          a);
  if (!(t.mode & 1)) return Vi(e, t, o, null);
  if (i.data === "$!") {
    if (((r = i.nextSibling && i.nextSibling.dataset), r)) var l = r.dgst;
    return ((r = l), (a = Error(T(419))), (r = Aa(a, r, void 0)), Vi(e, t, o, r));
  }
  if (((l = (o & e.childLanes) !== 0), Te || l)) {
    if (((r = ue), r !== null)) {
      switch (o & -o) {
        case 4:
          i = 2;
          break;
        case 16:
          i = 8;
          break;
        case 64:
        case 128:
        case 256:
        case 512:
        case 1024:
        case 2048:
        case 4096:
        case 8192:
        case 16384:
        case 32768:
        case 65536:
        case 131072:
        case 262144:
        case 524288:
        case 1048576:
        case 2097152:
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          i = 32;
          break;
        case 536870912:
          i = 268435456;
          break;
        default:
          i = 0;
      }
      ((i = i & (r.suspendedLanes | o) ? 0 : i),
        i !== 0 && i !== a.retryLane && ((a.retryLane = i), wt(e, i), nt(r, e, i, -1)));
    }
    return (cc(), (r = Aa(Error(T(421)))), Vi(e, t, o, r));
  }
  return i.data === "$?"
    ? ((t.flags |= 128), (t.child = e.child), (t = Xx.bind(null, e)), (i._reactRetry = t), null)
    : ((e = a.treeContext),
      (Ie = Lt(i.nextSibling)),
      (Re = t),
      (X = !0),
      (et = null),
      e !== null &&
        ((He[Be++] = mt),
        (He[Be++] = pt),
        (He[Be++] = xn),
        (mt = e.id),
        (pt = e.overflow),
        (xn = t)),
      (t = rc(t, r.children)),
      (t.flags |= 4096),
      t);
}
function Xu(e, t, n) {
  e.lanes |= t;
  var r = e.alternate;
  (r !== null && (r.lanes |= t), Po(e.return, t, n));
}
function Ia(e, t, n, r, i) {
  var a = e.memoizedState;
  a === null
    ? (e.memoizedState = {
        isBackwards: t,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: n,
        tailMode: i,
      })
    : ((a.isBackwards = t),
      (a.rendering = null),
      (a.renderingStartTime = 0),
      (a.last = r),
      (a.tail = n),
      (a.tailMode = i));
}
function wm(e, t, n) {
  var r = t.pendingProps,
    i = r.revealOrder,
    a = r.tail;
  if ((we(e, t, r.children, n), (r = Z.current), r & 2)) ((r = (r & 1) | 2), (t.flags |= 128));
  else {
    if (e !== null && e.flags & 128)
      e: for (e = t.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && Xu(e, n, t);
        else if (e.tag === 19) Xu(e, n, t);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === t) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    r &= 1;
  }
  if ((B(Z, r), !(t.mode & 1))) t.memoizedState = null;
  else
    switch (i) {
      case "forwards":
        for (n = t.child, i = null; n !== null;)
          ((e = n.alternate), e !== null && bs(e) === null && (i = n), (n = n.sibling));
        ((n = i),
          n === null ? ((i = t.child), (t.child = null)) : ((i = n.sibling), (n.sibling = null)),
          Ia(t, !1, i, n, a));
        break;
      case "backwards":
        for (n = null, i = t.child, t.child = null; i !== null;) {
          if (((e = i.alternate), e !== null && bs(e) === null)) {
            t.child = i;
            break;
          }
          ((e = i.sibling), (i.sibling = n), (n = i), (i = e));
        }
        Ia(t, !0, n, null, a);
        break;
      case "together":
        Ia(t, !1, null, null, void 0);
        break;
      default:
        t.memoizedState = null;
    }
  return t.child;
}
function qi(e, t) {
  !(t.mode & 1) && e !== null && ((e.alternate = null), (t.alternate = null), (t.flags |= 2));
}
function bt(e, t, n) {
  if ((e !== null && (t.dependencies = e.dependencies), (vn |= t.lanes), !(n & t.childLanes)))
    return null;
  if (e !== null && t.child !== e.child) throw Error(T(153));
  if (t.child !== null) {
    for (e = t.child, n = Ht(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null;)
      ((e = e.sibling), (n = n.sibling = Ht(e, e.pendingProps)), (n.return = t));
    n.sibling = null;
  }
  return t.child;
}
function Vx(e, t, n) {
  switch (t.tag) {
    case 3:
      (ym(t), Qn());
      break;
    case 5:
      Gh(t);
      break;
    case 1:
      Pe(t.type) && ps(t);
      break;
    case 4:
      Zl(t, t.stateNode.containerInfo);
      break;
    case 10:
      var r = t.type._context,
        i = t.memoizedProps.value;
      (B(ys, r._currentValue), (r._currentValue = i));
      break;
    case 13:
      if (((r = t.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (B(Z, Z.current & 1), (t.flags |= 128), null)
          : n & t.child.childLanes
            ? vm(e, t, n)
            : (B(Z, Z.current & 1), (e = bt(e, t, n)), e !== null ? e.sibling : null);
      B(Z, Z.current & 1);
      break;
    case 19:
      if (((r = (n & t.childLanes) !== 0), e.flags & 128)) {
        if (r) return wm(e, t, n);
        t.flags |= 128;
      }
      if (
        ((i = t.memoizedState),
        i !== null && ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
        B(Z, Z.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((t.lanes = 0), gm(e, t, n));
  }
  return bt(e, t, n);
}
var bm, _o, jm, Nm;
bm = function (e, t) {
  for (var n = t.child; n !== null;) {
    if (n.tag === 5 || n.tag === 6) e.appendChild(n.stateNode);
    else if (n.tag !== 4 && n.child !== null) {
      ((n.child.return = n), (n = n.child));
      continue;
    }
    if (n === t) break;
    for (; n.sibling === null;) {
      if (n.return === null || n.return === t) return;
      n = n.return;
    }
    ((n.sibling.return = n.return), (n = n.sibling));
  }
};
_o = function () {};
jm = function (e, t, n, r) {
  var i = e.memoizedProps;
  if (i !== r) {
    ((e = t.stateNode), un(lt.current));
    var a = null;
    switch (n) {
      case "input":
        ((i = io(e, i)), (r = io(e, r)), (a = []));
        break;
      case "select":
        ((i = J({}, i, { value: void 0 })), (r = J({}, r, { value: void 0 })), (a = []));
        break;
      case "textarea":
        ((i = oo(e, i)), (r = oo(e, r)), (a = []));
        break;
      default:
        typeof i.onClick != "function" && typeof r.onClick == "function" && (e.onclick = hs);
    }
    co(n, r);
    var o;
    n = null;
    for (u in i)
      if (!r.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
        if (u === "style") {
          var l = i[u];
          for (o in l) l.hasOwnProperty(o) && (n || (n = {}), (n[o] = ""));
        } else
          u !== "dangerouslySetInnerHTML" &&
            u !== "children" &&
            u !== "suppressContentEditableWarning" &&
            u !== "suppressHydrationWarning" &&
            u !== "autoFocus" &&
            (Hr.hasOwnProperty(u) ? a || (a = []) : (a = a || []).push(u, null));
    for (u in r) {
      var c = r[u];
      if (((l = i?.[u]), r.hasOwnProperty(u) && c !== l && (c != null || l != null)))
        if (u === "style")
          if (l) {
            for (o in l)
              !l.hasOwnProperty(o) || (c && c.hasOwnProperty(o)) || (n || (n = {}), (n[o] = ""));
            for (o in c) c.hasOwnProperty(o) && l[o] !== c[o] && (n || (n = {}), (n[o] = c[o]));
          } else (n || (a || (a = []), a.push(u, n)), (n = c));
        else
          u === "dangerouslySetInnerHTML"
            ? ((c = c ? c.__html : void 0),
              (l = l ? l.__html : void 0),
              c != null && l !== c && (a = a || []).push(u, c))
            : u === "children"
              ? (typeof c != "string" && typeof c != "number") || (a = a || []).push(u, "" + c)
              : u !== "suppressContentEditableWarning" &&
                u !== "suppressHydrationWarning" &&
                (Hr.hasOwnProperty(u)
                  ? (c != null && u === "onScroll" && U("scroll", e), a || l === c || (a = []))
                  : (a = a || []).push(u, c));
    }
    n && (a = a || []).push("style", n);
    var u = a;
    (t.updateQueue = u) && (t.flags |= 4);
  }
};
Nm = function (e, t, n, r) {
  n !== r && (t.flags |= 4);
};
function yr(e, t) {
  if (!X)
    switch (e.tailMode) {
      case "hidden":
        t = e.tail;
        for (var n = null; t !== null;) (t.alternate !== null && (n = t), (t = t.sibling));
        n === null ? (e.tail = null) : (n.sibling = null);
        break;
      case "collapsed":
        n = e.tail;
        for (var r = null; n !== null;) (n.alternate !== null && (r = n), (n = n.sibling));
        r === null
          ? t || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function ge(e) {
  var t = e.alternate !== null && e.alternate.child === e.child,
    n = 0,
    r = 0;
  if (t)
    for (var i = e.child; i !== null;)
      ((n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags & 14680064),
        (r |= i.flags & 14680064),
        (i.return = e),
        (i = i.sibling));
  else
    for (i = e.child; i !== null;)
      ((n |= i.lanes | i.childLanes),
        (r |= i.subtreeFlags),
        (r |= i.flags),
        (i.return = e),
        (i = i.sibling));
  return ((e.subtreeFlags |= r), (e.childLanes = n), t);
}
function Lx(e, t, n) {
  var r = t.pendingProps;
  switch ((Ol(t), t.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return (ge(t), null);
    case 1:
      return (Pe(t.type) && ms(), ge(t), null);
    case 3:
      return (
        (r = t.stateNode),
        tr(),
        $(Me),
        $(ve),
        ql(),
        r.pendingContext && ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Ii(t)
            ? (t.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(t.flags & 256)) ||
              ((t.flags |= 1024), et !== null && (Wo(et), (et = null)))),
        _o(e, t),
        ge(t),
        null
      );
    case 5:
      Kl(t);
      var i = un(Jr.current);
      if (((n = t.type), e !== null && t.stateNode != null))
        (jm(e, t, n, r, i), e.ref !== t.ref && ((t.flags |= 512), (t.flags |= 2097152)));
      else {
        if (!r) {
          if (t.stateNode === null) throw Error(T(166));
          return (ge(t), null);
        }
        if (((e = un(lt.current)), Ii(t))) {
          ((r = t.stateNode), (n = t.type));
          var a = t.memoizedProps;
          switch (((r[at] = t), (r[Kr] = a), (e = (t.mode & 1) !== 0), n)) {
            case "dialog":
              (U("cancel", r), U("close", r));
              break;
            case "iframe":
            case "object":
            case "embed":
              U("load", r);
              break;
            case "video":
            case "audio":
              for (i = 0; i < kr.length; i++) U(kr[i], r);
              break;
            case "source":
              U("error", r);
              break;
            case "img":
            case "image":
            case "link":
              (U("error", r), U("load", r));
              break;
            case "details":
              U("toggle", r);
              break;
            case "input":
              (nu(r, a), U("invalid", r));
              break;
            case "select":
              ((r._wrapperState = { wasMultiple: !!a.multiple }), U("invalid", r));
              break;
            case "textarea":
              (iu(r, a), U("invalid", r));
          }
          (co(n, a), (i = null));
          for (var o in a)
            if (a.hasOwnProperty(o)) {
              var l = a[o];
              o === "children"
                ? typeof l == "string"
                  ? r.textContent !== l &&
                    (a.suppressHydrationWarning !== !0 && Ai(r.textContent, l, e),
                    (i = ["children", l]))
                  : typeof l == "number" &&
                    r.textContent !== "" + l &&
                    (a.suppressHydrationWarning !== !0 && Ai(r.textContent, l, e),
                    (i = ["children", "" + l]))
                : Hr.hasOwnProperty(o) && l != null && o === "onScroll" && U("scroll", r);
            }
          switch (n) {
            case "input":
              (ki(r), ru(r, a, !0));
              break;
            case "textarea":
              (ki(r), su(r));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof a.onClick == "function" && (r.onclick = hs);
          }
          ((r = i), (t.updateQueue = r), r !== null && (t.flags |= 4));
        } else {
          ((o = i.nodeType === 9 ? i : i.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = qf(n)),
            e === "http://www.w3.org/1999/xhtml"
              ? n === "script"
                ? ((e = o.createElement("div")),
                  (e.innerHTML = "<script><\/script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                  ? (e = o.createElement(n, { is: r.is }))
                  : ((e = o.createElement(n)),
                    n === "select" &&
                      ((o = e), r.multiple ? (o.multiple = !0) : r.size && (o.size = r.size)))
              : (e = o.createElementNS(e, n)),
            (e[at] = t),
            (e[Kr] = r),
            bm(e, t, !1, !1),
            (t.stateNode = e));
          e: {
            switch (((o = uo(n, r)), n)) {
              case "dialog":
                (U("cancel", e), U("close", e), (i = r));
                break;
              case "iframe":
              case "object":
              case "embed":
                (U("load", e), (i = r));
                break;
              case "video":
              case "audio":
                for (i = 0; i < kr.length; i++) U(kr[i], e);
                i = r;
                break;
              case "source":
                (U("error", e), (i = r));
                break;
              case "img":
              case "image":
              case "link":
                (U("error", e), U("load", e), (i = r));
                break;
              case "details":
                (U("toggle", e), (i = r));
                break;
              case "input":
                (nu(e, r), (i = io(e, r)), U("invalid", e));
                break;
              case "option":
                i = r;
                break;
              case "select":
                ((e._wrapperState = { wasMultiple: !!r.multiple }),
                  (i = J({}, r, { value: void 0 })),
                  U("invalid", e));
                break;
              case "textarea":
                (iu(e, r), (i = oo(e, r)), U("invalid", e));
                break;
              default:
                i = r;
            }
            (co(n, i), (l = i));
            for (a in l)
              if (l.hasOwnProperty(a)) {
                var c = l[a];
                a === "style"
                  ? eh(e, c)
                  : a === "dangerouslySetInnerHTML"
                    ? ((c = c ? c.__html : void 0), c != null && Jf(e, c))
                    : a === "children"
                      ? typeof c == "string"
                        ? (n !== "textarea" || c !== "") && Br(e, c)
                        : typeof c == "number" && Br(e, "" + c)
                      : a !== "suppressContentEditableWarning" &&
                        a !== "suppressHydrationWarning" &&
                        a !== "autoFocus" &&
                        (Hr.hasOwnProperty(a)
                          ? c != null && a === "onScroll" && U("scroll", e)
                          : c != null && Tl(e, a, c, o));
              }
            switch (n) {
              case "input":
                (ki(e), ru(e, r, !1));
                break;
              case "textarea":
                (ki(e), su(e));
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Ot(r.value));
                break;
              case "select":
                ((e.multiple = !!r.multiple),
                  (a = r.value),
                  a != null
                    ? $n(e, !!r.multiple, a, !1)
                    : r.defaultValue != null && $n(e, !!r.multiple, r.defaultValue, !0));
                break;
              default:
                typeof i.onClick == "function" && (e.onclick = hs);
            }
            switch (n) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (t.flags |= 4);
        }
        t.ref !== null && ((t.flags |= 512), (t.flags |= 2097152));
      }
      return (ge(t), null);
    case 6:
      if (e && t.stateNode != null) Nm(e, t, e.memoizedProps, r);
      else {
        if (typeof r != "string" && t.stateNode === null) throw Error(T(166));
        if (((n = un(Jr.current)), un(lt.current), Ii(t))) {
          if (
            ((r = t.stateNode),
            (n = t.memoizedProps),
            (r[at] = t),
            (a = r.nodeValue !== n) && ((e = Re), e !== null))
          )
            switch (e.tag) {
              case 3:
                Ai(r.nodeValue, n, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Ai(r.nodeValue, n, (e.mode & 1) !== 0);
            }
          a && (t.flags |= 4);
        } else
          ((r = (n.nodeType === 9 ? n : n.ownerDocument).createTextNode(r)),
            (r[at] = t),
            (t.stateNode = r));
      }
      return (ge(t), null);
    case 13:
      if (
        ($(Z),
        (r = t.memoizedState),
        e === null || (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (X && Ie !== null && t.mode & 1 && !(t.flags & 128))
          (Bh(), Qn(), (t.flags |= 98560), (a = !1));
        else if (((a = Ii(t)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!a) throw Error(T(318));
            if (((a = t.memoizedState), (a = a !== null ? a.dehydrated : null), !a))
              throw Error(T(317));
            a[at] = t;
          } else (Qn(), !(t.flags & 128) && (t.memoizedState = null), (t.flags |= 4));
          (ge(t), (a = !1));
        } else (et !== null && (Wo(et), (et = null)), (a = !0));
        if (!a) return t.flags & 65536 ? t : null;
      }
      return t.flags & 128
        ? ((t.lanes = n), t)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((t.child.flags |= 8192),
            t.mode & 1 && (e === null || Z.current & 1 ? oe === 0 && (oe = 3) : cc())),
          t.updateQueue !== null && (t.flags |= 4),
          ge(t),
          null);
    case 4:
      return (tr(), _o(e, t), e === null && Yr(t.stateNode.containerInfo), ge(t), null);
    case 10:
      return (Gl(t.type._context), ge(t), null);
    case 17:
      return (Pe(t.type) && ms(), ge(t), null);
    case 19:
      if (($(Z), (a = t.memoizedState), a === null)) return (ge(t), null);
      if (((r = (t.flags & 128) !== 0), (o = a.rendering), o === null))
        if (r) yr(a, !1);
        else {
          if (oe !== 0 || (e !== null && e.flags & 128))
            for (e = t.child; e !== null;) {
              if (((o = bs(e)), o !== null)) {
                for (
                  t.flags |= 128,
                    yr(a, !1),
                    r = o.updateQueue,
                    r !== null && ((t.updateQueue = r), (t.flags |= 4)),
                    t.subtreeFlags = 0,
                    r = n,
                    n = t.child;
                  n !== null;
                )
                  ((a = n),
                    (e = r),
                    (a.flags &= 14680066),
                    (o = a.alternate),
                    o === null
                      ? ((a.childLanes = 0),
                        (a.lanes = e),
                        (a.child = null),
                        (a.subtreeFlags = 0),
                        (a.memoizedProps = null),
                        (a.memoizedState = null),
                        (a.updateQueue = null),
                        (a.dependencies = null),
                        (a.stateNode = null))
                      : ((a.childLanes = o.childLanes),
                        (a.lanes = o.lanes),
                        (a.child = o.child),
                        (a.subtreeFlags = 0),
                        (a.deletions = null),
                        (a.memoizedProps = o.memoizedProps),
                        (a.memoizedState = o.memoizedState),
                        (a.updateQueue = o.updateQueue),
                        (a.type = o.type),
                        (e = o.dependencies),
                        (a.dependencies =
                          e === null ? null : { lanes: e.lanes, firstContext: e.firstContext })),
                    (n = n.sibling));
                return (B(Z, (Z.current & 1) | 2), t.child);
              }
              e = e.sibling;
            }
          a.tail !== null &&
            ne() > rr &&
            ((t.flags |= 128), (r = !0), yr(a, !1), (t.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = bs(o)), e !== null)) {
            if (
              ((t.flags |= 128),
              (r = !0),
              (n = e.updateQueue),
              n !== null && ((t.updateQueue = n), (t.flags |= 4)),
              yr(a, !0),
              a.tail === null && a.tailMode === "hidden" && !o.alternate && !X)
            )
              return (ge(t), null);
          } else
            2 * ne() - a.renderingStartTime > rr &&
              n !== 1073741824 &&
              ((t.flags |= 128), (r = !0), yr(a, !1), (t.lanes = 4194304));
        a.isBackwards
          ? ((o.sibling = t.child), (t.child = o))
          : ((n = a.last), n !== null ? (n.sibling = o) : (t.child = o), (a.last = o));
      }
      return a.tail !== null
        ? ((t = a.tail),
          (a.rendering = t),
          (a.tail = t.sibling),
          (a.renderingStartTime = ne()),
          (t.sibling = null),
          (n = Z.current),
          B(Z, r ? (n & 1) | 2 : n & 1),
          t)
        : (ge(t), null);
    case 22:
    case 23:
      return (
        lc(),
        (r = t.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (t.flags |= 8192),
        r && t.mode & 1
          ? Ae & 1073741824 && (ge(t), t.subtreeFlags & 6 && (t.flags |= 8192))
          : ge(t),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(T(156, t.tag));
}
function _x(e, t) {
  switch ((Ol(t), t.tag)) {
    case 1:
      return (
        Pe(t.type) && ms(),
        (e = t.flags),
        e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 3:
      return (
        tr(),
        $(Me),
        $(ve),
        ql(),
        (e = t.flags),
        e & 65536 && !(e & 128) ? ((t.flags = (e & -65537) | 128), t) : null
      );
    case 5:
      return (Kl(t), null);
    case 13:
      if (($(Z), (e = t.memoizedState), e !== null && e.dehydrated !== null)) {
        if (t.alternate === null) throw Error(T(340));
        Qn();
      }
      return ((e = t.flags), e & 65536 ? ((t.flags = (e & -65537) | 128), t) : null);
    case 19:
      return ($(Z), null);
    case 4:
      return (tr(), null);
    case 10:
      return (Gl(t.type._context), null);
    case 22:
    case 23:
      return (lc(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
var Li = !1,
  xe = !1,
  zx = typeof WeakSet == "function" ? WeakSet : Set,
  E = null;
function zn(e, t) {
  var n = e.ref;
  if (n !== null)
    if (typeof n == "function")
      try {
        n(null);
      } catch (r) {
        ee(e, t, r);
      }
    else n.current = null;
}
function zo(e, t, n) {
  try {
    n();
  } catch (r) {
    ee(e, t, r);
  }
}
var Yu = !1;
function Fx(e, t) {
  if (((bo = us), (e = Mh()), Hl(e))) {
    if ("selectionStart" in e) var n = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        n = ((n = e.ownerDocument) && n.defaultView) || window;
        var r = n.getSelection && n.getSelection();
        if (r && r.rangeCount !== 0) {
          n = r.anchorNode;
          var i = r.anchorOffset,
            a = r.focusNode;
          r = r.focusOffset;
          try {
            (n.nodeType, a.nodeType);
          } catch {
            n = null;
            break e;
          }
          var o = 0,
            l = -1,
            c = -1,
            u = 0,
            d = 0,
            h = e,
            f = null;
          t: for (;;) {
            for (
              var x;
              h !== n || (i !== 0 && h.nodeType !== 3) || (l = o + i),
                h !== a || (r !== 0 && h.nodeType !== 3) || (c = o + r),
                h.nodeType === 3 && (o += h.nodeValue.length),
                (x = h.firstChild) !== null;
            )
              ((f = h), (h = x));
            for (;;) {
              if (h === e) break t;
              if (
                (f === n && ++u === i && (l = o),
                f === a && ++d === r && (c = o),
                (x = h.nextSibling) !== null)
              )
                break;
              ((h = f), (f = h.parentNode));
            }
            h = x;
          }
          n = l === -1 || c === -1 ? null : { start: l, end: c };
        } else n = null;
      }
    n = n || { start: 0, end: 0 };
  } else n = null;
  for (jo = { focusedElem: e, selectionRange: n }, us = !1, E = t; E !== null;)
    if (((t = E), (e = t.child), (t.subtreeFlags & 1028) !== 0 && e !== null))
      ((e.return = t), (E = e));
    else
      for (; E !== null;) {
        t = E;
        try {
          var y = t.alternate;
          if (t.flags & 1024)
            switch (t.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (y !== null) {
                  var w = y.memoizedProps,
                    k = y.memoizedState,
                    g = t.stateNode,
                    m = g.getSnapshotBeforeUpdate(t.elementType === t.type ? w : Je(t.type, w), k);
                  g.__reactInternalSnapshotBeforeUpdate = m;
                }
                break;
              case 3:
                var p = t.stateNode.containerInfo;
                p.nodeType === 1
                  ? (p.textContent = "")
                  : p.nodeType === 9 && p.documentElement && p.removeChild(p.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(T(163));
            }
        } catch (v) {
          ee(t, t.return, v);
        }
        if (((e = t.sibling), e !== null)) {
          ((e.return = t.return), (E = e));
          break;
        }
        E = t.return;
      }
  return ((y = Yu), (Yu = !1), y);
}
function Ir(e, t, n) {
  var r = t.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var i = (r = r.next);
    do {
      if ((i.tag & e) === e) {
        var a = i.destroy;
        ((i.destroy = void 0), a !== void 0 && zo(t, n, a));
      }
      i = i.next;
    } while (i !== r);
  }
}
function Ks(e, t) {
  if (((t = t.updateQueue), (t = t !== null ? t.lastEffect : null), t !== null)) {
    var n = (t = t.next);
    do {
      if ((n.tag & e) === e) {
        var r = n.create;
        n.destroy = r();
      }
      n = n.next;
    } while (n !== t);
  }
}
function Fo(e) {
  var t = e.ref;
  if (t !== null) {
    var n = e.stateNode;
    switch (e.tag) {
      case 5:
        e = n;
        break;
      default:
        e = n;
    }
    typeof t == "function" ? t(e) : (t.current = e);
  }
}
function km(e) {
  var t = e.alternate;
  (t !== null && ((e.alternate = null), km(t)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((t = e.stateNode),
      t !== null && (delete t[at], delete t[Kr], delete t[So], delete t[bx], delete t[jx])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
function Sm(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function Zu(e) {
  e: for (;;) {
    for (; e.sibling === null;) {
      if (e.return === null || Sm(e.return)) return null;
      e = e.return;
    }
    for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18;) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function Ho(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode),
      t
        ? n.nodeType === 8
          ? n.parentNode.insertBefore(e, t)
          : n.insertBefore(e, t)
        : (n.nodeType === 8
            ? ((t = n.parentNode), t.insertBefore(e, n))
            : ((t = n), t.appendChild(e)),
          (n = n._reactRootContainer),
          n != null || t.onclick !== null || (t.onclick = hs)));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Ho(e, t, n), e = e.sibling; e !== null;) (Ho(e, t, n), (e = e.sibling));
}
function Bo(e, t, n) {
  var r = e.tag;
  if (r === 5 || r === 6) ((e = e.stateNode), t ? n.insertBefore(e, t) : n.appendChild(e));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (Bo(e, t, n), e = e.sibling; e !== null;) (Bo(e, t, n), (e = e.sibling));
}
var de = null,
  Qe = !1;
function kt(e, t, n) {
  for (n = n.child; n !== null;) (Cm(e, t, n), (n = n.sibling));
}
function Cm(e, t, n) {
  if (ot && typeof ot.onCommitFiberUnmount == "function")
    try {
      ot.onCommitFiberUnmount(Os, n);
    } catch {}
  switch (n.tag) {
    case 5:
      xe || zn(n, t);
    case 6:
      var r = de,
        i = Qe;
      ((de = null),
        kt(e, t, n),
        (de = r),
        (Qe = i),
        de !== null &&
          (Qe
            ? ((e = de),
              (n = n.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(n) : e.removeChild(n))
            : de.removeChild(n.stateNode)));
      break;
    case 18:
      de !== null &&
        (Qe
          ? ((e = de),
            (n = n.stateNode),
            e.nodeType === 8 ? Ca(e.parentNode, n) : e.nodeType === 1 && Ca(e, n),
            Wr(e))
          : Ca(de, n.stateNode));
      break;
    case 4:
      ((r = de),
        (i = Qe),
        (de = n.stateNode.containerInfo),
        (Qe = !0),
        kt(e, t, n),
        (de = r),
        (Qe = i));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (!xe && ((r = n.updateQueue), r !== null && ((r = r.lastEffect), r !== null))) {
        i = r = r.next;
        do {
          var a = i,
            o = a.destroy;
          ((a = a.tag), o !== void 0 && (a & 2 || a & 4) && zo(n, t, o), (i = i.next));
        } while (i !== r);
      }
      kt(e, t, n);
      break;
    case 1:
      if (!xe && (zn(n, t), (r = n.stateNode), typeof r.componentWillUnmount == "function"))
        try {
          ((r.props = n.memoizedProps), (r.state = n.memoizedState), r.componentWillUnmount());
        } catch (l) {
          ee(n, t, l);
        }
      kt(e, t, n);
      break;
    case 21:
      kt(e, t, n);
      break;
    case 22:
      n.mode & 1
        ? ((xe = (r = xe) || n.memoizedState !== null), kt(e, t, n), (xe = r))
        : kt(e, t, n);
      break;
    default:
      kt(e, t, n);
  }
}
function Ku(e) {
  var t = e.updateQueue;
  if (t !== null) {
    e.updateQueue = null;
    var n = e.stateNode;
    (n === null && (n = e.stateNode = new zx()),
      t.forEach(function (r) {
        var i = Yx.bind(null, e, r);
        n.has(r) || (n.add(r), r.then(i, i));
      }));
  }
}
function Ze(e, t) {
  var n = t.deletions;
  if (n !== null)
    for (var r = 0; r < n.length; r++) {
      var i = n[r];
      try {
        var a = e,
          o = t,
          l = o;
        e: for (; l !== null;) {
          switch (l.tag) {
            case 5:
              ((de = l.stateNode), (Qe = !1));
              break e;
            case 3:
              ((de = l.stateNode.containerInfo), (Qe = !0));
              break e;
            case 4:
              ((de = l.stateNode.containerInfo), (Qe = !0));
              break e;
          }
          l = l.return;
        }
        if (de === null) throw Error(T(160));
        (Cm(a, o, i), (de = null), (Qe = !1));
        var c = i.alternate;
        (c !== null && (c.return = null), (i.return = null));
      } catch (u) {
        ee(i, t, u);
      }
    }
  if (t.subtreeFlags & 12854) for (t = t.child; t !== null;) (Tm(t, e), (t = t.sibling));
}
function Tm(e, t) {
  var n = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((Ze(t, e), it(e), r & 4)) {
        try {
          (Ir(3, e, e.return), Ks(3, e));
        } catch (w) {
          ee(e, e.return, w);
        }
        try {
          Ir(5, e, e.return);
        } catch (w) {
          ee(e, e.return, w);
        }
      }
      break;
    case 1:
      (Ze(t, e), it(e), r & 512 && n !== null && zn(n, n.return));
      break;
    case 5:
      if ((Ze(t, e), it(e), r & 512 && n !== null && zn(n, n.return), e.flags & 32)) {
        var i = e.stateNode;
        try {
          Br(i, "");
        } catch (w) {
          ee(e, e.return, w);
        }
      }
      if (r & 4 && ((i = e.stateNode), i != null)) {
        var a = e.memoizedProps,
          o = n !== null ? n.memoizedProps : a,
          l = e.type,
          c = e.updateQueue;
        if (((e.updateQueue = null), c !== null))
          try {
            (l === "input" && a.type === "radio" && a.name != null && Zf(i, a), uo(l, o));
            var u = uo(l, a);
            for (o = 0; o < c.length; o += 2) {
              var d = c[o],
                h = c[o + 1];
              d === "style"
                ? eh(i, h)
                : d === "dangerouslySetInnerHTML"
                  ? Jf(i, h)
                  : d === "children"
                    ? Br(i, h)
                    : Tl(i, d, h, u);
            }
            switch (l) {
              case "input":
                so(i, a);
                break;
              case "textarea":
                Kf(i, a);
                break;
              case "select":
                var f = i._wrapperState.wasMultiple;
                i._wrapperState.wasMultiple = !!a.multiple;
                var x = a.value;
                x != null
                  ? $n(i, !!a.multiple, x, !1)
                  : f !== !!a.multiple &&
                    (a.defaultValue != null
                      ? $n(i, !!a.multiple, a.defaultValue, !0)
                      : $n(i, !!a.multiple, a.multiple ? [] : "", !1));
            }
            i[Kr] = a;
          } catch (w) {
            ee(e, e.return, w);
          }
      }
      break;
    case 6:
      if ((Ze(t, e), it(e), r & 4)) {
        if (e.stateNode === null) throw Error(T(162));
        ((i = e.stateNode), (a = e.memoizedProps));
        try {
          i.nodeValue = a;
        } catch (w) {
          ee(e, e.return, w);
        }
      }
      break;
    case 3:
      if ((Ze(t, e), it(e), r & 4 && n !== null && n.memoizedState.isDehydrated))
        try {
          Wr(t.containerInfo);
        } catch (w) {
          ee(e, e.return, w);
        }
      break;
    case 4:
      (Ze(t, e), it(e));
      break;
    case 13:
      (Ze(t, e),
        it(e),
        (i = e.child),
        i.flags & 8192 &&
          ((a = i.memoizedState !== null),
          (i.stateNode.isHidden = a),
          !a || (i.alternate !== null && i.alternate.memoizedState !== null) || (ac = ne())),
        r & 4 && Ku(e));
      break;
    case 22:
      if (
        ((d = n !== null && n.memoizedState !== null),
        e.mode & 1 ? ((xe = (u = xe) || d), Ze(t, e), (xe = u)) : Ze(t, e),
        it(e),
        r & 8192)
      ) {
        if (((u = e.memoizedState !== null), (e.stateNode.isHidden = u) && !d && e.mode & 1))
          for (E = e, d = e.child; d !== null;) {
            for (h = E = d; E !== null;) {
              switch (((f = E), (x = f.child), f.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Ir(4, f, f.return);
                  break;
                case 1:
                  zn(f, f.return);
                  var y = f.stateNode;
                  if (typeof y.componentWillUnmount == "function") {
                    ((r = f), (n = f.return));
                    try {
                      ((t = r),
                        (y.props = t.memoizedProps),
                        (y.state = t.memoizedState),
                        y.componentWillUnmount());
                    } catch (w) {
                      ee(r, n, w);
                    }
                  }
                  break;
                case 5:
                  zn(f, f.return);
                  break;
                case 22:
                  if (f.memoizedState !== null) {
                    Ju(h);
                    continue;
                  }
              }
              x !== null ? ((x.return = f), (E = x)) : Ju(h);
            }
            d = d.sibling;
          }
        e: for (d = null, h = e; ;) {
          if (h.tag === 5) {
            if (d === null) {
              d = h;
              try {
                ((i = h.stateNode),
                  u
                    ? ((a = i.style),
                      typeof a.setProperty == "function"
                        ? a.setProperty("display", "none", "important")
                        : (a.display = "none"))
                    : ((l = h.stateNode),
                      (c = h.memoizedProps.style),
                      (o = c != null && c.hasOwnProperty("display") ? c.display : null),
                      (l.style.display = Qf("display", o))));
              } catch (w) {
                ee(e, e.return, w);
              }
            }
          } else if (h.tag === 6) {
            if (d === null)
              try {
                h.stateNode.nodeValue = u ? "" : h.memoizedProps;
              } catch (w) {
                ee(e, e.return, w);
              }
          } else if (
            ((h.tag !== 22 && h.tag !== 23) || h.memoizedState === null || h === e) &&
            h.child !== null
          ) {
            ((h.child.return = h), (h = h.child));
            continue;
          }
          if (h === e) break e;
          for (; h.sibling === null;) {
            if (h.return === null || h.return === e) break e;
            (d === h && (d = null), (h = h.return));
          }
          (d === h && (d = null), (h.sibling.return = h.return), (h = h.sibling));
        }
      }
      break;
    case 19:
      (Ze(t, e), it(e), r & 4 && Ku(e));
      break;
    case 21:
      break;
    default:
      (Ze(t, e), it(e));
  }
}
function it(e) {
  var t = e.flags;
  if (t & 2) {
    try {
      e: {
        for (var n = e.return; n !== null;) {
          if (Sm(n)) {
            var r = n;
            break e;
          }
          n = n.return;
        }
        throw Error(T(160));
      }
      switch (r.tag) {
        case 5:
          var i = r.stateNode;
          r.flags & 32 && (Br(i, ""), (r.flags &= -33));
          var a = Zu(e);
          Bo(e, a, i);
          break;
        case 3:
        case 4:
          var o = r.stateNode.containerInfo,
            l = Zu(e);
          Ho(e, l, o);
          break;
        default:
          throw Error(T(161));
      }
    } catch (c) {
      ee(e, e.return, c);
    }
    e.flags &= -3;
  }
  t & 4096 && (e.flags &= -4097);
}
function Hx(e, t, n) {
  ((E = e), Mm(e));
}
function Mm(e, t, n) {
  for (var r = (e.mode & 1) !== 0; E !== null;) {
    var i = E,
      a = i.child;
    if (i.tag === 22 && r) {
      var o = i.memoizedState !== null || Li;
      if (!o) {
        var l = i.alternate,
          c = (l !== null && l.memoizedState !== null) || xe;
        l = Li;
        var u = xe;
        if (((Li = o), (xe = c) && !u))
          for (E = i; E !== null;)
            ((o = E),
              (c = o.child),
              o.tag === 22 && o.memoizedState !== null
                ? Qu(i)
                : c !== null
                  ? ((c.return = o), (E = c))
                  : Qu(i));
        for (; a !== null;) ((E = a), Mm(a), (a = a.sibling));
        ((E = i), (Li = l), (xe = u));
      }
      qu(e);
    } else i.subtreeFlags & 8772 && a !== null ? ((a.return = i), (E = a)) : qu(e);
  }
}
function qu(e) {
  for (; E !== null;) {
    var t = E;
    if (t.flags & 8772) {
      var n = t.alternate;
      try {
        if (t.flags & 8772)
          switch (t.tag) {
            case 0:
            case 11:
            case 15:
              xe || Ks(5, t);
              break;
            case 1:
              var r = t.stateNode;
              if (t.flags & 4 && !xe)
                if (n === null) r.componentDidMount();
                else {
                  var i = t.elementType === t.type ? n.memoizedProps : Je(t.type, n.memoizedProps);
                  r.componentDidUpdate(i, n.memoizedState, r.__reactInternalSnapshotBeforeUpdate);
                }
              var a = t.updateQueue;
              a !== null && Vu(t, a, r);
              break;
            case 3:
              var o = t.updateQueue;
              if (o !== null) {
                if (((n = null), t.child !== null))
                  switch (t.child.tag) {
                    case 5:
                      n = t.child.stateNode;
                      break;
                    case 1:
                      n = t.child.stateNode;
                  }
                Vu(t, o, n);
              }
              break;
            case 5:
              var l = t.stateNode;
              if (n === null && t.flags & 4) {
                n = l;
                var c = t.memoizedProps;
                switch (t.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    c.autoFocus && n.focus();
                    break;
                  case "img":
                    c.src && (n.src = c.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (t.memoizedState === null) {
                var u = t.alternate;
                if (u !== null) {
                  var d = u.memoizedState;
                  if (d !== null) {
                    var h = d.dehydrated;
                    h !== null && Wr(h);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(T(163));
          }
        xe || (t.flags & 512 && Fo(t));
      } catch (f) {
        ee(t, t.return, f);
      }
    }
    if (t === e) {
      E = null;
      break;
    }
    if (((n = t.sibling), n !== null)) {
      ((n.return = t.return), (E = n));
      break;
    }
    E = t.return;
  }
}
function Ju(e) {
  for (; E !== null;) {
    var t = E;
    if (t === e) {
      E = null;
      break;
    }
    var n = t.sibling;
    if (n !== null) {
      ((n.return = t.return), (E = n));
      break;
    }
    E = t.return;
  }
}
function Qu(e) {
  for (; E !== null;) {
    var t = E;
    try {
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          var n = t.return;
          try {
            Ks(4, t);
          } catch (c) {
            ee(t, n, c);
          }
          break;
        case 1:
          var r = t.stateNode;
          if (typeof r.componentDidMount == "function") {
            var i = t.return;
            try {
              r.componentDidMount();
            } catch (c) {
              ee(t, i, c);
            }
          }
          var a = t.return;
          try {
            Fo(t);
          } catch (c) {
            ee(t, a, c);
          }
          break;
        case 5:
          var o = t.return;
          try {
            Fo(t);
          } catch (c) {
            ee(t, o, c);
          }
      }
    } catch (c) {
      ee(t, t.return, c);
    }
    if (t === e) {
      E = null;
      break;
    }
    var l = t.sibling;
    if (l !== null) {
      ((l.return = t.return), (E = l));
      break;
    }
    E = t.return;
  }
}
var Bx = Math.ceil,
  ks = Nt.ReactCurrentDispatcher,
  ic = Nt.ReactCurrentOwner,
  $e = Nt.ReactCurrentBatchConfig,
  F = 0,
  ue = null,
  ie = null,
  he = 0,
  Ae = 0,
  Fn = qt(0),
  oe = 0,
  ni = null,
  vn = 0,
  qs = 0,
  sc = 0,
  Rr = null,
  Ce = null,
  ac = 0,
  rr = 1 / 0,
  ft = null,
  Ss = !1,
  Oo = null,
  zt = null,
  _i = !1,
  Dt = null,
  Cs = 0,
  Vr = 0,
  Uo = null,
  Ji = -1,
  Qi = 0;
function Ne() {
  return F & 6 ? ne() : Ji !== -1 ? Ji : (Ji = ne());
}
function Ft(e) {
  return e.mode & 1
    ? F & 2 && he !== 0
      ? he & -he
      : kx.transition !== null
        ? (Qi === 0 && (Qi = fh()), Qi)
        : ((e = H), e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : vh(e.type))), e)
    : 1;
}
function nt(e, t, n, r) {
  if (50 < Vr) throw ((Vr = 0), (Uo = null), Error(T(185)));
  (di(e, n, r),
    (!(F & 2) || e !== ue) &&
      (e === ue && (!(F & 2) && (qs |= n), oe === 4 && Pt(e, he)),
      Ee(e, r),
      n === 1 && F === 0 && !(t.mode & 1) && ((rr = ne() + 500), Xs && Jt())));
}
function Ee(e, t) {
  var n = e.callbackNode;
  kg(e, t);
  var r = cs(e, e === ue ? he : 0);
  if (r === 0) (n !== null && lu(n), (e.callbackNode = null), (e.callbackPriority = 0));
  else if (((t = r & -r), e.callbackPriority !== t)) {
    if ((n != null && lu(n), t === 1))
      (e.tag === 0 ? Nx(ed.bind(null, e)) : zh(ed.bind(null, e)),
        vx(function () {
          !(F & 6) && Jt();
        }),
        (n = null));
    else {
      switch (hh(r)) {
        case 1:
          n = Al;
          break;
        case 4:
          n = uh;
          break;
        case 16:
          n = ls;
          break;
        case 536870912:
          n = dh;
          break;
        default:
          n = ls;
      }
      n = Lm(n, Pm.bind(null, e));
    }
    ((e.callbackPriority = t), (e.callbackNode = n));
  }
}
function Pm(e, t) {
  if (((Ji = -1), (Qi = 0), F & 6)) throw Error(T(327));
  var n = e.callbackNode;
  if (Zn() && e.callbackNode !== n) return null;
  var r = cs(e, e === ue ? he : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || t) t = Ts(e, r);
  else {
    t = r;
    var i = F;
    F |= 2;
    var a = Dm();
    (ue !== e || he !== t) && ((ft = null), (rr = ne() + 500), hn(e, t));
    do
      try {
        $x();
        break;
      } catch (l) {
        Em(e, l);
      }
    while (!0);
    (Wl(), (ks.current = a), (F = i), ie !== null ? (t = 0) : ((ue = null), (he = 0), (t = oe)));
  }
  if (t !== 0) {
    if ((t === 2 && ((i = go(e)), i !== 0 && ((r = i), (t = $o(e, i)))), t === 1))
      throw ((n = ni), hn(e, 0), Pt(e, r), Ee(e, ne()), n);
    if (t === 6) Pt(e, r);
    else {
      if (
        ((i = e.current.alternate),
        !(r & 30) &&
          !Ox(i) &&
          ((t = Ts(e, r)), t === 2 && ((a = go(e)), a !== 0 && ((r = a), (t = $o(e, a)))), t === 1))
      )
        throw ((n = ni), hn(e, 0), Pt(e, r), Ee(e, ne()), n);
      switch (((e.finishedWork = i), (e.finishedLanes = r), t)) {
        case 0:
        case 1:
          throw Error(T(345));
        case 2:
          sn(e, Ce, ft);
          break;
        case 3:
          if ((Pt(e, r), (r & 130023424) === r && ((t = ac + 500 - ne()), 10 < t))) {
            if (cs(e, 0) !== 0) break;
            if (((i = e.suspendedLanes), (i & r) !== r)) {
              (Ne(), (e.pingedLanes |= e.suspendedLanes & i));
              break;
            }
            e.timeoutHandle = ko(sn.bind(null, e, Ce, ft), t);
            break;
          }
          sn(e, Ce, ft);
          break;
        case 4:
          if ((Pt(e, r), (r & 4194240) === r)) break;
          for (t = e.eventTimes, i = -1; 0 < r;) {
            var o = 31 - tt(r);
            ((a = 1 << o), (o = t[o]), o > i && (i = o), (r &= ~a));
          }
          if (
            ((r = i),
            (r = ne() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                  ? 480
                  : 1080 > r
                    ? 1080
                    : 1920 > r
                      ? 1920
                      : 3e3 > r
                        ? 3e3
                        : 4320 > r
                          ? 4320
                          : 1960 * Bx(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = ko(sn.bind(null, e, Ce, ft), r);
            break;
          }
          sn(e, Ce, ft);
          break;
        case 5:
          sn(e, Ce, ft);
          break;
        default:
          throw Error(T(329));
      }
    }
  }
  return (Ee(e, ne()), e.callbackNode === n ? Pm.bind(null, e) : null);
}
function $o(e, t) {
  var n = Rr;
  return (
    e.current.memoizedState.isDehydrated && (hn(e, t).flags |= 256),
    (e = Ts(e, t)),
    e !== 2 && ((t = Ce), (Ce = n), t !== null && Wo(t)),
    e
  );
}
function Wo(e) {
  Ce === null ? (Ce = e) : Ce.push.apply(Ce, e);
}
function Ox(e) {
  for (var t = e; ;) {
    if (t.flags & 16384) {
      var n = t.updateQueue;
      if (n !== null && ((n = n.stores), n !== null))
        for (var r = 0; r < n.length; r++) {
          var i = n[r],
            a = i.getSnapshot;
          i = i.value;
          try {
            if (!rt(a(), i)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((n = t.child), t.subtreeFlags & 16384 && n !== null)) ((n.return = t), (t = n));
    else {
      if (t === e) break;
      for (; t.sibling === null;) {
        if (t.return === null || t.return === e) return !0;
        t = t.return;
      }
      ((t.sibling.return = t.return), (t = t.sibling));
    }
  }
  return !0;
}
function Pt(e, t) {
  for (
    t &= ~sc, t &= ~qs, e.suspendedLanes |= t, e.pingedLanes &= ~t, e = e.expirationTimes;
    0 < t;
  ) {
    var n = 31 - tt(t),
      r = 1 << n;
    ((e[n] = -1), (t &= ~r));
  }
}
function ed(e) {
  if (F & 6) throw Error(T(327));
  Zn();
  var t = cs(e, 0);
  if (!(t & 1)) return (Ee(e, ne()), null);
  var n = Ts(e, t);
  if (e.tag !== 0 && n === 2) {
    var r = go(e);
    r !== 0 && ((t = r), (n = $o(e, r)));
  }
  if (n === 1) throw ((n = ni), hn(e, 0), Pt(e, t), Ee(e, ne()), n);
  if (n === 6) throw Error(T(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = t),
    sn(e, Ce, ft),
    Ee(e, ne()),
    null
  );
}
function oc(e, t) {
  var n = F;
  F |= 1;
  try {
    return e(t);
  } finally {
    ((F = n), F === 0 && ((rr = ne() + 500), Xs && Jt()));
  }
}
function wn(e) {
  Dt !== null && Dt.tag === 0 && !(F & 6) && Zn();
  var t = F;
  F |= 1;
  var n = $e.transition,
    r = H;
  try {
    if ((($e.transition = null), (H = 1), e)) return e();
  } finally {
    ((H = r), ($e.transition = n), (F = t), !(F & 6) && Jt());
  }
}
function lc() {
  ((Ae = Fn.current), $(Fn));
}
function hn(e, t) {
  ((e.finishedWork = null), (e.finishedLanes = 0));
  var n = e.timeoutHandle;
  if ((n !== -1 && ((e.timeoutHandle = -1), yx(n)), ie !== null))
    for (n = ie.return; n !== null;) {
      var r = n;
      switch ((Ol(r), r.tag)) {
        case 1:
          ((r = r.type.childContextTypes), r != null && ms());
          break;
        case 3:
          (tr(), $(Me), $(ve), ql());
          break;
        case 5:
          Kl(r);
          break;
        case 4:
          tr();
          break;
        case 13:
          $(Z);
          break;
        case 19:
          $(Z);
          break;
        case 10:
          Gl(r.type._context);
          break;
        case 22:
        case 23:
          lc();
      }
      n = n.return;
    }
  if (
    ((ue = e),
    (ie = e = Ht(e.current, null)),
    (he = Ae = t),
    (oe = 0),
    (ni = null),
    (sc = qs = vn = 0),
    (Ce = Rr = null),
    cn !== null)
  ) {
    for (t = 0; t < cn.length; t++)
      if (((n = cn[t]), (r = n.interleaved), r !== null)) {
        n.interleaved = null;
        var i = r.next,
          a = n.pending;
        if (a !== null) {
          var o = a.next;
          ((a.next = i), (r.next = o));
        }
        n.pending = r;
      }
    cn = null;
  }
  return e;
}
function Em(e, t) {
  do {
    var n = ie;
    try {
      if ((Wl(), (Zi.current = Ns), js)) {
        for (var r = q.memoizedState; r !== null;) {
          var i = r.queue;
          (i !== null && (i.pending = null), (r = r.next));
        }
        js = !1;
      }
      if (
        ((yn = 0),
        (ce = ae = q = null),
        (Ar = !1),
        (Qr = 0),
        (ic.current = null),
        n === null || n.return === null)
      ) {
        ((oe = 1), (ni = t), (ie = null));
        break;
      }
      e: {
        var a = e,
          o = n.return,
          l = n,
          c = t;
        if (
          ((t = he),
          (l.flags |= 32768),
          c !== null && typeof c == "object" && typeof c.then == "function")
        ) {
          var u = c,
            d = l,
            h = d.tag;
          if (!(d.mode & 1) && (h === 0 || h === 11 || h === 15)) {
            var f = d.alternate;
            f
              ? ((d.updateQueue = f.updateQueue),
                (d.memoizedState = f.memoizedState),
                (d.lanes = f.lanes))
              : ((d.updateQueue = null), (d.memoizedState = null));
          }
          var x = Bu(o);
          if (x !== null) {
            ((x.flags &= -257), Ou(x, o, l, a, t), x.mode & 1 && Hu(a, u, t), (t = x), (c = u));
            var y = t.updateQueue;
            if (y === null) {
              var w = new Set();
              (w.add(c), (t.updateQueue = w));
            } else y.add(c);
            break e;
          } else {
            if (!(t & 1)) {
              (Hu(a, u, t), cc());
              break e;
            }
            c = Error(T(426));
          }
        } else if (X && l.mode & 1) {
          var k = Bu(o);
          if (k !== null) {
            (!(k.flags & 65536) && (k.flags |= 256), Ou(k, o, l, a, t), Ul(nr(c, l)));
            break e;
          }
        }
        ((a = c = nr(c, l)), oe !== 4 && (oe = 2), Rr === null ? (Rr = [a]) : Rr.push(a), (a = o));
        do {
          switch (a.tag) {
            case 3:
              ((a.flags |= 65536), (t &= -t), (a.lanes |= t));
              var g = hm(a, c, t);
              Ru(a, g);
              break e;
            case 1:
              l = c;
              var m = a.type,
                p = a.stateNode;
              if (
                !(a.flags & 128) &&
                (typeof m.getDerivedStateFromError == "function" ||
                  (p !== null &&
                    typeof p.componentDidCatch == "function" &&
                    (zt === null || !zt.has(p))))
              ) {
                ((a.flags |= 65536), (t &= -t), (a.lanes |= t));
                var v = mm(a, l, t);
                Ru(a, v);
                break e;
              }
          }
          a = a.return;
        } while (a !== null);
      }
      Im(n);
    } catch (j) {
      ((t = j), ie === n && n !== null && (ie = n = n.return));
      continue;
    }
    break;
  } while (!0);
}
function Dm() {
  var e = ks.current;
  return ((ks.current = Ns), e === null ? Ns : e);
}
function cc() {
  ((oe === 0 || oe === 3 || oe === 2) && (oe = 4),
    ue === null || (!(vn & 268435455) && !(qs & 268435455)) || Pt(ue, he));
}
function Ts(e, t) {
  var n = F;
  F |= 2;
  var r = Dm();
  (ue !== e || he !== t) && ((ft = null), hn(e, t));
  do
    try {
      Ux();
      break;
    } catch (i) {
      Em(e, i);
    }
  while (!0);
  if ((Wl(), (F = n), (ks.current = r), ie !== null)) throw Error(T(261));
  return ((ue = null), (he = 0), oe);
}
function Ux() {
  for (; ie !== null;) Am(ie);
}
function $x() {
  for (; ie !== null && !pg();) Am(ie);
}
function Am(e) {
  var t = Vm(e.alternate, e, Ae);
  ((e.memoizedProps = e.pendingProps), t === null ? Im(e) : (ie = t), (ic.current = null));
}
function Im(e) {
  var t = e;
  do {
    var n = t.alternate;
    if (((e = t.return), t.flags & 32768)) {
      if (((n = _x(n, t)), n !== null)) {
        ((n.flags &= 32767), (ie = n));
        return;
      }
      if (e !== null) ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
      else {
        ((oe = 6), (ie = null));
        return;
      }
    } else if (((n = Lx(n, t, Ae)), n !== null)) {
      ie = n;
      return;
    }
    if (((t = t.sibling), t !== null)) {
      ie = t;
      return;
    }
    ie = t = e;
  } while (t !== null);
  oe === 0 && (oe = 5);
}
function sn(e, t, n) {
  var r = H,
    i = $e.transition;
  try {
    (($e.transition = null), (H = 1), Wx(e, t, n, r));
  } finally {
    (($e.transition = i), (H = r));
  }
  return null;
}
function Wx(e, t, n, r) {
  do Zn();
  while (Dt !== null);
  if (F & 6) throw Error(T(327));
  n = e.finishedWork;
  var i = e.finishedLanes;
  if (n === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), n === e.current)) throw Error(T(177));
  ((e.callbackNode = null), (e.callbackPriority = 0));
  var a = n.lanes | n.childLanes;
  if (
    (Sg(e, a),
    e === ue && ((ie = ue = null), (he = 0)),
    (!(n.subtreeFlags & 2064) && !(n.flags & 2064)) ||
      _i ||
      ((_i = !0),
      Lm(ls, function () {
        return (Zn(), null);
      })),
    (a = (n.flags & 15990) !== 0),
    n.subtreeFlags & 15990 || a)
  ) {
    ((a = $e.transition), ($e.transition = null));
    var o = H;
    H = 1;
    var l = F;
    ((F |= 4),
      (ic.current = null),
      Fx(e, n),
      Tm(n, e),
      dx(jo),
      (us = !!bo),
      (jo = bo = null),
      (e.current = n),
      Hx(n),
      gg(),
      (F = l),
      (H = o),
      ($e.transition = a));
  } else e.current = n;
  if (
    (_i && ((_i = !1), (Dt = e), (Cs = i)),
    (a = e.pendingLanes),
    a === 0 && (zt = null),
    vg(n.stateNode),
    Ee(e, ne()),
    t !== null)
  )
    for (r = e.onRecoverableError, n = 0; n < t.length; n++)
      ((i = t[n]), r(i.value, { componentStack: i.stack, digest: i.digest }));
  if (Ss) throw ((Ss = !1), (e = Oo), (Oo = null), e);
  return (
    Cs & 1 && e.tag !== 0 && Zn(),
    (a = e.pendingLanes),
    a & 1 ? (e === Uo ? Vr++ : ((Vr = 0), (Uo = e))) : (Vr = 0),
    Jt(),
    null
  );
}
function Zn() {
  if (Dt !== null) {
    var e = hh(Cs),
      t = $e.transition,
      n = H;
    try {
      if ((($e.transition = null), (H = 16 > e ? 16 : e), Dt === null)) var r = !1;
      else {
        if (((e = Dt), (Dt = null), (Cs = 0), F & 6)) throw Error(T(331));
        var i = F;
        for (F |= 4, E = e.current; E !== null;) {
          var a = E,
            o = a.child;
          if (E.flags & 16) {
            var l = a.deletions;
            if (l !== null) {
              for (var c = 0; c < l.length; c++) {
                var u = l[c];
                for (E = u; E !== null;) {
                  var d = E;
                  switch (d.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Ir(8, d, a);
                  }
                  var h = d.child;
                  if (h !== null) ((h.return = d), (E = h));
                  else
                    for (; E !== null;) {
                      d = E;
                      var f = d.sibling,
                        x = d.return;
                      if ((km(d), d === u)) {
                        E = null;
                        break;
                      }
                      if (f !== null) {
                        ((f.return = x), (E = f));
                        break;
                      }
                      E = x;
                    }
                }
              }
              var y = a.alternate;
              if (y !== null) {
                var w = y.child;
                if (w !== null) {
                  y.child = null;
                  do {
                    var k = w.sibling;
                    ((w.sibling = null), (w = k));
                  } while (w !== null);
                }
              }
              E = a;
            }
          }
          if (a.subtreeFlags & 2064 && o !== null) ((o.return = a), (E = o));
          else
            e: for (; E !== null;) {
              if (((a = E), a.flags & 2048))
                switch (a.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Ir(9, a, a.return);
                }
              var g = a.sibling;
              if (g !== null) {
                ((g.return = a.return), (E = g));
                break e;
              }
              E = a.return;
            }
        }
        var m = e.current;
        for (E = m; E !== null;) {
          o = E;
          var p = o.child;
          if (o.subtreeFlags & 2064 && p !== null) ((p.return = o), (E = p));
          else
            e: for (o = m; E !== null;) {
              if (((l = E), l.flags & 2048))
                try {
                  switch (l.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Ks(9, l);
                  }
                } catch (j) {
                  ee(l, l.return, j);
                }
              if (l === o) {
                E = null;
                break e;
              }
              var v = l.sibling;
              if (v !== null) {
                ((v.return = l.return), (E = v));
                break e;
              }
              E = l.return;
            }
        }
        if (((F = i), Jt(), ot && typeof ot.onPostCommitFiberRoot == "function"))
          try {
            ot.onPostCommitFiberRoot(Os, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      ((H = n), ($e.transition = t));
    }
  }
  return !1;
}
function td(e, t, n) {
  ((t = nr(n, t)),
    (t = hm(e, t, 1)),
    (e = _t(e, t, 1)),
    (t = Ne()),
    e !== null && (di(e, 1, t), Ee(e, t)));
}
function ee(e, t, n) {
  if (e.tag === 3) td(e, e, n);
  else
    for (; t !== null;) {
      if (t.tag === 3) {
        td(t, e, n);
        break;
      } else if (t.tag === 1) {
        var r = t.stateNode;
        if (
          typeof t.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" && (zt === null || !zt.has(r)))
        ) {
          ((e = nr(n, e)),
            (e = mm(t, e, 1)),
            (t = _t(t, e, 1)),
            (e = Ne()),
            t !== null && (di(t, 1, e), Ee(t, e)));
          break;
        }
      }
      t = t.return;
    }
}
function Gx(e, t, n) {
  var r = e.pingCache;
  (r !== null && r.delete(t),
    (t = Ne()),
    (e.pingedLanes |= e.suspendedLanes & n),
    ue === e &&
      (he & n) === n &&
      (oe === 4 || (oe === 3 && (he & 130023424) === he && 500 > ne() - ac) ? hn(e, 0) : (sc |= n)),
    Ee(e, t));
}
function Rm(e, t) {
  t === 0 && (e.mode & 1 ? ((t = Ti), (Ti <<= 1), !(Ti & 130023424) && (Ti = 4194304)) : (t = 1));
  var n = Ne();
  ((e = wt(e, t)), e !== null && (di(e, t, n), Ee(e, n)));
}
function Xx(e) {
  var t = e.memoizedState,
    n = 0;
  (t !== null && (n = t.retryLane), Rm(e, n));
}
function Yx(e, t) {
  var n = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        i = e.memoizedState;
      i !== null && (n = i.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(T(314));
  }
  (r !== null && r.delete(t), Rm(e, n));
}
var Vm;
Vm = function (e, t, n) {
  if (e !== null)
    if (e.memoizedProps !== t.pendingProps || Me.current) Te = !0;
    else {
      if (!(e.lanes & n) && !(t.flags & 128)) return ((Te = !1), Vx(e, t, n));
      Te = !!(e.flags & 131072);
    }
  else ((Te = !1), X && t.flags & 1048576 && Fh(t, xs, t.index));
  switch (((t.lanes = 0), t.tag)) {
    case 2:
      var r = t.type;
      (qi(e, t), (e = t.pendingProps));
      var i = Jn(t, ve.current);
      (Yn(t, n), (i = Ql(null, t, r, e, i, n)));
      var a = ec();
      return (
        (t.flags |= 1),
        typeof i == "object" && i !== null && typeof i.render == "function" && i.$$typeof === void 0
          ? ((t.tag = 1),
            (t.memoizedState = null),
            (t.updateQueue = null),
            Pe(r) ? ((a = !0), ps(t)) : (a = !1),
            (t.memoizedState = i.state !== null && i.state !== void 0 ? i.state : null),
            Yl(t),
            (i.updater = Zs),
            (t.stateNode = i),
            (i._reactInternals = t),
            Do(t, r, e, n),
            (t = Ro(null, t, r, !0, a, n)))
          : ((t.tag = 0), X && a && Bl(t), we(null, t, i, n), (t = t.child)),
        t
      );
    case 16:
      r = t.elementType;
      e: {
        switch (
          (qi(e, t),
          (e = t.pendingProps),
          (i = r._init),
          (r = i(r._payload)),
          (t.type = r),
          (i = t.tag = Kx(r)),
          (e = Je(r, e)),
          i)
        ) {
          case 0:
            t = Io(null, t, r, e, n);
            break e;
          case 1:
            t = Wu(null, t, r, e, n);
            break e;
          case 11:
            t = Uu(null, t, r, e, n);
            break e;
          case 14:
            t = $u(null, t, r, Je(r.type, e), n);
            break e;
        }
        throw Error(T(306, r, ""));
      }
      return t;
    case 0:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Je(r, i)),
        Io(e, t, r, i, n)
      );
    case 1:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Je(r, i)),
        Wu(e, t, r, i, n)
      );
    case 3:
      e: {
        if ((ym(t), e === null)) throw Error(T(387));
        ((r = t.pendingProps), (a = t.memoizedState), (i = a.element), Wh(e, t), ws(t, r, null, n));
        var o = t.memoizedState;
        if (((r = o.element), a.isDehydrated))
          if (
            ((a = {
              element: r,
              isDehydrated: !1,
              cache: o.cache,
              pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
              transitions: o.transitions,
            }),
            (t.updateQueue.baseState = a),
            (t.memoizedState = a),
            t.flags & 256)
          ) {
            ((i = nr(Error(T(423)), t)), (t = Gu(e, t, r, n, i)));
            break e;
          } else if (r !== i) {
            ((i = nr(Error(T(424)), t)), (t = Gu(e, t, r, n, i)));
            break e;
          } else
            for (
              Ie = Lt(t.stateNode.containerInfo.firstChild),
                Re = t,
                X = !0,
                et = null,
                n = Uh(t, null, r, n),
                t.child = n;
              n;
            )
              ((n.flags = (n.flags & -3) | 4096), (n = n.sibling));
        else {
          if ((Qn(), r === i)) {
            t = bt(e, t, n);
            break e;
          }
          we(e, t, r, n);
        }
        t = t.child;
      }
      return t;
    case 5:
      return (
        Gh(t),
        e === null && Mo(t),
        (r = t.type),
        (i = t.pendingProps),
        (a = e !== null ? e.memoizedProps : null),
        (o = i.children),
        No(r, i) ? (o = null) : a !== null && No(r, a) && (t.flags |= 32),
        xm(e, t),
        we(e, t, o, n),
        t.child
      );
    case 6:
      return (e === null && Mo(t), null);
    case 13:
      return vm(e, t, n);
    case 4:
      return (
        Zl(t, t.stateNode.containerInfo),
        (r = t.pendingProps),
        e === null ? (t.child = er(t, null, r, n)) : we(e, t, r, n),
        t.child
      );
    case 11:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Je(r, i)),
        Uu(e, t, r, i, n)
      );
    case 7:
      return (we(e, t, t.pendingProps, n), t.child);
    case 8:
      return (we(e, t, t.pendingProps.children, n), t.child);
    case 12:
      return (we(e, t, t.pendingProps.children, n), t.child);
    case 10:
      e: {
        if (
          ((r = t.type._context),
          (i = t.pendingProps),
          (a = t.memoizedProps),
          (o = i.value),
          B(ys, r._currentValue),
          (r._currentValue = o),
          a !== null)
        )
          if (rt(a.value, o)) {
            if (a.children === i.children && !Me.current) {
              t = bt(e, t, n);
              break e;
            }
          } else
            for (a = t.child, a !== null && (a.return = t); a !== null;) {
              var l = a.dependencies;
              if (l !== null) {
                o = a.child;
                for (var c = l.firstContext; c !== null;) {
                  if (c.context === r) {
                    if (a.tag === 1) {
                      ((c = gt(-1, n & -n)), (c.tag = 2));
                      var u = a.updateQueue;
                      if (u !== null) {
                        u = u.shared;
                        var d = u.pending;
                        (d === null ? (c.next = c) : ((c.next = d.next), (d.next = c)),
                          (u.pending = c));
                      }
                    }
                    ((a.lanes |= n),
                      (c = a.alternate),
                      c !== null && (c.lanes |= n),
                      Po(a.return, n, t),
                      (l.lanes |= n));
                    break;
                  }
                  c = c.next;
                }
              } else if (a.tag === 10) o = a.type === t.type ? null : a.child;
              else if (a.tag === 18) {
                if (((o = a.return), o === null)) throw Error(T(341));
                ((o.lanes |= n),
                  (l = o.alternate),
                  l !== null && (l.lanes |= n),
                  Po(o, n, t),
                  (o = a.sibling));
              } else o = a.child;
              if (o !== null) o.return = a;
              else
                for (o = a; o !== null;) {
                  if (o === t) {
                    o = null;
                    break;
                  }
                  if (((a = o.sibling), a !== null)) {
                    ((a.return = o.return), (o = a));
                    break;
                  }
                  o = o.return;
                }
              a = o;
            }
        (we(e, t, i.children, n), (t = t.child));
      }
      return t;
    case 9:
      return (
        (i = t.type),
        (r = t.pendingProps.children),
        Yn(t, n),
        (i = Ge(i)),
        (r = r(i)),
        (t.flags |= 1),
        we(e, t, r, n),
        t.child
      );
    case 14:
      return ((r = t.type), (i = Je(r, t.pendingProps)), (i = Je(r.type, i)), $u(e, t, r, i, n));
    case 15:
      return pm(e, t, t.type, t.pendingProps, n);
    case 17:
      return (
        (r = t.type),
        (i = t.pendingProps),
        (i = t.elementType === r ? i : Je(r, i)),
        qi(e, t),
        (t.tag = 1),
        Pe(r) ? ((e = !0), ps(t)) : (e = !1),
        Yn(t, n),
        fm(t, r, i),
        Do(t, r, i, n),
        Ro(null, t, r, !0, e, n)
      );
    case 19:
      return wm(e, t, n);
    case 22:
      return gm(e, t, n);
  }
  throw Error(T(156, t.tag));
};
function Lm(e, t) {
  return ch(e, t);
}
function Zx(e, t, n, r) {
  ((this.tag = e),
    (this.key = n),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = t),
    (this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function Oe(e, t, n, r) {
  return new Zx(e, t, n, r);
}
function uc(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function Kx(e) {
  if (typeof e == "function") return uc(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === Pl)) return 11;
    if (e === El) return 14;
  }
  return 2;
}
function Ht(e, t) {
  var n = e.alternate;
  return (
    n === null
      ? ((n = Oe(e.tag, t, e.key, e.mode)),
        (n.elementType = e.elementType),
        (n.type = e.type),
        (n.stateNode = e.stateNode),
        (n.alternate = e),
        (e.alternate = n))
      : ((n.pendingProps = t),
        (n.type = e.type),
        (n.flags = 0),
        (n.subtreeFlags = 0),
        (n.deletions = null)),
    (n.flags = e.flags & 14680064),
    (n.childLanes = e.childLanes),
    (n.lanes = e.lanes),
    (n.child = e.child),
    (n.memoizedProps = e.memoizedProps),
    (n.memoizedState = e.memoizedState),
    (n.updateQueue = e.updateQueue),
    (t = e.dependencies),
    (n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }),
    (n.sibling = e.sibling),
    (n.index = e.index),
    (n.ref = e.ref),
    n
  );
}
function es(e, t, n, r, i, a) {
  var o = 2;
  if (((r = e), typeof e == "function")) uc(e) && (o = 1);
  else if (typeof e == "string") o = 5;
  else
    e: switch (e) {
      case Pn:
        return mn(n.children, i, a, t);
      case Ml:
        ((o = 8), (i |= 8));
        break;
      case eo:
        return ((e = Oe(12, n, t, i | 2)), (e.elementType = eo), (e.lanes = a), e);
      case to:
        return ((e = Oe(13, n, t, i)), (e.elementType = to), (e.lanes = a), e);
      case no:
        return ((e = Oe(19, n, t, i)), (e.elementType = no), (e.lanes = a), e);
      case Gf:
        return Js(n, i, a, t);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case $f:
              o = 10;
              break e;
            case Wf:
              o = 9;
              break e;
            case Pl:
              o = 11;
              break e;
            case El:
              o = 14;
              break e;
            case Ct:
              ((o = 16), (r = null));
              break e;
          }
        throw Error(T(130, e == null ? e : typeof e, ""));
    }
  return ((t = Oe(o, n, t, i)), (t.elementType = e), (t.type = r), (t.lanes = a), t);
}
function mn(e, t, n, r) {
  return ((e = Oe(7, e, r, t)), (e.lanes = n), e);
}
function Js(e, t, n, r) {
  return (
    (e = Oe(22, e, r, t)),
    (e.elementType = Gf),
    (e.lanes = n),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function Ra(e, t, n) {
  return ((e = Oe(6, e, null, t)), (e.lanes = n), e);
}
function Va(e, t, n) {
  return (
    (t = Oe(4, e.children !== null ? e.children : [], e.key, t)),
    (t.lanes = n),
    (t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation,
    }),
    t
  );
}
function qx(e, t, n, r, i) {
  ((this.tag = t),
    (this.containerInfo = e),
    (this.finishedWork = this.pingCache = this.current = this.pendingChildren = null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = pa(0)),
    (this.expirationTimes = pa(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = pa(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = i),
    (this.mutableSourceEagerHydrationData = null));
}
function dc(e, t, n, r, i, a, o, l, c) {
  return (
    (e = new qx(e, t, n, l, c)),
    t === 1 ? ((t = 1), a === !0 && (t |= 8)) : (t = 0),
    (a = Oe(3, null, null, t)),
    (e.current = a),
    (a.stateNode = e),
    (a.memoizedState = {
      element: r,
      isDehydrated: n,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null,
    }),
    Yl(a),
    e
  );
}
function Jx(e, t, n) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: Mn,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: t,
    implementation: n,
  };
}
function _m(e) {
  if (!e) return Ut;
  e = e._reactInternals;
  e: {
    if (Cn(e) !== e || e.tag !== 1) throw Error(T(170));
    var t = e;
    do {
      switch (t.tag) {
        case 3:
          t = t.stateNode.context;
          break e;
        case 1:
          if (Pe(t.type)) {
            t = t.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      t = t.return;
    } while (t !== null);
    throw Error(T(171));
  }
  if (e.tag === 1) {
    var n = e.type;
    if (Pe(n)) return _h(e, n, t);
  }
  return t;
}
function zm(e, t, n, r, i, a, o, l, c) {
  return (
    (e = dc(n, r, !0, e, i, a, o, l, c)),
    (e.context = _m(null)),
    (n = e.current),
    (r = Ne()),
    (i = Ft(n)),
    (a = gt(r, i)),
    (a.callback = t ?? null),
    _t(n, a, i),
    (e.current.lanes = i),
    di(e, i, r),
    Ee(e, r),
    e
  );
}
function Qs(e, t, n, r) {
  var i = t.current,
    a = Ne(),
    o = Ft(i);
  return (
    (n = _m(n)),
    t.context === null ? (t.context = n) : (t.pendingContext = n),
    (t = gt(a, o)),
    (t.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (t.callback = r),
    (e = _t(i, t, o)),
    e !== null && (nt(e, i, o, a), Yi(e, i, o)),
    o
  );
}
function Ms(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function nd(e, t) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var n = e.retryLane;
    e.retryLane = n !== 0 && n < t ? n : t;
  }
}
function fc(e, t) {
  (nd(e, t), (e = e.alternate) && nd(e, t));
}
function Qx() {
  return null;
}
var Fm =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function hc(e) {
  this._internalRoot = e;
}
ea.prototype.render = hc.prototype.render = function (e) {
  var t = this._internalRoot;
  if (t === null) throw Error(T(409));
  Qs(e, t, null, null);
};
ea.prototype.unmount = hc.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var t = e.containerInfo;
    (wn(function () {
      Qs(null, e, null, null);
    }),
      (t[vt] = null));
  }
};
function ea(e) {
  this._internalRoot = e;
}
ea.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var t = gh();
    e = { blockedOn: null, target: e, priority: t };
    for (var n = 0; n < Mt.length && t !== 0 && t < Mt[n].priority; n++);
    (Mt.splice(n, 0, e), n === 0 && yh(e));
  }
};
function mc(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function ta(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function rd() {}
function ey(e, t, n, r, i) {
  if (i) {
    if (typeof r == "function") {
      var a = r;
      r = function () {
        var u = Ms(o);
        a.call(u);
      };
    }
    var o = zm(t, r, e, 0, null, !1, !1, "", rd);
    return (
      (e._reactRootContainer = o),
      (e[vt] = o.current),
      Yr(e.nodeType === 8 ? e.parentNode : e),
      wn(),
      o
    );
  }
  for (; (i = e.lastChild);) e.removeChild(i);
  if (typeof r == "function") {
    var l = r;
    r = function () {
      var u = Ms(c);
      l.call(u);
    };
  }
  var c = dc(e, 0, !1, null, null, !1, !1, "", rd);
  return (
    (e._reactRootContainer = c),
    (e[vt] = c.current),
    Yr(e.nodeType === 8 ? e.parentNode : e),
    wn(function () {
      Qs(t, c, n, r);
    }),
    c
  );
}
function na(e, t, n, r, i) {
  var a = n._reactRootContainer;
  if (a) {
    var o = a;
    if (typeof i == "function") {
      var l = i;
      i = function () {
        var c = Ms(o);
        l.call(c);
      };
    }
    Qs(t, o, e, i);
  } else o = ey(n, t, e, i, r);
  return Ms(o);
}
mh = function (e) {
  switch (e.tag) {
    case 3:
      var t = e.stateNode;
      if (t.current.memoizedState.isDehydrated) {
        var n = Nr(t.pendingLanes);
        n !== 0 && (Il(t, n | 1), Ee(t, ne()), !(F & 6) && ((rr = ne() + 500), Jt()));
      }
      break;
    case 13:
      (wn(function () {
        var r = wt(e, 1);
        if (r !== null) {
          var i = Ne();
          nt(r, e, 1, i);
        }
      }),
        fc(e, 1));
  }
};
Rl = function (e) {
  if (e.tag === 13) {
    var t = wt(e, 134217728);
    if (t !== null) {
      var n = Ne();
      nt(t, e, 134217728, n);
    }
    fc(e, 134217728);
  }
};
ph = function (e) {
  if (e.tag === 13) {
    var t = Ft(e),
      n = wt(e, t);
    if (n !== null) {
      var r = Ne();
      nt(n, e, t, r);
    }
    fc(e, t);
  }
};
gh = function () {
  return H;
};
xh = function (e, t) {
  var n = H;
  try {
    return ((H = e), t());
  } finally {
    H = n;
  }
};
ho = function (e, t, n) {
  switch (t) {
    case "input":
      if ((so(e, n), (t = n.name), n.type === "radio" && t != null)) {
        for (n = e; n.parentNode;) n = n.parentNode;
        for (
          n = n.querySelectorAll("input[name=" + JSON.stringify("" + t) + '][type="radio"]'), t = 0;
          t < n.length;
          t++
        ) {
          var r = n[t];
          if (r !== e && r.form === e.form) {
            var i = Gs(r);
            if (!i) throw Error(T(90));
            (Yf(r), so(r, i));
          }
        }
      }
      break;
    case "textarea":
      Kf(e, n);
      break;
    case "select":
      ((t = n.value), t != null && $n(e, !!n.multiple, t, !1));
  }
};
rh = oc;
ih = wn;
var ty = { usingClientEntryPoint: !1, Events: [hi, In, Gs, th, nh, oc] },
  vr = {
    findFiberByHostInstance: ln,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom",
  },
  ny = {
    bundleType: vr.bundleType,
    version: vr.version,
    rendererPackageName: vr.rendererPackageName,
    rendererConfig: vr.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: Nt.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return ((e = oh(e)), e === null ? null : e.stateNode);
    },
    findFiberByHostInstance: vr.findFiberByHostInstance || Qx,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var zi = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!zi.isDisabled && zi.supportsFiber)
    try {
      ((Os = zi.inject(ny)), (ot = zi));
    } catch {}
}
Le.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = ty;
Le.createPortal = function (e, t) {
  var n = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!mc(t)) throw Error(T(200));
  return Jx(e, t, null, n);
};
Le.createRoot = function (e, t) {
  if (!mc(e)) throw Error(T(299));
  var n = !1,
    r = "",
    i = Fm;
  return (
    t != null &&
      (t.unstable_strictMode === !0 && (n = !0),
      t.identifierPrefix !== void 0 && (r = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (i = t.onRecoverableError)),
    (t = dc(e, 1, !1, null, null, n, !1, r, i)),
    (e[vt] = t.current),
    Yr(e.nodeType === 8 ? e.parentNode : e),
    new hc(t)
  );
};
Le.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var t = e._reactInternals;
  if (t === void 0)
    throw typeof e.render == "function"
      ? Error(T(188))
      : ((e = Object.keys(e).join(",")), Error(T(268, e)));
  return ((e = oh(t)), (e = e === null ? null : e.stateNode), e);
};
Le.flushSync = function (e) {
  return wn(e);
};
Le.hydrate = function (e, t, n) {
  if (!ta(t)) throw Error(T(200));
  return na(null, e, t, !0, n);
};
Le.hydrateRoot = function (e, t, n) {
  if (!mc(e)) throw Error(T(405));
  var r = (n != null && n.hydratedSources) || null,
    i = !1,
    a = "",
    o = Fm;
  if (
    (n != null &&
      (n.unstable_strictMode === !0 && (i = !0),
      n.identifierPrefix !== void 0 && (a = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (o = n.onRecoverableError)),
    (t = zm(t, null, e, 1, n ?? null, i, !1, a, o)),
    (e[vt] = t.current),
    Yr(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      ((n = r[e]),
        (i = n._getVersion),
        (i = i(n._source)),
        t.mutableSourceEagerHydrationData == null
          ? (t.mutableSourceEagerHydrationData = [n, i])
          : t.mutableSourceEagerHydrationData.push(n, i));
  return new ea(t);
};
Le.render = function (e, t, n) {
  if (!ta(t)) throw Error(T(200));
  return na(null, e, t, !1, n);
};
Le.unmountComponentAtNode = function (e) {
  if (!ta(e)) throw Error(T(40));
  return e._reactRootContainer
    ? (wn(function () {
        na(null, null, e, !1, function () {
          ((e._reactRootContainer = null), (e[vt] = null));
        });
      }),
      !0)
    : !1;
};
Le.unstable_batchedUpdates = oc;
Le.unstable_renderSubtreeIntoContainer = function (e, t, n, r) {
  if (!ta(n)) throw Error(T(200));
  if (e == null || e._reactInternals === void 0) throw Error(T(38));
  return na(e, t, n, !1, r);
};
Le.version = "18.3.1-next-f1338f8080-20240426";
function Hm() {
  if (!(
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
  ))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(Hm);
    } catch (e) {
      console.error(e);
    }
}
(Hm(), (Hf.exports = Le));
var ry = Hf.exports,
  Bm,
  id = ry;
((Bm = id.createRoot), id.hydrateRoot);
const iy = "/assets/bd601d8f1db2ab64c67eb98843006c2e2b90c5bc-DrJUiDGM.png";
function sy({ currentUser: e, showSection: t, openModal: n, logout: r }) {
  const [i, a] = N.useState(!1),
    [o, l] = N.useState(!1);
  N.useEffect(() => {
    const d = () => {
      a(window.scrollY > 50);
    };
    return (window.addEventListener("scroll", d), () => window.removeEventListener("scroll", d));
  }, []);
  const c = (d) => {
      (t(d),
        l(!1),
        d !== "home" &&
          setTimeout(() => {
            window.scrollTo({ top: 0, behavior: "smooth" });
          }, 100));
    },
    u = () => {
      e?.role === "admin" ? t("admin") : n("login");
    };
  return s.jsx("nav", {
    className: `fixed top-0 w-full z-50 transition-all duration-300 ${i ? "backdrop-blur-md bg-slate-900/95 py-2" : "backdrop-blur-lg bg-slate-900/90 py-4"} border-b border-cyan-500/20`,
    children: s.jsxs("div", {
      className: "max-w-6xl mx-auto px-5",
      children: [
        s.jsxs("div", {
          className: "flex justify-between items-center",
          children: [
            s.jsxs("div", {
              className: "text-2xl font-bold cursor-pointer flex items-center gap-3",
              onClick: () => c("home"),
              children: [
                s.jsx("img", { src: iy, alt: "DesignPhoenix Logo", className: "w-8 h-8" }),
                s.jsx("span", {
                  className:
                    "bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent",
                  children: "DesignPhoenix",
                }),
              ],
            }),
            s.jsxs("div", {
              className: "hidden md:flex items-center gap-8",
              children: [
                s.jsxs("button", {
                  onClick: () => c("home"),
                  className: "text-white hover:text-cyan-400 transition-colors relative group",
                  children: [
                    "Home",
                    s.jsx("span", {
                      className:
                        "absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full",
                    }),
                  ],
                }),
                s.jsxs("button", {
                  onClick: () => c("courses"),
                  className: "text-white hover:text-cyan-400 transition-colors relative group",
                  children: [
                    "Courses",
                    s.jsx("span", {
                      className:
                        "absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full",
                    }),
                  ],
                }),
                s.jsxs("button", {
                  onClick: () => c("features"),
                  className: "text-white hover:text-cyan-400 transition-colors relative group",
                  children: [
                    "Services",
                    s.jsx("span", {
                      className:
                        "absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full",
                    }),
                  ],
                }),
                s.jsxs("button", {
                  onClick: () => c("testimonials"),
                  className: "text-white hover:text-cyan-400 transition-colors relative group",
                  children: [
                    "Success Stories",
                    s.jsx("span", {
                      className:
                        "absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full",
                    }),
                  ],
                }),
                s.jsxs("button", {
                  onClick: () => c("blog"),
                  className: "text-white hover:text-cyan-400 transition-colors relative group",
                  children: [
                    "Blog",
                    s.jsx("span", {
                      className:
                        "absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full",
                    }),
                  ],
                }),
                s.jsxs("button", {
                  onClick: () => c("contact"),
                  className: "text-white hover:text-cyan-400 transition-colors relative group",
                  children: [
                    "Contact",
                    s.jsx("span", {
                      className:
                        "absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full",
                    }),
                  ],
                }),
                e
                  ? s.jsxs("div", {
                      className: "flex items-center gap-4",
                      children: [
                        e.role === "admin" &&
                          s.jsx("button", {
                            onClick: u,
                            className:
                              "px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-full transition-colors",
                            children: "Admin",
                          }),
                        s.jsxs("span", {
                          className: "text-sm text-gray-300",
                          children: ["Welcome, ", e.name],
                        }),
                        s.jsx("button", {
                          onClick: r,
                          className:
                            "px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5",
                          children: "Logout",
                        }),
                      ],
                    })
                  : s.jsxs("button", {
                      onClick: () => n("login"),
                      className:
                        "px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 hover:-translate-y-0.5 relative overflow-hidden group",
                      children: [
                        s.jsx("span", { className: "relative z-10", children: "Get Started" }),
                        s.jsx("div", {
                          className:
                            "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500",
                        }),
                      ],
                    }),
              ],
            }),
            s.jsxs("button", {
              className: "md:hidden flex flex-col gap-1 p-2",
              onClick: () => l(!o),
              children: [
                s.jsx("span", {
                  className: `w-6 h-0.5 bg-white transition-all duration-300 ${o ? "rotate-45 translate-y-1.5" : ""}`,
                }),
                s.jsx("span", {
                  className: `w-6 h-0.5 bg-white transition-all duration-300 ${o ? "opacity-0" : ""}`,
                }),
                s.jsx("span", {
                  className: `w-6 h-0.5 bg-white transition-all duration-300 ${o ? "-rotate-45 -translate-y-1.5" : ""}`,
                }),
              ],
            }),
          ],
        }),
        o &&
          s.jsx("div", {
            className: "md:hidden mt-4 py-4 border-t border-white/10",
            children: s.jsxs("div", {
              className: "flex flex-col gap-4",
              children: [
                s.jsx("button", {
                  onClick: () => c("home"),
                  className: "text-white hover:text-cyan-400 transition-colors text-left",
                  children: "Home",
                }),
                s.jsx("button", {
                  onClick: () => c("courses"),
                  className: "text-white hover:text-cyan-400 transition-colors text-left",
                  children: "Courses",
                }),
                s.jsx("button", {
                  onClick: () => c("features"),
                  className: "text-white hover:text-cyan-400 transition-colors text-left",
                  children: "Services",
                }),
                s.jsx("button", {
                  onClick: () => c("testimonials"),
                  className: "text-white hover:text-cyan-400 transition-colors text-left",
                  children: "Success Stories",
                }),
                s.jsx("button", {
                  onClick: () => c("blog"),
                  className: "text-white hover:text-cyan-400 transition-colors text-left",
                  children: "Blog",
                }),
                s.jsx("button", {
                  onClick: () => c("contact"),
                  className: "text-white hover:text-cyan-400 transition-colors text-left",
                  children: "Contact",
                }),
                e
                  ? s.jsxs("div", {
                      className: "flex flex-col gap-2 pt-2 border-t border-white/10",
                      children: [
                        e.role === "admin" &&
                          s.jsx("button", {
                            onClick: u,
                            className:
                              "px-4 py-2 bg-purple-600 hover:bg-purple-700 rounded-full transition-colors text-center",
                            children: "Admin Dashboard",
                          }),
                        s.jsxs("span", {
                          className: "text-sm text-gray-300",
                          children: ["Welcome, ", e.name],
                        }),
                        s.jsx("button", {
                          onClick: r,
                          className:
                            "px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-300",
                          children: "Logout",
                        }),
                      ],
                    })
                  : s.jsx("button", {
                      onClick: () => n("login"),
                      className:
                        "px-6 py-3 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full transition-all duration-300 mt-2",
                      children: "Get Started",
                    }),
              ],
            }),
          }),
      ],
    }),
  });
}
const pc = N.createContext({});
function gc(e) {
  const t = N.useRef(null);
  return (t.current === null && (t.current = e()), t.current);
}
const Om = typeof window < "u",
  Um = Om ? N.useLayoutEffect : N.useEffect,
  ra = N.createContext(null);
function xc(e, t) {
  e.indexOf(t) === -1 && e.push(t);
}
function yc(e, t) {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}
const ut = (e, t, n) => (n > t ? t : n < e ? e : n);
let vc = () => {};
const jt = {},
  $m = (e) => /^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(e);
function Wm(e) {
  return typeof e == "object" && e !== null;
}
const Gm = (e) => /^0[^.\s]+$/u.test(e);
function wc(e) {
  let t;
  return () => (t === void 0 && (t = e()), t);
}
const We = (e) => e,
  ay = (e, t) => (n) => t(e(n)),
  pi = (...e) => e.reduce(ay),
  ri = (e, t, n) => {
    const r = t - e;
    return r === 0 ? 1 : (n - e) / r;
  };
class bc {
  constructor() {
    this.subscriptions = [];
  }
  add(t) {
    return (xc(this.subscriptions, t), () => yc(this.subscriptions, t));
  }
  notify(t, n, r) {
    const i = this.subscriptions.length;
    if (i)
      if (i === 1) this.subscriptions[0](t, n, r);
      else
        for (let a = 0; a < i; a++) {
          const o = this.subscriptions[a];
          o && o(t, n, r);
        }
  }
  getSize() {
    return this.subscriptions.length;
  }
  clear() {
    this.subscriptions.length = 0;
  }
}
const xt = (e) => e * 1e3,
  Ue = (e) => e / 1e3;
function Xm(e, t) {
  return t ? e * (1e3 / t) : 0;
}
const Ym = (e, t, n) => (((1 - 3 * n + 3 * t) * e + (3 * n - 6 * t)) * e + 3 * t) * e,
  oy = 1e-7,
  ly = 12;
function cy(e, t, n, r, i) {
  let a,
    o,
    l = 0;
  do ((o = t + (n - t) / 2), (a = Ym(o, r, i) - e), a > 0 ? (n = o) : (t = o));
  while (Math.abs(a) > oy && ++l < ly);
  return o;
}
function gi(e, t, n, r) {
  if (e === t && n === r) return We;
  const i = (a) => cy(a, 0, 1, e, n);
  return (a) => (a === 0 || a === 1 ? a : Ym(i(a), t, r));
}
const Zm = (e) => (t) => (t <= 0.5 ? e(2 * t) / 2 : (2 - e(2 * (1 - t))) / 2),
  Km = (e) => (t) => 1 - e(1 - t),
  qm = gi(0.33, 1.53, 0.69, 0.99),
  jc = Km(qm),
  Jm = Zm(jc),
  Qm = (e) => ((e *= 2) < 1 ? 0.5 * jc(e) : 0.5 * (2 - Math.pow(2, -10 * (e - 1)))),
  Nc = (e) => 1 - Math.sin(Math.acos(e)),
  ep = Km(Nc),
  tp = Zm(Nc),
  uy = gi(0.42, 0, 1, 1),
  dy = gi(0, 0, 0.58, 1),
  np = gi(0.42, 0, 0.58, 1),
  fy = (e) => Array.isArray(e) && typeof e[0] != "number",
  rp = (e) => Array.isArray(e) && typeof e[0] == "number",
  hy = {
    linear: We,
    easeIn: uy,
    easeInOut: np,
    easeOut: dy,
    circIn: Nc,
    circInOut: tp,
    circOut: ep,
    backIn: jc,
    backInOut: Jm,
    backOut: qm,
    anticipate: Qm,
  },
  my = (e) => typeof e == "string",
  sd = (e) => {
    if (rp(e)) {
      vc(e.length === 4);
      const [t, n, r, i] = e;
      return gi(t, n, r, i);
    } else if (my(e)) return hy[e];
    return e;
  },
  Fi = [
    "setup",
    "read",
    "resolveKeyframes",
    "preUpdate",
    "update",
    "preRender",
    "render",
    "postRender",
  ];
function py(e, t) {
  let n = new Set(),
    r = new Set(),
    i = !1,
    a = !1;
  const o = new WeakSet();
  let l = { delta: 0, timestamp: 0, isProcessing: !1 };
  function c(d) {
    (o.has(d) && (u.schedule(d), e()), d(l));
  }
  const u = {
    schedule: (d, h = !1, f = !1) => {
      const y = f && i ? n : r;
      return (h && o.add(d), y.has(d) || y.add(d), d);
    },
    cancel: (d) => {
      (r.delete(d), o.delete(d));
    },
    process: (d) => {
      if (((l = d), i)) {
        a = !0;
        return;
      }
      ((i = !0),
        ([n, r] = [r, n]),
        n.forEach(c),
        n.clear(),
        (i = !1),
        a && ((a = !1), u.process(d)));
    },
  };
  return u;
}
const gy = 40;
function ip(e, t) {
  let n = !1,
    r = !0;
  const i = { delta: 0, timestamp: 0, isProcessing: !1 },
    a = () => (n = !0),
    o = Fi.reduce((p, v) => ((p[v] = py(a)), p), {}),
    {
      setup: l,
      read: c,
      resolveKeyframes: u,
      preUpdate: d,
      update: h,
      preRender: f,
      render: x,
      postRender: y,
    } = o,
    w = () => {
      const p = jt.useManualTiming ? i.timestamp : performance.now();
      ((n = !1),
        jt.useManualTiming || (i.delta = r ? 1e3 / 60 : Math.max(Math.min(p - i.timestamp, gy), 1)),
        (i.timestamp = p),
        (i.isProcessing = !0),
        l.process(i),
        c.process(i),
        u.process(i),
        d.process(i),
        h.process(i),
        f.process(i),
        x.process(i),
        y.process(i),
        (i.isProcessing = !1),
        n && t && ((r = !1), e(w)));
    },
    k = () => {
      ((n = !0), (r = !0), i.isProcessing || e(w));
    };
  return {
    schedule: Fi.reduce((p, v) => {
      const j = o[v];
      return ((p[v] = (C, M = !1, S = !1) => (n || k(), j.schedule(C, M, S))), p);
    }, {}),
    cancel: (p) => {
      for (let v = 0; v < Fi.length; v++) o[Fi[v]].cancel(p);
    },
    state: i,
    steps: o,
  };
}
const {
  schedule: W,
  cancel: $t,
  state: fe,
  steps: La,
} = ip(typeof requestAnimationFrame < "u" ? requestAnimationFrame : We, !0);
let ts;
function xy() {
  ts = void 0;
}
const be = {
    now: () => (
      ts === void 0 &&
        be.set(fe.isProcessing || jt.useManualTiming ? fe.timestamp : performance.now()),
      ts
    ),
    set: (e) => {
      ((ts = e), queueMicrotask(xy));
    },
  },
  sp = (e) => (t) => typeof t == "string" && t.startsWith(e),
  ap = sp("--"),
  yy = sp("var(--"),
  kc = (e) => (yy(e) ? vy.test(e.split("/*")[0].trim()) : !1),
  vy = /var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu;
function ad(e) {
  return typeof e != "string" ? !1 : e.split("/*")[0].includes("var(--");
}
const cr = { test: (e) => typeof e == "number", parse: parseFloat, transform: (e) => e },
  ii = { ...cr, transform: (e) => ut(0, 1, e) },
  Hi = { ...cr, default: 1 },
  Lr = (e) => Math.round(e * 1e5) / 1e5,
  Sc = /-?(?:\d+(?:\.\d+)?|\.\d+)/gu;
function wy(e) {
  return e == null;
}
const by =
    /^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,
  Cc = (e, t) => (n) =>
    !!(
      (typeof n == "string" && by.test(n) && n.startsWith(e)) ||
      (t && !wy(n) && Object.prototype.hasOwnProperty.call(n, t))
    ),
  op = (e, t, n) => (r) => {
    if (typeof r != "string") return r;
    const [i, a, o, l] = r.match(Sc);
    return {
      [e]: parseFloat(i),
      [t]: parseFloat(a),
      [n]: parseFloat(o),
      alpha: l !== void 0 ? parseFloat(l) : 1,
    };
  },
  jy = (e) => ut(0, 255, e),
  _a = { ...cr, transform: (e) => Math.round(jy(e)) },
  dn = {
    test: Cc("rgb", "red"),
    parse: op("red", "green", "blue"),
    transform: ({ red: e, green: t, blue: n, alpha: r = 1 }) =>
      "rgba(" +
      _a.transform(e) +
      ", " +
      _a.transform(t) +
      ", " +
      _a.transform(n) +
      ", " +
      Lr(ii.transform(r)) +
      ")",
  };
function Ny(e) {
  let t = "",
    n = "",
    r = "",
    i = "";
  return (
    e.length > 5
      ? ((t = e.substring(1, 3)),
        (n = e.substring(3, 5)),
        (r = e.substring(5, 7)),
        (i = e.substring(7, 9)))
      : ((t = e.substring(1, 2)),
        (n = e.substring(2, 3)),
        (r = e.substring(3, 4)),
        (i = e.substring(4, 5)),
        (t += t),
        (n += n),
        (r += r),
        (i += i)),
    {
      red: parseInt(t, 16),
      green: parseInt(n, 16),
      blue: parseInt(r, 16),
      alpha: i ? parseInt(i, 16) / 255 : 1,
    }
  );
}
const Go = { test: Cc("#"), parse: Ny, transform: dn.transform },
  xi = (e) => ({
    test: (t) => typeof t == "string" && t.endsWith(e) && t.split(" ").length === 1,
    parse: parseFloat,
    transform: (t) => `${t}${e}`,
  }),
  St = xi("deg"),
  ct = xi("%"),
  D = xi("px"),
  ky = xi("vh"),
  Sy = xi("vw"),
  od = { ...ct, parse: (e) => ct.parse(e) / 100, transform: (e) => ct.transform(e * 100) },
  Hn = {
    test: Cc("hsl", "hue"),
    parse: op("hue", "saturation", "lightness"),
    transform: ({ hue: e, saturation: t, lightness: n, alpha: r = 1 }) =>
      "hsla(" +
      Math.round(e) +
      ", " +
      ct.transform(Lr(t)) +
      ", " +
      ct.transform(Lr(n)) +
      ", " +
      Lr(ii.transform(r)) +
      ")",
  },
  re = {
    test: (e) => dn.test(e) || Go.test(e) || Hn.test(e),
    parse: (e) => (dn.test(e) ? dn.parse(e) : Hn.test(e) ? Hn.parse(e) : Go.parse(e)),
    transform: (e) =>
      typeof e == "string" ? e : e.hasOwnProperty("red") ? dn.transform(e) : Hn.transform(e),
    getAnimatableNone: (e) => {
      const t = re.parse(e);
      return ((t.alpha = 0), re.transform(t));
    },
  },
  Cy =
    /(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;
function Ty(e) {
  return (
    isNaN(e) && typeof e == "string" && (e.match(Sc)?.length || 0) + (e.match(Cy)?.length || 0) > 0
  );
}
const lp = "number",
  cp = "color",
  My = "var",
  Py = "var(",
  ld = "${}",
  Ey =
    /var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;
function si(e) {
  const t = e.toString(),
    n = [],
    r = { color: [], number: [], var: [] },
    i = [];
  let a = 0;
  const l = t
    .replace(
      Ey,
      (c) => (
        re.test(c)
          ? (r.color.push(a), i.push(cp), n.push(re.parse(c)))
          : c.startsWith(Py)
            ? (r.var.push(a), i.push(My), n.push(c))
            : (r.number.push(a), i.push(lp), n.push(parseFloat(c))),
        ++a,
        ld
      ),
    )
    .split(ld);
  return { values: n, split: l, indexes: r, types: i };
}
function up(e) {
  return si(e).values;
}
function dp(e) {
  const { split: t, types: n } = si(e),
    r = t.length;
  return (i) => {
    let a = "";
    for (let o = 0; o < r; o++)
      if (((a += t[o]), i[o] !== void 0)) {
        const l = n[o];
        l === lp ? (a += Lr(i[o])) : l === cp ? (a += re.transform(i[o])) : (a += i[o]);
      }
    return a;
  };
}
const Dy = (e) => (typeof e == "number" ? 0 : re.test(e) ? re.getAnimatableNone(e) : e);
function Ay(e) {
  const t = up(e);
  return dp(e)(t.map(Dy));
}
const Wt = { test: Ty, parse: up, createTransformer: dp, getAnimatableNone: Ay };
function za(e, t, n) {
  return (
    n < 0 && (n += 1),
    n > 1 && (n -= 1),
    n < 1 / 6 ? e + (t - e) * 6 * n : n < 1 / 2 ? t : n < 2 / 3 ? e + (t - e) * (2 / 3 - n) * 6 : e
  );
}
function Iy({ hue: e, saturation: t, lightness: n, alpha: r }) {
  ((e /= 360), (t /= 100), (n /= 100));
  let i = 0,
    a = 0,
    o = 0;
  if (!t) i = a = o = n;
  else {
    const l = n < 0.5 ? n * (1 + t) : n + t - n * t,
      c = 2 * n - l;
    ((i = za(c, l, e + 1 / 3)), (a = za(c, l, e)), (o = za(c, l, e - 1 / 3)));
  }
  return {
    red: Math.round(i * 255),
    green: Math.round(a * 255),
    blue: Math.round(o * 255),
    alpha: r,
  };
}
function Ps(e, t) {
  return (n) => (n > 0 ? t : e);
}
const K = (e, t, n) => e + (t - e) * n,
  Fa = (e, t, n) => {
    const r = e * e,
      i = n * (t * t - r) + r;
    return i < 0 ? 0 : Math.sqrt(i);
  },
  Ry = [Go, dn, Hn],
  Vy = (e) => Ry.find((t) => t.test(e));
function cd(e) {
  const t = Vy(e);
  if (!t) return !1;
  let n = t.parse(e);
  return (t === Hn && (n = Iy(n)), n);
}
const ud = (e, t) => {
    const n = cd(e),
      r = cd(t);
    if (!n || !r) return Ps(e, t);
    const i = { ...n };
    return (a) => (
      (i.red = Fa(n.red, r.red, a)),
      (i.green = Fa(n.green, r.green, a)),
      (i.blue = Fa(n.blue, r.blue, a)),
      (i.alpha = K(n.alpha, r.alpha, a)),
      dn.transform(i)
    );
  },
  Xo = new Set(["none", "hidden"]);
function Ly(e, t) {
  return Xo.has(e) ? (n) => (n <= 0 ? e : t) : (n) => (n >= 1 ? t : e);
}
function _y(e, t) {
  return (n) => K(e, t, n);
}
function Tc(e) {
  return typeof e == "number"
    ? _y
    : typeof e == "string"
      ? kc(e)
        ? Ps
        : re.test(e)
          ? ud
          : Hy
      : Array.isArray(e)
        ? fp
        : typeof e == "object"
          ? re.test(e)
            ? ud
            : zy
          : Ps;
}
function fp(e, t) {
  const n = [...e],
    r = n.length,
    i = e.map((a, o) => Tc(a)(a, t[o]));
  return (a) => {
    for (let o = 0; o < r; o++) n[o] = i[o](a);
    return n;
  };
}
function zy(e, t) {
  const n = { ...e, ...t },
    r = {};
  for (const i in n) e[i] !== void 0 && t[i] !== void 0 && (r[i] = Tc(e[i])(e[i], t[i]));
  return (i) => {
    for (const a in r) n[a] = r[a](i);
    return n;
  };
}
function Fy(e, t) {
  const n = [],
    r = { color: 0, var: 0, number: 0 };
  for (let i = 0; i < t.values.length; i++) {
    const a = t.types[i],
      o = e.indexes[a][r[a]],
      l = e.values[o] ?? 0;
    ((n[i] = l), r[a]++);
  }
  return n;
}
const Hy = (e, t) => {
  const n = Wt.createTransformer(t),
    r = si(e),
    i = si(t);
  return r.indexes.var.length === i.indexes.var.length &&
    r.indexes.color.length === i.indexes.color.length &&
    r.indexes.number.length >= i.indexes.number.length
    ? (Xo.has(e) && !i.values.length) || (Xo.has(t) && !r.values.length)
      ? Ly(e, t)
      : pi(fp(Fy(r, i), i.values), n)
    : Ps(e, t);
};
function hp(e, t, n) {
  return typeof e == "number" && typeof t == "number" && typeof n == "number"
    ? K(e, t, n)
    : Tc(e)(e, t);
}
const By = (e) => {
    const t = ({ timestamp: n }) => e(n);
    return {
      start: (n = !0) => W.update(t, n),
      stop: () => $t(t),
      now: () => (fe.isProcessing ? fe.timestamp : be.now()),
    };
  },
  mp = (e, t, n = 10) => {
    let r = "";
    const i = Math.max(Math.round(t / n), 2);
    for (let a = 0; a < i; a++) r += Math.round(e(a / (i - 1)) * 1e4) / 1e4 + ", ";
    return `linear(${r.substring(0, r.length - 2)})`;
  },
  Es = 2e4;
function Mc(e) {
  let t = 0;
  const n = 50;
  let r = e.next(t);
  for (; !r.done && t < Es;) ((t += n), (r = e.next(t)));
  return t >= Es ? 1 / 0 : t;
}
function Oy(e, t = 100, n) {
  const r = n({ ...e, keyframes: [0, t] }),
    i = Math.min(Mc(r), Es);
  return { type: "keyframes", ease: (a) => r.next(i * a).value / t, duration: Ue(i) };
}
const Uy = 5;
function pp(e, t, n) {
  const r = Math.max(t - Uy, 0);
  return Xm(n - e(r), t - r);
}
const Q = {
    stiffness: 100,
    damping: 10,
    mass: 1,
    velocity: 0,
    duration: 800,
    bounce: 0.3,
    visualDuration: 0.3,
    restSpeed: { granular: 0.01, default: 2 },
    restDelta: { granular: 0.005, default: 0.5 },
    minDuration: 0.01,
    maxDuration: 10,
    minDamping: 0.05,
    maxDamping: 1,
  },
  Ha = 0.001;
function $y({
  duration: e = Q.duration,
  bounce: t = Q.bounce,
  velocity: n = Q.velocity,
  mass: r = Q.mass,
}) {
  let i,
    a,
    o = 1 - t;
  ((o = ut(Q.minDamping, Q.maxDamping, o)),
    (e = ut(Q.minDuration, Q.maxDuration, Ue(e))),
    o < 1
      ? ((i = (u) => {
          const d = u * o,
            h = d * e,
            f = d - n,
            x = Yo(u, o),
            y = Math.exp(-h);
          return Ha - (f / x) * y;
        }),
        (a = (u) => {
          const h = u * o * e,
            f = h * n + n,
            x = Math.pow(o, 2) * Math.pow(u, 2) * e,
            y = Math.exp(-h),
            w = Yo(Math.pow(u, 2), o);
          return ((-i(u) + Ha > 0 ? -1 : 1) * ((f - x) * y)) / w;
        }))
      : ((i = (u) => {
          const d = Math.exp(-u * e),
            h = (u - n) * e + 1;
          return -Ha + d * h;
        }),
        (a = (u) => {
          const d = Math.exp(-u * e),
            h = (n - u) * (e * e);
          return d * h;
        })));
  const l = 5 / e,
    c = Gy(i, a, l);
  if (((e = xt(e)), isNaN(c))) return { stiffness: Q.stiffness, damping: Q.damping, duration: e };
  {
    const u = Math.pow(c, 2) * r;
    return { stiffness: u, damping: o * 2 * Math.sqrt(r * u), duration: e };
  }
}
const Wy = 12;
function Gy(e, t, n) {
  let r = n;
  for (let i = 1; i < Wy; i++) r = r - e(r) / t(r);
  return r;
}
function Yo(e, t) {
  return e * Math.sqrt(1 - t * t);
}
const Xy = ["duration", "bounce"],
  Yy = ["stiffness", "damping", "mass"];
function dd(e, t) {
  return t.some((n) => e[n] !== void 0);
}
function Zy(e) {
  let t = {
    velocity: Q.velocity,
    stiffness: Q.stiffness,
    damping: Q.damping,
    mass: Q.mass,
    isResolvedFromDuration: !1,
    ...e,
  };
  if (!dd(e, Yy) && dd(e, Xy))
    if (e.visualDuration) {
      const n = e.visualDuration,
        r = (2 * Math.PI) / (n * 1.2),
        i = r * r,
        a = 2 * ut(0.05, 1, 1 - (e.bounce || 0)) * Math.sqrt(i);
      t = { ...t, mass: Q.mass, stiffness: i, damping: a };
    } else {
      const n = $y(e);
      ((t = { ...t, ...n, mass: Q.mass }), (t.isResolvedFromDuration = !0));
    }
  return t;
}
function Ds(e = Q.visualDuration, t = Q.bounce) {
  const n = typeof e != "object" ? { visualDuration: e, keyframes: [0, 1], bounce: t } : e;
  let { restSpeed: r, restDelta: i } = n;
  const a = n.keyframes[0],
    o = n.keyframes[n.keyframes.length - 1],
    l = { done: !1, value: a },
    {
      stiffness: c,
      damping: u,
      mass: d,
      duration: h,
      velocity: f,
      isResolvedFromDuration: x,
    } = Zy({ ...n, velocity: -Ue(n.velocity || 0) }),
    y = f || 0,
    w = u / (2 * Math.sqrt(c * d)),
    k = o - a,
    g = Ue(Math.sqrt(c / d)),
    m = Math.abs(k) < 5;
  (r || (r = m ? Q.restSpeed.granular : Q.restSpeed.default),
    i || (i = m ? Q.restDelta.granular : Q.restDelta.default));
  let p;
  if (w < 1) {
    const j = Yo(g, w);
    p = (C) => {
      const M = Math.exp(-w * g * C);
      return o - M * (((y + w * g * k) / j) * Math.sin(j * C) + k * Math.cos(j * C));
    };
  } else if (w === 1) p = (j) => o - Math.exp(-g * j) * (k + (y + g * k) * j);
  else {
    const j = g * Math.sqrt(w * w - 1);
    p = (C) => {
      const M = Math.exp(-w * g * C),
        S = Math.min(j * C, 300);
      return o - (M * ((y + w * g * k) * Math.sinh(S) + j * k * Math.cosh(S))) / j;
    };
  }
  const v = {
    calculatedDuration: (x && h) || null,
    next: (j) => {
      const C = p(j);
      if (x) l.done = j >= h;
      else {
        let M = j === 0 ? y : 0;
        w < 1 && (M = j === 0 ? xt(y) : pp(p, j, C));
        const S = Math.abs(M) <= r,
          R = Math.abs(o - C) <= i;
        l.done = S && R;
      }
      return ((l.value = l.done ? o : C), l);
    },
    toString: () => {
      const j = Math.min(Mc(v), Es),
        C = mp((M) => v.next(j * M).value, j, 30);
      return j + "ms " + C;
    },
    toTransition: () => {},
  };
  return v;
}
Ds.applyToOptions = (e) => {
  const t = Oy(e, 100, Ds);
  return ((e.ease = t.ease), (e.duration = xt(t.duration)), (e.type = "keyframes"), e);
};
function Zo({
  keyframes: e,
  velocity: t = 0,
  power: n = 0.8,
  timeConstant: r = 325,
  bounceDamping: i = 10,
  bounceStiffness: a = 500,
  modifyTarget: o,
  min: l,
  max: c,
  restDelta: u = 0.5,
  restSpeed: d,
}) {
  const h = e[0],
    f = { done: !1, value: h },
    x = (S) => (l !== void 0 && S < l) || (c !== void 0 && S > c),
    y = (S) => (l === void 0 ? c : c === void 0 || Math.abs(l - S) < Math.abs(c - S) ? l : c);
  let w = n * t;
  const k = h + w,
    g = o === void 0 ? k : o(k);
  g !== k && (w = g - h);
  const m = (S) => -w * Math.exp(-S / r),
    p = (S) => g + m(S),
    v = (S) => {
      const R = m(S),
        I = p(S);
      ((f.done = Math.abs(R) <= u), (f.value = f.done ? g : I));
    };
  let j, C;
  const M = (S) => {
    x(f.value) &&
      ((j = S),
      (C = Ds({
        keyframes: [f.value, y(f.value)],
        velocity: pp(p, S, f.value),
        damping: i,
        stiffness: a,
        restDelta: u,
        restSpeed: d,
      })));
  };
  return (
    M(0),
    {
      calculatedDuration: null,
      next: (S) => {
        let R = !1;
        return (
          !C && j === void 0 && ((R = !0), v(S), M(S)),
          j !== void 0 && S >= j ? C.next(S - j) : (!R && v(S), f)
        );
      },
    }
  );
}
function Ky(e, t, n) {
  const r = [],
    i = n || jt.mix || hp,
    a = e.length - 1;
  for (let o = 0; o < a; o++) {
    let l = i(e[o], e[o + 1]);
    if (t) {
      const c = Array.isArray(t) ? t[o] || We : t;
      l = pi(c, l);
    }
    r.push(l);
  }
  return r;
}
function qy(e, t, { clamp: n = !0, ease: r, mixer: i } = {}) {
  const a = e.length;
  if ((vc(a === t.length), a === 1)) return () => t[0];
  if (a === 2 && t[0] === t[1]) return () => t[1];
  const o = e[0] === e[1];
  e[0] > e[a - 1] && ((e = [...e].reverse()), (t = [...t].reverse()));
  const l = Ky(t, r, i),
    c = l.length,
    u = (d) => {
      if (o && d < e[0]) return t[0];
      let h = 0;
      if (c > 1) for (; h < e.length - 2 && !(d < e[h + 1]); h++);
      const f = ri(e[h], e[h + 1], d);
      return l[h](f);
    };
  return n ? (d) => u(ut(e[0], e[a - 1], d)) : u;
}
function Jy(e, t) {
  const n = e[e.length - 1];
  for (let r = 1; r <= t; r++) {
    const i = ri(0, t, r);
    e.push(K(n, 1, i));
  }
}
function Qy(e) {
  const t = [0];
  return (Jy(t, e.length - 1), t);
}
function ev(e, t) {
  return e.map((n) => n * t);
}
function tv(e, t) {
  return e.map(() => t || np).splice(0, e.length - 1);
}
function _r({ duration: e = 300, keyframes: t, times: n, ease: r = "easeInOut" }) {
  const i = fy(r) ? r.map(sd) : sd(r),
    a = { done: !1, value: t[0] },
    o = ev(n && n.length === t.length ? n : Qy(t), e),
    l = qy(o, t, { ease: Array.isArray(i) ? i : tv(t, i) });
  return { calculatedDuration: e, next: (c) => ((a.value = l(c)), (a.done = c >= e), a) };
}
const nv = (e) => e !== null;
function Pc(e, { repeat: t, repeatType: n = "loop" }, r, i = 1) {
  const a = e.filter(nv),
    l = i < 0 || (t && n !== "loop" && t % 2 === 1) ? 0 : a.length - 1;
  return !l || r === void 0 ? a[l] : r;
}
const rv = { decay: Zo, inertia: Zo, tween: _r, keyframes: _r, spring: Ds };
function gp(e) {
  typeof e.type == "string" && (e.type = rv[e.type]);
}
class Ec {
  constructor() {
    this.updateFinished();
  }
  get finished() {
    return this._finished;
  }
  updateFinished() {
    this._finished = new Promise((t) => {
      this.resolve = t;
    });
  }
  notifyFinished() {
    this.resolve();
  }
  then(t, n) {
    return this.finished.then(t, n);
  }
}
const iv = (e) => e / 100;
class Dc extends Ec {
  constructor(t) {
    (super(),
      (this.state = "idle"),
      (this.startTime = null),
      (this.isStopped = !1),
      (this.currentTime = 0),
      (this.holdTime = null),
      (this.playbackSpeed = 1),
      (this.stop = () => {
        const { motionValue: n } = this.options;
        (n && n.updatedAt !== be.now() && this.tick(be.now()),
          (this.isStopped = !0),
          this.state !== "idle" && (this.teardown(), this.options.onStop?.()));
      }),
      (this.options = t),
      this.initAnimation(),
      this.play(),
      t.autoplay === !1 && this.pause());
  }
  initAnimation() {
    const { options: t } = this;
    gp(t);
    const { type: n = _r, repeat: r = 0, repeatDelay: i = 0, repeatType: a, velocity: o = 0 } = t;
    let { keyframes: l } = t;
    const c = n || _r;
    c !== _r &&
      typeof l[0] != "number" &&
      ((this.mixKeyframes = pi(iv, hp(l[0], l[1]))), (l = [0, 100]));
    const u = c({ ...t, keyframes: l });
    (a === "mirror" &&
      (this.mirroredGenerator = c({ ...t, keyframes: [...l].reverse(), velocity: -o })),
      u.calculatedDuration === null && (u.calculatedDuration = Mc(u)));
    const { calculatedDuration: d } = u;
    ((this.calculatedDuration = d),
      (this.resolvedDuration = d + i),
      (this.totalDuration = this.resolvedDuration * (r + 1) - i),
      (this.generator = u));
  }
  updateTime(t) {
    const n = Math.round(t - this.startTime) * this.playbackSpeed;
    this.holdTime !== null ? (this.currentTime = this.holdTime) : (this.currentTime = n);
  }
  tick(t, n = !1) {
    const {
      generator: r,
      totalDuration: i,
      mixKeyframes: a,
      mirroredGenerator: o,
      resolvedDuration: l,
      calculatedDuration: c,
    } = this;
    if (this.startTime === null) return r.next(0);
    const {
      delay: u = 0,
      keyframes: d,
      repeat: h,
      repeatType: f,
      repeatDelay: x,
      type: y,
      onUpdate: w,
      finalKeyframe: k,
    } = this.options;
    (this.speed > 0
      ? (this.startTime = Math.min(this.startTime, t))
      : this.speed < 0 && (this.startTime = Math.min(t - i / this.speed, this.startTime)),
      n ? (this.currentTime = t) : this.updateTime(t));
    const g = this.currentTime - u * (this.playbackSpeed >= 0 ? 1 : -1),
      m = this.playbackSpeed >= 0 ? g < 0 : g > i;
    ((this.currentTime = Math.max(g, 0)),
      this.state === "finished" && this.holdTime === null && (this.currentTime = i));
    let p = this.currentTime,
      v = r;
    if (h) {
      const S = Math.min(this.currentTime, i) / l;
      let R = Math.floor(S),
        I = S % 1;
      (!I && S >= 1 && (I = 1),
        I === 1 && R--,
        (R = Math.min(R, h + 1)),
        !!(R % 2) &&
          (f === "reverse" ? ((I = 1 - I), x && (I -= x / l)) : f === "mirror" && (v = o)),
        (p = ut(0, 1, I) * l));
    }
    const j = m ? { done: !1, value: d[0] } : v.next(p);
    a && (j.value = a(j.value));
    let { done: C } = j;
    !m &&
      c !== null &&
      (C = this.playbackSpeed >= 0 ? this.currentTime >= i : this.currentTime <= 0);
    const M =
      this.holdTime === null && (this.state === "finished" || (this.state === "running" && C));
    return (
      M && y !== Zo && (j.value = Pc(d, this.options, k, this.speed)),
      w && w(j.value),
      M && this.finish(),
      j
    );
  }
  then(t, n) {
    return this.finished.then(t, n);
  }
  get duration() {
    return Ue(this.calculatedDuration);
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + Ue(t);
  }
  get time() {
    return Ue(this.currentTime);
  }
  set time(t) {
    ((t = xt(t)),
      (this.currentTime = t),
      this.startTime === null || this.holdTime !== null || this.playbackSpeed === 0
        ? (this.holdTime = t)
        : this.driver && (this.startTime = this.driver.now() - t / this.playbackSpeed),
      this.driver?.start(!1));
  }
  get speed() {
    return this.playbackSpeed;
  }
  set speed(t) {
    this.updateTime(be.now());
    const n = this.playbackSpeed !== t;
    ((this.playbackSpeed = t), n && (this.time = Ue(this.currentTime)));
  }
  play() {
    if (this.isStopped) return;
    const { driver: t = By, startTime: n } = this.options;
    (this.driver || (this.driver = t((i) => this.tick(i))), this.options.onPlay?.());
    const r = this.driver.now();
    (this.state === "finished"
      ? (this.updateFinished(), (this.startTime = r))
      : this.holdTime !== null
        ? (this.startTime = r - this.holdTime)
        : this.startTime || (this.startTime = n ?? r),
      this.state === "finished" && this.speed < 0 && (this.startTime += this.calculatedDuration),
      (this.holdTime = null),
      (this.state = "running"),
      this.driver.start());
  }
  pause() {
    ((this.state = "paused"), this.updateTime(be.now()), (this.holdTime = this.currentTime));
  }
  complete() {
    (this.state !== "running" && this.play(), (this.state = "finished"), (this.holdTime = null));
  }
  finish() {
    (this.notifyFinished(),
      this.teardown(),
      (this.state = "finished"),
      this.options.onComplete?.());
  }
  cancel() {
    ((this.holdTime = null),
      (this.startTime = 0),
      this.tick(0),
      this.teardown(),
      this.options.onCancel?.());
  }
  teardown() {
    ((this.state = "idle"), this.stopDriver(), (this.startTime = this.holdTime = null));
  }
  stopDriver() {
    this.driver && (this.driver.stop(), (this.driver = void 0));
  }
  sample(t) {
    return ((this.startTime = 0), this.tick(t, !0));
  }
  attachTimeline(t) {
    return (
      this.options.allowFlatten &&
        ((this.options.type = "keyframes"), (this.options.ease = "linear"), this.initAnimation()),
      this.driver?.stop(),
      t.observe(this)
    );
  }
}
function sv(e) {
  for (let t = 1; t < e.length; t++) e[t] ?? (e[t] = e[t - 1]);
}
const fn = (e) => (e * 180) / Math.PI,
  Ko = (e) => {
    const t = fn(Math.atan2(e[1], e[0]));
    return qo(t);
  },
  av = {
    x: 4,
    y: 5,
    translateX: 4,
    translateY: 5,
    scaleX: 0,
    scaleY: 3,
    scale: (e) => (Math.abs(e[0]) + Math.abs(e[3])) / 2,
    rotate: Ko,
    rotateZ: Ko,
    skewX: (e) => fn(Math.atan(e[1])),
    skewY: (e) => fn(Math.atan(e[2])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[2])) / 2,
  },
  qo = (e) => ((e = e % 360), e < 0 && (e += 360), e),
  fd = Ko,
  hd = (e) => Math.sqrt(e[0] * e[0] + e[1] * e[1]),
  md = (e) => Math.sqrt(e[4] * e[4] + e[5] * e[5]),
  ov = {
    x: 12,
    y: 13,
    z: 14,
    translateX: 12,
    translateY: 13,
    translateZ: 14,
    scaleX: hd,
    scaleY: md,
    scale: (e) => (hd(e) + md(e)) / 2,
    rotateX: (e) => qo(fn(Math.atan2(e[6], e[5]))),
    rotateY: (e) => qo(fn(Math.atan2(-e[2], e[0]))),
    rotateZ: fd,
    rotate: fd,
    skewX: (e) => fn(Math.atan(e[4])),
    skewY: (e) => fn(Math.atan(e[1])),
    skew: (e) => (Math.abs(e[1]) + Math.abs(e[4])) / 2,
  };
function Jo(e) {
  return e.includes("scale") ? 1 : 0;
}
function Qo(e, t) {
  if (!e || e === "none") return Jo(t);
  const n = e.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);
  let r, i;
  if (n) ((r = ov), (i = n));
  else {
    const l = e.match(/^matrix\(([-\d.e\s,]+)\)$/u);
    ((r = av), (i = l));
  }
  if (!i) return Jo(t);
  const a = r[t],
    o = i[1].split(",").map(cv);
  return typeof a == "function" ? a(o) : o[a];
}
const lv = (e, t) => {
  const { transform: n = "none" } = getComputedStyle(e);
  return Qo(n, t);
};
function cv(e) {
  return parseFloat(e.trim());
}
const ur = [
    "transformPerspective",
    "x",
    "y",
    "z",
    "translateX",
    "translateY",
    "translateZ",
    "scale",
    "scaleX",
    "scaleY",
    "rotate",
    "rotateX",
    "rotateY",
    "rotateZ",
    "skew",
    "skewX",
    "skewY",
  ],
  dr = new Set(ur),
  pd = (e) => e === cr || e === D,
  uv = new Set(["x", "y", "z"]),
  dv = ur.filter((e) => !uv.has(e));
function fv(e) {
  const t = [];
  return (
    dv.forEach((n) => {
      const r = e.getValue(n);
      r !== void 0 && (t.push([n, r.get()]), r.set(n.startsWith("scale") ? 1 : 0));
    }),
    t
  );
}
const At = {
  width: ({ x: e }, { paddingLeft: t = "0", paddingRight: n = "0" }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  height: ({ y: e }, { paddingTop: t = "0", paddingBottom: n = "0" }) =>
    e.max - e.min - parseFloat(t) - parseFloat(n),
  top: (e, { top: t }) => parseFloat(t),
  left: (e, { left: t }) => parseFloat(t),
  bottom: ({ y: e }, { top: t }) => parseFloat(t) + (e.max - e.min),
  right: ({ x: e }, { left: t }) => parseFloat(t) + (e.max - e.min),
  x: (e, { transform: t }) => Qo(t, "x"),
  y: (e, { transform: t }) => Qo(t, "y"),
};
At.translateX = At.x;
At.translateY = At.y;
const pn = new Set();
let el = !1,
  tl = !1,
  nl = !1;
function xp() {
  if (tl) {
    const e = Array.from(pn).filter((r) => r.needsMeasurement),
      t = new Set(e.map((r) => r.element)),
      n = new Map();
    (t.forEach((r) => {
      const i = fv(r);
      i.length && (n.set(r, i), r.render());
    }),
      e.forEach((r) => r.measureInitialState()),
      t.forEach((r) => {
        r.render();
        const i = n.get(r);
        i &&
          i.forEach(([a, o]) => {
            r.getValue(a)?.set(o);
          });
      }),
      e.forEach((r) => r.measureEndState()),
      e.forEach((r) => {
        r.suspendedScrollY !== void 0 && window.scrollTo(0, r.suspendedScrollY);
      }));
  }
  ((tl = !1), (el = !1), pn.forEach((e) => e.complete(nl)), pn.clear());
}
function yp() {
  pn.forEach((e) => {
    (e.readKeyframes(), e.needsMeasurement && (tl = !0));
  });
}
function hv() {
  ((nl = !0), yp(), xp(), (nl = !1));
}
class Ac {
  constructor(t, n, r, i, a, o = !1) {
    ((this.state = "pending"),
      (this.isAsync = !1),
      (this.needsMeasurement = !1),
      (this.unresolvedKeyframes = [...t]),
      (this.onComplete = n),
      (this.name = r),
      (this.motionValue = i),
      (this.element = a),
      (this.isAsync = o));
  }
  scheduleResolve() {
    ((this.state = "scheduled"),
      this.isAsync
        ? (pn.add(this), el || ((el = !0), W.read(yp), W.resolveKeyframes(xp)))
        : (this.readKeyframes(), this.complete()));
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, name: n, element: r, motionValue: i } = this;
    if (t[0] === null) {
      const a = i?.get(),
        o = t[t.length - 1];
      if (a !== void 0) t[0] = a;
      else if (r && n) {
        const l = r.readValue(n, o);
        l != null && (t[0] = l);
      }
      (t[0] === void 0 && (t[0] = o), i && a === void 0 && i.set(t[0]));
    }
    sv(t);
  }
  setFinalKeyframe() {}
  measureInitialState() {}
  renderEndStyles() {}
  measureEndState() {}
  complete(t = !1) {
    ((this.state = "complete"),
      this.onComplete(this.unresolvedKeyframes, this.finalKeyframe, t),
      pn.delete(this));
  }
  cancel() {
    this.state === "scheduled" && (pn.delete(this), (this.state = "pending"));
  }
  resume() {
    this.state === "pending" && this.scheduleResolve();
  }
}
const mv = (e) => e.startsWith("--");
function pv(e, t, n) {
  mv(t) ? e.style.setProperty(t, n) : (e.style[t] = n);
}
const gv = wc(() => window.ScrollTimeline !== void 0),
  xv = {};
function yv(e, t) {
  const n = wc(e);
  return () => xv[t] ?? n();
}
const vp = yv(() => {
    try {
      document.createElement("div").animate({ opacity: 0 }, { easing: "linear(0, 1)" });
    } catch {
      return !1;
    }
    return !0;
  }, "linearEasing"),
  Sr = ([e, t, n, r]) => `cubic-bezier(${e}, ${t}, ${n}, ${r})`,
  gd = {
    linear: "linear",
    ease: "ease",
    easeIn: "ease-in",
    easeOut: "ease-out",
    easeInOut: "ease-in-out",
    circIn: Sr([0, 0.65, 0.55, 1]),
    circOut: Sr([0.55, 0, 1, 0.45]),
    backIn: Sr([0.31, 0.01, 0.66, -0.59]),
    backOut: Sr([0.33, 1.53, 0.69, 0.99]),
  };
function wp(e, t) {
  if (e)
    return typeof e == "function"
      ? vp()
        ? mp(e, t)
        : "ease-out"
      : rp(e)
        ? Sr(e)
        : Array.isArray(e)
          ? e.map((n) => wp(n, t) || gd.easeOut)
          : gd[e];
}
function vv(
  e,
  t,
  n,
  {
    delay: r = 0,
    duration: i = 300,
    repeat: a = 0,
    repeatType: o = "loop",
    ease: l = "easeOut",
    times: c,
  } = {},
  u = void 0,
) {
  const d = { [t]: n };
  c && (d.offset = c);
  const h = wp(l, i);
  Array.isArray(h) && (d.easing = h);
  const f = {
    delay: r,
    duration: i,
    easing: Array.isArray(h) ? "linear" : h,
    fill: "both",
    iterations: a + 1,
    direction: o === "reverse" ? "alternate" : "normal",
  };
  return (u && (f.pseudoElement = u), e.animate(d, f));
}
function bp(e) {
  return typeof e == "function" && "applyToOptions" in e;
}
function wv({ type: e, ...t }) {
  return bp(e) && vp()
    ? e.applyToOptions(t)
    : (t.duration ?? (t.duration = 300), t.ease ?? (t.ease = "easeOut"), t);
}
class bv extends Ec {
  constructor(t) {
    if (
      (super(),
      (this.finishedTime = null),
      (this.isStopped = !1),
      (this.manualStartTime = null),
      !t)
    )
      return;
    const {
      element: n,
      name: r,
      keyframes: i,
      pseudoElement: a,
      allowFlatten: o = !1,
      finalKeyframe: l,
      onComplete: c,
    } = t;
    ((this.isPseudoElement = !!a),
      (this.allowFlatten = o),
      (this.options = t),
      vc(typeof t.type != "string"));
    const u = wv(t);
    ((this.animation = vv(n, r, i, u, a)),
      u.autoplay === !1 && this.animation.pause(),
      (this.animation.onfinish = () => {
        if (((this.finishedTime = this.time), !a)) {
          const d = Pc(i, this.options, l, this.speed);
          (this.updateMotionValue ? this.updateMotionValue(d) : pv(n, r, d),
            this.animation.cancel());
        }
        (c?.(), this.notifyFinished());
      }));
  }
  play() {
    this.isStopped ||
      ((this.manualStartTime = null),
      this.animation.play(),
      this.state === "finished" && this.updateFinished());
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.finish?.();
  }
  cancel() {
    try {
      this.animation.cancel();
    } catch {}
  }
  stop() {
    if (this.isStopped) return;
    this.isStopped = !0;
    const { state: t } = this;
    t === "idle" ||
      t === "finished" ||
      (this.updateMotionValue ? this.updateMotionValue() : this.commitStyles(),
      this.isPseudoElement || this.cancel());
  }
  commitStyles() {
    this.isPseudoElement || this.animation.commitStyles?.();
  }
  get duration() {
    const t = this.animation.effect?.getComputedTiming?.().duration || 0;
    return Ue(Number(t));
  }
  get iterationDuration() {
    const { delay: t = 0 } = this.options || {};
    return this.duration + Ue(t);
  }
  get time() {
    return Ue(Number(this.animation.currentTime) || 0);
  }
  set time(t) {
    ((this.manualStartTime = null),
      (this.finishedTime = null),
      (this.animation.currentTime = xt(t)));
  }
  get speed() {
    return this.animation.playbackRate;
  }
  set speed(t) {
    (t < 0 && (this.finishedTime = null), (this.animation.playbackRate = t));
  }
  get state() {
    return this.finishedTime !== null ? "finished" : this.animation.playState;
  }
  get startTime() {
    return this.manualStartTime ?? Number(this.animation.startTime);
  }
  set startTime(t) {
    this.manualStartTime = this.animation.startTime = t;
  }
  attachTimeline({ timeline: t, observe: n }) {
    return (
      this.allowFlatten && this.animation.effect?.updateTiming({ easing: "linear" }),
      (this.animation.onfinish = null),
      t && gv() ? ((this.animation.timeline = t), We) : n(this)
    );
  }
}
const jp = { anticipate: Qm, backInOut: Jm, circInOut: tp };
function jv(e) {
  return e in jp;
}
function Nv(e) {
  typeof e.ease == "string" && jv(e.ease) && (e.ease = jp[e.ease]);
}
const Ba = 10;
class kv extends bv {
  constructor(t) {
    (Nv(t),
      gp(t),
      super(t),
      t.startTime !== void 0 && (this.startTime = t.startTime),
      (this.options = t));
  }
  updateMotionValue(t) {
    const { motionValue: n, onUpdate: r, onComplete: i, element: a, ...o } = this.options;
    if (!n) return;
    if (t !== void 0) {
      n.set(t);
      return;
    }
    const l = new Dc({ ...o, autoplay: !1 }),
      c = Math.max(Ba, be.now() - this.startTime),
      u = ut(0, Ba, c - Ba);
    (n.setWithVelocity(l.sample(Math.max(0, c - u)).value, l.sample(c).value, u), l.stop());
  }
}
const xd = (e, t) =>
  t === "zIndex"
    ? !1
    : !!(
        typeof e == "number" ||
        Array.isArray(e) ||
        (typeof e == "string" && (Wt.test(e) || e === "0") && !e.startsWith("url("))
      );
function Sv(e) {
  const t = e[0];
  if (e.length === 1) return !0;
  for (let n = 0; n < e.length; n++) if (e[n] !== t) return !0;
}
function Cv(e, t, n, r) {
  const i = e[0];
  if (i === null) return !1;
  if (t === "display" || t === "visibility") return !0;
  const a = e[e.length - 1],
    o = xd(i, t),
    l = xd(a, t);
  return !o || !l ? !1 : Sv(e) || ((n === "spring" || bp(n)) && r);
}
function rl(e) {
  ((e.duration = 0), (e.type = "keyframes"));
}
const Tv = new Set(["opacity", "clipPath", "filter", "transform"]),
  Mv = wc(() => Object.hasOwnProperty.call(Element.prototype, "animate"));
function Pv(e) {
  const { motionValue: t, name: n, repeatDelay: r, repeatType: i, damping: a, type: o } = e;
  if (!(t?.owner?.current instanceof HTMLElement)) return !1;
  const { onUpdate: c, transformTemplate: u } = t.owner.getProps();
  return (
    Mv() &&
    n &&
    Tv.has(n) &&
    (n !== "transform" || !u) &&
    !c &&
    !r &&
    i !== "mirror" &&
    a !== 0 &&
    o !== "inertia"
  );
}
const Ev = 40;
class Dv extends Ec {
  constructor({
    autoplay: t = !0,
    delay: n = 0,
    type: r = "keyframes",
    repeat: i = 0,
    repeatDelay: a = 0,
    repeatType: o = "loop",
    keyframes: l,
    name: c,
    motionValue: u,
    element: d,
    ...h
  }) {
    (super(),
      (this.stop = () => {
        (this._animation && (this._animation.stop(), this.stopTimeline?.()),
          this.keyframeResolver?.cancel());
      }),
      (this.createdAt = be.now()));
    const f = {
        autoplay: t,
        delay: n,
        type: r,
        repeat: i,
        repeatDelay: a,
        repeatType: o,
        name: c,
        motionValue: u,
        element: d,
        ...h,
      },
      x = d?.KeyframeResolver || Ac;
    ((this.keyframeResolver = new x(
      l,
      (y, w, k) => this.onKeyframesResolved(y, w, f, !k),
      c,
      u,
      d,
    )),
      this.keyframeResolver?.scheduleResolve());
  }
  onKeyframesResolved(t, n, r, i) {
    this.keyframeResolver = void 0;
    const { name: a, type: o, velocity: l, delay: c, isHandoff: u, onUpdate: d } = r;
    ((this.resolvedAt = be.now()),
      Cv(t, a, o, l) ||
        ((jt.instantAnimations || !c) && d?.(Pc(t, r, n)),
        (t[0] = t[t.length - 1]),
        rl(r),
        (r.repeat = 0)));
    const f = {
        startTime: i
          ? this.resolvedAt
            ? this.resolvedAt - this.createdAt > Ev
              ? this.resolvedAt
              : this.createdAt
            : this.createdAt
          : void 0,
        finalKeyframe: n,
        ...r,
        keyframes: t,
      },
      x = !u && Pv(f),
      y = f.motionValue?.owner?.current,
      w = x ? new kv({ ...f, element: y }) : new Dc(f);
    (w.finished
      .then(() => {
        this.notifyFinished();
      })
      .catch(We),
      this.pendingTimeline &&
        ((this.stopTimeline = w.attachTimeline(this.pendingTimeline)),
        (this.pendingTimeline = void 0)),
      (this._animation = w));
  }
  get finished() {
    return this._animation ? this.animation.finished : this._finished;
  }
  then(t, n) {
    return this.finished.finally(t).then(() => {});
  }
  get animation() {
    return (this._animation || (this.keyframeResolver?.resume(), hv()), this._animation);
  }
  get duration() {
    return this.animation.duration;
  }
  get iterationDuration() {
    return this.animation.iterationDuration;
  }
  get time() {
    return this.animation.time;
  }
  set time(t) {
    this.animation.time = t;
  }
  get speed() {
    return this.animation.speed;
  }
  get state() {
    return this.animation.state;
  }
  set speed(t) {
    this.animation.speed = t;
  }
  get startTime() {
    return this.animation.startTime;
  }
  attachTimeline(t) {
    return (
      this._animation
        ? (this.stopTimeline = this.animation.attachTimeline(t))
        : (this.pendingTimeline = t),
      () => this.stop()
    );
  }
  play() {
    this.animation.play();
  }
  pause() {
    this.animation.pause();
  }
  complete() {
    this.animation.complete();
  }
  cancel() {
    (this._animation && this.animation.cancel(), this.keyframeResolver?.cancel());
  }
}
function Np(e, t, n, r = 0, i = 1) {
  const a = Array.from(e)
      .sort((u, d) => u.sortNodePosition(d))
      .indexOf(t),
    o = e.size,
    l = (o - 1) * r;
  return typeof n == "function" ? n(a, o) : i === 1 ? a * r : l - a * r;
}
const Av = /^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;
function Iv(e) {
  const t = Av.exec(e);
  if (!t) return [,];
  const [, n, r, i] = t;
  return [`--${n ?? r}`, i];
}
function kp(e, t, n = 1) {
  const [r, i] = Iv(e);
  if (!r) return;
  const a = window.getComputedStyle(t).getPropertyValue(r);
  if (a) {
    const o = a.trim();
    return $m(o) ? parseFloat(o) : o;
  }
  return kc(i) ? kp(i, t, n + 1) : i;
}
const Rv = { type: "spring", stiffness: 500, damping: 25, restSpeed: 10 },
  Vv = (e) => ({
    type: "spring",
    stiffness: 550,
    damping: e === 0 ? 2 * Math.sqrt(550) : 30,
    restSpeed: 10,
  }),
  Lv = { type: "keyframes", duration: 0.8 },
  _v = { type: "keyframes", ease: [0.25, 0.1, 0.35, 1], duration: 0.3 },
  zv = (e, { keyframes: t }) =>
    t.length > 2 ? Lv : dr.has(e) ? (e.startsWith("scale") ? Vv(t[1]) : Rv) : _v,
  Fv = (e) => e !== null;
function Hv(e, { repeat: t, repeatType: n = "loop" }, r) {
  const i = e.filter(Fv),
    a = t && n !== "loop" && t % 2 === 1 ? 0 : i.length - 1;
  return i[a];
}
function Ic(e, t) {
  return e?.[t] ?? e?.default ?? e;
}
function Bv({
  when: e,
  delay: t,
  delayChildren: n,
  staggerChildren: r,
  staggerDirection: i,
  repeat: a,
  repeatType: o,
  repeatDelay: l,
  from: c,
  elapsed: u,
  ...d
}) {
  return !!Object.keys(d).length;
}
const Rc =
  (e, t, n, r = {}, i, a) =>
  (o) => {
    const l = Ic(r, e) || {},
      c = l.delay || r.delay || 0;
    let { elapsed: u = 0 } = r;
    u = u - xt(c);
    const d = {
      keyframes: Array.isArray(n) ? n : [null, n],
      ease: "easeOut",
      velocity: t.getVelocity(),
      ...l,
      delay: -u,
      onUpdate: (f) => {
        (t.set(f), l.onUpdate && l.onUpdate(f));
      },
      onComplete: () => {
        (o(), l.onComplete && l.onComplete());
      },
      name: e,
      motionValue: t,
      element: a ? void 0 : i,
    };
    (Bv(l) || Object.assign(d, zv(e, d)),
      d.duration && (d.duration = xt(d.duration)),
      d.repeatDelay && (d.repeatDelay = xt(d.repeatDelay)),
      d.from !== void 0 && (d.keyframes[0] = d.from));
    let h = !1;
    if (
      ((d.type === !1 || (d.duration === 0 && !d.repeatDelay)) &&
        (rl(d), d.delay === 0 && (h = !0)),
      (jt.instantAnimations || jt.skipAnimations) && ((h = !0), rl(d), (d.delay = 0)),
      (d.allowFlatten = !l.type && !l.ease),
      h && !a && t.get() !== void 0)
    ) {
      const f = Hv(d.keyframes, l);
      if (f !== void 0) {
        W.update(() => {
          (d.onUpdate(f), d.onComplete());
        });
        return;
      }
    }
    return l.isSync ? new Dc(d) : new Dv(d);
  };
function yd(e) {
  const t = [{}, {}];
  return (
    e?.values.forEach((n, r) => {
      ((t[0][r] = n.get()), (t[1][r] = n.getVelocity()));
    }),
    t
  );
}
function Vc(e, t, n, r) {
  if (typeof t == "function") {
    const [i, a] = yd(r);
    t = t(n !== void 0 ? n : e.custom, i, a);
  }
  if ((typeof t == "string" && (t = e.variants && e.variants[t]), typeof t == "function")) {
    const [i, a] = yd(r);
    t = t(n !== void 0 ? n : e.custom, i, a);
  }
  return t;
}
function Kn(e, t, n) {
  const r = e.getProps();
  return Vc(r, t, n !== void 0 ? n : r.custom, e);
}
const Sp = new Set(["width", "height", "top", "left", "right", "bottom", ...ur]),
  vd = 30,
  Ov = (e) => !isNaN(parseFloat(e));
class Uv {
  constructor(t, n = {}) {
    ((this.canTrackVelocity = null),
      (this.events = {}),
      (this.updateAndNotify = (r) => {
        const i = be.now();
        if (
          (this.updatedAt !== i && this.setPrevFrameValue(),
          (this.prev = this.current),
          this.setCurrent(r),
          this.current !== this.prev && (this.events.change?.notify(this.current), this.dependents))
        )
          for (const a of this.dependents) a.dirty();
      }),
      (this.hasAnimated = !1),
      this.setCurrent(t),
      (this.owner = n.owner));
  }
  setCurrent(t) {
    ((this.current = t),
      (this.updatedAt = be.now()),
      this.canTrackVelocity === null && t !== void 0 && (this.canTrackVelocity = Ov(this.current)));
  }
  setPrevFrameValue(t = this.current) {
    ((this.prevFrameValue = t), (this.prevUpdatedAt = this.updatedAt));
  }
  onChange(t) {
    return this.on("change", t);
  }
  on(t, n) {
    this.events[t] || (this.events[t] = new bc());
    const r = this.events[t].add(n);
    return t === "change"
      ? () => {
          (r(),
            W.read(() => {
              this.events.change.getSize() || this.stop();
            }));
        }
      : r;
  }
  clearListeners() {
    for (const t in this.events) this.events[t].clear();
  }
  attach(t, n) {
    ((this.passiveEffect = t), (this.stopPassiveEffect = n));
  }
  set(t) {
    this.passiveEffect ? this.passiveEffect(t, this.updateAndNotify) : this.updateAndNotify(t);
  }
  setWithVelocity(t, n, r) {
    (this.set(n),
      (this.prev = void 0),
      (this.prevFrameValue = t),
      (this.prevUpdatedAt = this.updatedAt - r));
  }
  jump(t, n = !0) {
    (this.updateAndNotify(t),
      (this.prev = t),
      (this.prevUpdatedAt = this.prevFrameValue = void 0),
      n && this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
  dirty() {
    this.events.change?.notify(this.current);
  }
  addDependent(t) {
    (this.dependents || (this.dependents = new Set()), this.dependents.add(t));
  }
  removeDependent(t) {
    this.dependents && this.dependents.delete(t);
  }
  get() {
    return this.current;
  }
  getPrevious() {
    return this.prev;
  }
  getVelocity() {
    const t = be.now();
    if (!this.canTrackVelocity || this.prevFrameValue === void 0 || t - this.updatedAt > vd)
      return 0;
    const n = Math.min(this.updatedAt - this.prevUpdatedAt, vd);
    return Xm(parseFloat(this.current) - parseFloat(this.prevFrameValue), n);
  }
  start(t) {
    return (
      this.stop(),
      new Promise((n) => {
        ((this.hasAnimated = !0),
          (this.animation = t(n)),
          this.events.animationStart && this.events.animationStart.notify());
      }).then(() => {
        (this.events.animationComplete && this.events.animationComplete.notify(),
          this.clearAnimation());
      })
    );
  }
  stop() {
    (this.animation &&
      (this.animation.stop(), this.events.animationCancel && this.events.animationCancel.notify()),
      this.clearAnimation());
  }
  isAnimating() {
    return !!this.animation;
  }
  clearAnimation() {
    delete this.animation;
  }
  destroy() {
    (this.dependents?.clear(),
      this.events.destroy?.notify(),
      this.clearListeners(),
      this.stop(),
      this.stopPassiveEffect && this.stopPassiveEffect());
  }
}
function ir(e, t) {
  return new Uv(e, t);
}
const il = (e) => Array.isArray(e);
function $v(e, t, n) {
  e.hasValue(t) ? e.getValue(t).set(n) : e.addValue(t, ir(n));
}
function Wv(e) {
  return il(e) ? e[e.length - 1] || 0 : e;
}
function Gv(e, t) {
  const n = Kn(e, t);
  let { transitionEnd: r = {}, transition: i = {}, ...a } = n || {};
  a = { ...a, ...r };
  for (const o in a) {
    const l = Wv(a[o]);
    $v(e, o, l);
  }
}
const ye = (e) => !!(e && e.getVelocity);
function Xv(e) {
  return !!(ye(e) && e.add);
}
function sl(e, t) {
  const n = e.getValue("willChange");
  if (Xv(n)) return n.add(t);
  if (!n && jt.WillChange) {
    const r = new jt.WillChange("auto");
    (e.addValue("willChange", r), r.add(t));
  }
}
function Lc(e) {
  return e.replace(/([A-Z])/g, (t) => `-${t.toLowerCase()}`);
}
const Yv = "framerAppearId",
  Cp = "data-" + Lc(Yv);
function Tp(e) {
  return e.props[Cp];
}
function Zv({ protectedKeys: e, needsAnimating: t }, n) {
  const r = e.hasOwnProperty(n) && t[n] !== !0;
  return ((t[n] = !1), r);
}
function Mp(e, t, { delay: n = 0, transitionOverride: r, type: i } = {}) {
  let { transition: a = e.getDefaultTransition(), transitionEnd: o, ...l } = t;
  const c = a?.reduceMotion;
  r && (a = r);
  const u = [],
    d = i && e.animationState && e.animationState.getState()[i];
  for (const h in l) {
    const f = e.getValue(h, e.latestValues[h] ?? null),
      x = l[h];
    if (x === void 0 || (d && Zv(d, h))) continue;
    const y = { delay: n, ...Ic(a || {}, h) },
      w = f.get();
    if (w !== void 0 && !f.isAnimating && !Array.isArray(x) && x === w && !y.velocity) continue;
    let k = !1;
    if (window.MotionHandoffAnimation) {
      const p = Tp(e);
      if (p) {
        const v = window.MotionHandoffAnimation(p, h, W);
        v !== null && ((y.startTime = v), (k = !0));
      }
    }
    sl(e, h);
    const g = c ?? e.shouldReduceMotion;
    f.start(Rc(h, f, x, g && Sp.has(h) ? { type: !1 } : y, e, k));
    const m = f.animation;
    m && u.push(m);
  }
  return (
    o &&
      Promise.all(u).then(() => {
        W.update(() => {
          o && Gv(e, o);
        });
      }),
    u
  );
}
function al(e, t, n = {}) {
  const r = Kn(e, t, n.type === "exit" ? e.presenceContext?.custom : void 0);
  let { transition: i = e.getDefaultTransition() || {} } = r || {};
  n.transitionOverride && (i = n.transitionOverride);
  const a = r ? () => Promise.all(Mp(e, r, n)) : () => Promise.resolve(),
    o =
      e.variantChildren && e.variantChildren.size
        ? (c = 0) => {
            const { delayChildren: u = 0, staggerChildren: d, staggerDirection: h } = i;
            return Kv(e, t, c, u, d, h, n);
          }
        : () => Promise.resolve(),
    { when: l } = i;
  if (l) {
    const [c, u] = l === "beforeChildren" ? [a, o] : [o, a];
    return c().then(() => u());
  } else return Promise.all([a(), o(n.delay)]);
}
function Kv(e, t, n = 0, r = 0, i = 0, a = 1, o) {
  const l = [];
  for (const c of e.variantChildren)
    (c.notify("AnimationStart", t),
      l.push(
        al(c, t, {
          ...o,
          delay: n + (typeof r == "function" ? 0 : r) + Np(e.variantChildren, c, r, i, a),
        }).then(() => c.notify("AnimationComplete", t)),
      ));
  return Promise.all(l);
}
function qv(e, t, n = {}) {
  e.notify("AnimationStart", t);
  let r;
  if (Array.isArray(t)) {
    const i = t.map((a) => al(e, a, n));
    r = Promise.all(i);
  } else if (typeof t == "string") r = al(e, t, n);
  else {
    const i = typeof t == "function" ? Kn(e, t, n.custom) : t;
    r = Promise.all(Mp(e, i, n));
  }
  return r.then(() => {
    e.notify("AnimationComplete", t);
  });
}
const Jv = { test: (e) => e === "auto", parse: (e) => e },
  Pp = (e) => (t) => t.test(e),
  Ep = [cr, D, ct, St, Sy, ky, Jv],
  wd = (e) => Ep.find(Pp(e));
function Qv(e) {
  return typeof e == "number" ? e === 0 : e !== null ? e === "none" || e === "0" || Gm(e) : !0;
}
const e1 = new Set(["brightness", "contrast", "saturate", "opacity"]);
function t1(e) {
  const [t, n] = e.slice(0, -1).split("(");
  if (t === "drop-shadow") return e;
  const [r] = n.match(Sc) || [];
  if (!r) return e;
  const i = n.replace(r, "");
  let a = e1.has(t) ? 1 : 0;
  return (r !== n && (a *= 100), t + "(" + a + i + ")");
}
const n1 = /\b([a-z-]*)\(.*?\)/gu,
  ol = {
    ...Wt,
    getAnimatableNone: (e) => {
      const t = e.match(n1);
      return t ? t.map(t1).join(" ") : e;
    },
  },
  bd = { ...cr, transform: Math.round },
  r1 = {
    rotate: St,
    rotateX: St,
    rotateY: St,
    rotateZ: St,
    scale: Hi,
    scaleX: Hi,
    scaleY: Hi,
    scaleZ: Hi,
    skew: St,
    skewX: St,
    skewY: St,
    distance: D,
    translateX: D,
    translateY: D,
    translateZ: D,
    x: D,
    y: D,
    z: D,
    perspective: D,
    transformPerspective: D,
    opacity: ii,
    originX: od,
    originY: od,
    originZ: D,
  },
  _c = {
    borderWidth: D,
    borderTopWidth: D,
    borderRightWidth: D,
    borderBottomWidth: D,
    borderLeftWidth: D,
    borderRadius: D,
    borderTopLeftRadius: D,
    borderTopRightRadius: D,
    borderBottomRightRadius: D,
    borderBottomLeftRadius: D,
    width: D,
    maxWidth: D,
    height: D,
    maxHeight: D,
    top: D,
    right: D,
    bottom: D,
    left: D,
    inset: D,
    insetBlock: D,
    insetBlockStart: D,
    insetBlockEnd: D,
    insetInline: D,
    insetInlineStart: D,
    insetInlineEnd: D,
    padding: D,
    paddingTop: D,
    paddingRight: D,
    paddingBottom: D,
    paddingLeft: D,
    paddingBlock: D,
    paddingBlockStart: D,
    paddingBlockEnd: D,
    paddingInline: D,
    paddingInlineStart: D,
    paddingInlineEnd: D,
    margin: D,
    marginTop: D,
    marginRight: D,
    marginBottom: D,
    marginLeft: D,
    marginBlock: D,
    marginBlockStart: D,
    marginBlockEnd: D,
    marginInline: D,
    marginInlineStart: D,
    marginInlineEnd: D,
    fontSize: D,
    backgroundPositionX: D,
    backgroundPositionY: D,
    ...r1,
    zIndex: bd,
    fillOpacity: ii,
    strokeOpacity: ii,
    numOctaves: bd,
  },
  i1 = {
    ..._c,
    color: re,
    backgroundColor: re,
    outlineColor: re,
    fill: re,
    stroke: re,
    borderColor: re,
    borderTopColor: re,
    borderRightColor: re,
    borderBottomColor: re,
    borderLeftColor: re,
    filter: ol,
    WebkitFilter: ol,
  },
  Dp = (e) => i1[e];
function Ap(e, t) {
  let n = Dp(e);
  return (n !== ol && (n = Wt), n.getAnimatableNone ? n.getAnimatableNone(t) : void 0);
}
const s1 = new Set(["auto", "none", "0"]);
function a1(e, t, n) {
  let r = 0,
    i;
  for (; r < e.length && !i;) {
    const a = e[r];
    (typeof a == "string" && !s1.has(a) && si(a).values.length && (i = e[r]), r++);
  }
  if (i && n) for (const a of t) e[a] = Ap(n, i);
}
class o1 extends Ac {
  constructor(t, n, r, i, a) {
    super(t, n, r, i, a, !0);
  }
  readKeyframes() {
    const { unresolvedKeyframes: t, element: n, name: r } = this;
    if (!n || !n.current) return;
    super.readKeyframes();
    for (let d = 0; d < t.length; d++) {
      let h = t[d];
      if (typeof h == "string" && ((h = h.trim()), kc(h))) {
        const f = kp(h, n.current);
        (f !== void 0 && (t[d] = f), d === t.length - 1 && (this.finalKeyframe = h));
      }
    }
    if ((this.resolveNoneKeyframes(), !Sp.has(r) || t.length !== 2)) return;
    const [i, a] = t,
      o = wd(i),
      l = wd(a),
      c = ad(i),
      u = ad(a);
    if (c !== u && At[r]) {
      this.needsMeasurement = !0;
      return;
    }
    if (o !== l)
      if (pd(o) && pd(l))
        for (let d = 0; d < t.length; d++) {
          const h = t[d];
          typeof h == "string" && (t[d] = parseFloat(h));
        }
      else At[r] && (this.needsMeasurement = !0);
  }
  resolveNoneKeyframes() {
    const { unresolvedKeyframes: t, name: n } = this,
      r = [];
    for (let i = 0; i < t.length; i++) (t[i] === null || Qv(t[i])) && r.push(i);
    r.length && a1(t, r, n);
  }
  measureInitialState() {
    const { element: t, unresolvedKeyframes: n, name: r } = this;
    if (!t || !t.current) return;
    (r === "height" && (this.suspendedScrollY = window.pageYOffset),
      (this.measuredOrigin = At[r](t.measureViewportBox(), window.getComputedStyle(t.current))),
      (n[0] = this.measuredOrigin));
    const i = n[n.length - 1];
    i !== void 0 && t.getValue(r, i).jump(i, !1);
  }
  measureEndState() {
    const { element: t, name: n, unresolvedKeyframes: r } = this;
    if (!t || !t.current) return;
    const i = t.getValue(n);
    i && i.jump(this.measuredOrigin, !1);
    const a = r.length - 1,
      o = r[a];
    ((r[a] = At[n](t.measureViewportBox(), window.getComputedStyle(t.current))),
      o !== null && this.finalKeyframe === void 0 && (this.finalKeyframe = o),
      this.removedTransforms?.length &&
        this.removedTransforms.forEach(([l, c]) => {
          t.getValue(l).set(c);
        }),
      this.resolveNoneKeyframes());
  }
}
function l1(e, t, n) {
  if (e == null) return [];
  if (e instanceof EventTarget) return [e];
  if (typeof e == "string") {
    let r = document;
    const i = n?.[e] ?? r.querySelectorAll(e);
    return i ? Array.from(i) : [];
  }
  return Array.from(e).filter((r) => r != null);
}
const Ip = (e, t) => (t && typeof e == "number" ? t.transform(e) : e);
function ll(e) {
  return Wm(e) && "offsetHeight" in e;
}
const { schedule: zc } = ip(queueMicrotask, !1),
  qe = { x: !1, y: !1 };
function Rp() {
  return qe.x || qe.y;
}
function c1(e) {
  return e === "x" || e === "y"
    ? qe[e]
      ? null
      : ((qe[e] = !0),
        () => {
          qe[e] = !1;
        })
    : qe.x || qe.y
      ? null
      : ((qe.x = qe.y = !0),
        () => {
          qe.x = qe.y = !1;
        });
}
function Vp(e, t) {
  const n = l1(e),
    r = new AbortController(),
    i = { passive: !0, ...t, signal: r.signal };
  return [n, i, () => r.abort()];
}
function jd(e) {
  return !(e.pointerType === "touch" || Rp());
}
function u1(e, t, n = {}) {
  const [r, i, a] = Vp(e, n),
    o = (l) => {
      if (!jd(l)) return;
      const { target: c } = l,
        u = t(c, l);
      if (typeof u != "function" || !c) return;
      const d = (h) => {
        jd(h) && (u(h), c.removeEventListener("pointerleave", d));
      };
      c.addEventListener("pointerleave", d, i);
    };
  return (
    r.forEach((l) => {
      l.addEventListener("pointerenter", o, i);
    }),
    a
  );
}
const Lp = (e, t) => (t ? (e === t ? !0 : Lp(e, t.parentElement)) : !1),
  Fc = (e) =>
    e.pointerType === "mouse" ? typeof e.button != "number" || e.button <= 0 : e.isPrimary !== !1,
  d1 = new Set(["BUTTON", "INPUT", "SELECT", "TEXTAREA", "A"]);
function _p(e) {
  return d1.has(e.tagName) || e.isContentEditable === !0;
}
const ns = new WeakSet();
function Nd(e) {
  return (t) => {
    t.key === "Enter" && e(t);
  };
}
function Oa(e, t) {
  e.dispatchEvent(new PointerEvent("pointer" + t, { isPrimary: !0, bubbles: !0 }));
}
const f1 = (e, t) => {
  const n = e.currentTarget;
  if (!n) return;
  const r = Nd(() => {
    if (ns.has(n)) return;
    Oa(n, "down");
    const i = Nd(() => {
        Oa(n, "up");
      }),
      a = () => Oa(n, "cancel");
    (n.addEventListener("keyup", i, t), n.addEventListener("blur", a, t));
  });
  (n.addEventListener("keydown", r, t),
    n.addEventListener("blur", () => n.removeEventListener("keydown", r), t));
};
function kd(e) {
  return Fc(e) && !Rp();
}
function h1(e, t, n = {}) {
  const [r, i, a] = Vp(e, n),
    o = (l) => {
      const c = l.currentTarget;
      if (!kd(l)) return;
      ns.add(c);
      const u = t(c, l),
        d = (x, y) => {
          (window.removeEventListener("pointerup", h),
            window.removeEventListener("pointercancel", f),
            ns.has(c) && ns.delete(c),
            kd(x) && typeof u == "function" && u(x, { success: y }));
        },
        h = (x) => {
          d(x, c === window || c === document || n.useGlobalTarget || Lp(c, x.target));
        },
        f = (x) => {
          d(x, !1);
        };
      (window.addEventListener("pointerup", h, i), window.addEventListener("pointercancel", f, i));
    };
  return (
    r.forEach((l) => {
      ((n.useGlobalTarget ? window : l).addEventListener("pointerdown", o, i),
        ll(l) &&
          (l.addEventListener("focus", (u) => f1(u, i)),
          !_p(l) && !l.hasAttribute("tabindex") && (l.tabIndex = 0)));
    }),
    a
  );
}
function zp(e) {
  return Wm(e) && "ownerSVGElement" in e;
}
function m1(e) {
  return zp(e) && e.tagName === "svg";
}
const p1 = [...Ep, re, Wt],
  g1 = (e) => p1.find(Pp(e)),
  Sd = () => ({ translate: 0, scale: 1, origin: 0, originPoint: 0 }),
  Bn = () => ({ x: Sd(), y: Sd() }),
  Cd = () => ({ min: 0, max: 0 }),
  se = () => ({ x: Cd(), y: Cd() }),
  cl = { current: null },
  Fp = { current: !1 },
  x1 = typeof window < "u";
function y1() {
  if (((Fp.current = !0), !!x1))
    if (window.matchMedia) {
      const e = window.matchMedia("(prefers-reduced-motion)"),
        t = () => (cl.current = e.matches);
      (e.addEventListener("change", t), t());
    } else cl.current = !1;
}
const v1 = new WeakMap();
function ia(e) {
  return e !== null && typeof e == "object" && typeof e.start == "function";
}
function ai(e) {
  return typeof e == "string" || Array.isArray(e);
}
const Hc = ["animate", "whileInView", "whileFocus", "whileHover", "whileTap", "whileDrag", "exit"],
  Bc = ["initial", ...Hc];
function sa(e) {
  return ia(e.animate) || Bc.some((t) => ai(e[t]));
}
function Hp(e) {
  return !!(sa(e) || e.variants);
}
function w1(e, t, n) {
  for (const r in t) {
    const i = t[r],
      a = n[r];
    if (ye(i)) e.addValue(r, i);
    else if (ye(a)) e.addValue(r, ir(i, { owner: e }));
    else if (a !== i)
      if (e.hasValue(r)) {
        const o = e.getValue(r);
        o.liveStyle === !0 ? o.jump(i) : o.hasAnimated || o.set(i);
      } else {
        const o = e.getStaticValue(r);
        e.addValue(r, ir(o !== void 0 ? o : i, { owner: e }));
      }
  }
  for (const r in n) t[r] === void 0 && e.removeValue(r);
  return t;
}
const Td = [
  "AnimationStart",
  "AnimationComplete",
  "Update",
  "BeforeLayoutMeasure",
  "LayoutMeasure",
  "LayoutAnimationStart",
  "LayoutAnimationComplete",
];
let As = {};
function Bp(e) {
  As = e;
}
function b1() {
  return As;
}
class j1 {
  scrapeMotionValuesFromProps(t, n, r) {
    return {};
  }
  constructor(
    {
      parent: t,
      props: n,
      presenceContext: r,
      reducedMotionConfig: i,
      blockInitialAnimation: a,
      visualState: o,
    },
    l = {},
  ) {
    ((this.current = null),
      (this.children = new Set()),
      (this.isVariantNode = !1),
      (this.isControllingVariants = !1),
      (this.shouldReduceMotion = null),
      (this.values = new Map()),
      (this.KeyframeResolver = Ac),
      (this.features = {}),
      (this.valueSubscriptions = new Map()),
      (this.prevMotionValues = {}),
      (this.events = {}),
      (this.propEventSubscriptions = {}),
      (this.notifyUpdate = () => this.notify("Update", this.latestValues)),
      (this.render = () => {
        this.current &&
          (this.triggerBuild(),
          this.renderInstance(this.current, this.renderState, this.props.style, this.projection));
      }),
      (this.renderScheduledAt = 0),
      (this.scheduleRender = () => {
        const f = be.now();
        this.renderScheduledAt < f && ((this.renderScheduledAt = f), W.render(this.render, !1, !0));
      }));
    const { latestValues: c, renderState: u } = o;
    ((this.latestValues = c),
      (this.baseTarget = { ...c }),
      (this.initialValues = n.initial ? { ...c } : {}),
      (this.renderState = u),
      (this.parent = t),
      (this.props = n),
      (this.presenceContext = r),
      (this.depth = t ? t.depth + 1 : 0),
      (this.reducedMotionConfig = i),
      (this.options = l),
      (this.blockInitialAnimation = !!a),
      (this.isControllingVariants = sa(n)),
      (this.isVariantNode = Hp(n)),
      this.isVariantNode && (this.variantChildren = new Set()),
      (this.manuallyAnimateOnMount = !!(t && t.current)));
    const { willChange: d, ...h } = this.scrapeMotionValuesFromProps(n, {}, this);
    for (const f in h) {
      const x = h[f];
      c[f] !== void 0 && ye(x) && x.set(c[f]);
    }
  }
  mount(t) {
    ((this.current = t),
      v1.set(t, this),
      this.projection && !this.projection.instance && this.projection.mount(t),
      this.parent &&
        this.isVariantNode &&
        !this.isControllingVariants &&
        (this.removeFromVariantTree = this.parent.addVariantChild(this)),
      this.values.forEach((n, r) => this.bindToMotionValue(r, n)),
      this.reducedMotionConfig === "never"
        ? (this.shouldReduceMotion = !1)
        : this.reducedMotionConfig === "always"
          ? (this.shouldReduceMotion = !0)
          : (Fp.current || y1(), (this.shouldReduceMotion = cl.current)),
      this.parent?.addChild(this),
      this.update(this.props, this.presenceContext));
  }
  unmount() {
    (this.projection && this.projection.unmount(),
      $t(this.notifyUpdate),
      $t(this.render),
      this.valueSubscriptions.forEach((t) => t()),
      this.valueSubscriptions.clear(),
      this.removeFromVariantTree && this.removeFromVariantTree(),
      this.parent?.removeChild(this));
    for (const t in this.events) this.events[t].clear();
    for (const t in this.features) {
      const n = this.features[t];
      n && (n.unmount(), (n.isMounted = !1));
    }
    this.current = null;
  }
  addChild(t) {
    (this.children.add(t),
      this.enteringChildren ?? (this.enteringChildren = new Set()),
      this.enteringChildren.add(t));
  }
  removeChild(t) {
    (this.children.delete(t), this.enteringChildren && this.enteringChildren.delete(t));
  }
  bindToMotionValue(t, n) {
    this.valueSubscriptions.has(t) && this.valueSubscriptions.get(t)();
    const r = dr.has(t);
    r && this.onBindTransform && this.onBindTransform();
    const i = n.on("change", (o) => {
      ((this.latestValues[t] = o),
        this.props.onUpdate && W.preRender(this.notifyUpdate),
        r && this.projection && (this.projection.isTransformDirty = !0),
        this.scheduleRender());
    });
    let a;
    (typeof window < "u" &&
      window.MotionCheckAppearSync &&
      (a = window.MotionCheckAppearSync(this, t, n)),
      this.valueSubscriptions.set(t, () => {
        (i(), a && a(), n.owner && n.stop());
      }));
  }
  sortNodePosition(t) {
    return !this.current || !this.sortInstanceNodePosition || this.type !== t.type
      ? 0
      : this.sortInstanceNodePosition(this.current, t.current);
  }
  updateFeatures() {
    let t = "animation";
    for (t in As) {
      const n = As[t];
      if (!n) continue;
      const { isEnabled: r, Feature: i } = n;
      if (
        (!this.features[t] && i && r(this.props) && (this.features[t] = new i(this)),
        this.features[t])
      ) {
        const a = this.features[t];
        a.isMounted ? a.update() : (a.mount(), (a.isMounted = !0));
      }
    }
  }
  triggerBuild() {
    this.build(this.renderState, this.latestValues, this.props);
  }
  measureViewportBox() {
    return this.current ? this.measureInstanceViewportBox(this.current, this.props) : se();
  }
  getStaticValue(t) {
    return this.latestValues[t];
  }
  setStaticValue(t, n) {
    this.latestValues[t] = n;
  }
  update(t, n) {
    ((t.transformTemplate || this.props.transformTemplate) && this.scheduleRender(),
      (this.prevProps = this.props),
      (this.props = t),
      (this.prevPresenceContext = this.presenceContext),
      (this.presenceContext = n));
    for (let r = 0; r < Td.length; r++) {
      const i = Td[r];
      this.propEventSubscriptions[i] &&
        (this.propEventSubscriptions[i](), delete this.propEventSubscriptions[i]);
      const a = "on" + i,
        o = t[a];
      o && (this.propEventSubscriptions[i] = this.on(i, o));
    }
    ((this.prevMotionValues = w1(
      this,
      this.scrapeMotionValuesFromProps(t, this.prevProps || {}, this),
      this.prevMotionValues,
    )),
      this.handleChildMotionValue && this.handleChildMotionValue());
  }
  getProps() {
    return this.props;
  }
  getVariant(t) {
    return this.props.variants ? this.props.variants[t] : void 0;
  }
  getDefaultTransition() {
    return this.props.transition;
  }
  getTransformPagePoint() {
    return this.props.transformPagePoint;
  }
  getClosestVariantNode() {
    return this.isVariantNode ? this : this.parent ? this.parent.getClosestVariantNode() : void 0;
  }
  addVariantChild(t) {
    const n = this.getClosestVariantNode();
    if (n)
      return (n.variantChildren && n.variantChildren.add(t), () => n.variantChildren.delete(t));
  }
  addValue(t, n) {
    const r = this.values.get(t);
    n !== r &&
      (r && this.removeValue(t),
      this.bindToMotionValue(t, n),
      this.values.set(t, n),
      (this.latestValues[t] = n.get()));
  }
  removeValue(t) {
    this.values.delete(t);
    const n = this.valueSubscriptions.get(t);
    (n && (n(), this.valueSubscriptions.delete(t)),
      delete this.latestValues[t],
      this.removeValueFromRenderState(t, this.renderState));
  }
  hasValue(t) {
    return this.values.has(t);
  }
  getValue(t, n) {
    if (this.props.values && this.props.values[t]) return this.props.values[t];
    let r = this.values.get(t);
    return (
      r === void 0 &&
        n !== void 0 &&
        ((r = ir(n === null ? void 0 : n, { owner: this })), this.addValue(t, r)),
      r
    );
  }
  readValue(t, n) {
    let r =
      this.latestValues[t] !== void 0 || !this.current
        ? this.latestValues[t]
        : (this.getBaseTargetFromProps(this.props, t) ??
          this.readValueFromInstance(this.current, t, this.options));
    return (
      r != null &&
        (typeof r == "string" && ($m(r) || Gm(r))
          ? (r = parseFloat(r))
          : !g1(r) && Wt.test(n) && (r = Ap(t, n)),
        this.setBaseTarget(t, ye(r) ? r.get() : r)),
      ye(r) ? r.get() : r
    );
  }
  setBaseTarget(t, n) {
    this.baseTarget[t] = n;
  }
  getBaseTarget(t) {
    const { initial: n } = this.props;
    let r;
    if (typeof n == "string" || typeof n == "object") {
      const a = Vc(this.props, n, this.presenceContext?.custom);
      a && (r = a[t]);
    }
    if (n && r !== void 0) return r;
    const i = this.getBaseTargetFromProps(this.props, t);
    return i !== void 0 && !ye(i)
      ? i
      : this.initialValues[t] !== void 0 && r === void 0
        ? void 0
        : this.baseTarget[t];
  }
  on(t, n) {
    return (this.events[t] || (this.events[t] = new bc()), this.events[t].add(n));
  }
  notify(t, ...n) {
    this.events[t] && this.events[t].notify(...n);
  }
  scheduleRenderMicrotask() {
    zc.render(this.render);
  }
}
class Op extends j1 {
  constructor() {
    (super(...arguments), (this.KeyframeResolver = o1));
  }
  sortInstanceNodePosition(t, n) {
    return t.compareDocumentPosition(n) & 2 ? 1 : -1;
  }
  getBaseTargetFromProps(t, n) {
    const r = t.style;
    return r ? r[n] : void 0;
  }
  removeValueFromRenderState(t, { vars: n, style: r }) {
    (delete n[t], delete r[t]);
  }
  handleChildMotionValue() {
    this.childSubscription && (this.childSubscription(), delete this.childSubscription);
    const { children: t } = this.props;
    ye(t) &&
      (this.childSubscription = t.on("change", (n) => {
        this.current && (this.current.textContent = `${n}`);
      }));
  }
}
class Qt {
  constructor(t) {
    ((this.isMounted = !1), (this.node = t));
  }
  update() {}
}
function Up({ top: e, left: t, right: n, bottom: r }) {
  return { x: { min: t, max: n }, y: { min: e, max: r } };
}
function N1({ x: e, y: t }) {
  return { top: t.min, right: e.max, bottom: t.max, left: e.min };
}
function k1(e, t) {
  if (!t) return e;
  const n = t({ x: e.left, y: e.top }),
    r = t({ x: e.right, y: e.bottom });
  return { top: n.y, left: n.x, bottom: r.y, right: r.x };
}
function Ua(e) {
  return e === void 0 || e === 1;
}
function ul({ scale: e, scaleX: t, scaleY: n }) {
  return !Ua(e) || !Ua(t) || !Ua(n);
}
function an(e) {
  return ul(e) || $p(e) || e.z || e.rotate || e.rotateX || e.rotateY || e.skewX || e.skewY;
}
function $p(e) {
  return Md(e.x) || Md(e.y);
}
function Md(e) {
  return e && e !== "0%";
}
function Is(e, t, n) {
  const r = e - n,
    i = t * r;
  return n + i;
}
function Pd(e, t, n, r, i) {
  return (i !== void 0 && (e = Is(e, i, r)), Is(e, n, r) + t);
}
function dl(e, t = 0, n = 1, r, i) {
  ((e.min = Pd(e.min, t, n, r, i)), (e.max = Pd(e.max, t, n, r, i)));
}
function Wp(e, { x: t, y: n }) {
  (dl(e.x, t.translate, t.scale, t.originPoint), dl(e.y, n.translate, n.scale, n.originPoint));
}
const Ed = 0.999999999999,
  Dd = 1.0000000000001;
function S1(e, t, n, r = !1) {
  const i = n.length;
  if (!i) return;
  t.x = t.y = 1;
  let a, o;
  for (let l = 0; l < i; l++) {
    ((a = n[l]), (o = a.projectionDelta));
    const { visualElement: c } = a.options;
    (c && c.props.style && c.props.style.display === "contents") ||
      (r &&
        a.options.layoutScroll &&
        a.scroll &&
        a !== a.root &&
        Un(e, { x: -a.scroll.offset.x, y: -a.scroll.offset.y }),
      o && ((t.x *= o.x.scale), (t.y *= o.y.scale), Wp(e, o)),
      r && an(a.latestValues) && Un(e, a.latestValues));
  }
  (t.x < Dd && t.x > Ed && (t.x = 1), t.y < Dd && t.y > Ed && (t.y = 1));
}
function On(e, t) {
  ((e.min = e.min + t), (e.max = e.max + t));
}
function Ad(e, t, n, r, i = 0.5) {
  const a = K(e.min, e.max, i);
  dl(e, t, n, a, r);
}
function Un(e, t) {
  (Ad(e.x, t.x, t.scaleX, t.scale, t.originX), Ad(e.y, t.y, t.scaleY, t.scale, t.originY));
}
function Gp(e, t) {
  return Up(k1(e.getBoundingClientRect(), t));
}
function C1(e, t, n) {
  const r = Gp(e, n),
    { scroll: i } = t;
  return (i && (On(r.x, i.offset.x), On(r.y, i.offset.y)), r);
}
const T1 = {
    x: "translateX",
    y: "translateY",
    z: "translateZ",
    transformPerspective: "perspective",
  },
  M1 = ur.length;
function P1(e, t, n) {
  let r = "",
    i = !0;
  for (let a = 0; a < M1; a++) {
    const o = ur[a],
      l = e[o];
    if (l === void 0) continue;
    let c = !0;
    if (typeof l == "number") c = l === (o.startsWith("scale") ? 1 : 0);
    else {
      const u = parseFloat(l);
      c = o.startsWith("scale") ? u === 1 : u === 0;
    }
    if (!c || n) {
      const u = Ip(l, _c[o]);
      if (!c) {
        i = !1;
        const d = T1[o] || o;
        r += `${d}(${u}) `;
      }
      n && (t[o] = u);
    }
  }
  return ((r = r.trim()), n ? (r = n(t, i ? "" : r)) : i && (r = "none"), r);
}
function Oc(e, t, n) {
  const { style: r, vars: i, transformOrigin: a } = e;
  let o = !1,
    l = !1;
  for (const c in t) {
    const u = t[c];
    if (dr.has(c)) {
      o = !0;
      continue;
    } else if (ap(c)) {
      i[c] = u;
      continue;
    } else {
      const d = Ip(u, _c[c]);
      c.startsWith("origin") ? ((l = !0), (a[c] = d)) : (r[c] = d);
    }
  }
  if (
    (t.transform ||
      (o || n ? (r.transform = P1(t, e.transform, n)) : r.transform && (r.transform = "none")),
    l)
  ) {
    const { originX: c = "50%", originY: u = "50%", originZ: d = 0 } = a;
    r.transformOrigin = `${c} ${u} ${d}`;
  }
}
function Xp(e, { style: t, vars: n }, r, i) {
  const a = e.style;
  let o;
  for (o in t) a[o] = t[o];
  i?.applyProjectionStyles(a, r);
  for (o in n) a.setProperty(o, n[o]);
}
function Id(e, t) {
  return t.max === t.min ? 0 : (e / (t.max - t.min)) * 100;
}
const wr = {
    correct: (e, t) => {
      if (!t.target) return e;
      if (typeof e == "string")
        if (D.test(e)) e = parseFloat(e);
        else return e;
      const n = Id(e, t.target.x),
        r = Id(e, t.target.y);
      return `${n}% ${r}%`;
    },
  },
  E1 = {
    correct: (e, { treeScale: t, projectionDelta: n }) => {
      const r = e,
        i = Wt.parse(e);
      if (i.length > 5) return r;
      const a = Wt.createTransformer(e),
        o = typeof i[0] != "number" ? 1 : 0,
        l = n.x.scale * t.x,
        c = n.y.scale * t.y;
      ((i[0 + o] /= l), (i[1 + o] /= c));
      const u = K(l, c, 0.5);
      return (
        typeof i[2 + o] == "number" && (i[2 + o] /= u),
        typeof i[3 + o] == "number" && (i[3 + o] /= u),
        a(i)
      );
    },
  },
  fl = {
    borderRadius: {
      ...wr,
      applyTo: [
        "borderTopLeftRadius",
        "borderTopRightRadius",
        "borderBottomLeftRadius",
        "borderBottomRightRadius",
      ],
    },
    borderTopLeftRadius: wr,
    borderTopRightRadius: wr,
    borderBottomLeftRadius: wr,
    borderBottomRightRadius: wr,
    boxShadow: E1,
  };
function Yp(e, { layout: t, layoutId: n }) {
  return (
    dr.has(e) || e.startsWith("origin") || ((t || n !== void 0) && (!!fl[e] || e === "opacity"))
  );
}
function Uc(e, t, n) {
  const r = e.style,
    i = t?.style,
    a = {};
  if (!r) return a;
  for (const o in r)
    (ye(r[o]) || (i && ye(i[o])) || Yp(o, e) || n?.getValue(o)?.liveStyle !== void 0) &&
      (a[o] = r[o]);
  return a;
}
function D1(e) {
  return window.getComputedStyle(e);
}
class A1 extends Op {
  constructor() {
    (super(...arguments), (this.type = "html"), (this.renderInstance = Xp));
  }
  readValueFromInstance(t, n) {
    if (dr.has(n)) return this.projection?.isProjecting ? Jo(n) : lv(t, n);
    {
      const r = D1(t),
        i = (ap(n) ? r.getPropertyValue(n) : r[n]) || 0;
      return typeof i == "string" ? i.trim() : i;
    }
  }
  measureInstanceViewportBox(t, { transformPagePoint: n }) {
    return Gp(t, n);
  }
  build(t, n, r) {
    Oc(t, n, r.transformTemplate);
  }
  scrapeMotionValuesFromProps(t, n, r) {
    return Uc(t, n, r);
  }
}
const I1 = { offset: "stroke-dashoffset", array: "stroke-dasharray" },
  R1 = { offset: "strokeDashoffset", array: "strokeDasharray" };
function V1(e, t, n = 1, r = 0, i = !0) {
  e.pathLength = 1;
  const a = i ? I1 : R1;
  ((e[a.offset] = `${-r}`), (e[a.array] = `${t} ${n}`));
}
const L1 = ["offsetDistance", "offsetPath", "offsetRotate", "offsetAnchor"];
function Zp(
  e,
  { attrX: t, attrY: n, attrScale: r, pathLength: i, pathSpacing: a = 1, pathOffset: o = 0, ...l },
  c,
  u,
  d,
) {
  if ((Oc(e, l, u), c)) {
    e.style.viewBox && (e.attrs.viewBox = e.style.viewBox);
    return;
  }
  ((e.attrs = e.style), (e.style = {}));
  const { attrs: h, style: f } = e;
  (h.transform && ((f.transform = h.transform), delete h.transform),
    (f.transform || h.transformOrigin) &&
      ((f.transformOrigin = h.transformOrigin ?? "50% 50%"), delete h.transformOrigin),
    f.transform && ((f.transformBox = d?.transformBox ?? "fill-box"), delete h.transformBox));
  for (const x of L1) h[x] !== void 0 && ((f[x] = h[x]), delete h[x]);
  (t !== void 0 && (h.x = t),
    n !== void 0 && (h.y = n),
    r !== void 0 && (h.scale = r),
    i !== void 0 && V1(h, i, a, o, !1));
}
const Kp = new Set([
    "baseFrequency",
    "diffuseConstant",
    "kernelMatrix",
    "kernelUnitLength",
    "keySplines",
    "keyTimes",
    "limitingConeAngle",
    "markerHeight",
    "markerWidth",
    "numOctaves",
    "targetX",
    "targetY",
    "surfaceScale",
    "specularConstant",
    "specularExponent",
    "stdDeviation",
    "tableValues",
    "viewBox",
    "gradientTransform",
    "pathLength",
    "startOffset",
    "textLength",
    "lengthAdjust",
  ]),
  qp = (e) => typeof e == "string" && e.toLowerCase() === "svg";
function _1(e, t, n, r) {
  Xp(e, t, void 0, r);
  for (const i in t.attrs) e.setAttribute(Kp.has(i) ? i : Lc(i), t.attrs[i]);
}
function Jp(e, t, n) {
  const r = Uc(e, t, n);
  for (const i in e)
    if (ye(e[i]) || ye(t[i])) {
      const a = ur.indexOf(i) !== -1 ? "attr" + i.charAt(0).toUpperCase() + i.substring(1) : i;
      r[a] = e[i];
    }
  return r;
}
class z1 extends Op {
  constructor() {
    (super(...arguments),
      (this.type = "svg"),
      (this.isSVGTag = !1),
      (this.measureInstanceViewportBox = se));
  }
  getBaseTargetFromProps(t, n) {
    return t[n];
  }
  readValueFromInstance(t, n) {
    if (dr.has(n)) {
      const r = Dp(n);
      return (r && r.default) || 0;
    }
    return ((n = Kp.has(n) ? n : Lc(n)), t.getAttribute(n));
  }
  scrapeMotionValuesFromProps(t, n, r) {
    return Jp(t, n, r);
  }
  build(t, n, r) {
    Zp(t, n, this.isSVGTag, r.transformTemplate, r.style);
  }
  renderInstance(t, n, r, i) {
    _1(t, n, r, i);
  }
  mount(t) {
    ((this.isSVGTag = qp(t.tagName)), super.mount(t));
  }
}
const F1 = Bc.length;
function Qp(e) {
  if (!e) return;
  if (!e.isControllingVariants) {
    const n = e.parent ? Qp(e.parent) || {} : {};
    return (e.props.initial !== void 0 && (n.initial = e.props.initial), n);
  }
  const t = {};
  for (let n = 0; n < F1; n++) {
    const r = Bc[n],
      i = e.props[r];
    (ai(i) || i === !1) && (t[r] = i);
  }
  return t;
}
function e0(e, t) {
  if (!Array.isArray(t)) return !1;
  const n = t.length;
  if (n !== e.length) return !1;
  for (let r = 0; r < n; r++) if (t[r] !== e[r]) return !1;
  return !0;
}
const H1 = [...Hc].reverse(),
  B1 = Hc.length;
function O1(e) {
  return (t) => Promise.all(t.map(({ animation: n, options: r }) => qv(e, n, r)));
}
function U1(e) {
  let t = O1(e),
    n = Rd(),
    r = !0;
  const i = (c) => (u, d) => {
    const h = Kn(e, d, c === "exit" ? e.presenceContext?.custom : void 0);
    if (h) {
      const { transition: f, transitionEnd: x, ...y } = h;
      u = { ...u, ...y, ...x };
    }
    return u;
  };
  function a(c) {
    t = c(e);
  }
  function o(c) {
    const { props: u } = e,
      d = Qp(e.parent) || {},
      h = [],
      f = new Set();
    let x = {},
      y = 1 / 0;
    for (let k = 0; k < B1; k++) {
      const g = H1[k],
        m = n[g],
        p = u[g] !== void 0 ? u[g] : d[g],
        v = ai(p),
        j = g === c ? m.isActive : null;
      j === !1 && (y = k);
      let C = p === d[g] && p !== u[g] && v;
      if (
        (C && r && e.manuallyAnimateOnMount && (C = !1),
        (m.protectedKeys = { ...x }),
        (!m.isActive && j === null) || (!p && !m.prevProp) || ia(p) || typeof p == "boolean")
      )
        continue;
      const M = $1(m.prevProp, p);
      let S = M || (g === c && m.isActive && !C && v) || (k > y && v),
        R = !1;
      const I = Array.isArray(p) ? p : [p];
      let G = I.reduce(i(g), {});
      j === !1 && (G = {});
      const { prevResolvedValues: De = {} } = m,
        _ = { ...De, ...G },
        O = (te) => {
          ((S = !0), f.has(te) && ((R = !0), f.delete(te)), (m.needsAnimating[te] = !0));
          const P = e.getValue(te);
          P && (P.liveStyle = !1);
        };
      for (const te in _) {
        const P = G[te],
          V = De[te];
        if (x.hasOwnProperty(te)) continue;
        let L = !1;
        (il(P) && il(V) ? (L = !e0(P, V)) : (L = P !== V),
          L
            ? P != null
              ? O(te)
              : f.add(te)
            : P !== void 0 && f.has(te)
              ? O(te)
              : (m.protectedKeys[te] = !0));
      }
      ((m.prevProp = p),
        (m.prevResolvedValues = G),
        m.isActive && (x = { ...x, ...G }),
        r && e.blockInitialAnimation && (S = !1));
      const Ye = C && M;
      S &&
        (!Ye || R) &&
        h.push(
          ...I.map((te) => {
            const P = { type: g };
            if (typeof te == "string" && r && !Ye && e.manuallyAnimateOnMount && e.parent) {
              const { parent: V } = e,
                L = Kn(V, te);
              if (V.enteringChildren && L) {
                const { delayChildren: Y } = L.transition || {};
                P.delay = Np(V.enteringChildren, e, Y);
              }
            }
            return { animation: te, options: P };
          }),
        );
    }
    if (f.size) {
      const k = {};
      if (typeof u.initial != "boolean") {
        const g = Kn(e, Array.isArray(u.initial) ? u.initial[0] : u.initial);
        g && g.transition && (k.transition = g.transition);
      }
      (f.forEach((g) => {
        const m = e.getBaseTarget(g),
          p = e.getValue(g);
        (p && (p.liveStyle = !0), (k[g] = m ?? null));
      }),
        h.push({ animation: k }));
    }
    let w = !!h.length;
    return (
      r && (u.initial === !1 || u.initial === u.animate) && !e.manuallyAnimateOnMount && (w = !1),
      (r = !1),
      w ? t(h) : Promise.resolve()
    );
  }
  function l(c, u) {
    if (n[c].isActive === u) return Promise.resolve();
    (e.variantChildren?.forEach((h) => h.animationState?.setActive(c, u)), (n[c].isActive = u));
    const d = o(c);
    for (const h in n) n[h].protectedKeys = {};
    return d;
  }
  return {
    animateChanges: o,
    setActive: l,
    setAnimateFunction: a,
    getState: () => n,
    reset: () => {
      n = Rd();
    },
  };
}
function $1(e, t) {
  return typeof t == "string" ? t !== e : Array.isArray(t) ? !e0(t, e) : !1;
}
function nn(e = !1) {
  return { isActive: e, protectedKeys: {}, needsAnimating: {}, prevResolvedValues: {} };
}
function Rd() {
  return {
    animate: nn(!0),
    whileInView: nn(),
    whileHover: nn(),
    whileTap: nn(),
    whileDrag: nn(),
    whileFocus: nn(),
    exit: nn(),
  };
}
function Vd(e, t) {
  ((e.min = t.min), (e.max = t.max));
}
function Ke(e, t) {
  (Vd(e.x, t.x), Vd(e.y, t.y));
}
function Ld(e, t) {
  ((e.translate = t.translate),
    (e.scale = t.scale),
    (e.originPoint = t.originPoint),
    (e.origin = t.origin));
}
const t0 = 1e-4,
  W1 = 1 - t0,
  G1 = 1 + t0,
  n0 = 0.01,
  X1 = 0 - n0,
  Y1 = 0 + n0;
function je(e) {
  return e.max - e.min;
}
function Z1(e, t, n) {
  return Math.abs(e - t) <= n;
}
function _d(e, t, n, r = 0.5) {
  ((e.origin = r),
    (e.originPoint = K(t.min, t.max, e.origin)),
    (e.scale = je(n) / je(t)),
    (e.translate = K(n.min, n.max, e.origin) - e.originPoint),
    ((e.scale >= W1 && e.scale <= G1) || isNaN(e.scale)) && (e.scale = 1),
    ((e.translate >= X1 && e.translate <= Y1) || isNaN(e.translate)) && (e.translate = 0));
}
function zr(e, t, n, r) {
  (_d(e.x, t.x, n.x, r ? r.originX : void 0), _d(e.y, t.y, n.y, r ? r.originY : void 0));
}
function zd(e, t, n) {
  ((e.min = n.min + t.min), (e.max = e.min + je(t)));
}
function K1(e, t, n) {
  (zd(e.x, t.x, n.x), zd(e.y, t.y, n.y));
}
function Fd(e, t, n) {
  ((e.min = t.min - n.min), (e.max = e.min + je(t)));
}
function Rs(e, t, n) {
  (Fd(e.x, t.x, n.x), Fd(e.y, t.y, n.y));
}
function Hd(e, t, n, r, i) {
  return ((e -= t), (e = Is(e, 1 / n, r)), i !== void 0 && (e = Is(e, 1 / i, r)), e);
}
function q1(e, t = 0, n = 1, r = 0.5, i, a = e, o = e) {
  if (
    (ct.test(t) && ((t = parseFloat(t)), (t = K(o.min, o.max, t / 100) - o.min)),
    typeof t != "number")
  )
    return;
  let l = K(a.min, a.max, r);
  (e === a && (l -= t), (e.min = Hd(e.min, t, n, l, i)), (e.max = Hd(e.max, t, n, l, i)));
}
function Bd(e, t, [n, r, i], a, o) {
  q1(e, t[n], t[r], t[i], t.scale, a, o);
}
const J1 = ["x", "scaleX", "originX"],
  Q1 = ["y", "scaleY", "originY"];
function Od(e, t, n, r) {
  (Bd(e.x, t, J1, n ? n.x : void 0, r ? r.x : void 0),
    Bd(e.y, t, Q1, n ? n.y : void 0, r ? r.y : void 0));
}
function Ud(e) {
  return e.translate === 0 && e.scale === 1;
}
function r0(e) {
  return Ud(e.x) && Ud(e.y);
}
function $d(e, t) {
  return e.min === t.min && e.max === t.max;
}
function ew(e, t) {
  return $d(e.x, t.x) && $d(e.y, t.y);
}
function Wd(e, t) {
  return Math.round(e.min) === Math.round(t.min) && Math.round(e.max) === Math.round(t.max);
}
function i0(e, t) {
  return Wd(e.x, t.x) && Wd(e.y, t.y);
}
function Gd(e) {
  return je(e.x) / je(e.y);
}
function Xd(e, t) {
  return e.translate === t.translate && e.scale === t.scale && e.originPoint === t.originPoint;
}
function ze(e) {
  return [e("x"), e("y")];
}
function tw(e, t, n) {
  let r = "";
  const i = e.x.translate / t.x,
    a = e.y.translate / t.y,
    o = n?.z || 0;
  if (
    ((i || a || o) && (r = `translate3d(${i}px, ${a}px, ${o}px) `),
    (t.x !== 1 || t.y !== 1) && (r += `scale(${1 / t.x}, ${1 / t.y}) `),
    n)
  ) {
    const { transformPerspective: u, rotate: d, rotateX: h, rotateY: f, skewX: x, skewY: y } = n;
    (u && (r = `perspective(${u}px) ${r}`),
      d && (r += `rotate(${d}deg) `),
      h && (r += `rotateX(${h}deg) `),
      f && (r += `rotateY(${f}deg) `),
      x && (r += `skewX(${x}deg) `),
      y && (r += `skewY(${y}deg) `));
  }
  const l = e.x.scale * t.x,
    c = e.y.scale * t.y;
  return ((l !== 1 || c !== 1) && (r += `scale(${l}, ${c})`), r || "none");
}
const s0 = ["TopLeft", "TopRight", "BottomLeft", "BottomRight"],
  nw = s0.length,
  Yd = (e) => (typeof e == "string" ? parseFloat(e) : e),
  Zd = (e) => typeof e == "number" || D.test(e);
function rw(e, t, n, r, i, a) {
  i
    ? ((e.opacity = K(0, n.opacity ?? 1, iw(r))), (e.opacityExit = K(t.opacity ?? 1, 0, sw(r))))
    : a && (e.opacity = K(t.opacity ?? 1, n.opacity ?? 1, r));
  for (let o = 0; o < nw; o++) {
    const l = `border${s0[o]}Radius`;
    let c = Kd(t, l),
      u = Kd(n, l);
    if (c === void 0 && u === void 0) continue;
    (c || (c = 0),
      u || (u = 0),
      c === 0 || u === 0 || Zd(c) === Zd(u)
        ? ((e[l] = Math.max(K(Yd(c), Yd(u), r), 0)), (ct.test(u) || ct.test(c)) && (e[l] += "%"))
        : (e[l] = u));
  }
  (t.rotate || n.rotate) && (e.rotate = K(t.rotate || 0, n.rotate || 0, r));
}
function Kd(e, t) {
  return e[t] !== void 0 ? e[t] : e.borderRadius;
}
const iw = a0(0, 0.5, ep),
  sw = a0(0.5, 0.95, We);
function a0(e, t, n) {
  return (r) => (r < e ? 0 : r > t ? 1 : n(ri(e, t, r)));
}
function aw(e, t, n) {
  const r = ye(e) ? e : ir(e);
  return (r.start(Rc("", r, t, n)), r.animation);
}
function oi(e, t, n, r = { passive: !0 }) {
  return (e.addEventListener(t, n, r), () => e.removeEventListener(t, n));
}
const ow = (e, t) => e.depth - t.depth;
class lw {
  constructor() {
    ((this.children = []), (this.isDirty = !1));
  }
  add(t) {
    (xc(this.children, t), (this.isDirty = !0));
  }
  remove(t) {
    (yc(this.children, t), (this.isDirty = !0));
  }
  forEach(t) {
    (this.isDirty && this.children.sort(ow), (this.isDirty = !1), this.children.forEach(t));
  }
}
function cw(e, t) {
  const n = be.now(),
    r = ({ timestamp: i }) => {
      const a = i - n;
      a >= t && ($t(r), e(a - t));
    };
  return (W.setup(r, !0), () => $t(r));
}
function rs(e) {
  return ye(e) ? e.get() : e;
}
class uw {
  constructor() {
    this.members = [];
  }
  add(t) {
    (xc(this.members, t), t.scheduleRender());
  }
  remove(t) {
    if ((yc(this.members, t), t === this.prevLead && (this.prevLead = void 0), t === this.lead)) {
      const n = this.members[this.members.length - 1];
      n && this.promote(n);
    }
  }
  relegate(t) {
    const n = this.members.findIndex((i) => t === i);
    if (n === 0) return !1;
    let r;
    for (let i = n; i >= 0; i--) {
      const a = this.members[i];
      if (a.isPresent !== !1) {
        r = a;
        break;
      }
    }
    return r ? (this.promote(r), !0) : !1;
  }
  promote(t, n) {
    const r = this.lead;
    if (t !== r && ((this.prevLead = r), (this.lead = t), t.show(), r)) {
      (r.instance && r.scheduleRender(), t.scheduleRender());
      const i = r.options.layoutDependency,
        a = t.options.layoutDependency;
      (i !== void 0 && a !== void 0 && i === a) ||
        ((t.resumeFrom = r),
        n && (t.resumeFrom.preserveOpacity = !0),
        r.snapshot &&
          ((t.snapshot = r.snapshot),
          (t.snapshot.latestValues = r.animationValues || r.latestValues)),
        t.root && t.root.isUpdating && (t.isLayoutDirty = !0));
      const { crossfade: l } = t.options;
      l === !1 && r.hide();
    }
  }
  exitAnimationComplete() {
    this.members.forEach((t) => {
      const { options: n, resumingFrom: r } = t;
      (n.onExitComplete && n.onExitComplete(),
        r && r.options.onExitComplete && r.options.onExitComplete());
    });
  }
  scheduleRender() {
    this.members.forEach((t) => {
      t.instance && t.scheduleRender(!1);
    });
  }
  removeLeadSnapshot() {
    this.lead && this.lead.snapshot && (this.lead.snapshot = void 0);
  }
}
const is = { hasAnimatedSinceResize: !0, hasEverUpdated: !1 },
  $a = ["", "X", "Y", "Z"],
  dw = 1e3;
let fw = 0;
function Wa(e, t, n, r) {
  const { latestValues: i } = t;
  i[e] && ((n[e] = i[e]), t.setStaticValue(e, 0), r && (r[e] = 0));
}
function o0(e) {
  if (((e.hasCheckedOptimisedAppear = !0), e.root === e)) return;
  const { visualElement: t } = e.options;
  if (!t) return;
  const n = Tp(t);
  if (window.MotionHasOptimisedAnimation(n, "transform")) {
    const { layout: i, layoutId: a } = e.options;
    window.MotionCancelOptimisedAnimation(n, "transform", W, !(i || a));
  }
  const { parent: r } = e;
  r && !r.hasCheckedOptimisedAppear && o0(r);
}
function l0({
  attachResizeListener: e,
  defaultParent: t,
  measureScroll: n,
  checkIsScrollRoot: r,
  resetTransform: i,
}) {
  return class {
    constructor(o = {}, l = t?.()) {
      ((this.id = fw++),
        (this.animationId = 0),
        (this.animationCommitId = 0),
        (this.children = new Set()),
        (this.options = {}),
        (this.isTreeAnimating = !1),
        (this.isAnimationBlocked = !1),
        (this.isLayoutDirty = !1),
        (this.isProjectionDirty = !1),
        (this.isSharedProjectionDirty = !1),
        (this.isTransformDirty = !1),
        (this.updateManuallyBlocked = !1),
        (this.updateBlockedByResize = !1),
        (this.isUpdating = !1),
        (this.isSVG = !1),
        (this.needsReset = !1),
        (this.shouldResetTransform = !1),
        (this.hasCheckedOptimisedAppear = !1),
        (this.treeScale = { x: 1, y: 1 }),
        (this.eventHandlers = new Map()),
        (this.hasTreeAnimated = !1),
        (this.layoutVersion = 0),
        (this.updateScheduled = !1),
        (this.scheduleUpdate = () => this.update()),
        (this.projectionUpdateScheduled = !1),
        (this.checkUpdateFailed = () => {
          this.isUpdating && ((this.isUpdating = !1), this.clearAllSnapshots());
        }),
        (this.updateProjection = () => {
          ((this.projectionUpdateScheduled = !1),
            this.nodes.forEach(pw),
            this.nodes.forEach(vw),
            this.nodes.forEach(ww),
            this.nodes.forEach(gw));
        }),
        (this.resolvedRelativeTargetAt = 0),
        (this.linkedParentVersion = 0),
        (this.hasProjected = !1),
        (this.isVisible = !0),
        (this.animationProgress = 0),
        (this.sharedNodes = new Map()),
        (this.latestValues = o),
        (this.root = l ? l.root || l : this),
        (this.path = l ? [...l.path, l] : []),
        (this.parent = l),
        (this.depth = l ? l.depth + 1 : 0));
      for (let c = 0; c < this.path.length; c++) this.path[c].shouldResetTransform = !0;
      this.root === this && (this.nodes = new lw());
    }
    addEventListener(o, l) {
      return (
        this.eventHandlers.has(o) || this.eventHandlers.set(o, new bc()),
        this.eventHandlers.get(o).add(l)
      );
    }
    notifyListeners(o, ...l) {
      const c = this.eventHandlers.get(o);
      c && c.notify(...l);
    }
    hasListeners(o) {
      return this.eventHandlers.has(o);
    }
    mount(o) {
      if (this.instance) return;
      ((this.isSVG = zp(o) && !m1(o)), (this.instance = o));
      const { layoutId: l, layout: c, visualElement: u } = this.options;
      if (
        (u && !u.current && u.mount(o),
        this.root.nodes.add(this),
        this.parent && this.parent.children.add(this),
        this.root.hasTreeAnimated && (c || l) && (this.isLayoutDirty = !0),
        e)
      ) {
        let d,
          h = 0;
        const f = () => (this.root.updateBlockedByResize = !1);
        (W.read(() => {
          h = window.innerWidth;
        }),
          e(o, () => {
            const x = window.innerWidth;
            x !== h &&
              ((h = x),
              (this.root.updateBlockedByResize = !0),
              d && d(),
              (d = cw(f, 250)),
              is.hasAnimatedSinceResize &&
                ((is.hasAnimatedSinceResize = !1), this.nodes.forEach(Qd)));
          }));
      }
      (l && this.root.registerSharedNode(l, this),
        this.options.animate !== !1 &&
          u &&
          (l || c) &&
          this.addEventListener(
            "didUpdate",
            ({ delta: d, hasLayoutChanged: h, hasRelativeLayoutChanged: f, layout: x }) => {
              if (this.isTreeAnimationBlocked()) {
                ((this.target = void 0), (this.relativeTarget = void 0));
                return;
              }
              const y = this.options.transition || u.getDefaultTransition() || Sw,
                { onLayoutAnimationStart: w, onLayoutAnimationComplete: k } = u.getProps(),
                g = !this.targetLayout || !i0(this.targetLayout, x),
                m = !h && f;
              if (
                this.options.layoutRoot ||
                this.resumeFrom ||
                m ||
                (h && (g || !this.currentAnimation))
              ) {
                this.resumeFrom &&
                  ((this.resumingFrom = this.resumeFrom),
                  (this.resumingFrom.resumingFrom = void 0));
                const p = { ...Ic(y, "layout"), onPlay: w, onComplete: k };
                ((u.shouldReduceMotion || this.options.layoutRoot) &&
                  ((p.delay = 0), (p.type = !1)),
                  this.startAnimation(p),
                  this.setAnimationOrigin(d, m));
              } else
                (h || Qd(this),
                  this.isLead() && this.options.onExitComplete && this.options.onExitComplete());
              this.targetLayout = x;
            },
          ));
    }
    unmount() {
      (this.options.layoutId && this.willUpdate(), this.root.nodes.remove(this));
      const o = this.getStack();
      (o && o.remove(this),
        this.parent && this.parent.children.delete(this),
        (this.instance = void 0),
        this.eventHandlers.clear(),
        $t(this.updateProjection));
    }
    blockUpdate() {
      this.updateManuallyBlocked = !0;
    }
    unblockUpdate() {
      this.updateManuallyBlocked = !1;
    }
    isUpdateBlocked() {
      return this.updateManuallyBlocked || this.updateBlockedByResize;
    }
    isTreeAnimationBlocked() {
      return this.isAnimationBlocked || (this.parent && this.parent.isTreeAnimationBlocked()) || !1;
    }
    startUpdate() {
      this.isUpdateBlocked() ||
        ((this.isUpdating = !0), this.nodes && this.nodes.forEach(bw), this.animationId++);
    }
    getTransformTemplate() {
      const { visualElement: o } = this.options;
      return o && o.getProps().transformTemplate;
    }
    willUpdate(o = !0) {
      if (((this.root.hasTreeAnimated = !0), this.root.isUpdateBlocked())) {
        this.options.onExitComplete && this.options.onExitComplete();
        return;
      }
      if (
        (window.MotionCancelOptimisedAnimation && !this.hasCheckedOptimisedAppear && o0(this),
        !this.root.isUpdating && this.root.startUpdate(),
        this.isLayoutDirty)
      )
        return;
      this.isLayoutDirty = !0;
      for (let d = 0; d < this.path.length; d++) {
        const h = this.path[d];
        ((h.shouldResetTransform = !0),
          h.updateScroll("snapshot"),
          h.options.layoutRoot && h.willUpdate(!1));
      }
      const { layoutId: l, layout: c } = this.options;
      if (l === void 0 && !c) return;
      const u = this.getTransformTemplate();
      ((this.prevTransformTemplateValue = u ? u(this.latestValues, "") : void 0),
        this.updateSnapshot(),
        o && this.notifyListeners("willUpdate"));
    }
    update() {
      if (((this.updateScheduled = !1), this.isUpdateBlocked())) {
        (this.unblockUpdate(), this.clearAllSnapshots(), this.nodes.forEach(qd));
        return;
      }
      if (this.animationId <= this.animationCommitId) {
        this.nodes.forEach(Jd);
        return;
      }
      ((this.animationCommitId = this.animationId),
        this.isUpdating
          ? ((this.isUpdating = !1),
            this.nodes.forEach(yw),
            this.nodes.forEach(hw),
            this.nodes.forEach(mw))
          : this.nodes.forEach(Jd),
        this.clearAllSnapshots());
      const l = be.now();
      ((fe.delta = ut(0, 1e3 / 60, l - fe.timestamp)),
        (fe.timestamp = l),
        (fe.isProcessing = !0),
        La.update.process(fe),
        La.preRender.process(fe),
        La.render.process(fe),
        (fe.isProcessing = !1));
    }
    didUpdate() {
      this.updateScheduled || ((this.updateScheduled = !0), zc.read(this.scheduleUpdate));
    }
    clearAllSnapshots() {
      (this.nodes.forEach(xw), this.sharedNodes.forEach(jw));
    }
    scheduleUpdateProjection() {
      this.projectionUpdateScheduled ||
        ((this.projectionUpdateScheduled = !0), W.preRender(this.updateProjection, !1, !0));
    }
    scheduleCheckAfterUnmount() {
      W.postRender(() => {
        this.isLayoutDirty ? this.root.didUpdate() : this.root.checkUpdateFailed();
      });
    }
    updateSnapshot() {
      this.snapshot ||
        !this.instance ||
        ((this.snapshot = this.measure()),
        this.snapshot &&
          !je(this.snapshot.measuredBox.x) &&
          !je(this.snapshot.measuredBox.y) &&
          (this.snapshot = void 0));
    }
    updateLayout() {
      if (
        !this.instance ||
        (this.updateScroll(),
        !(this.options.alwaysMeasureLayout && this.isLead()) && !this.isLayoutDirty)
      )
        return;
      if (this.resumeFrom && !this.resumeFrom.instance)
        for (let c = 0; c < this.path.length; c++) this.path[c].updateScroll();
      const o = this.layout;
      ((this.layout = this.measure(!1)),
        this.layoutVersion++,
        (this.layoutCorrected = se()),
        (this.isLayoutDirty = !1),
        (this.projectionDelta = void 0),
        this.notifyListeners("measure", this.layout.layoutBox));
      const { visualElement: l } = this.options;
      l && l.notify("LayoutMeasure", this.layout.layoutBox, o ? o.layoutBox : void 0);
    }
    updateScroll(o = "measure") {
      let l = !!(this.options.layoutScroll && this.instance);
      if (
        (this.scroll &&
          this.scroll.animationId === this.root.animationId &&
          this.scroll.phase === o &&
          (l = !1),
        l && this.instance)
      ) {
        const c = r(this.instance);
        this.scroll = {
          animationId: this.root.animationId,
          phase: o,
          isRoot: c,
          offset: n(this.instance),
          wasRoot: this.scroll ? this.scroll.isRoot : c,
        };
      }
    }
    resetTransform() {
      if (!i) return;
      const o = this.isLayoutDirty || this.shouldResetTransform || this.options.alwaysMeasureLayout,
        l = this.projectionDelta && !r0(this.projectionDelta),
        c = this.getTransformTemplate(),
        u = c ? c(this.latestValues, "") : void 0,
        d = u !== this.prevTransformTemplateValue;
      o &&
        this.instance &&
        (l || an(this.latestValues) || d) &&
        (i(this.instance, u), (this.shouldResetTransform = !1), this.scheduleRender());
    }
    measure(o = !0) {
      const l = this.measurePageBox();
      let c = this.removeElementScroll(l);
      return (
        o && (c = this.removeTransform(c)),
        Cw(c),
        {
          animationId: this.root.animationId,
          measuredBox: l,
          layoutBox: c,
          latestValues: {},
          source: this.id,
        }
      );
    }
    measurePageBox() {
      const { visualElement: o } = this.options;
      if (!o) return se();
      const l = o.measureViewportBox();
      if (!(this.scroll?.wasRoot || this.path.some(Tw))) {
        const { scroll: u } = this.root;
        u && (On(l.x, u.offset.x), On(l.y, u.offset.y));
      }
      return l;
    }
    removeElementScroll(o) {
      const l = se();
      if ((Ke(l, o), this.scroll?.wasRoot)) return l;
      for (let c = 0; c < this.path.length; c++) {
        const u = this.path[c],
          { scroll: d, options: h } = u;
        u !== this.root &&
          d &&
          h.layoutScroll &&
          (d.wasRoot && Ke(l, o), On(l.x, d.offset.x), On(l.y, d.offset.y));
      }
      return l;
    }
    applyTransform(o, l = !1) {
      const c = se();
      Ke(c, o);
      for (let u = 0; u < this.path.length; u++) {
        const d = this.path[u];
        (!l &&
          d.options.layoutScroll &&
          d.scroll &&
          d !== d.root &&
          Un(c, { x: -d.scroll.offset.x, y: -d.scroll.offset.y }),
          an(d.latestValues) && Un(c, d.latestValues));
      }
      return (an(this.latestValues) && Un(c, this.latestValues), c);
    }
    removeTransform(o) {
      const l = se();
      Ke(l, o);
      for (let c = 0; c < this.path.length; c++) {
        const u = this.path[c];
        if (!u.instance || !an(u.latestValues)) continue;
        ul(u.latestValues) && u.updateSnapshot();
        const d = se(),
          h = u.measurePageBox();
        (Ke(d, h), Od(l, u.latestValues, u.snapshot ? u.snapshot.layoutBox : void 0, d));
      }
      return (an(this.latestValues) && Od(l, this.latestValues), l);
    }
    setTargetDelta(o) {
      ((this.targetDelta = o), this.root.scheduleUpdateProjection(), (this.isProjectionDirty = !0));
    }
    setOptions(o) {
      this.options = {
        ...this.options,
        ...o,
        crossfade: o.crossfade !== void 0 ? o.crossfade : !0,
      };
    }
    clearMeasurements() {
      ((this.scroll = void 0),
        (this.layout = void 0),
        (this.snapshot = void 0),
        (this.prevTransformTemplateValue = void 0),
        (this.targetDelta = void 0),
        (this.target = void 0),
        (this.isLayoutDirty = !1));
    }
    forceRelativeParentToResolveTarget() {
      this.relativeParent &&
        this.relativeParent.resolvedRelativeTargetAt !== fe.timestamp &&
        this.relativeParent.resolveTargetDelta(!0);
    }
    resolveTargetDelta(o = !1) {
      const l = this.getLead();
      (this.isProjectionDirty || (this.isProjectionDirty = l.isProjectionDirty),
        this.isTransformDirty || (this.isTransformDirty = l.isTransformDirty),
        this.isSharedProjectionDirty || (this.isSharedProjectionDirty = l.isSharedProjectionDirty));
      const c = !!this.resumingFrom || this !== l;
      if (!(
        o ||
        (c && this.isSharedProjectionDirty) ||
        this.isProjectionDirty ||
        this.parent?.isProjectionDirty ||
        this.attemptToResolveRelativeTarget ||
        this.root.updateBlockedByResize
      ))
        return;
      const { layout: d, layoutId: h } = this.options;
      if (!this.layout || !(d || h)) return;
      this.resolvedRelativeTargetAt = fe.timestamp;
      const f = this.getClosestProjectingParent();
      (f &&
        this.linkedParentVersion !== f.layoutVersion &&
        !f.options.layoutRoot &&
        this.removeRelativeTarget(),
        !this.targetDelta &&
          !this.relativeTarget &&
          (f && f.layout
            ? this.createRelativeTarget(f, this.layout.layoutBox, f.layout.layoutBox)
            : this.removeRelativeTarget()),
        !(!this.relativeTarget && !this.targetDelta) &&
          (this.target || ((this.target = se()), (this.targetWithTransforms = se())),
          this.relativeTarget &&
          this.relativeTargetOrigin &&
          this.relativeParent &&
          this.relativeParent.target
            ? (this.forceRelativeParentToResolveTarget(),
              K1(this.target, this.relativeTarget, this.relativeParent.target))
            : this.targetDelta
              ? (this.resumingFrom
                  ? (this.target = this.applyTransform(this.layout.layoutBox))
                  : Ke(this.target, this.layout.layoutBox),
                Wp(this.target, this.targetDelta))
              : Ke(this.target, this.layout.layoutBox),
          this.attemptToResolveRelativeTarget &&
            ((this.attemptToResolveRelativeTarget = !1),
            f &&
            !!f.resumingFrom == !!this.resumingFrom &&
            !f.options.layoutScroll &&
            f.target &&
            this.animationProgress !== 1
              ? this.createRelativeTarget(f, this.target, f.target)
              : (this.relativeParent = this.relativeTarget = void 0))));
    }
    getClosestProjectingParent() {
      if (!(!this.parent || ul(this.parent.latestValues) || $p(this.parent.latestValues)))
        return this.parent.isProjecting() ? this.parent : this.parent.getClosestProjectingParent();
    }
    isProjecting() {
      return !!(
        (this.relativeTarget || this.targetDelta || this.options.layoutRoot) &&
        this.layout
      );
    }
    createRelativeTarget(o, l, c) {
      ((this.relativeParent = o),
        (this.linkedParentVersion = o.layoutVersion),
        this.forceRelativeParentToResolveTarget(),
        (this.relativeTarget = se()),
        (this.relativeTargetOrigin = se()),
        Rs(this.relativeTargetOrigin, l, c),
        Ke(this.relativeTarget, this.relativeTargetOrigin));
    }
    removeRelativeTarget() {
      this.relativeParent = this.relativeTarget = void 0;
    }
    calcProjection() {
      const o = this.getLead(),
        l = !!this.resumingFrom || this !== o;
      let c = !0;
      if (
        ((this.isProjectionDirty || this.parent?.isProjectionDirty) && (c = !1),
        l && (this.isSharedProjectionDirty || this.isTransformDirty) && (c = !1),
        this.resolvedRelativeTargetAt === fe.timestamp && (c = !1),
        c)
      )
        return;
      const { layout: u, layoutId: d } = this.options;
      if (
        ((this.isTreeAnimating = !!(
          (this.parent && this.parent.isTreeAnimating) ||
          this.currentAnimation ||
          this.pendingAnimation
        )),
        this.isTreeAnimating || (this.targetDelta = this.relativeTarget = void 0),
        !this.layout || !(u || d))
      )
        return;
      Ke(this.layoutCorrected, this.layout.layoutBox);
      const h = this.treeScale.x,
        f = this.treeScale.y;
      (S1(this.layoutCorrected, this.treeScale, this.path, l),
        o.layout &&
          !o.target &&
          (this.treeScale.x !== 1 || this.treeScale.y !== 1) &&
          ((o.target = o.layout.layoutBox), (o.targetWithTransforms = se())));
      const { target: x } = o;
      if (!x) {
        this.prevProjectionDelta && (this.createProjectionDeltas(), this.scheduleRender());
        return;
      }
      (!this.projectionDelta || !this.prevProjectionDelta
        ? this.createProjectionDeltas()
        : (Ld(this.prevProjectionDelta.x, this.projectionDelta.x),
          Ld(this.prevProjectionDelta.y, this.projectionDelta.y)),
        zr(this.projectionDelta, this.layoutCorrected, x, this.latestValues),
        (this.treeScale.x !== h ||
          this.treeScale.y !== f ||
          !Xd(this.projectionDelta.x, this.prevProjectionDelta.x) ||
          !Xd(this.projectionDelta.y, this.prevProjectionDelta.y)) &&
          ((this.hasProjected = !0),
          this.scheduleRender(),
          this.notifyListeners("projectionUpdate", x)));
    }
    hide() {
      this.isVisible = !1;
    }
    show() {
      this.isVisible = !0;
    }
    scheduleRender(o = !0) {
      if ((this.options.visualElement?.scheduleRender(), o)) {
        const l = this.getStack();
        l && l.scheduleRender();
      }
      this.resumingFrom && !this.resumingFrom.instance && (this.resumingFrom = void 0);
    }
    createProjectionDeltas() {
      ((this.prevProjectionDelta = Bn()),
        (this.projectionDelta = Bn()),
        (this.projectionDeltaWithTransform = Bn()));
    }
    setAnimationOrigin(o, l = !1) {
      const c = this.snapshot,
        u = c ? c.latestValues : {},
        d = { ...this.latestValues },
        h = Bn();
      ((!this.relativeParent || !this.relativeParent.options.layoutRoot) &&
        (this.relativeTarget = this.relativeTargetOrigin = void 0),
        (this.attemptToResolveRelativeTarget = !l));
      const f = se(),
        x = c ? c.source : void 0,
        y = this.layout ? this.layout.source : void 0,
        w = x !== y,
        k = this.getStack(),
        g = !k || k.members.length <= 1,
        m = !!(w && !g && this.options.crossfade === !0 && !this.path.some(kw));
      this.animationProgress = 0;
      let p;
      ((this.mixTargetDelta = (v) => {
        const j = v / 1e3;
        (ef(h.x, o.x, j),
          ef(h.y, o.y, j),
          this.setTargetDelta(h),
          this.relativeTarget &&
            this.relativeTargetOrigin &&
            this.layout &&
            this.relativeParent &&
            this.relativeParent.layout &&
            (Rs(f, this.layout.layoutBox, this.relativeParent.layout.layoutBox),
            Nw(this.relativeTarget, this.relativeTargetOrigin, f, j),
            p && ew(this.relativeTarget, p) && (this.isProjectionDirty = !1),
            p || (p = se()),
            Ke(p, this.relativeTarget)),
          w && ((this.animationValues = d), rw(d, u, this.latestValues, j, m, g)),
          this.root.scheduleUpdateProjection(),
          this.scheduleRender(),
          (this.animationProgress = j));
      }),
        this.mixTargetDelta(this.options.layoutRoot ? 1e3 : 0));
    }
    startAnimation(o) {
      (this.notifyListeners("animationStart"),
        this.currentAnimation?.stop(),
        this.resumingFrom?.currentAnimation?.stop(),
        this.pendingAnimation && ($t(this.pendingAnimation), (this.pendingAnimation = void 0)),
        (this.pendingAnimation = W.update(() => {
          ((is.hasAnimatedSinceResize = !0),
            this.motionValue || (this.motionValue = ir(0)),
            (this.currentAnimation = aw(this.motionValue, [0, 1e3], {
              ...o,
              velocity: 0,
              isSync: !0,
              onUpdate: (l) => {
                (this.mixTargetDelta(l), o.onUpdate && o.onUpdate(l));
              },
              onStop: () => {},
              onComplete: () => {
                (o.onComplete && o.onComplete(), this.completeAnimation());
              },
            })),
            this.resumingFrom && (this.resumingFrom.currentAnimation = this.currentAnimation),
            (this.pendingAnimation = void 0));
        })));
    }
    completeAnimation() {
      this.resumingFrom &&
        ((this.resumingFrom.currentAnimation = void 0),
        (this.resumingFrom.preserveOpacity = void 0));
      const o = this.getStack();
      (o && o.exitAnimationComplete(),
        (this.resumingFrom = this.currentAnimation = this.animationValues = void 0),
        this.notifyListeners("animationComplete"));
    }
    finishAnimation() {
      (this.currentAnimation &&
        (this.mixTargetDelta && this.mixTargetDelta(dw), this.currentAnimation.stop()),
        this.completeAnimation());
    }
    applyTransformsToTarget() {
      const o = this.getLead();
      let { targetWithTransforms: l, target: c, layout: u, latestValues: d } = o;
      if (!(!l || !c || !u)) {
        if (
          this !== o &&
          this.layout &&
          u &&
          c0(this.options.animationType, this.layout.layoutBox, u.layoutBox)
        ) {
          c = this.target || se();
          const h = je(this.layout.layoutBox.x);
          ((c.x.min = o.target.x.min), (c.x.max = c.x.min + h));
          const f = je(this.layout.layoutBox.y);
          ((c.y.min = o.target.y.min), (c.y.max = c.y.min + f));
        }
        (Ke(l, c), Un(l, d), zr(this.projectionDeltaWithTransform, this.layoutCorrected, l, d));
      }
    }
    registerSharedNode(o, l) {
      (this.sharedNodes.has(o) || this.sharedNodes.set(o, new uw()),
        this.sharedNodes.get(o).add(l));
      const u = l.options.initialPromotionConfig;
      l.promote({
        transition: u ? u.transition : void 0,
        preserveFollowOpacity:
          u && u.shouldPreserveFollowOpacity ? u.shouldPreserveFollowOpacity(l) : void 0,
      });
    }
    isLead() {
      const o = this.getStack();
      return o ? o.lead === this : !0;
    }
    getLead() {
      const { layoutId: o } = this.options;
      return o ? this.getStack()?.lead || this : this;
    }
    getPrevLead() {
      const { layoutId: o } = this.options;
      return o ? this.getStack()?.prevLead : void 0;
    }
    getStack() {
      const { layoutId: o } = this.options;
      if (o) return this.root.sharedNodes.get(o);
    }
    promote({ needsReset: o, transition: l, preserveFollowOpacity: c } = {}) {
      const u = this.getStack();
      (u && u.promote(this, c),
        o && ((this.projectionDelta = void 0), (this.needsReset = !0)),
        l && this.setOptions({ transition: l }));
    }
    relegate() {
      const o = this.getStack();
      return o ? o.relegate(this) : !1;
    }
    resetSkewAndRotation() {
      const { visualElement: o } = this.options;
      if (!o) return;
      let l = !1;
      const { latestValues: c } = o;
      if (
        ((c.z || c.rotate || c.rotateX || c.rotateY || c.rotateZ || c.skewX || c.skewY) && (l = !0),
        !l)
      )
        return;
      const u = {};
      c.z && Wa("z", o, u, this.animationValues);
      for (let d = 0; d < $a.length; d++)
        (Wa(`rotate${$a[d]}`, o, u, this.animationValues),
          Wa(`skew${$a[d]}`, o, u, this.animationValues));
      o.render();
      for (const d in u)
        (o.setStaticValue(d, u[d]), this.animationValues && (this.animationValues[d] = u[d]));
      o.scheduleRender();
    }
    applyProjectionStyles(o, l) {
      if (!this.instance || this.isSVG) return;
      if (!this.isVisible) {
        o.visibility = "hidden";
        return;
      }
      const c = this.getTransformTemplate();
      if (this.needsReset) {
        ((this.needsReset = !1),
          (o.visibility = ""),
          (o.opacity = ""),
          (o.pointerEvents = rs(l?.pointerEvents) || ""),
          (o.transform = c ? c(this.latestValues, "") : "none"));
        return;
      }
      const u = this.getLead();
      if (!this.projectionDelta || !this.layout || !u.target) {
        (this.options.layoutId &&
          ((o.opacity = this.latestValues.opacity !== void 0 ? this.latestValues.opacity : 1),
          (o.pointerEvents = rs(l?.pointerEvents) || "")),
          this.hasProjected &&
            !an(this.latestValues) &&
            ((o.transform = c ? c({}, "") : "none"), (this.hasProjected = !1)));
        return;
      }
      o.visibility = "";
      const d = u.animationValues || u.latestValues;
      this.applyTransformsToTarget();
      let h = tw(this.projectionDeltaWithTransform, this.treeScale, d);
      (c && (h = c(d, h)), (o.transform = h));
      const { x: f, y: x } = this.projectionDelta;
      ((o.transformOrigin = `${f.origin * 100}% ${x.origin * 100}% 0`),
        u.animationValues
          ? (o.opacity =
              u === this
                ? (d.opacity ?? this.latestValues.opacity ?? 1)
                : this.preserveOpacity
                  ? this.latestValues.opacity
                  : d.opacityExit)
          : (o.opacity =
              u === this
                ? d.opacity !== void 0
                  ? d.opacity
                  : ""
                : d.opacityExit !== void 0
                  ? d.opacityExit
                  : 0));
      for (const y in fl) {
        if (d[y] === void 0) continue;
        const { correct: w, applyTo: k, isCSSVariable: g } = fl[y],
          m = h === "none" ? d[y] : w(d[y], u);
        if (k) {
          const p = k.length;
          for (let v = 0; v < p; v++) o[k[v]] = m;
        } else g ? (this.options.visualElement.renderState.vars[y] = m) : (o[y] = m);
      }
      this.options.layoutId && (o.pointerEvents = u === this ? rs(l?.pointerEvents) || "" : "none");
    }
    clearSnapshot() {
      this.resumeFrom = this.snapshot = void 0;
    }
    resetTree() {
      (this.root.nodes.forEach((o) => o.currentAnimation?.stop()),
        this.root.nodes.forEach(qd),
        this.root.sharedNodes.clear());
    }
  };
}
function hw(e) {
  e.updateLayout();
}
function mw(e) {
  const t = e.resumeFrom?.snapshot || e.snapshot;
  if (e.isLead() && e.layout && t && e.hasListeners("didUpdate")) {
    const { layoutBox: n, measuredBox: r } = e.layout,
      { animationType: i } = e.options,
      a = t.source !== e.layout.source;
    i === "size"
      ? ze((d) => {
          const h = a ? t.measuredBox[d] : t.layoutBox[d],
            f = je(h);
          ((h.min = n[d].min), (h.max = h.min + f));
        })
      : c0(i, t.layoutBox, n) &&
        ze((d) => {
          const h = a ? t.measuredBox[d] : t.layoutBox[d],
            f = je(n[d]);
          ((h.max = h.min + f),
            e.relativeTarget &&
              !e.currentAnimation &&
              ((e.isProjectionDirty = !0),
              (e.relativeTarget[d].max = e.relativeTarget[d].min + f)));
        });
    const o = Bn();
    zr(o, n, t.layoutBox);
    const l = Bn();
    a ? zr(l, e.applyTransform(r, !0), t.measuredBox) : zr(l, n, t.layoutBox);
    const c = !r0(o);
    let u = !1;
    if (!e.resumeFrom) {
      const d = e.getClosestProjectingParent();
      if (d && !d.resumeFrom) {
        const { snapshot: h, layout: f } = d;
        if (h && f) {
          const x = se();
          Rs(x, t.layoutBox, h.layoutBox);
          const y = se();
          (Rs(y, n, f.layoutBox),
            i0(x, y) || (u = !0),
            d.options.layoutRoot &&
              ((e.relativeTarget = y), (e.relativeTargetOrigin = x), (e.relativeParent = d)));
        }
      }
    }
    e.notifyListeners("didUpdate", {
      layout: n,
      snapshot: t,
      delta: l,
      layoutDelta: o,
      hasLayoutChanged: c,
      hasRelativeLayoutChanged: u,
    });
  } else if (e.isLead()) {
    const { onExitComplete: n } = e.options;
    n && n();
  }
  e.options.transition = void 0;
}
function pw(e) {
  e.parent &&
    (e.isProjecting() || (e.isProjectionDirty = e.parent.isProjectionDirty),
    e.isSharedProjectionDirty ||
      (e.isSharedProjectionDirty = !!(
        e.isProjectionDirty ||
        e.parent.isProjectionDirty ||
        e.parent.isSharedProjectionDirty
      )),
    e.isTransformDirty || (e.isTransformDirty = e.parent.isTransformDirty));
}
function gw(e) {
  e.isProjectionDirty = e.isSharedProjectionDirty = e.isTransformDirty = !1;
}
function xw(e) {
  e.clearSnapshot();
}
function qd(e) {
  e.clearMeasurements();
}
function Jd(e) {
  e.isLayoutDirty = !1;
}
function yw(e) {
  const { visualElement: t } = e.options;
  (t && t.getProps().onBeforeLayoutMeasure && t.notify("BeforeLayoutMeasure"), e.resetTransform());
}
function Qd(e) {
  (e.finishAnimation(),
    (e.targetDelta = e.relativeTarget = e.target = void 0),
    (e.isProjectionDirty = !0));
}
function vw(e) {
  e.resolveTargetDelta();
}
function ww(e) {
  e.calcProjection();
}
function bw(e) {
  e.resetSkewAndRotation();
}
function jw(e) {
  e.removeLeadSnapshot();
}
function ef(e, t, n) {
  ((e.translate = K(t.translate, 0, n)),
    (e.scale = K(t.scale, 1, n)),
    (e.origin = t.origin),
    (e.originPoint = t.originPoint));
}
function tf(e, t, n, r) {
  ((e.min = K(t.min, n.min, r)), (e.max = K(t.max, n.max, r)));
}
function Nw(e, t, n, r) {
  (tf(e.x, t.x, n.x, r), tf(e.y, t.y, n.y, r));
}
function kw(e) {
  return e.animationValues && e.animationValues.opacityExit !== void 0;
}
const Sw = { duration: 0.45, ease: [0.4, 0, 0.1, 1] },
  nf = (e) =>
    typeof navigator < "u" && navigator.userAgent && navigator.userAgent.toLowerCase().includes(e),
  rf = nf("applewebkit/") && !nf("chrome/") ? Math.round : We;
function sf(e) {
  ((e.min = rf(e.min)), (e.max = rf(e.max)));
}
function Cw(e) {
  (sf(e.x), sf(e.y));
}
function c0(e, t, n) {
  return e === "position" || (e === "preserve-aspect" && !Z1(Gd(t), Gd(n), 0.2));
}
function Tw(e) {
  return e !== e.root && e.scroll?.wasRoot;
}
const Mw = l0({
    attachResizeListener: (e, t) => oi(e, "resize", t),
    measureScroll: () => ({
      x: document.documentElement.scrollLeft || document.body?.scrollLeft || 0,
      y: document.documentElement.scrollTop || document.body?.scrollTop || 0,
    }),
    checkIsScrollRoot: () => !0,
  }),
  Ga = { current: void 0 },
  u0 = l0({
    measureScroll: (e) => ({ x: e.scrollLeft, y: e.scrollTop }),
    defaultParent: () => {
      if (!Ga.current) {
        const e = new Mw({});
        (e.mount(window), e.setOptions({ layoutScroll: !0 }), (Ga.current = e));
      }
      return Ga.current;
    },
    resetTransform: (e, t) => {
      e.style.transform = t !== void 0 ? t : "none";
    },
    checkIsScrollRoot: (e) => window.getComputedStyle(e).position === "fixed",
  }),
  $c = N.createContext({ transformPagePoint: (e) => e, isStatic: !1, reducedMotion: "never" });
function af(e, t) {
  if (typeof e == "function") return e(t);
  e != null && (e.current = t);
}
function Pw(...e) {
  return (t) => {
    let n = !1;
    const r = e.map((i) => {
      const a = af(i, t);
      return (!n && typeof a == "function" && (n = !0), a);
    });
    if (n)
      return () => {
        for (let i = 0; i < r.length; i++) {
          const a = r[i];
          typeof a == "function" ? a() : af(e[i], null);
        }
      };
  };
}
function Ew(...e) {
  return N.useCallback(Pw(...e), e);
}
class Dw extends N.Component {
  getSnapshotBeforeUpdate(t) {
    const n = this.props.childRef.current;
    if (n && t.isPresent && !this.props.isPresent) {
      const r = n.offsetParent,
        i = (ll(r) && r.offsetWidth) || 0,
        a = (ll(r) && r.offsetHeight) || 0,
        o = this.props.sizeRef.current;
      ((o.height = n.offsetHeight || 0),
        (o.width = n.offsetWidth || 0),
        (o.top = n.offsetTop),
        (o.left = n.offsetLeft),
        (o.right = i - o.width - o.left),
        (o.bottom = a - o.height - o.top));
    }
    return null;
  }
  componentDidUpdate() {}
  render() {
    return this.props.children;
  }
}
function Aw({ children: e, isPresent: t, anchorX: n, anchorY: r, root: i }) {
  const a = N.useId(),
    o = N.useRef(null),
    l = N.useRef({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 }),
    { nonce: c } = N.useContext($c),
    u = e.props?.ref ?? e?.ref,
    d = Ew(o, u);
  return (
    N.useInsertionEffect(() => {
      const { width: h, height: f, top: x, left: y, right: w, bottom: k } = l.current;
      if (t || !o.current || !h || !f) return;
      const g = n === "left" ? `left: ${y}` : `right: ${w}`,
        m = r === "bottom" ? `bottom: ${k}` : `top: ${x}`;
      o.current.dataset.motionPopId = a;
      const p = document.createElement("style");
      c && (p.nonce = c);
      const v = i ?? document.head;
      return (
        v.appendChild(p),
        p.sheet &&
          p.sheet.insertRule(`
          [data-motion-pop-id="${a}"] {
            position: absolute !important;
            width: ${h}px !important;
            height: ${f}px !important;
            ${g}px !important;
            ${m}px !important;
          }
        `),
        () => {
          v.contains(p) && v.removeChild(p);
        }
      );
    }, [t]),
    s.jsx(Dw, { isPresent: t, childRef: o, sizeRef: l, children: N.cloneElement(e, { ref: d }) })
  );
}
const Iw = ({
  children: e,
  initial: t,
  isPresent: n,
  onExitComplete: r,
  custom: i,
  presenceAffectsLayout: a,
  mode: o,
  anchorX: l,
  anchorY: c,
  root: u,
}) => {
  const d = gc(Rw),
    h = N.useId();
  let f = !0,
    x = N.useMemo(
      () => (
        (f = !1),
        {
          id: h,
          initial: t,
          isPresent: n,
          custom: i,
          onExitComplete: (y) => {
            d.set(y, !0);
            for (const w of d.values()) if (!w) return;
            r && r();
          },
          register: (y) => (d.set(y, !1), () => d.delete(y)),
        }
      ),
      [n, d, r],
    );
  return (
    a && f && (x = { ...x }),
    N.useMemo(() => {
      d.forEach((y, w) => d.set(w, !1));
    }, [n]),
    N.useEffect(() => {
      !n && !d.size && r && r();
    }, [n]),
    o === "popLayout" &&
      (e = s.jsx(Aw, { isPresent: n, anchorX: l, anchorY: c, root: u, children: e })),
    s.jsx(ra.Provider, { value: x, children: e })
  );
};
function Rw() {
  return new Map();
}
function d0(e = !0) {
  const t = N.useContext(ra);
  if (t === null) return [!0, null];
  const { isPresent: n, onExitComplete: r, register: i } = t,
    a = N.useId();
  N.useEffect(() => {
    if (e) return i(a);
  }, [e]);
  const o = N.useCallback(() => e && r && r(a), [a, r, e]);
  return !n && r ? [!1, o] : [!0];
}
const Bi = (e) => e.key || "";
function of(e) {
  const t = [];
  return (
    N.Children.forEach(e, (n) => {
      N.isValidElement(n) && t.push(n);
    }),
    t
  );
}
const Gt = ({
    children: e,
    custom: t,
    initial: n = !0,
    onExitComplete: r,
    presenceAffectsLayout: i = !0,
    mode: a = "sync",
    propagate: o = !1,
    anchorX: l = "left",
    anchorY: c = "top",
    root: u,
  }) => {
    const [d, h] = d0(o),
      f = N.useMemo(() => of(e), [e]),
      x = o && !d ? [] : f.map(Bi),
      y = N.useRef(!0),
      w = N.useRef(f),
      k = gc(() => new Map()),
      g = N.useRef(new Set()),
      [m, p] = N.useState(f),
      [v, j] = N.useState(f);
    Um(() => {
      ((y.current = !1), (w.current = f));
      for (let S = 0; S < v.length; S++) {
        const R = Bi(v[S]);
        x.includes(R) ? (k.delete(R), g.current.delete(R)) : k.get(R) !== !0 && k.set(R, !1);
      }
    }, [v, x.length, x.join("-")]);
    const C = [];
    if (f !== m) {
      let S = [...f];
      for (let R = 0; R < v.length; R++) {
        const I = v[R],
          G = Bi(I);
        x.includes(G) || (S.splice(R, 0, I), C.push(I));
      }
      return (a === "wait" && C.length && (S = C), j(of(S)), p(f), null);
    }
    const { forceRender: M } = N.useContext(pc);
    return s.jsx(s.Fragment, {
      children: v.map((S) => {
        const R = Bi(S),
          I = o && !d ? !1 : f === v || x.includes(R),
          G = () => {
            if (g.current.has(R)) return;
            if ((g.current.add(R), k.has(R))) k.set(R, !0);
            else return;
            let De = !0;
            (k.forEach((_) => {
              _ || (De = !1);
            }),
              De && (M?.(), j(w.current), o && h?.(), r && r()));
          };
        return s.jsx(
          Iw,
          {
            isPresent: I,
            initial: !y.current || n ? void 0 : !1,
            custom: t,
            presenceAffectsLayout: i,
            mode: a,
            root: u,
            onExitComplete: I ? void 0 : G,
            anchorX: l,
            anchorY: c,
            children: S,
          },
          R,
        );
      }),
    });
  },
  f0 = N.createContext({ strict: !1 }),
  lf = {
    animation: [
      "animate",
      "variants",
      "whileHover",
      "whileTap",
      "exit",
      "whileInView",
      "whileFocus",
      "whileDrag",
    ],
    exit: ["exit"],
    drag: ["drag", "dragControls"],
    focus: ["whileFocus"],
    hover: ["whileHover", "onHoverStart", "onHoverEnd"],
    tap: ["whileTap", "onTap", "onTapStart", "onTapCancel"],
    pan: ["onPan", "onPanStart", "onPanSessionStart", "onPanEnd"],
    inView: ["whileInView", "onViewportEnter", "onViewportLeave"],
    layout: ["layout", "layoutId"],
  };
let cf = !1;
function Vw() {
  if (cf) return;
  const e = {};
  for (const t in lf) e[t] = { isEnabled: (n) => lf[t].some((r) => !!n[r]) };
  (Bp(e), (cf = !0));
}
function h0() {
  return (Vw(), b1());
}
function Lw(e) {
  const t = h0();
  for (const n in e) t[n] = { ...t[n], ...e[n] };
  Bp(t);
}
const _w = new Set([
  "animate",
  "exit",
  "variants",
  "initial",
  "style",
  "values",
  "variants",
  "transition",
  "transformTemplate",
  "custom",
  "inherit",
  "onBeforeLayoutMeasure",
  "onAnimationStart",
  "onAnimationComplete",
  "onUpdate",
  "onDragStart",
  "onDrag",
  "onDragEnd",
  "onMeasureDragConstraints",
  "onDirectionLock",
  "onDragTransitionEnd",
  "_dragX",
  "_dragY",
  "onHoverStart",
  "onHoverEnd",
  "onViewportEnter",
  "onViewportLeave",
  "globalTapTarget",
  "ignoreStrict",
  "viewport",
]);
function Vs(e) {
  return (
    e.startsWith("while") ||
    (e.startsWith("drag") && e !== "draggable") ||
    e.startsWith("layout") ||
    e.startsWith("onTap") ||
    e.startsWith("onPan") ||
    e.startsWith("onLayout") ||
    _w.has(e)
  );
}
let m0 = (e) => !Vs(e);
function zw(e) {
  typeof e == "function" && (m0 = (t) => (t.startsWith("on") ? !Vs(t) : e(t)));
}
try {
  zw(require("@emotion/is-prop-valid").default);
} catch {}
function Fw(e, t, n) {
  const r = {};
  for (const i in e)
    (i === "values" && typeof e.values == "object") ||
      ((m0(i) ||
        (n === !0 && Vs(i)) ||
        (!t && !Vs(i)) ||
        (e.draggable && i.startsWith("onDrag"))) &&
        (r[i] = e[i]));
  return r;
}
const aa = N.createContext({});
function Hw(e, t) {
  if (sa(e)) {
    const { initial: n, animate: r } = e;
    return { initial: n === !1 || ai(n) ? n : void 0, animate: ai(r) ? r : void 0 };
  }
  return e.inherit !== !1 ? t : {};
}
function Bw(e) {
  const { initial: t, animate: n } = Hw(e, N.useContext(aa));
  return N.useMemo(() => ({ initial: t, animate: n }), [uf(t), uf(n)]);
}
function uf(e) {
  return Array.isArray(e) ? e.join(" ") : e;
}
const Wc = () => ({ style: {}, transform: {}, transformOrigin: {}, vars: {} });
function p0(e, t, n) {
  for (const r in t) !ye(t[r]) && !Yp(r, n) && (e[r] = t[r]);
}
function Ow({ transformTemplate: e }, t) {
  return N.useMemo(() => {
    const n = Wc();
    return (Oc(n, t, e), Object.assign({}, n.vars, n.style));
  }, [t]);
}
function Uw(e, t) {
  const n = e.style || {},
    r = {};
  return (p0(r, n, e), Object.assign(r, Ow(e, t)), r);
}
function $w(e, t) {
  const n = {},
    r = Uw(e, t);
  return (
    e.drag &&
      e.dragListener !== !1 &&
      ((n.draggable = !1),
      (r.userSelect = r.WebkitUserSelect = r.WebkitTouchCallout = "none"),
      (r.touchAction = e.drag === !0 ? "none" : `pan-${e.drag === "x" ? "y" : "x"}`)),
    e.tabIndex === void 0 && (e.onTap || e.onTapStart || e.whileTap) && (n.tabIndex = 0),
    (n.style = r),
    n
  );
}
const g0 = () => ({ ...Wc(), attrs: {} });
function Ww(e, t, n, r) {
  const i = N.useMemo(() => {
    const a = g0();
    return (Zp(a, t, qp(r), e.transformTemplate, e.style), { ...a.attrs, style: { ...a.style } });
  }, [t]);
  if (e.style) {
    const a = {};
    (p0(a, e.style, e), (i.style = { ...a, ...i.style }));
  }
  return i;
}
const Gw = [
  "animate",
  "circle",
  "defs",
  "desc",
  "ellipse",
  "g",
  "image",
  "line",
  "filter",
  "marker",
  "mask",
  "metadata",
  "path",
  "pattern",
  "polygon",
  "polyline",
  "rect",
  "stop",
  "switch",
  "symbol",
  "svg",
  "text",
  "tspan",
  "use",
  "view",
];
function Gc(e) {
  return typeof e != "string" || e.includes("-") ? !1 : !!(Gw.indexOf(e) > -1 || /[A-Z]/u.test(e));
}
function Xw(e, t, n, { latestValues: r }, i, a = !1, o) {
  const c = ((o ?? Gc(e)) ? Ww : $w)(t, r, i, e),
    u = Fw(t, typeof e == "string", a),
    d = e !== N.Fragment ? { ...u, ...c, ref: n } : {},
    { children: h } = t,
    f = N.useMemo(() => (ye(h) ? h.get() : h), [h]);
  return N.createElement(e, { ...d, children: f });
}
function Yw({ scrapeMotionValuesFromProps: e, createRenderState: t }, n, r, i) {
  return { latestValues: Zw(n, r, i, e), renderState: t() };
}
function Zw(e, t, n, r) {
  const i = {},
    a = r(e, {});
  for (const f in a) i[f] = rs(a[f]);
  let { initial: o, animate: l } = e;
  const c = sa(e),
    u = Hp(e);
  t &&
    u &&
    !c &&
    e.inherit !== !1 &&
    (o === void 0 && (o = t.initial), l === void 0 && (l = t.animate));
  let d = n ? n.initial === !1 : !1;
  d = d || o === !1;
  const h = d ? l : o;
  if (h && typeof h != "boolean" && !ia(h)) {
    const f = Array.isArray(h) ? h : [h];
    for (let x = 0; x < f.length; x++) {
      const y = Vc(e, f[x]);
      if (y) {
        const { transitionEnd: w, transition: k, ...g } = y;
        for (const m in g) {
          let p = g[m];
          if (Array.isArray(p)) {
            const v = d ? p.length - 1 : 0;
            p = p[v];
          }
          p !== null && (i[m] = p);
        }
        for (const m in w) i[m] = w[m];
      }
    }
  }
  return i;
}
const x0 = (e) => (t, n) => {
    const r = N.useContext(aa),
      i = N.useContext(ra),
      a = () => Yw(e, t, r, i);
    return n ? a() : gc(a);
  },
  Kw = x0({ scrapeMotionValuesFromProps: Uc, createRenderState: Wc }),
  qw = x0({ scrapeMotionValuesFromProps: Jp, createRenderState: g0 }),
  Jw = Symbol.for("motionComponentSymbol");
function Qw(e, t, n) {
  const r = N.useRef(n);
  N.useInsertionEffect(() => {
    r.current = n;
  });
  const i = N.useRef(null);
  return N.useCallback(
    (a) => {
      (a && e.onMount?.(a), t && (a ? t.mount(a) : t.unmount()));
      const o = r.current;
      if (typeof o == "function")
        if (a) {
          const l = o(a);
          typeof l == "function" && (i.current = l);
        } else i.current ? (i.current(), (i.current = null)) : o(a);
      else o && (o.current = a);
    },
    [t],
  );
}
const y0 = N.createContext({});
function Cr(e) {
  return e && typeof e == "object" && Object.prototype.hasOwnProperty.call(e, "current");
}
function eb(e, t, n, r, i, a) {
  const { visualElement: o } = N.useContext(aa),
    l = N.useContext(f0),
    c = N.useContext(ra),
    u = N.useContext($c).reducedMotion,
    d = N.useRef(null),
    h = N.useRef(!1);
  ((r = r || l.renderer),
    !d.current &&
      r &&
      ((d.current = r(e, {
        visualState: t,
        parent: o,
        props: n,
        presenceContext: c,
        blockInitialAnimation: c ? c.initial === !1 : !1,
        reducedMotionConfig: u,
        isSVG: a,
      })),
      h.current && d.current && (d.current.manuallyAnimateOnMount = !0)));
  const f = d.current,
    x = N.useContext(y0);
  f && !f.projection && i && (f.type === "html" || f.type === "svg") && tb(d.current, n, i, x);
  const y = N.useRef(!1);
  N.useInsertionEffect(() => {
    f && y.current && f.update(n, c);
  });
  const w = n[Cp],
    k = N.useRef(
      !!w && !window.MotionHandoffIsComplete?.(w) && window.MotionHasOptimisedAnimation?.(w),
    );
  return (
    Um(() => {
      ((h.current = !0),
        f &&
          ((y.current = !0),
          (window.MotionIsMounted = !0),
          f.updateFeatures(),
          f.scheduleRenderMicrotask(),
          k.current && f.animationState && f.animationState.animateChanges()));
    }),
    N.useEffect(() => {
      f &&
        (!k.current && f.animationState && f.animationState.animateChanges(),
        k.current &&
          (queueMicrotask(() => {
            window.MotionHandoffMarkAsComplete?.(w);
          }),
          (k.current = !1)),
        (f.enteringChildren = void 0));
    }),
    f
  );
}
function tb(e, t, n, r) {
  const {
    layoutId: i,
    layout: a,
    drag: o,
    dragConstraints: l,
    layoutScroll: c,
    layoutRoot: u,
    layoutCrossfade: d,
  } = t;
  ((e.projection = new n(e.latestValues, t["data-framer-portal-id"] ? void 0 : v0(e.parent))),
    e.projection.setOptions({
      layoutId: i,
      layout: a,
      alwaysMeasureLayout: !!o || (l && Cr(l)),
      visualElement: e,
      animationType: typeof a == "string" ? a : "both",
      initialPromotionConfig: r,
      crossfade: d,
      layoutScroll: c,
      layoutRoot: u,
    }));
}
function v0(e) {
  if (e) return e.options.allowProjection !== !1 ? e.projection : v0(e.parent);
}
function Xa(e, { forwardMotionProps: t = !1, type: n } = {}, r, i) {
  r && Lw(r);
  const a = n ? n === "svg" : Gc(e),
    o = a ? qw : Kw;
  function l(u, d) {
    let h;
    const f = { ...N.useContext($c), ...u, layoutId: nb(u) },
      { isStatic: x } = f,
      y = Bw(u),
      w = o(u, x);
    if (!x && Om) {
      rb();
      const k = ib(f);
      ((h = k.MeasureLayout), (y.visualElement = eb(e, w, f, i, k.ProjectionNode, a)));
    }
    return s.jsxs(aa.Provider, {
      value: y,
      children: [
        h && y.visualElement ? s.jsx(h, { visualElement: y.visualElement, ...f }) : null,
        Xw(e, u, Qw(w, y.visualElement, d), w, x, t, a),
      ],
    });
  }
  l.displayName = `motion.${typeof e == "string" ? e : `create(${e.displayName ?? e.name ?? ""})`}`;
  const c = N.forwardRef(l);
  return ((c[Jw] = e), c);
}
function nb({ layoutId: e }) {
  const t = N.useContext(pc).id;
  return t && e !== void 0 ? t + "-" + e : e;
}
function rb(e, t) {
  N.useContext(f0).strict;
}
function ib(e) {
  const t = h0(),
    { drag: n, layout: r } = t;
  if (!n && !r) return {};
  const i = { ...n, ...r };
  return {
    MeasureLayout: n?.isEnabled(e) || r?.isEnabled(e) ? i.MeasureLayout : void 0,
    ProjectionNode: i.ProjectionNode,
  };
}
function sb(e, t) {
  if (typeof Proxy > "u") return Xa;
  const n = new Map(),
    r = (a, o) => Xa(a, o, e, t),
    i = (a, o) => r(a, o);
  return new Proxy(i, {
    get: (a, o) => (o === "create" ? r : (n.has(o) || n.set(o, Xa(o, void 0, e, t)), n.get(o))),
  });
}
const ab = (e, t) =>
  (t.isSVG ?? Gc(e)) ? new z1(t) : new A1(t, { allowProjection: e !== N.Fragment });
class ob extends Qt {
  constructor(t) {
    (super(t), t.animationState || (t.animationState = U1(t)));
  }
  updateAnimationControlsSubscription() {
    const { animate: t } = this.node.getProps();
    ia(t) && (this.unmountControls = t.subscribe(this.node));
  }
  mount() {
    this.updateAnimationControlsSubscription();
  }
  update() {
    const { animate: t } = this.node.getProps(),
      { animate: n } = this.node.prevProps || {};
    t !== n && this.updateAnimationControlsSubscription();
  }
  unmount() {
    (this.node.animationState.reset(), this.unmountControls?.());
  }
}
let lb = 0;
class cb extends Qt {
  constructor() {
    (super(...arguments), (this.id = lb++));
  }
  update() {
    if (!this.node.presenceContext) return;
    const { isPresent: t, onExitComplete: n } = this.node.presenceContext,
      { isPresent: r } = this.node.prevPresenceContext || {};
    if (!this.node.animationState || t === r) return;
    const i = this.node.animationState.setActive("exit", !t);
    n &&
      !t &&
      i.then(() => {
        n(this.id);
      });
  }
  mount() {
    const { register: t, onExitComplete: n } = this.node.presenceContext || {};
    (n && n(this.id), t && (this.unmount = t(this.id)));
  }
  unmount() {}
}
const ub = { animation: { Feature: ob }, exit: { Feature: cb } };
function yi(e) {
  return { point: { x: e.pageX, y: e.pageY } };
}
const db = (e) => (t) => Fc(t) && e(t, yi(t));
function Fr(e, t, n, r) {
  return oi(e, t, db(n), r);
}
const w0 = ({ current: e }) => (e ? e.ownerDocument.defaultView : null),
  df = (e, t) => Math.abs(e - t);
function fb(e, t) {
  const n = df(e.x, t.x),
    r = df(e.y, t.y);
  return Math.sqrt(n ** 2 + r ** 2);
}
const ff = new Set(["auto", "scroll"]);
class b0 {
  constructor(
    t,
    n,
    {
      transformPagePoint: r,
      contextWindow: i = window,
      dragSnapToOrigin: a = !1,
      distanceThreshold: o = 3,
      element: l,
    } = {},
  ) {
    if (
      ((this.startEvent = null),
      (this.lastMoveEvent = null),
      (this.lastMoveEventInfo = null),
      (this.handlers = {}),
      (this.contextWindow = window),
      (this.scrollPositions = new Map()),
      (this.removeScrollListeners = null),
      (this.onElementScroll = (x) => {
        this.handleScroll(x.target);
      }),
      (this.onWindowScroll = () => {
        this.handleScroll(window);
      }),
      (this.updatePoint = () => {
        if (!(this.lastMoveEvent && this.lastMoveEventInfo)) return;
        const x = Za(this.lastMoveEventInfo, this.history),
          y = this.startEvent !== null,
          w = fb(x.offset, { x: 0, y: 0 }) >= this.distanceThreshold;
        if (!y && !w) return;
        const { point: k } = x,
          { timestamp: g } = fe;
        this.history.push({ ...k, timestamp: g });
        const { onStart: m, onMove: p } = this.handlers;
        (y || (m && m(this.lastMoveEvent, x), (this.startEvent = this.lastMoveEvent)),
          p && p(this.lastMoveEvent, x));
      }),
      (this.handlePointerMove = (x, y) => {
        ((this.lastMoveEvent = x),
          (this.lastMoveEventInfo = Ya(y, this.transformPagePoint)),
          W.update(this.updatePoint, !0));
      }),
      (this.handlePointerUp = (x, y) => {
        this.end();
        const { onEnd: w, onSessionEnd: k, resumeAnimation: g } = this.handlers;
        if (
          ((this.dragSnapToOrigin || !this.startEvent) && g && g(),
          !(this.lastMoveEvent && this.lastMoveEventInfo))
        )
          return;
        const m = Za(
          x.type === "pointercancel" ? this.lastMoveEventInfo : Ya(y, this.transformPagePoint),
          this.history,
        );
        (this.startEvent && w && w(x, m), k && k(x, m));
      }),
      !Fc(t))
    )
      return;
    ((this.dragSnapToOrigin = a),
      (this.handlers = n),
      (this.transformPagePoint = r),
      (this.distanceThreshold = o),
      (this.contextWindow = i || window));
    const c = yi(t),
      u = Ya(c, this.transformPagePoint),
      { point: d } = u,
      { timestamp: h } = fe;
    this.history = [{ ...d, timestamp: h }];
    const { onSessionStart: f } = n;
    (f && f(t, Za(u, this.history)),
      (this.removeListeners = pi(
        Fr(this.contextWindow, "pointermove", this.handlePointerMove),
        Fr(this.contextWindow, "pointerup", this.handlePointerUp),
        Fr(this.contextWindow, "pointercancel", this.handlePointerUp),
      )),
      l && this.startScrollTracking(l));
  }
  startScrollTracking(t) {
    let n = t.parentElement;
    for (; n;) {
      const r = getComputedStyle(n);
      ((ff.has(r.overflowX) || ff.has(r.overflowY)) &&
        this.scrollPositions.set(n, { x: n.scrollLeft, y: n.scrollTop }),
        (n = n.parentElement));
    }
    (this.scrollPositions.set(window, { x: window.scrollX, y: window.scrollY }),
      window.addEventListener("scroll", this.onElementScroll, { capture: !0, passive: !0 }),
      window.addEventListener("scroll", this.onWindowScroll, { passive: !0 }),
      (this.removeScrollListeners = () => {
        (window.removeEventListener("scroll", this.onElementScroll, { capture: !0 }),
          window.removeEventListener("scroll", this.onWindowScroll));
      }));
  }
  handleScroll(t) {
    const n = this.scrollPositions.get(t);
    if (!n) return;
    const r = t === window,
      i = r ? { x: window.scrollX, y: window.scrollY } : { x: t.scrollLeft, y: t.scrollTop },
      a = { x: i.x - n.x, y: i.y - n.y };
    (a.x === 0 && a.y === 0) ||
      (r
        ? this.lastMoveEventInfo &&
          ((this.lastMoveEventInfo.point.x += a.x), (this.lastMoveEventInfo.point.y += a.y))
        : this.history.length > 0 && ((this.history[0].x -= a.x), (this.history[0].y -= a.y)),
      this.scrollPositions.set(t, i),
      W.update(this.updatePoint, !0));
  }
  updateHandlers(t) {
    this.handlers = t;
  }
  end() {
    (this.removeListeners && this.removeListeners(),
      this.removeScrollListeners && this.removeScrollListeners(),
      this.scrollPositions.clear(),
      $t(this.updatePoint));
  }
}
function Ya(e, t) {
  return t ? { point: t(e.point) } : e;
}
function hf(e, t) {
  return { x: e.x - t.x, y: e.y - t.y };
}
function Za({ point: e }, t) {
  return { point: e, delta: hf(e, j0(t)), offset: hf(e, hb(t)), velocity: mb(t, 0.1) };
}
function hb(e) {
  return e[0];
}
function j0(e) {
  return e[e.length - 1];
}
function mb(e, t) {
  if (e.length < 2) return { x: 0, y: 0 };
  let n = e.length - 1,
    r = null;
  const i = j0(e);
  for (; n >= 0 && ((r = e[n]), !(i.timestamp - r.timestamp > xt(t)));) n--;
  if (!r) return { x: 0, y: 0 };
  const a = Ue(i.timestamp - r.timestamp);
  if (a === 0) return { x: 0, y: 0 };
  const o = { x: (i.x - r.x) / a, y: (i.y - r.y) / a };
  return (o.x === 1 / 0 && (o.x = 0), o.y === 1 / 0 && (o.y = 0), o);
}
function pb(e, { min: t, max: n }, r) {
  return (
    t !== void 0 && e < t
      ? (e = r ? K(t, e, r.min) : Math.max(e, t))
      : n !== void 0 && e > n && (e = r ? K(n, e, r.max) : Math.min(e, n)),
    e
  );
}
function mf(e, t, n) {
  return {
    min: t !== void 0 ? e.min + t : void 0,
    max: n !== void 0 ? e.max + n - (e.max - e.min) : void 0,
  };
}
function gb(e, { top: t, left: n, bottom: r, right: i }) {
  return { x: mf(e.x, n, i), y: mf(e.y, t, r) };
}
function pf(e, t) {
  let n = t.min - e.min,
    r = t.max - e.max;
  return (t.max - t.min < e.max - e.min && ([n, r] = [r, n]), { min: n, max: r });
}
function xb(e, t) {
  return { x: pf(e.x, t.x), y: pf(e.y, t.y) };
}
function yb(e, t) {
  let n = 0.5;
  const r = je(e),
    i = je(t);
  return (
    i > r ? (n = ri(t.min, t.max - r, e.min)) : r > i && (n = ri(e.min, e.max - i, t.min)),
    ut(0, 1, n)
  );
}
function vb(e, t) {
  const n = {};
  return (
    t.min !== void 0 && (n.min = t.min - e.min),
    t.max !== void 0 && (n.max = t.max - e.min),
    n
  );
}
const hl = 0.35;
function wb(e = hl) {
  return (
    e === !1 ? (e = 0) : e === !0 && (e = hl),
    { x: gf(e, "left", "right"), y: gf(e, "top", "bottom") }
  );
}
function gf(e, t, n) {
  return { min: xf(e, t), max: xf(e, n) };
}
function xf(e, t) {
  return typeof e == "number" ? e : e[t] || 0;
}
const bb = new WeakMap();
class jb {
  constructor(t) {
    ((this.openDragLock = null),
      (this.isDragging = !1),
      (this.currentDirection = null),
      (this.originPoint = { x: 0, y: 0 }),
      (this.constraints = !1),
      (this.hasMutatedConstraints = !1),
      (this.elastic = se()),
      (this.latestPointerEvent = null),
      (this.latestPanInfo = null),
      (this.visualElement = t));
  }
  start(t, { snapToCursor: n = !1, distanceThreshold: r } = {}) {
    const { presenceContext: i } = this.visualElement;
    if (i && i.isPresent === !1) return;
    const a = (h) => {
        n ? (this.stopAnimation(), this.snapToCursor(yi(h).point)) : this.pauseAnimation();
      },
      o = (h, f) => {
        this.stopAnimation();
        const { drag: x, dragPropagation: y, onDragStart: w } = this.getProps();
        if (
          x &&
          !y &&
          (this.openDragLock && this.openDragLock(),
          (this.openDragLock = c1(x)),
          !this.openDragLock)
        )
          return;
        ((this.latestPointerEvent = h),
          (this.latestPanInfo = f),
          (this.isDragging = !0),
          (this.currentDirection = null),
          this.resolveConstraints(),
          this.visualElement.projection &&
            ((this.visualElement.projection.isAnimationBlocked = !0),
            (this.visualElement.projection.target = void 0)),
          ze((g) => {
            let m = this.getAxisMotionValue(g).get() || 0;
            if (ct.test(m)) {
              const { projection: p } = this.visualElement;
              if (p && p.layout) {
                const v = p.layout.layoutBox[g];
                v && (m = je(v) * (parseFloat(m) / 100));
              }
            }
            this.originPoint[g] = m;
          }),
          w && W.postRender(() => w(h, f)),
          sl(this.visualElement, "transform"));
        const { animationState: k } = this.visualElement;
        k && k.setActive("whileDrag", !0);
      },
      l = (h, f) => {
        ((this.latestPointerEvent = h), (this.latestPanInfo = f));
        const {
          dragPropagation: x,
          dragDirectionLock: y,
          onDirectionLock: w,
          onDrag: k,
        } = this.getProps();
        if (!x && !this.openDragLock) return;
        const { offset: g } = f;
        if (y && this.currentDirection === null) {
          ((this.currentDirection = Nb(g)),
            this.currentDirection !== null && w && w(this.currentDirection));
          return;
        }
        (this.updateAxis("x", f.point, g),
          this.updateAxis("y", f.point, g),
          this.visualElement.render(),
          k && k(h, f));
      },
      c = (h, f) => {
        ((this.latestPointerEvent = h),
          (this.latestPanInfo = f),
          this.stop(h, f),
          (this.latestPointerEvent = null),
          (this.latestPanInfo = null));
      },
      u = () =>
        ze(
          (h) =>
            this.getAnimationState(h) === "paused" && this.getAxisMotionValue(h).animation?.play(),
        ),
      { dragSnapToOrigin: d } = this.getProps();
    this.panSession = new b0(
      t,
      { onSessionStart: a, onStart: o, onMove: l, onSessionEnd: c, resumeAnimation: u },
      {
        transformPagePoint: this.visualElement.getTransformPagePoint(),
        dragSnapToOrigin: d,
        distanceThreshold: r,
        contextWindow: w0(this.visualElement),
        element: this.visualElement.current,
      },
    );
  }
  stop(t, n) {
    const r = t || this.latestPointerEvent,
      i = n || this.latestPanInfo,
      a = this.isDragging;
    if ((this.cancel(), !a || !i || !r)) return;
    const { velocity: o } = i;
    this.startAnimation(o);
    const { onDragEnd: l } = this.getProps();
    l && W.postRender(() => l(r, i));
  }
  cancel() {
    this.isDragging = !1;
    const { projection: t, animationState: n } = this.visualElement;
    (t && (t.isAnimationBlocked = !1), this.endPanSession());
    const { dragPropagation: r } = this.getProps();
    (!r && this.openDragLock && (this.openDragLock(), (this.openDragLock = null)),
      n && n.setActive("whileDrag", !1));
  }
  endPanSession() {
    (this.panSession && this.panSession.end(), (this.panSession = void 0));
  }
  updateAxis(t, n, r) {
    const { drag: i } = this.getProps();
    if (!r || !Oi(t, i, this.currentDirection)) return;
    const a = this.getAxisMotionValue(t);
    let o = this.originPoint[t] + r[t];
    (this.constraints && this.constraints[t] && (o = pb(o, this.constraints[t], this.elastic[t])),
      a.set(o));
  }
  resolveConstraints() {
    const { dragConstraints: t, dragElastic: n } = this.getProps(),
      r =
        this.visualElement.projection && !this.visualElement.projection.layout
          ? this.visualElement.projection.measure(!1)
          : this.visualElement.projection?.layout,
      i = this.constraints;
    (t && Cr(t)
      ? this.constraints || (this.constraints = this.resolveRefConstraints())
      : t && r
        ? (this.constraints = gb(r.layoutBox, t))
        : (this.constraints = !1),
      (this.elastic = wb(n)),
      i !== this.constraints &&
        r &&
        this.constraints &&
        !this.hasMutatedConstraints &&
        ze((a) => {
          this.constraints !== !1 &&
            this.getAxisMotionValue(a) &&
            (this.constraints[a] = vb(r.layoutBox[a], this.constraints[a]));
        }));
  }
  resolveRefConstraints() {
    const { dragConstraints: t, onMeasureDragConstraints: n } = this.getProps();
    if (!t || !Cr(t)) return !1;
    const r = t.current,
      { projection: i } = this.visualElement;
    if (!i || !i.layout) return !1;
    const a = C1(r, i.root, this.visualElement.getTransformPagePoint());
    let o = xb(i.layout.layoutBox, a);
    if (n) {
      const l = n(N1(o));
      ((this.hasMutatedConstraints = !!l), l && (o = Up(l)));
    }
    return o;
  }
  startAnimation(t) {
    const {
        drag: n,
        dragMomentum: r,
        dragElastic: i,
        dragTransition: a,
        dragSnapToOrigin: o,
        onDragTransitionEnd: l,
      } = this.getProps(),
      c = this.constraints || {},
      u = ze((d) => {
        if (!Oi(d, n, this.currentDirection)) return;
        let h = (c && c[d]) || {};
        o && (h = { min: 0, max: 0 });
        const f = i ? 200 : 1e6,
          x = i ? 40 : 1e7,
          y = {
            type: "inertia",
            velocity: r ? t[d] : 0,
            bounceStiffness: f,
            bounceDamping: x,
            timeConstant: 750,
            restDelta: 1,
            restSpeed: 10,
            ...a,
            ...h,
          };
        return this.startAxisValueAnimation(d, y);
      });
    return Promise.all(u).then(l);
  }
  startAxisValueAnimation(t, n) {
    const r = this.getAxisMotionValue(t);
    return (sl(this.visualElement, t), r.start(Rc(t, r, 0, n, this.visualElement, !1)));
  }
  stopAnimation() {
    ze((t) => this.getAxisMotionValue(t).stop());
  }
  pauseAnimation() {
    ze((t) => this.getAxisMotionValue(t).animation?.pause());
  }
  getAnimationState(t) {
    return this.getAxisMotionValue(t).animation?.state;
  }
  getAxisMotionValue(t) {
    const n = `_drag${t.toUpperCase()}`,
      r = this.visualElement.getProps(),
      i = r[n];
    return i || this.visualElement.getValue(t, (r.initial ? r.initial[t] : void 0) || 0);
  }
  snapToCursor(t) {
    ze((n) => {
      const { drag: r } = this.getProps();
      if (!Oi(n, r, this.currentDirection)) return;
      const { projection: i } = this.visualElement,
        a = this.getAxisMotionValue(n);
      if (i && i.layout) {
        const { min: o, max: l } = i.layout.layoutBox[n],
          c = a.get() || 0;
        a.set(t[n] - K(o, l, 0.5) + c);
      }
    });
  }
  scalePositionWithinConstraints() {
    if (!this.visualElement.current) return;
    const { drag: t, dragConstraints: n } = this.getProps(),
      { projection: r } = this.visualElement;
    if (!Cr(n) || !r || !this.constraints) return;
    this.stopAnimation();
    const i = { x: 0, y: 0 };
    ze((o) => {
      const l = this.getAxisMotionValue(o);
      if (l && this.constraints !== !1) {
        const c = l.get();
        i[o] = yb({ min: c, max: c }, this.constraints[o]);
      }
    });
    const { transformTemplate: a } = this.visualElement.getProps();
    ((this.visualElement.current.style.transform = a ? a({}, "") : "none"),
      r.root && r.root.updateScroll(),
      r.updateLayout(),
      this.resolveConstraints(),
      ze((o) => {
        if (!Oi(o, t, null)) return;
        const l = this.getAxisMotionValue(o),
          { min: c, max: u } = this.constraints[o];
        l.set(K(c, u, i[o]));
      }));
  }
  addListeners() {
    if (!this.visualElement.current) return;
    bb.set(this.visualElement, this);
    const t = this.visualElement.current,
      n = Fr(t, "pointerdown", (c) => {
        const { drag: u, dragListener: d = !0 } = this.getProps(),
          h = c.target,
          f = h !== t && _p(h);
        u && d && !f && this.start(c);
      }),
      r = () => {
        const { dragConstraints: c } = this.getProps();
        Cr(c) && c.current && (this.constraints = this.resolveRefConstraints());
      },
      { projection: i } = this.visualElement,
      a = i.addEventListener("measure", r);
    (i && !i.layout && (i.root && i.root.updateScroll(), i.updateLayout()), W.read(r));
    const o = oi(window, "resize", () => this.scalePositionWithinConstraints()),
      l = i.addEventListener("didUpdate", ({ delta: c, hasLayoutChanged: u }) => {
        this.isDragging &&
          u &&
          (ze((d) => {
            const h = this.getAxisMotionValue(d);
            h && ((this.originPoint[d] += c[d].translate), h.set(h.get() + c[d].translate));
          }),
          this.visualElement.render());
      });
    return () => {
      (o(), n(), a(), l && l());
    };
  }
  getProps() {
    const t = this.visualElement.getProps(),
      {
        drag: n = !1,
        dragDirectionLock: r = !1,
        dragPropagation: i = !1,
        dragConstraints: a = !1,
        dragElastic: o = hl,
        dragMomentum: l = !0,
      } = t;
    return {
      ...t,
      drag: n,
      dragDirectionLock: r,
      dragPropagation: i,
      dragConstraints: a,
      dragElastic: o,
      dragMomentum: l,
    };
  }
}
function Oi(e, t, n) {
  return (t === !0 || t === e) && (n === null || n === e);
}
function Nb(e, t = 10) {
  let n = null;
  return (Math.abs(e.y) > t ? (n = "y") : Math.abs(e.x) > t && (n = "x"), n);
}
class kb extends Qt {
  constructor(t) {
    (super(t),
      (this.removeGroupControls = We),
      (this.removeListeners = We),
      (this.controls = new jb(t)));
  }
  mount() {
    const { dragControls: t } = this.node.getProps();
    (t && (this.removeGroupControls = t.subscribe(this.controls)),
      (this.removeListeners = this.controls.addListeners() || We));
  }
  update() {
    const { dragControls: t } = this.node.getProps(),
      { dragControls: n } = this.node.prevProps || {};
    t !== n &&
      (this.removeGroupControls(), t && (this.removeGroupControls = t.subscribe(this.controls)));
  }
  unmount() {
    (this.removeGroupControls(),
      this.removeListeners(),
      this.controls.isDragging || this.controls.endPanSession());
  }
}
const yf = (e) => (t, n) => {
  e && W.postRender(() => e(t, n));
};
class Sb extends Qt {
  constructor() {
    (super(...arguments), (this.removePointerDownListener = We));
  }
  onPointerDown(t) {
    this.session = new b0(t, this.createPanHandlers(), {
      transformPagePoint: this.node.getTransformPagePoint(),
      contextWindow: w0(this.node),
    });
  }
  createPanHandlers() {
    const { onPanSessionStart: t, onPanStart: n, onPan: r, onPanEnd: i } = this.node.getProps();
    return {
      onSessionStart: yf(t),
      onStart: yf(n),
      onMove: r,
      onEnd: (a, o) => {
        (delete this.session, i && W.postRender(() => i(a, o)));
      },
    };
  }
  mount() {
    this.removePointerDownListener = Fr(this.node.current, "pointerdown", (t) =>
      this.onPointerDown(t),
    );
  }
  update() {
    this.session && this.session.updateHandlers(this.createPanHandlers());
  }
  unmount() {
    (this.removePointerDownListener(), this.session && this.session.end());
  }
}
let Ka = !1;
class Cb extends N.Component {
  componentDidMount() {
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: r, layoutId: i } = this.props,
      { projection: a } = t;
    (a &&
      (n.group && n.group.add(a),
      r && r.register && i && r.register(a),
      Ka && a.root.didUpdate(),
      a.addEventListener("animationComplete", () => {
        this.safeToRemove();
      }),
      a.setOptions({
        ...a.options,
        layoutDependency: this.props.layoutDependency,
        onExitComplete: () => this.safeToRemove(),
      })),
      (is.hasEverUpdated = !0));
  }
  getSnapshotBeforeUpdate(t) {
    const { layoutDependency: n, visualElement: r, drag: i, isPresent: a } = this.props,
      { projection: o } = r;
    return (
      o &&
        ((o.isPresent = a),
        t.layoutDependency !== n && o.setOptions({ ...o.options, layoutDependency: n }),
        (Ka = !0),
        i || t.layoutDependency !== n || n === void 0 || t.isPresent !== a
          ? o.willUpdate()
          : this.safeToRemove(),
        t.isPresent !== a &&
          (a
            ? o.promote()
            : o.relegate() ||
              W.postRender(() => {
                const l = o.getStack();
                (!l || !l.members.length) && this.safeToRemove();
              }))),
      null
    );
  }
  componentDidUpdate() {
    const { projection: t } = this.props.visualElement;
    t &&
      (t.root.didUpdate(),
      zc.postRender(() => {
        !t.currentAnimation && t.isLead() && this.safeToRemove();
      }));
  }
  componentWillUnmount() {
    const { visualElement: t, layoutGroup: n, switchLayoutGroup: r } = this.props,
      { projection: i } = t;
    ((Ka = !0),
      i &&
        (i.scheduleCheckAfterUnmount(),
        n && n.group && n.group.remove(i),
        r && r.deregister && r.deregister(i)));
  }
  safeToRemove() {
    const { safeToRemove: t } = this.props;
    t && t();
  }
  render() {
    return null;
  }
}
function N0(e) {
  const [t, n] = d0(),
    r = N.useContext(pc);
  return s.jsx(Cb, {
    ...e,
    layoutGroup: r,
    switchLayoutGroup: N.useContext(y0),
    isPresent: t,
    safeToRemove: n,
  });
}
const Tb = { pan: { Feature: Sb }, drag: { Feature: kb, ProjectionNode: u0, MeasureLayout: N0 } };
function vf(e, t, n) {
  const { props: r } = e;
  e.animationState && r.whileHover && e.animationState.setActive("whileHover", n === "Start");
  const i = "onHover" + n,
    a = r[i];
  a && W.postRender(() => a(t, yi(t)));
}
class Mb extends Qt {
  mount() {
    const { current: t } = this.node;
    t &&
      (this.unmount = u1(t, (n, r) => (vf(this.node, r, "Start"), (i) => vf(this.node, i, "End"))));
  }
  unmount() {}
}
class Pb extends Qt {
  constructor() {
    (super(...arguments), (this.isActive = !1));
  }
  onFocus() {
    let t = !1;
    try {
      t = this.node.current.matches(":focus-visible");
    } catch {
      t = !0;
    }
    !t ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !0), (this.isActive = !0));
  }
  onBlur() {
    !this.isActive ||
      !this.node.animationState ||
      (this.node.animationState.setActive("whileFocus", !1), (this.isActive = !1));
  }
  mount() {
    this.unmount = pi(
      oi(this.node.current, "focus", () => this.onFocus()),
      oi(this.node.current, "blur", () => this.onBlur()),
    );
  }
  unmount() {}
}
function wf(e, t, n) {
  const { props: r } = e;
  if (e.current instanceof HTMLButtonElement && e.current.disabled) return;
  e.animationState && r.whileTap && e.animationState.setActive("whileTap", n === "Start");
  const i = "onTap" + (n === "End" ? "" : n),
    a = r[i];
  a && W.postRender(() => a(t, yi(t)));
}
class Eb extends Qt {
  mount() {
    const { current: t } = this.node;
    t &&
      (this.unmount = h1(
        t,
        (n, r) => (
          wf(this.node, r, "Start"),
          (i, { success: a }) => wf(this.node, i, a ? "End" : "Cancel")
        ),
        { useGlobalTarget: this.node.props.globalTapTarget },
      ));
  }
  unmount() {}
}
const ml = new WeakMap(),
  qa = new WeakMap(),
  Db = (e) => {
    const t = ml.get(e.target);
    t && t(e);
  },
  Ab = (e) => {
    e.forEach(Db);
  };
function Ib({ root: e, ...t }) {
  const n = e || document;
  qa.has(n) || qa.set(n, {});
  const r = qa.get(n),
    i = JSON.stringify(t);
  return (r[i] || (r[i] = new IntersectionObserver(Ab, { root: e, ...t })), r[i]);
}
function Rb(e, t, n) {
  const r = Ib(t);
  return (
    ml.set(e, n),
    r.observe(e),
    () => {
      (ml.delete(e), r.unobserve(e));
    }
  );
}
const Vb = { some: 0, all: 1 };
class Lb extends Qt {
  constructor() {
    (super(...arguments), (this.hasEnteredView = !1), (this.isInView = !1));
  }
  startObserver() {
    this.unmount();
    const { viewport: t = {} } = this.node.getProps(),
      { root: n, margin: r, amount: i = "some", once: a } = t,
      o = {
        root: n ? n.current : void 0,
        rootMargin: r,
        threshold: typeof i == "number" ? i : Vb[i],
      },
      l = (c) => {
        const { isIntersecting: u } = c;
        if (this.isInView === u || ((this.isInView = u), a && !u && this.hasEnteredView)) return;
        (u && (this.hasEnteredView = !0),
          this.node.animationState && this.node.animationState.setActive("whileInView", u));
        const { onViewportEnter: d, onViewportLeave: h } = this.node.getProps(),
          f = u ? d : h;
        f && f(c);
      };
    return Rb(this.node.current, o, l);
  }
  mount() {
    this.startObserver();
  }
  update() {
    if (typeof IntersectionObserver > "u") return;
    const { props: t, prevProps: n } = this.node;
    ["amount", "margin", "root"].some(_b(t, n)) && this.startObserver();
  }
  unmount() {}
}
function _b({ viewport: e = {} }, { viewport: t = {} } = {}) {
  return (n) => e[n] !== t[n];
}
const zb = {
    inView: { Feature: Lb },
    tap: { Feature: Eb },
    focus: { Feature: Pb },
    hover: { Feature: Mb },
  },
  Fb = { layout: { ProjectionNode: u0, MeasureLayout: N0 } },
  Hb = { ...ub, ...zb, ...Tb, ...Fb },
  b = sb(Hb, ab);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Bb = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(),
  Ob = (e) =>
    e.replace(/^([A-Z])|[\s-_]+(\w)/g, (t, n, r) => (r ? r.toUpperCase() : n.toLowerCase())),
  bf = (e) => {
    const t = Ob(e);
    return t.charAt(0).toUpperCase() + t.slice(1);
  },
  k0 = (...e) =>
    e
      .filter((t, n, r) => !!t && t.trim() !== "" && r.indexOf(t) === n)
      .join(" ")
      .trim();
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ var Ub = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $b = N.forwardRef(
  (
    {
      color: e = "currentColor",
      size: t = 24,
      strokeWidth: n = 2,
      absoluteStrokeWidth: r,
      className: i = "",
      children: a,
      iconNode: o,
      ...l
    },
    c,
  ) =>
    N.createElement(
      "svg",
      {
        ref: c,
        ...Ub,
        width: t,
        height: t,
        stroke: e,
        strokeWidth: r ? (Number(n) * 24) / Number(t) : n,
        className: k0("lucide", i),
        ...l,
      },
      [...o.map(([u, d]) => N.createElement(u, d)), ...(Array.isArray(a) ? a : [a])],
    ),
);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const A = (e, t) => {
  const n = N.forwardRef(({ className: r, ...i }, a) =>
    N.createElement($b, {
      ref: a,
      iconNode: t,
      className: k0(`lucide-${Bb(bf(e))}`, `lucide-${e}`, r),
      ...i,
    }),
  );
  return ((n.displayName = bf(e)), n);
};
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Wb = [
    ["path", { d: "m12 19-7-7 7-7", key: "1l729n" }],
    ["path", { d: "M19 12H5", key: "x3x0zl" }],
  ],
  Gb = A("arrow-left", Wb);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Xb = [
    ["path", { d: "M5 12h14", key: "1ays0h" }],
    ["path", { d: "m12 5 7 7-7 7", key: "xquz4c" }],
  ],
  Xt = A("arrow-right", Xb);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Yb = [
    [
      "path",
      {
        d: "m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",
        key: "1yiouv",
      },
    ],
    ["circle", { cx: "12", cy: "8", r: "6", key: "1vp47v" }],
  ],
  Yt = A("award", Yb);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Zb = [
    ["path", { d: "M12 7v14", key: "1akyts" }],
    [
      "path",
      {
        d: "M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",
        key: "ruj8y",
      },
    ],
  ],
  pl = A("book-open", Zb);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Kb = [
    ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z", key: "169p4p" }],
    ["path", { d: "m9 10 2 2 4-4", key: "1gnqz4" }],
  ],
  gl = A("bookmark-check", Kb);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const qb = [
    ["path", { d: "m19 21-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z", key: "1fy3hk" }],
  ],
  xl = A("bookmark", qb);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Jb = [
    [
      "path",
      {
        d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
        key: "l5xja",
      },
    ],
    [
      "path",
      {
        d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
        key: "ep3f8r",
      },
    ],
    ["path", { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4", key: "1p4c4q" }],
    ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375", key: "tmeiqw" }],
    ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
    ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
    ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396", key: "1qfode" }],
    ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
    ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18", key: "159ez6" }],
  ],
  Ls = A("brain", Jb);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Qb = [
    ["path", { d: "M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", key: "jecpp" }],
    ["rect", { width: "20", height: "14", x: "2", y: "6", rx: "2", key: "i6l2r4" }],
  ],
  e2 = A("briefcase", Qb);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const t2 = [
    ["path", { d: "M8 2v4", key: "1cmpym" }],
    ["path", { d: "M16 2v4", key: "4m81vk" }],
    ["rect", { width: "18", height: "18", x: "3", y: "4", rx: "2", key: "1hopcy" }],
    ["path", { d: "M3 10h18", key: "8toen8" }],
  ],
  jf = A("calendar", t2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const n2 = [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]],
  r2 = A("check", n2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const i2 = [["path", { d: "m15 18-6-6 6-6", key: "1wnfg3" }]],
  S0 = A("chevron-left", i2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const s2 = [["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]],
  a2 = A("chevron-right", s2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const o2 = [
    ["path", { d: "M21.801 10A10 10 0 1 1 17 3.335", key: "yps3ct" }],
    ["path", { d: "m9 11 3 3L22 4", key: "1pflzl" }],
  ],
  oa = A("circle-check-big", o2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const l2 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["polyline", { points: "12 6 12 12 16 14", key: "68esgv" }],
  ],
  li = A("clock", l2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const c2 = [
    ["polyline", { points: "16 18 22 12 16 6", key: "z7tu5w" }],
    ["polyline", { points: "8 6 2 12 8 18", key: "1eg1df" }],
  ],
  Nf = A("code", c2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const u2 = [
    ["rect", { width: "14", height: "14", x: "8", y: "8", rx: "2", ry: "2", key: "17jyea" }],
    ["path", { d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2", key: "zix9uf" }],
  ],
  d2 = A("copy", u2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const f2 = [
    ["rect", { width: "16", height: "16", x: "4", y: "4", rx: "2", key: "14l7u7" }],
    ["rect", { width: "6", height: "6", x: "9", y: "9", rx: "1", key: "5aljv4" }],
    ["path", { d: "M15 2v2", key: "13l42r" }],
    ["path", { d: "M15 20v2", key: "15mkzm" }],
    ["path", { d: "M2 15h2", key: "1gxd5l" }],
    ["path", { d: "M2 9h2", key: "1bbxkp" }],
    ["path", { d: "M20 15h2", key: "19e6y8" }],
    ["path", { d: "M20 9h2", key: "19tzq7" }],
    ["path", { d: "M9 2v2", key: "165o2o" }],
    ["path", { d: "M9 20v2", key: "i2bqo8" }],
  ],
  yl = A("cpu", f2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const h2 = [
    ["path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", key: "ih7n3h" }],
    ["polyline", { points: "7 10 12 15 17 10", key: "2ggqvy" }],
    ["line", { x1: "12", x2: "12", y1: "15", y2: "3", key: "1vk2je" }],
  ],
  m2 = A("download", h2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const p2 = [
    ["path", { d: "M15 3h6v6", key: "1q9fwt" }],
    ["path", { d: "M10 14 21 3", key: "gplh6r" }],
    ["path", { d: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6", key: "a6xqqp" }],
  ],
  g2 = A("external-link", p2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const x2 = [
    [
      "path",
      {
        d: "M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",
        key: "1nclc0",
      },
    ],
    ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }],
  ],
  _s = A("eye", x2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const y2 = [
    [
      "path",
      { d: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z", key: "1jg4f8" },
    ],
  ],
  Xc = A("facebook", y2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const v2 = [
    [
      "path",
      {
        d: "m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2",
        key: "usdka0",
      },
    ],
  ],
  kf = A("folder-open", v2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const w2 = [
    [
      "path",
      {
        d: "M10 20a1 1 0 0 0 .553.895l2 1A1 1 0 0 0 14 21v-7a2 2 0 0 1 .517-1.341L21.74 4.67A1 1 0 0 0 21 3H3a1 1 0 0 0-.742 1.67l7.225 7.989A2 2 0 0 1 10 14z",
        key: "sc7q7i",
      },
    ],
  ],
  b2 = A("funnel", w2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const j2 = [
    ["line", { x1: "6", x2: "10", y1: "11", y2: "11", key: "1gktln" }],
    ["line", { x1: "8", x2: "8", y1: "9", y2: "13", key: "qnk9ow" }],
    ["line", { x1: "15", x2: "15.01", y1: "12", y2: "12", key: "krot7o" }],
    ["line", { x1: "18", x2: "18.01", y1: "10", y2: "10", key: "1lcuu1" }],
    [
      "path",
      {
        d: "M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",
        key: "mfqc10",
      },
    ],
  ],
  C0 = A("gamepad-2", j2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const N2 = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["path", { d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20", key: "13o1zl" }],
    ["path", { d: "M2 12h20", key: "9i4pu4" }],
  ],
  bn = A("globe", N2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const k2 = [
    [
      "path",
      {
        d: "M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z",
        key: "c3ymky",
      },
    ],
  ],
  S2 = A("heart", k2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const C2 = [
    ["rect", { width: "20", height: "20", x: "2", y: "2", rx: "5", ry: "5", key: "2e1cvw" }],
    ["path", { d: "M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z", key: "9exkf1" }],
    ["line", { x1: "17.5", x2: "17.51", y1: "6.5", y2: "6.5", key: "r4j83e" }],
  ],
  T0 = A("instagram", C2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const T2 = [
    [
      "path",
      {
        d: "M15 14c.2-1 .7-1.7 1.5-2.5 1-.9 1.5-2.2 1.5-3.5A6 6 0 0 0 6 8c0 1 .2 2.2 1.5 3.5.7.7 1.3 1.5 1.5 2.5",
        key: "1gvzjb",
      },
    ],
    ["path", { d: "M9 18h6", key: "x1upvd" }],
    ["path", { d: "M10 22h4", key: "ceow96" }],
  ],
  Sf = A("lightbulb", T2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const M2 = [
    ["path", { d: "M9 17H7A5 5 0 0 1 7 7h2", key: "8i5ue5" }],
    ["path", { d: "M15 7h2a5 5 0 1 1 0 10h-2", key: "1b9ql8" }],
    ["line", { x1: "8", x2: "16", y1: "12", y2: "12", key: "1jonct" }],
  ],
  P2 = A("link-2", M2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const E2 = [
    [
      "path",
      {
        d: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z",
        key: "c2jq9f",
      },
    ],
    ["rect", { width: "4", height: "12", x: "2", y: "9", key: "mk3on5" }],
    ["circle", { cx: "4", cy: "4", r: "2", key: "bt5ra8" }],
  ],
  Yc = A("linkedin", E2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const D2 = [
    ["rect", { width: "20", height: "16", x: "2", y: "4", rx: "2", key: "18n3k1" }],
    ["path", { d: "m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7", key: "1ocrg3" }],
  ],
  zs = A("mail", D2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const A2 = [
    [
      "path",
      {
        d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
        key: "1r0f0z",
      },
    ],
    ["circle", { cx: "12", cy: "10", r: "3", key: "ilqhr7" }],
  ],
  Zc = A("map-pin", A2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const I2 = [
    ["path", { d: "M8 3H5a2 2 0 0 0-2 2v3", key: "1dcmit" }],
    ["path", { d: "M21 8V5a2 2 0 0 0-2-2h-3", key: "1e4gt3" }],
    ["path", { d: "M3 16v3a2 2 0 0 0 2 2h3", key: "wsl5sc" }],
    ["path", { d: "M16 21h3a2 2 0 0 0 2-2v-3", key: "18trek" }],
  ],
  R2 = A("maximize", I2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const V2 = [["path", { d: "M7.9 20A9 9 0 1 0 4 16.1L2 22Z", key: "vv11sd" }]],
  sr = A("message-circle", V2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const L2 = [
    ["rect", { width: "20", height: "14", x: "2", y: "3", rx: "2", key: "48i651" }],
    ["line", { x1: "8", x2: "16", y1: "21", y2: "21", key: "1svkeh" }],
    ["line", { x1: "12", x2: "12", y1: "17", y2: "21", key: "vw1qmm" }],
  ],
  vl = A("monitor", L2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const _2 = [
    ["circle", { cx: "13.5", cy: "6.5", r: ".5", fill: "currentColor", key: "1okk4w" }],
    ["circle", { cx: "17.5", cy: "10.5", r: ".5", fill: "currentColor", key: "f64h9f" }],
    ["circle", { cx: "8.5", cy: "7.5", r: ".5", fill: "currentColor", key: "fotxhn" }],
    ["circle", { cx: "6.5", cy: "12.5", r: ".5", fill: "currentColor", key: "qy21gx" }],
    [
      "path",
      {
        d: "M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z",
        key: "12rzf8",
      },
    ],
  ],
  M0 = A("palette", _2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const z2 = [
    ["rect", { x: "14", y: "4", width: "4", height: "16", rx: "1", key: "zuxfzm" }],
    ["rect", { x: "6", y: "4", width: "4", height: "16", rx: "1", key: "1okwgv" }],
  ],
  F2 = A("pause", z2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const H2 = [
    [
      "path",
      {
        d: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",
        key: "foiqr5",
      },
    ],
  ],
  Fs = A("phone", H2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const B2 = [["polygon", { points: "6 3 20 12 6 21 6 3", key: "1oa8hb" }]],
  ci = A("play", B2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const O2 = [
    [
      "path",
      {
        d: "M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
        key: "rib7q0",
      },
    ],
    [
      "path",
      {
        d: "M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z",
        key: "1ymkrd",
      },
    ],
  ],
  U2 = A("quote", O2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const $2 = [
    [
      "path",
      {
        d: "M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z",
        key: "m3kijz",
      },
    ],
    [
      "path",
      {
        d: "m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z",
        key: "1fmvmk",
      },
    ],
    ["path", { d: "M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0", key: "1f8sc4" }],
    ["path", { d: "M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5", key: "qeys4" }],
  ],
  Cf = A("rocket", $2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const W2 = [
    ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
    ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }],
  ],
  Tf = A("search", W2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const G2 = [
    [
      "path",
      {
        d: "M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z",
        key: "1ffxy3",
      },
    ],
    ["path", { d: "m21.854 2.147-10.94 10.939", key: "12cjpa" }],
  ],
  P0 = A("send", G2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const X2 = [
    ["circle", { cx: "18", cy: "5", r: "3", key: "gq8acd" }],
    ["circle", { cx: "6", cy: "12", r: "3", key: "w7nqdw" }],
    ["circle", { cx: "18", cy: "19", r: "3", key: "1xt0gg" }],
    ["line", { x1: "8.59", x2: "15.42", y1: "13.51", y2: "17.49", key: "47mynk" }],
    ["line", { x1: "15.41", x2: "8.59", y1: "6.51", y2: "10.49", key: "1n3mei" }],
  ],
  Y2 = A("share-2", X2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const Z2 = [
    ["path", { d: "M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8", key: "1b2hhj" }],
    ["polyline", { points: "16 6 12 2 8 6", key: "m901s6" }],
    ["line", { x1: "12", x2: "12", y1: "2", y2: "15", key: "1p0rca" }],
  ],
  K2 = A("share", Z2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const q2 = [
    [
      "path",
      {
        d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
        key: "oel41y",
      },
    ],
  ],
  Hs = A("shield", q2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const J2 = [
    ["rect", { width: "14", height: "20", x: "5", y: "2", rx: "2", ry: "2", key: "1yt0o3" }],
    ["path", { d: "M12 18h.01", key: "mhygvu" }],
  ],
  Q2 = A("smartphone", J2);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ej = [
    [
      "path",
      {
        d: "M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",
        key: "4pj2yx",
      },
    ],
    ["path", { d: "M20 3v4", key: "1olli1" }],
    ["path", { d: "M22 5h-4", key: "1gvqau" }],
    ["path", { d: "M4 17v2", key: "vumght" }],
    ["path", { d: "M5 18H3", key: "zchphs" }],
  ],
  la = A("sparkles", ej);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const tj = [
    [
      "path",
      {
        d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
        key: "r04s7s",
      },
    ],
  ],
  jn = A("star", tj);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const nj = [
    ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
    ["circle", { cx: "12", cy: "12", r: "6", key: "1vlfrh" }],
    ["circle", { cx: "12", cy: "12", r: "2", key: "1c9p78" }],
  ],
  Zt = A("target", nj);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const rj = [
    ["polyline", { points: "22 7 13.5 15.5 8.5 10.5 2 17", key: "126l90" }],
    ["polyline", { points: "16 7 22 7 22 13", key: "kwv8wd" }],
  ],
  Bt = A("trending-up", rj);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const ij = [
    ["path", { d: "M6 9H4.5a2.5 2.5 0 0 1 0-5H6", key: "17hqa7" }],
    ["path", { d: "M18 9h1.5a2.5 2.5 0 0 0 0-5H18", key: "lmptdp" }],
    ["path", { d: "M4 22h16", key: "57wxv0" }],
    ["path", { d: "M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22", key: "1nw9bq" }],
    ["path", { d: "M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22", key: "1np0yb" }],
    ["path", { d: "M18 2H6v7a6 6 0 0 0 12 0V2Z", key: "u46fv3" }],
  ],
  sj = A("trophy", ij);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const aj = [
    [
      "path",
      {
        d: "M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z",
        key: "pff0z6",
      },
    ],
  ],
  oj = A("twitter", aj);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const lj = [
    ["path", { d: "M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2", key: "975kel" }],
    ["circle", { cx: "12", cy: "7", r: "4", key: "17ys0d" }],
  ],
  Mf = A("user", lj);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const cj = [
    ["path", { d: "M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", key: "1yyitq" }],
    ["circle", { cx: "9", cy: "7", r: "4", key: "nufk8" }],
    ["path", { d: "M22 21v-2a4 4 0 0 0-3-3.87", key: "kshegd" }],
    ["path", { d: "M16 3.13a4 4 0 0 1 0 7.75", key: "1da9ce" }],
  ],
  dt = A("users", cj);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const uj = [
    [
      "path",
      {
        d: "m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5",
        key: "ftymec",
      },
    ],
    ["rect", { x: "2", y: "6", width: "14", height: "12", rx: "2", key: "158x01" }],
  ],
  dj = A("video", uj);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const fj = [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw",
      },
    ],
    ["path", { d: "M16 9a5 5 0 0 1 0 6", key: "1q6k2b" }],
    ["path", { d: "M19.364 18.364a9 9 0 0 0 0-12.728", key: "ijwkga" }],
  ],
  hj = A("volume-2", fj);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const mj = [
    [
      "path",
      {
        d: "M11 4.702a.705.705 0 0 0-1.203-.498L6.413 7.587A1.4 1.4 0 0 1 5.416 8H3a1 1 0 0 0-1 1v6a1 1 0 0 0 1 1h2.416a1.4 1.4 0 0 1 .997.413l3.383 3.384A.705.705 0 0 0 11 19.298z",
        key: "uqj9uw",
      },
    ],
    ["line", { x1: "22", x2: "16", y1: "9", y2: "15", key: "1ewh16" }],
    ["line", { x1: "16", x2: "22", y1: "9", y2: "15", key: "5ykzw1" }],
  ],
  pj = A("volume-x", mj);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const gj = [
    ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
    ["path", { d: "m6 6 12 12", key: "d8bk6v" }],
  ],
  xj = A("x", gj);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const yj = [
    [
      "path",
      {
        d: "M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17",
        key: "1q2vi4",
      },
    ],
    ["path", { d: "m10 15 5-3-5-3z", key: "1jp15x" }],
  ],
  E0 = A("youtube", yj);
/**
 * @license lucide-react v0.487.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */ const vj = [
    [
      "path",
      {
        d: "M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z",
        key: "1xq2db",
      },
    ],
  ],
  Nn = A("zap", vj),
  wj =
    "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iODgiIGhlaWdodD0iODgiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIgc3Ryb2tlPSIjMDAwIiBzdHJva2UtbGluZWpvaW49InJvdW5kIiBvcGFjaXR5PSIuMyIgZmlsbD0ibm9uZSIgc3Ryb2tlLXdpZHRoPSIzLjciPjxyZWN0IHg9IjE2IiB5PSIxNiIgd2lkdGg9IjU2IiBoZWlnaHQ9IjU2IiByeD0iNiIvPjxwYXRoIGQ9Im0xNiA1OCAxNi0xOCAzMiAzMiIvPjxjaXJjbGUgY3g9IjUzIiBjeT0iMzUiIHI9IjciLz48L3N2Zz4KCg==";
function kn(e) {
  const [t, n] = N.useState(!1),
    r = () => {
      n(!0);
    },
    { src: i, alt: a, style: o, className: l, ...c } = e;
  return t
    ? s.jsx("div", {
        className: `inline-block bg-gray-100 text-center align-middle ${l ?? ""}`,
        style: o,
        children: s.jsx("div", {
          className: "flex items-center justify-center w-full h-full",
          children: s.jsx("img", {
            src: wj,
            alt: "Error loading image",
            ...c,
            "data-original-url": i,
          }),
        }),
      })
    : s.jsx("img", { src: i, alt: a, className: l, style: o, ...c, onError: r });
}
function bj({ openModal: e, showSection: t }) {
  const [n, r] = N.useState(0),
    i = [
      {
        id: "transform",
        title: "Transform Your Career",
        subtitle: "From Beginner to Industry Expert",
        description:
          "Join 5000+ students who transformed their careers with our industry-aligned programs",
        image:
          "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMGxlYXJuaW5nJTIwdGVjaG5vbG9neSUyMGNsYXNzcm9vbXxlbnwxfHx8fDE3NTk0OTgyNDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        stats: [
          { icon: dt, value: "5000+", label: "Students Trained" },
          { icon: Yt, value: "98%", label: "Placement Rate" },
          { icon: Bt, value: "₹15L+", label: "Avg Package" },
        ],
      },
      {
        id: "courses",
        title: "Industry-Ready Courses",
        subtitle: "Learn from Real-World Projects",
        description:
          "Master cutting-edge skills with hands-on training and live projects from industry partners",
        image:
          "https://images.unsplash.com/photo-1531482615713-2afd69097998?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjB3b3Jrc2hvcCUyMHRlYW0lMjBjb2xsYWJvcmF0aW9ufGVufDF8fHx8MTc1OTQ5ODI0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        stats: [
          { icon: pl, value: "50+", label: "Course Modules" },
          { icon: bn, value: "150+", label: "Partner Companies" },
          { icon: Nn, value: "24/7", label: "Support Available" },
        ],
      },
      {
        id: "success",
        title: "Guaranteed Success",
        subtitle: "100% Job Placement Assistance",
        description:
          "Get personalized career guidance, interview preparation, and direct connections with hiring partners",
        image:
          "https://images.unsplash.com/photo-1600880292203-757bb62b4baf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxidXNpbmVzcyUyMG1lZXRpbmclMjB0ZWFtJTIwc3VjY2Vzc3xlbnwxfHx8fDE3NTk0OTgyNTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        stats: [
          { icon: Zt, value: "100%", label: "Job Assistance" },
          { icon: jn, value: "4.9/5", label: "Student Rating" },
          { icon: dt, value: "500+", label: "Hiring Partners" },
        ],
      },
    ],
    a = [
      "Live Projects with Real Companies",
      "Industry Expert Mentors",
      "Guaranteed Job Placement",
      "24/7 Learning Support",
      "Internationally Recognized Certificates",
    ];
  N.useEffect(() => {
    const l = setInterval(() => {
      r((c) => (c + 1) % i.length);
    }, 5e3);
    return () => clearInterval(l);
  }, []);
  const o = i[n];
  return s.jsxs("section", {
    className:
      "min-h-screen relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900/10 to-purple-900/10",
    children: [
      s.jsxs("div", {
        className: "absolute inset-0",
        children: [
          s.jsx("div", {
            className: "absolute inset-0 opacity-[0.02]",
            style: {
              backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
              backgroundSize: "100px 100px",
            },
          }),
          [...Array(6)].map((l, c) =>
            s.jsx(
              b.div,
              {
                className: "absolute w-2 h-2 bg-blue-400/20 rounded-full",
                style: { left: `${20 + c * 15}%`, top: `${30 + Math.sin(c) * 30}%` },
                animate: { y: [0, -30, 0], opacity: [0.2, 0.8, 0.2], scale: [1, 1.5, 1] },
                transition: { duration: 6 + c, repeat: 1 / 0, delay: c * 1.2 },
              },
              c,
            ),
          ),
        ],
      }),
      s.jsx("div", {
        className: "max-w-7xl mx-auto px-6 relative z-10",
        children: s.jsx("div", {
          className: "min-h-screen flex items-center",
          children: s.jsxs("div", {
            className: "grid lg:grid-cols-2 gap-16 items-center w-full",
            children: [
              s.jsxs(b.div, {
                initial: { opacity: 0, x: -50 },
                animate: { opacity: 1, x: 0 },
                transition: { duration: 0.8 },
                className: "space-y-8",
                children: [
                  s.jsxs(b.div, {
                    className:
                      "inline-flex items-center gap-3 px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full",
                    whileHover: { scale: 1.05 },
                    children: [
                      s.jsx(la, { className: "w-5 h-5 text-blue-400" }),
                      s.jsx("span", {
                        className: "text-blue-400 font-medium",
                        children: "Leading Creative Education Institute",
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className: "space-y-4",
                    children: [
                      s.jsxs(b.h1, {
                        className: "text-5xl md:text-6xl lg:text-7xl font-black leading-tight",
                        initial: { opacity: 0, y: 30 },
                        animate: { opacity: 1, y: 0 },
                        transition: { delay: 0.2 },
                        children: [
                          s.jsx("span", { className: "text-white", children: "Master" }),
                          s.jsx("br", {}),
                          s.jsx("span", {
                            className:
                              "bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent",
                            children: "Creative Skills",
                          }),
                          s.jsx("br", {}),
                          s.jsx("span", { className: "text-white", children: "That Matter" }),
                        ],
                      }),
                      s.jsx(b.p, {
                        className: "text-xl md:text-2xl text-gray-300 leading-relaxed max-w-2xl",
                        initial: { opacity: 0, y: 20 },
                        animate: { opacity: 1, y: 0 },
                        transition: { delay: 0.4 },
                        children: o.description,
                      }),
                    ],
                  }),
                  s.jsx(b.div, {
                    className: "space-y-3",
                    initial: { opacity: 0, y: 30 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.6 },
                    children: a.map((l, c) =>
                      s.jsxs(
                        b.div,
                        {
                          className: "flex items-center gap-3",
                          initial: { opacity: 0, x: -20 },
                          animate: { opacity: 1, x: 0 },
                          transition: { delay: 0.7 + c * 0.1 },
                          children: [
                            s.jsx(oa, { className: "w-5 h-5 text-green-400 flex-shrink-0" }),
                            s.jsx("span", { className: "text-gray-300", children: l }),
                          ],
                        },
                        l,
                      ),
                    ),
                  }),
                  s.jsx(b.div, {
                    className: "grid grid-cols-3 gap-6",
                    initial: { opacity: 0, y: 30 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 0.8 },
                    children: o.stats.map((l, c) =>
                      s.jsxs(
                        b.div,
                        {
                          className: "text-center",
                          whileHover: { scale: 1.05 },
                          children: [
                            s.jsx(b.div, {
                              animate: { y: [0, -5, 0] },
                              transition: { duration: 2, repeat: 1 / 0, delay: c * 0.3 },
                              children: s.jsx(l.icon, {
                                className: "w-8 h-8 text-blue-400 mx-auto mb-2",
                              }),
                            }),
                            s.jsx("div", {
                              className: "text-2xl md:text-3xl font-bold text-white mb-1",
                              children: l.value,
                            }),
                            s.jsx("div", { className: "text-sm text-gray-400", children: l.label }),
                          ],
                        },
                        l.label,
                      ),
                    ),
                  }),
                  s.jsxs(b.div, {
                    className: "flex flex-col sm:flex-row gap-4",
                    initial: { opacity: 0, y: 30 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 1 },
                    children: [
                      s.jsxs(b.button, {
                        onClick: () => e("enroll"),
                        className:
                          "px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center justify-center gap-3 group",
                        whileHover: { scale: 1.02, y: -2 },
                        whileTap: { scale: 0.98 },
                        children: [
                          s.jsx("span", { children: "Start Your Journey" }),
                          s.jsx(b.div, {
                            animate: { x: [0, 5, 0] },
                            transition: { duration: 2, repeat: 1 / 0 },
                            children: s.jsx(Xt, { className: "w-5 h-5" }),
                          }),
                        ],
                      }),
                      s.jsxs(b.button, {
                        onClick: () => t("demo-videos"),
                        className:
                          "px-8 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl font-semibold text-white hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-3",
                        whileHover: { scale: 1.02, y: -2 },
                        whileTap: { scale: 0.98 },
                        children: [
                          s.jsx(ci, { className: "w-5 h-5" }),
                          s.jsx("span", { children: "Watch Demo" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs(b.div, {
                initial: { opacity: 0, x: 50 },
                animate: { opacity: 1, x: 0 },
                transition: { duration: 0.8, delay: 0.3 },
                className: "relative",
                children: [
                  s.jsx("div", {
                    className: "flex justify-center mb-8",
                    children: s.jsx("div", {
                      className:
                        "flex bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-2",
                      children: i.map((l, c) =>
                        s.jsxs(
                          b.button,
                          {
                            onClick: () => r(c),
                            className: `relative px-6 py-3 rounded-xl font-medium transition-all duration-300 ${c === n ? "text-white" : "text-gray-400 hover:text-white"}`,
                            whileHover: { scale: 1.05 },
                            whileTap: { scale: 0.95 },
                            children: [
                              c === n &&
                                s.jsx(b.div, {
                                  className:
                                    "absolute inset-0 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-sm rounded-xl border border-blue-500/30",
                                  layoutId: "activeTab",
                                  transition: { type: "spring", stiffness: 300, damping: 30 },
                                }),
                              s.jsx("span", {
                                className: "relative z-10 text-sm",
                                children: l.title.split(" ")[0],
                              }),
                            ],
                          },
                          l.id,
                        ),
                      ),
                    }),
                  }),
                  s.jsx(Gt, {
                    mode: "wait",
                    children: s.jsxs(
                      b.div,
                      {
                        initial: { opacity: 0, scale: 0.9, rotateY: 10 },
                        animate: { opacity: 1, scale: 1, rotateY: 0 },
                        exit: { opacity: 0, scale: 0.9, rotateY: -10 },
                        transition: { duration: 0.6 },
                        className: "relative",
                        children: [
                          s.jsxs("div", {
                            className: "relative overflow-hidden rounded-3xl",
                            children: [
                              s.jsx(kn, {
                                src: o.image,
                                alt: o.title,
                                className: "w-full h-[500px] object-cover",
                              }),
                              s.jsx("div", {
                                className:
                                  "absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent",
                              }),
                              s.jsxs("div", {
                                className: "absolute bottom-8 left-8 right-8",
                                children: [
                                  s.jsx(b.h3, {
                                    className: "text-2xl font-bold text-white mb-2",
                                    initial: { opacity: 0, y: 20 },
                                    animate: { opacity: 1, y: 0 },
                                    transition: { delay: 0.3 },
                                    children: o.title,
                                  }),
                                  s.jsx(b.p, {
                                    className: "text-gray-200",
                                    initial: { opacity: 0, y: 20 },
                                    animate: { opacity: 1, y: 0 },
                                    transition: { delay: 0.4 },
                                    children: o.subtitle,
                                  }),
                                ],
                              }),
                            ],
                          }),
                          s.jsx(b.div, {
                            className:
                              "absolute -top-6 -right-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4",
                            animate: { y: [0, -10, 0] },
                            transition: { duration: 3, repeat: 1 / 0, delay: 0.5 },
                            children: s.jsxs("div", {
                              className: "flex items-center gap-3",
                              children: [
                                s.jsx("div", {
                                  className: "w-3 h-3 bg-green-400 rounded-full animate-pulse",
                                }),
                                s.jsx("span", {
                                  className: "text-white font-medium",
                                  children: "Live Learning",
                                }),
                              ],
                            }),
                          }),
                          s.jsx(b.div, {
                            className:
                              "absolute -bottom-6 -left-6 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl p-4",
                            animate: { y: [0, 10, 0] },
                            transition: { duration: 3, repeat: 1 / 0, delay: 1 },
                            children: s.jsxs("div", {
                              className: "flex items-center gap-3",
                              children: [
                                s.jsx(jn, { className: "w-5 h-5 text-yellow-400" }),
                                s.jsx("span", {
                                  className: "text-white font-medium",
                                  children: "4.9★ Rating",
                                }),
                              ],
                            }),
                          }),
                        ],
                      },
                      n,
                    ),
                  }),
                ],
              }),
            ],
          }),
        }),
      }),
      s.jsx("div", {
        className: "absolute bottom-0 left-0 right-0",
        children: s.jsx("svg", {
          viewBox: "0 0 1200 120",
          fill: "none",
          className: "w-full h-20",
          children: s.jsx("path", {
            d: "M0,60 C300,100 600,20 900,60 C1050,80 1150,40 1200,60 L1200,120 L0,120 Z",
            fill: "rgba(255,255,255,0.03)",
          }),
        }),
      }),
    ],
  });
}
function jj({ onServiceClick: e }) {
  const [, t] = N.useState(null),
    [, n] = N.useState({ x: 0, y: 0 }),
    r = N.useRef(null),
    [i, a] = N.useState(!1),
    o = [
      {
        id: "real-industry-projects",
        icon: Nn,
        title: "Real Industry Projects",
        description:
          "Work on live projects from Fortune 500 companies, not theoretical assignments. Build a portfolio that speaks volumes in the competitive market.",
        gradient: "from-cyan-500 via-blue-500 to-purple-500",
        image:
          "https://images.unsplash.com/photo-1629787155650-9ce3697dcb38?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyZWFsJTIwaW5kdXN0cnklMjBwcm9qZWN0cyUyMHRlY2hub2xvZ3klMjB3b3Jrc3BhY2V8ZW58MXx8fHwxNzU5MzE2NTA4fDA&ixlib=rb-4.1.0&q=80&w=1080",
        features: [
          "Live Client Projects",
          "Industry Standards",
          "Real Deadlines",
          "Professional Feedback",
        ],
        stats: { value: "500+", label: "Live Projects" },
        bgColor: "from-cyan-500/20 to-blue-500/20",
      },
      {
        id: "letter-of-recommendation",
        icon: Yt,
        title: "Letter of Recommendation",
        description:
          "Receive professional recommendations from industry leaders and company CEOs upon successful project completion and performance.",
        gradient: "from-blue-500 via-purple-500 to-pink-500",
        image:
          "https://images.unsplash.com/photo-1530951517437-1b43a7349b10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjByZWNvbW1lbmRhdGlvbiUyMGxldHRlciUyMGNlcnRpZmljYXRpb258ZW58MXx8fHwxNzU5MzE2NTEyfDA&ixlib=rb-4.1.0&q=80&w=1080",
        features: [
          "Industry Leader Endorsement",
          "LinkedIn Recommendations",
          "Reference Letters",
          "Career Boost",
        ],
        stats: { value: "95%", label: "Success Rate" },
        bgColor: "from-blue-500/20 to-purple-500/20",
      },
      {
        id: "guaranteed-internships",
        icon: Hs,
        title: "Guaranteed Internships",
        description:
          "100% internship placement with our 150+ partner companies. Get real work experience while learning from industry experts.",
        gradient: "from-purple-500 via-pink-500 to-red-500",
        image:
          "https://images.unsplash.com/photo-1736939666660-d4c776e0532c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcm5zaGlwJTIwd29ya3BsYWNlJTIwb2ZmaWNlJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc1OTMxNjUxNXww&ixlib=rb-4.1.0&q=80&w=1080",
        features: ["100% Placement", "Top Companies", "Paid Internships", "Job Conversion"],
        stats: { value: "150+", label: "Partner Companies" },
        bgColor: "from-purple-500/20 to-cyan-500/20",
      },
      {
        id: "avgc-specialization",
        icon: C0,
        title: "AVGC Specialization",
        description:
          "Master Animation, VFX, Gaming, and Comics with industry-standard tools and cutting-edge techniques used in Hollywood and Bollywood.",
        gradient: "from-green-500 via-emerald-500 to-cyan-500",
        image:
          "https://images.unsplash.com/photo-1621744965770-ad507bed097c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1pbmclMjBhbmltYXRpb24lMjBWRlglMjBzdHVkaW8lMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NTkzMTY1MTh8MA&ixlib=rb-4.1.0&q=80&w=1080",
        features: ["Hollywood Tools", "Industry Pipeline", "Expert Mentors", "Studio Experience"],
        stats: { value: "4", label: "Specializations" },
        bgColor: "from-cyan-500/20 to-purple-500/20",
      },
      {
        id: "personality-development",
        icon: Ls,
        title: "Personality Development",
        description:
          "Comprehensive soft skills training, interview mastery, and professional communication workshops to transform your career presence.",
        gradient: "from-orange-500 via-red-500 to-pink-500",
        image:
          "https://images.unsplash.com/photo-1646066490017-c935b1a1eb0f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb25hbGl0eSUyMGRldmVsb3BtZW50JTIwdHJhaW5pbmclMjBwcm9mZXNzaW9uYWwlMjBjb21tdW5pY2F0aW9ufGVufDF8fHx8MTc1OTMxNjUyMnww&ixlib=rb-4.1.0&q=80&w=1080",
        features: [
          "Communication Skills",
          "Interview Training",
          "Leadership Development",
          "Confidence Building",
        ],
        stats: { value: "98%", label: "Confidence Boost" },
        bgColor: "from-blue-500/20 to-cyan-500/20",
      },
      {
        id: "hybrid-learning",
        icon: bn,
        title: "Hybrid Learning",
        description:
          "Choose between online, offline, or hybrid modes with state-of-the-art studios. Flexible learning designed for working professionals.",
        gradient: "from-violet-500 via-purple-500 to-blue-500",
        image:
          "https://images.unsplash.com/photo-1673515335586-f9f662c01482?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoeWJyaWQlMjBsZWFybmluZyUyMG9ubGluZSUyMGVkdWNhdGlvbiUyMHRlY2hub2xvZ3l8ZW58MXx8fHwxNzU5MzE2NTI1fDA&ixlib=rb-4.1.0&q=80&w=1080",
        features: ["Flexible Schedule", "Multiple Modes", "State-of-art Studios", "Global Access"],
        stats: { value: "24/7", label: "Learning Access" },
        bgColor: "from-purple-500/20 to-blue-500/20",
      },
    ];
  return (
    N.useEffect(() => {
      const l = (c) => {
        if (r.current) {
          const u = r.current.getBoundingClientRect();
          n({ x: (c.clientX - u.left) / u.width, y: (c.clientY - u.top) / u.height });
        }
      };
      return (
        document.addEventListener("mousemove", l),
        () => document.removeEventListener("mousemove", l)
      );
    }, []),
    N.useEffect(() => {
      const l = new IntersectionObserver(
        ([c]) => {
          c.isIntersecting && a(!0);
        },
        { threshold: 0.1 },
      );
      return (r.current && l.observe(r.current), () => l.disconnect());
    }, []),
    s.jsxs("section", {
      id: "features",
      className: "py-24 relative overflow-hidden",
      ref: r,
      children: [
        s.jsxs("div", {
          className: "absolute inset-0 bg-gradient-to-br from-black via-gray-900 to-black",
          children: [
            s.jsx("div", {
              className: "absolute inset-0 opacity-10",
              children: s.jsx("svg", {
                className: "w-full h-full",
                viewBox: "0 0 1200 800",
                children: [...Array(20)].map((l, c) =>
                  s.jsx(
                    b.circle,
                    {
                      cx: Math.random() * 1200,
                      cy: Math.random() * 800,
                      r: "2",
                      fill: "cyan",
                      animate: { opacity: [0.3, 1, 0.3], scale: [1, 1.5, 1] },
                      transition: {
                        duration: 2 + Math.random() * 2,
                        repeat: 1 / 0,
                        delay: Math.random() * 2,
                      },
                    },
                    c,
                  ),
                ),
              }),
            }),
            [...Array(15)].map((l, c) =>
              s.jsx(
                b.div,
                {
                  className: "absolute w-4 h-4 border border-cyan-500/30 rounded-full",
                  style: { left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` },
                  animate: { y: [0, -30, 0], rotate: [0, 360], opacity: [0.2, 0.8, 0.2] },
                  transition: {
                    duration: 6 + Math.random() * 4,
                    repeat: 1 / 0,
                    delay: Math.random() * 3,
                  },
                },
                c,
              ),
            ),
          ],
        }),
        s.jsxs("div", {
          className: "max-w-7xl mx-auto px-5 relative z-10",
          children: [
            s.jsxs(b.div, {
              className: "text-center mb-20",
              initial: { opacity: 0, y: 50 },
              whileInView: { opacity: 1, y: 0 },
              transition: { duration: 0.8 },
              children: [
                s.jsxs("div", {
                  className:
                    "inline-flex items-center gap-3 mb-6 px-6 py-3 bg-cyan-500/10 backdrop-blur-xl border border-cyan-500/20 rounded-full",
                  children: [
                    s.jsx(la, { className: "w-5 h-5 text-cyan-400" }),
                    s.jsx("span", {
                      className: "text-cyan-400 font-medium",
                      children: "Elite Services",
                    }),
                  ],
                }),
                s.jsxs("h2", {
                  className: "text-6xl md:text-7xl font-black mb-8 leading-tight",
                  children: [
                    s.jsx("span", {
                      className:
                        "bg-gradient-to-r from-white via-cyan-200 to-purple-400 bg-clip-text text-transparent",
                      children: "Why Choose",
                    }),
                    s.jsx("br", {}),
                    s.jsx("span", {
                      className:
                        "bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent",
                      children: "DesignPhoenix?",
                    }),
                  ],
                }),
                s.jsx("p", {
                  className: "text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",
                  children:
                    "Industry-aligned education that guarantees real-world success through cutting-edge methodologies",
                }),
              ],
            }),
            s.jsx("div", {
              className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20",
              children: o.map((l, c) =>
                s.jsxs(
                  b.div,
                  {
                    className: "group relative",
                    initial: { opacity: 0, y: 50 },
                    animate: i ? { opacity: 1, y: 0 } : {},
                    transition: { delay: c * 0.1, duration: 0.6 },
                    onHoverStart: () => t(c),
                    onHoverEnd: () => t(null),
                    whileHover: { y: -10 },
                    children: [
                      s.jsx("div", {
                        className: `absolute -inset-0.5 bg-gradient-to-r ${l.gradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm`,
                      }),
                      s.jsxs("div", {
                        className:
                          "relative bg-black/90 backdrop-blur-xl border border-white/10 rounded-3xl overflow-hidden group-hover:border-transparent transition-all duration-500",
                        children: [
                          s.jsxs("div", {
                            className: "relative h-48 overflow-hidden",
                            children: [
                              s.jsx(kn, {
                                src: l.image,
                                alt: l.title,
                                className:
                                  "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                              }),
                              s.jsx("div", { className: "absolute inset-0 bg-black/40" }),
                              s.jsx(b.div, {
                                className:
                                  "absolute top-4 left-4 w-14 h-14 bg-white/20 backdrop-blur-xl rounded-2xl flex items-center justify-center border border-white/30",
                                animate: { y: [0, -5, 0], rotate: [0, 5, -5, 0] },
                                transition: { duration: 4, repeat: 1 / 0 },
                                children: s.jsx(l.icon, { className: "w-7 h-7 text-white" }),
                              }),
                              s.jsxs("div", {
                                className:
                                  "absolute top-4 right-4 px-3 py-1 bg-black/80 backdrop-blur-xl border border-white/20 rounded-full text-white text-sm font-bold",
                                children: [
                                  l.stats.value,
                                  s.jsx("div", {
                                    className: "text-xs opacity-70",
                                    children: l.stats.label,
                                  }),
                                ],
                              }),
                              s.jsx("div", {
                                className: "absolute bottom-0 left-0 w-full h-1 bg-white/20",
                                children: s.jsx(b.div, {
                                  className: `h-full bg-gradient-to-r ${l.gradient}`,
                                  initial: { width: 0 },
                                  whileInView: { width: "100%" },
                                  transition: { delay: c * 0.1 + 0.5, duration: 1.5 },
                                }),
                              }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "p-6",
                            children: [
                              s.jsx("h3", {
                                className:
                                  "text-xl font-bold mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300",
                                children: l.title,
                              }),
                              s.jsx("p", {
                                className:
                                  "text-gray-400 mb-6 leading-relaxed text-sm group-hover:text-gray-300 transition-colors duration-300",
                                children: l.description,
                              }),
                              s.jsx("div", {
                                className: "grid grid-cols-2 gap-2 mb-6",
                                children: l.features.map((u, d) =>
                                  s.jsxs(
                                    b.div,
                                    {
                                      className: "flex items-center gap-2 text-xs text-gray-300",
                                      initial: { opacity: 0, x: -10 },
                                      animate: { opacity: 1, x: 0 },
                                      transition: { delay: c * 0.1 + d * 0.05 },
                                      children: [
                                        s.jsx(oa, { className: "w-3 h-3 text-green-400" }),
                                        s.jsx("span", { children: u }),
                                      ],
                                    },
                                    u,
                                  ),
                                ),
                              }),
                              s.jsxs(b.button, {
                                onClick: () => e?.(l.id),
                                className: `w-full px-4 py-3 bg-gradient-to-r ${l.gradient} rounded-xl font-semibold text-white transition-all duration-300 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 flex items-center justify-center gap-2`,
                                whileHover: { scale: 1.05 },
                                whileTap: { scale: 0.95 },
                                children: [
                                  s.jsx(_s, { className: "w-4 h-4" }),
                                  "Learn More",
                                  s.jsx(Xt, {
                                    className:
                                      "w-4 h-4 group-hover:translate-x-1 transition-transform",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          s.jsx("div", {
                            className: "absolute top-0 right-0 w-16 h-16 overflow-hidden",
                            children: s.jsx(b.div, {
                              className: `absolute -top-8 -right-8 w-16 h-16 bg-gradient-to-br ${l.gradient} rounded-full opacity-20`,
                              animate: { rotate: 360 },
                              transition: { duration: 8, repeat: 1 / 0, ease: "linear" },
                            }),
                          }),
                          s.jsx("div", {
                            className: `absolute inset-0 bg-gradient-to-r ${l.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none`,
                          }),
                        ],
                      }),
                    ],
                  },
                  l.id,
                ),
              ),
            }),
            s.jsxs(b.div, {
              className: "relative",
              initial: { opacity: 0, y: 50 },
              whileInView: { opacity: 1, y: 0 },
              transition: { duration: 0.8 },
              children: [
                s.jsx("div", {
                  className:
                    "absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-pink-500 rounded-3xl opacity-50 blur-sm",
                }),
                s.jsxs("div", {
                  className:
                    "relative bg-black/90 backdrop-blur-xl border border-white/10 rounded-3xl p-8 md:p-12 text-center overflow-hidden",
                  children: [
                    s.jsx("div", {
                      className: "absolute inset-0 opacity-10",
                      children: s.jsx("div", {
                        className: "grid grid-cols-8 gap-4 transform rotate-12 scale-150",
                        children: [...Array(64)].map((l, c) =>
                          s.jsx(
                            b.div,
                            {
                              className: "w-2 h-2 bg-cyan-400 rounded-full",
                              animate: { opacity: [0.2, 0.8, 0.2], scale: [1, 1.2, 1] },
                              transition: { duration: 2, repeat: 1 / 0, delay: c * 0.05 },
                            },
                            c,
                          ),
                        ),
                      }),
                    }),
                    s.jsx("div", {
                      className: "absolute top-6 left-6",
                      children: s.jsx(b.div, {
                        animate: { rotate: 360, scale: [1, 1.2, 1] },
                        transition: { duration: 8, repeat: 1 / 0, ease: "linear" },
                        children: s.jsx(Cf, { className: "w-8 h-8 text-cyan-400" }),
                      }),
                    }),
                    s.jsx("div", {
                      className: "absolute top-6 right-6",
                      children: s.jsx(b.div, {
                        animate: { rotate: -360, y: [0, -10, 0] },
                        transition: { duration: 6, repeat: 1 / 0, ease: "linear" },
                        children: s.jsx(Bt, { className: "w-8 h-8 text-purple-400" }),
                      }),
                    }),
                    s.jsx("div", {
                      className: "absolute bottom-6 left-6",
                      children: s.jsx(b.div, {
                        animate: { scale: [1, 1.3, 1], opacity: [0.5, 1, 0.5] },
                        transition: { duration: 3, repeat: 1 / 0 },
                        children: s.jsx(jn, { className: "w-6 h-6 text-yellow-400" }),
                      }),
                    }),
                    s.jsxs("div", {
                      className: "relative z-10",
                      children: [
                        s.jsx("h3", {
                          className: "text-3xl md:text-4xl font-black mb-4",
                          children: s.jsx("span", {
                            className:
                              "bg-gradient-to-r from-cyan-400 via-purple-400 to-pink-400 bg-clip-text text-transparent",
                            children: "Ready to Transform Your Career?",
                          }),
                        }),
                        s.jsx("p", {
                          className: "text-xl text-gray-300 mb-8 max-w-2xl mx-auto leading-relaxed",
                          children:
                            "Join thousands of successful graduates who launched their dream careers through our industry-aligned programs and secured positions at top companies.",
                        }),
                        s.jsxs(b.button, {
                          className:
                            "group px-12 py-4 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500 rounded-2xl font-bold text-white hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 flex items-center gap-3 mx-auto relative overflow-hidden",
                          whileHover: { scale: 1.05, y: -2 },
                          whileTap: { scale: 0.95 },
                          children: [
                            s.jsx(b.div, {
                              className:
                                "absolute inset-0 bg-gradient-to-r from-cyan-400 to-purple-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300",
                              initial: !1,
                            }),
                            s.jsxs("div", {
                              className: "relative flex items-center gap-3",
                              children: [
                                s.jsx(Cf, {
                                  className: "w-5 h-5 group-hover:rotate-12 transition-transform",
                                }),
                                "Start Your Journey",
                                s.jsx(b.div, {
                                  animate: { x: [0, 5, 0] },
                                  transition: { duration: 1.5, repeat: 1 / 0 },
                                  children: s.jsx(Xt, { className: "w-5 h-5" }),
                                }),
                              ],
                            }),
                          ],
                        }),
                        s.jsx("div", {
                          className: "grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/10",
                          children: [
                            { label: "Success Rate", value: "98%", icon: Bt },
                            { label: "Job Placements", value: "5000+", icon: dt },
                            { label: "Industry Partners", value: "150+", icon: Yt },
                          ].map((l, c) =>
                            s.jsxs(
                              b.div,
                              {
                                className: "text-center",
                                initial: { opacity: 0, scale: 0 },
                                whileInView: { opacity: 1, scale: 1 },
                                transition: { delay: c * 0.1 },
                                children: [
                                  s.jsx(b.div, {
                                    animate: { y: [0, -5, 0] },
                                    transition: { duration: 2, repeat: 1 / 0, delay: c * 0.3 },
                                    children: s.jsx(l.icon, {
                                      className: "w-8 h-8 text-cyan-400 mx-auto mb-2",
                                    }),
                                  }),
                                  s.jsx("div", {
                                    className: "text-2xl font-bold text-white mb-1",
                                    children: l.value,
                                  }),
                                  s.jsx("div", {
                                    className: "text-sm text-gray-400",
                                    children: l.label,
                                  }),
                                ],
                              },
                              l.label,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      ],
    })
  );
}
function Nj({ openModal: e, showSection: t }) {
  const [n, r] = N.useState("avgc"),
    i = N.useRef(null),
    a = (c) => {
      const u = `
═══════════════════════════════════════════════════════════════
              🎨 DESIGNPHOENIX ACADEMY - COURSE BROCHURE 🎨
══════════════════════════════════════════════════════════════

🌟 TRANSFORM YOUR CREATIVE CAREER WITH INDUSTRY-ALIGNED EDUCATION 🌟

Downloaded on: ${new Date().toLocaleDateString("en-IN")}
Version: 2024.1
═══════════════════════════════════════════════════════════════
    `,
        d = new Blob([u], { type: "text/plain" }),
        h = URL.createObjectURL(d),
        f = document.createElement("a");
      ((f.href = h),
        (f.download = "DesignPhoenix-Academy-Brochure-2024.txt"),
        document.body.appendChild(f),
        f.click(),
        document.body.removeChild(f),
        URL.revokeObjectURL(h));
      const x = c.target;
      if (x) {
        const y = x.textContent;
        ((x.textContent = "✓ Downloaded!"),
          (x.style.backgroundColor = "#10b981"),
          setTimeout(() => {
            ((x.textContent = y), (x.style.backgroundColor = ""));
          }, 2e3));
      }
    },
    o = {
      avgc: [
        {
          id: 1,
          badge: "Most Popular",
          badgeColor: "from-orange-400 to-red-500",
          title: "3D Animation & VFX Pro",
          description:
            "Master industry-standard tools like Maya, Blender, and After Effects. Work on real movie and game projects with Hollywood-level expertise.",
          duration: "6 Months",
          price: "₹75,000",
          gradient: "from-orange-500 via-red-500 to-pink-500",
          icon: Nf,
          image:
            "https://images.unsplash.com/photo-1740174459691-5b93c2fa0592?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzRCUyMGFuaW1hdGlvbiUyMFZGWHxlbnwxfHx8fDE3NjYwNTgzMTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          features: [
            "Maya & Blender Mastery",
            "VFX Pipeline",
            "Real Project Experience",
            "Industry Mentorship",
          ],
          students: "2.5K",
          rating: 4.9,
          projects: 15,
        },
        {
          id: 2,
          badge: "New Launch",
          badgeColor: "from-green-400 to-emerald-500",
          title: "Game Development Masterclass",
          description:
            "Learn Unity, Unreal Engine, and game design principles. Create your own games with industry mentorship and publisher connections.",
          duration: "8 Months",
          price: "₹85,000",
          gradient: "from-purple-500 via-blue-500 to-cyan-500",
          icon: ci,
          image:
            "https://images.unsplash.com/photo-1762742228148-f38c34ea7f1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1lJTIwZGV2ZWxvcG1lbnQlMjB1bml0eXxlbnwxfHx8fDE3NjU5NDk4Mjd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          features: [
            "Unity & Unreal Engine",
            "Game Design Theory",
            "Monetization Strategies",
            "Publisher Network",
          ],
          students: "1.8K",
          rating: 4.8,
          projects: 12,
        },
        {
          id: 3,
          badge: "Intensive",
          badgeColor: "from-blue-400 to-indigo-500",
          title: "Digital Comics & Illustration",
          description:
            "From concept art to finished comics. Learn digital painting, storytelling, and publication with professional comic artists.",
          duration: "4 Months",
          price: "₹45,000",
          gradient: "from-cyan-500 via-teal-500 to-green-500",
          icon: M0,
          image:
            "https://images.unsplash.com/photo-1599252441131-5aafffcf7740?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwaWxsdXN0cmF0aW9uJTIwY29taWNzJTIwYXJ0fGVufDF8fHx8MTc2NjA1ODMyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          features: [
            "Digital Painting",
            "Character Design",
            "Story Development",
            "Publication Guidance",
          ],
          students: "1.2K",
          rating: 4.7,
          projects: 8,
        },
      ],
      uiux: [
        {
          id: 4,
          badge: "Bestseller",
          badgeColor: "from-pink-400 to-rose-500",
          title: "UI/UX Design Professional",
          description:
            "Complete UI/UX journey from research to prototyping. Work on real app and web projects with Fortune 500 companies.",
          duration: "5 Months",
          price: "₹65,000",
          gradient: "from-pink-500 via-purple-500 to-indigo-500",
          icon: vl,
          image:
            "https://images.unsplash.com/photo-1618761714954-0b8cd0026356?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVSSUyMFVYJTIwZGVzaWduJTIwaW50ZXJmYWNlfGVufDF8fHx8MTc2NTk2NjQ1MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          features: ["User Research", "Prototyping", "Design Systems", "Usability Testing"],
          students: "3.2K",
          rating: 4.9,
          projects: 20,
        },
        {
          id: 5,
          badge: "Advanced",
          badgeColor: "from-purple-400 to-violet-500",
          title: "Product Design Bootcamp",
          description:
            "End-to-end product design with Figma, Adobe XD, and user testing methodologies. Launch products that users love.",
          duration: "6 Months",
          price: "₹70,000",
          gradient: "from-indigo-500 via-purple-500 to-pink-500",
          icon: Zt,
          image:
            "https://images.unsplash.com/photo-1600428610161-e98636332e98?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9kdWN0JTIwZGVzaWduJTIwcHJvdG90eXBlfGVufDF8fHx8MTc2NjA1ODMyMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          features: ["Product Strategy", "Design Systems", "A/B Testing", "Analytics Integration"],
          students: "2.1K",
          rating: 4.8,
          projects: 18,
        },
        {
          id: 6,
          badge: "Fast Track",
          badgeColor: "from-green-400 to-teal-500",
          title: "Mobile App Design",
          description:
            "Specialize in iOS and Android app design. Learn Material Design and Human Interface Guidelines with app store success.",
          duration: "3 Months",
          price: "₹35,000",
          gradient: "from-green-500 via-emerald-500 to-cyan-500",
          icon: Q2,
          image:
            "https://images.unsplash.com/photo-1633250391894-397930e3f5f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NjU5NzIzMjV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          features: [
            "iOS Design Guidelines",
            "Material Design",
            "App Store Optimization",
            "User Flow Mapping",
          ],
          students: "1.9K",
          rating: 4.7,
          projects: 10,
        },
      ],
      online: [
        {
          id: 7,
          badge: "Flexible",
          badgeColor: "from-cyan-400 to-blue-500",
          title: "Digital Design Foundations",
          description:
            "Self-paced online learning with live mentor sessions. Perfect for working professionals transitioning to design careers.",
          duration: "Self-paced",
          price: "₹25,000",
          gradient: "from-cyan-500 via-blue-500 to-indigo-500",
          icon: bn,
          image:
            "https://images.unsplash.com/photo-1762330910399-95caa55acf04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGVkdWNhdGlvbnxlbnwxfHx8fDE3NjYwNTgzMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          features: ["Flexible Schedule", "Live Mentorship", "Foundation Skills", "Career Support"],
          students: "4.5K",
          rating: 4.6,
          projects: 6,
        },
        {
          id: 8,
          badge: "Live Online",
          badgeColor: "from-red-400 to-pink-500",
          title: "Motion Graphics Online",
          description:
            "Learn motion design and animation online with live classes and project reviews. Create stunning visual stories.",
          duration: "4 Months",
          price: "₹40,000",
          gradient: "from-red-500 via-pink-500 to-purple-500",
          icon: Nn,
          image:
            "https://images.unsplash.com/photo-1740174459682-4dd3f72e2512?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3Rpb24lMjBncmFwaGljcyUyMGFuaW1hdGlvbnxlbnwxfHx8fDE3NjU5Njc0MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          features: ["After Effects Pro", "Cinema 4D", "Brand Animation", "Portfolio Building"],
          students: "2.8K",
          rating: 4.8,
          projects: 12,
        },
      ],
      workshops: [
        {
          id: 9,
          badge: "Weekend",
          badgeColor: "from-yellow-400 to-orange-500",
          title: "Design Thinking Workshop",
          description:
            "2-day intensive workshop on design thinking and problem-solving methodologies. Innovation frameworks for creative solutions.",
          duration: "2 Days",
          price: "₹5,000",
          gradient: "from-yellow-500 via-orange-500 to-red-500",
          icon: Sf,
          image:
            "https://images.unsplash.com/photo-1629360021730-3d258452c425?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGRpZ2l0YWwlMjBlZHVjYXRpb24lMjBsYXB0b3B8ZW58MXx8fHwxNzU5MzE2MTgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
          features: [
            "Innovation Methods",
            "Problem Solving",
            "Team Collaboration",
            "Practical Exercises",
          ],
          students: "850",
          rating: 4.9,
          projects: 3,
        },
        {
          id: 10,
          badge: "Hands-on",
          badgeColor: "from-violet-400 to-purple-500",
          title: "Portfolio Building Workshop",
          description:
            "Create a stunning portfolio in just one weekend with expert guidance. Stand out in competitive creative markets.",
          duration: "2 Days",
          price: "₹3,500",
          gradient: "from-violet-500 via-purple-500 to-pink-500",
          icon: kf,
          image:
            "https://images.unsplash.com/photo-1629360021730-3d258452c425?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbmxpbmUlMjBsZWFybmluZyUyMGRpZ2l0YWwlMjBlZHVjYXRpb24lMjBsYXB0b3B8ZW58MXx8fHwxNzU5MzE2MTgyfDA&ixlib=rb-4.1.0&q=80&w=1080",
          features: [
            "Portfolio Review",
            "Industry Standards",
            "Personal Branding",
            "Job Readiness",
          ],
          students: "620",
          rating: 4.8,
          projects: 1,
        },
      ],
    },
    l = [
      { id: "avgc", label: "AVGC", icon: Nf, description: "Animation, VFX & Gaming" },
      { id: "uiux", label: "UI/UX Design", icon: vl, description: "User Experience Design" },
      { id: "online", label: "Online Courses", icon: bn, description: "Remote Learning" },
      { id: "workshops", label: "Workshops", icon: Sf, description: "Intensive Learning" },
    ];
  return s.jsxs("section", {
    id: "courses",
    className: "py-24 relative overflow-hidden",
    ref: i,
    children: [
      s.jsx("div", {
        className: "absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900",
      }),
      s.jsxs("div", {
        className: "max-w-7xl mx-auto px-5 relative z-10",
        children: [
          s.jsxs(b.div, {
            className: "text-center mb-20",
            initial: { opacity: 0, y: 50 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.8 },
            children: [
              s.jsxs("div", {
                className:
                  "inline-flex items-center gap-3 mb-6 px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full",
                children: [
                  s.jsx(pl, { className: "w-5 h-5 text-blue-400" }),
                  s.jsx("span", {
                    className: "text-white font-medium",
                    children: "Professional Courses",
                  }),
                ],
              }),
              s.jsx("h2", {
                className: "text-6xl md:text-7xl font-black mb-8 leading-tight text-white",
                children: "Our Courses",
              }),
              s.jsx("p", {
                className: "text-xl text-gray-300 max-w-2xl mx-auto leading-relaxed",
                children: "Professional training programs designed for career success",
              }),
            ],
          }),
          s.jsx("div", {
            className: "flex flex-wrap justify-center gap-4 mb-16",
            children: l.map((c, u) =>
              s.jsx(
                b.button,
                {
                  onClick: () => r(c.id),
                  className: `relative px-8 py-4 rounded-2xl transition-all duration-300 font-semibold ${n === c.id ? "bg-blue-600 text-white border border-blue-500" : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white"}`,
                  initial: { opacity: 0, y: 20 },
                  animate: { opacity: 1, y: 0 },
                  transition: { delay: u * 0.1 },
                  children: s.jsxs("div", {
                    className: "flex items-center gap-3",
                    children: [
                      s.jsx(c.icon, { className: "w-5 h-5" }),
                      s.jsxs("div", {
                        className: "text-left",
                        children: [
                          s.jsx("div", { className: "font-bold", children: c.label }),
                          s.jsx("div", {
                            className: "text-xs opacity-70",
                            children: c.description,
                          }),
                        ],
                      }),
                    ],
                  }),
                },
                c.id,
              ),
            ),
          }),
          s.jsx(Gt, {
            mode: "wait",
            children: s.jsx(
              b.div,
              {
                initial: { opacity: 0, x: 20 },
                animate: { opacity: 1, x: 0 },
                exit: { opacity: 0, x: -20 },
                transition: { duration: 0.5 },
                className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16",
                children: o[n].map((c, u) =>
                  s.jsx(
                    b.div,
                    {
                      className: "group relative",
                      initial: { opacity: 0, y: 50 },
                      animate: { opacity: 1, y: 0 },
                      transition: { delay: u * 0.1 },
                      children: s.jsxs("div", {
                        className:
                          "relative bg-slate-800/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-white/20 transition-all duration-300",
                        children: [
                          s.jsxs("div", {
                            className: "relative h-48 overflow-hidden",
                            children: [
                              s.jsx(kn, {
                                src: c.image,
                                alt: c.title,
                                className:
                                  "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                              }),
                              s.jsx("div", {
                                className:
                                  "absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent",
                              }),
                              s.jsx("div", {
                                className: `absolute top-4 left-4 px-3 py-1 bg-gradient-to-r ${c.badgeColor} rounded-full text-xs font-bold text-white`,
                                children: c.badge,
                              }),
                              s.jsx("div", {
                                className:
                                  "absolute top-4 right-4 w-12 h-12 bg-white/20 backdrop-blur-sm rounded-full flex items-center justify-center",
                                children: s.jsx(c.icon, { className: "w-6 h-6 text-white" }),
                              }),
                              s.jsxs("div", {
                                className:
                                  "absolute bottom-4 left-4 flex items-center gap-4 text-white text-sm",
                                children: [
                                  s.jsxs("div", {
                                    className: "flex items-center gap-1",
                                    children: [
                                      s.jsx(dt, { className: "w-4 h-4" }),
                                      s.jsx("span", { children: c.students }),
                                    ],
                                  }),
                                  s.jsxs("div", {
                                    className: "flex items-center gap-1",
                                    children: [
                                      s.jsx(jn, { className: "w-4 h-4 text-yellow-400" }),
                                      s.jsx("span", { children: c.rating }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "p-6",
                            children: [
                              s.jsx("h3", {
                                className: "text-xl font-bold mb-3 text-white",
                                children: c.title,
                              }),
                              s.jsx("p", {
                                className: "text-gray-400 mb-6 leading-relaxed text-sm",
                                children: c.description,
                              }),
                              s.jsx("div", {
                                className: "mb-6",
                                children: s.jsx("div", {
                                  className: "grid grid-cols-2 gap-2",
                                  children: c.features.map((d, h) =>
                                    s.jsxs(
                                      b.div,
                                      {
                                        className: "flex items-center gap-2 text-xs text-gray-300",
                                        initial: { opacity: 0, x: -10 },
                                        animate: { opacity: 1, x: 0 },
                                        transition: { delay: u * 0.1 + h * 0.05 },
                                        children: [
                                          s.jsx(Hs, { className: "w-3 h-3 text-cyan-400" }),
                                          s.jsx("span", { children: d }),
                                        ],
                                      },
                                      d,
                                    ),
                                  ),
                                }),
                              }),
                              s.jsxs("div", {
                                className:
                                  "flex justify-between items-center pt-4 border-t border-white/10 mb-6",
                                children: [
                                  s.jsxs("div", {
                                    className: "flex items-center gap-2 text-gray-400",
                                    children: [
                                      s.jsx(li, { className: "w-4 h-4" }),
                                      s.jsx("span", { className: "text-sm", children: c.duration }),
                                    ],
                                  }),
                                  s.jsxs("div", {
                                    className: "flex items-center gap-2 text-gray-400",
                                    children: [
                                      s.jsx(kf, { className: "w-4 h-4" }),
                                      s.jsxs("span", {
                                        className: "text-sm",
                                        children: [c.projects, " Projects"],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                              s.jsxs("div", {
                                className: "flex gap-3",
                                children: [
                                  s.jsx("button", {
                                    onClick: () => e?.("enroll"),
                                    className:
                                      "flex-1 px-4 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl font-semibold text-white transition-all duration-300",
                                    children: "Enroll Now",
                                  }),
                                  s.jsx("button", {
                                    className:
                                      "px-4 py-3 bg-white/10 hover:bg-white/20 border border-white/20 rounded-xl text-white transition-all duration-300",
                                    children: s.jsx(pl, { className: "w-5 h-5" }),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    },
                    c.id,
                  ),
                ),
              },
              n,
            ),
          }),
          s.jsx(b.div, {
            className: "relative",
            initial: { opacity: 0, y: 50 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.8 },
            children: s.jsxs("div", {
              className:
                "relative bg-slate-800/50 backdrop-blur-sm border border-white/10 rounded-2xl p-8 md:p-12 text-center",
              children: [
                s.jsx("h3", {
                  className: "text-3xl md:text-4xl font-bold mb-4 text-white",
                  children: "Ready to Transform Your Future?",
                }),
                s.jsx("p", {
                  className: "text-xl text-gray-300 mb-8 max-w-2xl mx-auto",
                  children:
                    "Join thousands of successful graduates who launched their dream careers through our industry-aligned programs.",
                }),
                s.jsxs("div", {
                  className: "flex flex-col sm:flex-row gap-4 justify-center",
                  children: [
                    s.jsxs("button", {
                      onClick: () => t?.("contact"),
                      className:
                        "px-8 py-4 bg-blue-600 hover:bg-blue-700 rounded-2xl font-bold text-white transition-all duration-300 flex items-center gap-3 justify-center",
                      children: [
                        s.jsx(Fs, { className: "w-5 h-5" }),
                        "Book Free Consultation",
                        s.jsx(Xt, { className: "w-5 h-5" }),
                      ],
                    }),
                    s.jsxs("button", {
                      onClick: a,
                      className:
                        "px-8 py-4 bg-white/10 hover:bg-white/20 border border-white/20 rounded-2xl font-bold text-white transition-all duration-300 flex items-center gap-3 justify-center",
                      children: [s.jsx(m2, { className: "w-5 h-5" }), "Download Brochure"],
                    }),
                  ],
                }),
                s.jsx("div", {
                  className: "grid grid-cols-3 gap-8 mt-12 pt-8 border-t border-white/10",
                  children: [
                    { label: "Students Placed", value: "5000+", icon: dt },
                    { label: "Success Rate", value: "98%", icon: sj },
                    { label: "Partner Companies", value: "150+", icon: Zt },
                  ].map((c, u) =>
                    s.jsxs(
                      b.div,
                      {
                        className: "text-center",
                        initial: { opacity: 0, scale: 0 },
                        whileInView: { opacity: 1, scale: 1 },
                        transition: { delay: u * 0.1 },
                        children: [
                          s.jsx(c.icon, { className: "w-8 h-8 text-cyan-400 mx-auto mb-2" }),
                          s.jsx("div", {
                            className: "text-2xl font-bold text-white mb-1",
                            children: c.value,
                          }),
                          s.jsx("div", { className: "text-sm text-gray-400", children: c.label }),
                        ],
                      },
                      c.label,
                    ),
                  ),
                }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function kj() {
  const [e, t] = N.useState(0),
    [n, r] = N.useState(!0),
    i = [
      {
        id: 1,
        name: "Priya Sharma",
        position: "UI/UX Designer",
        company: "Infosys",
        avatar:
          "https://images.unsplash.com/photo-1697095098675-1d02496ef86a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMGRlc2lnbmVyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU5NDY4NTEyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        content:
          "DesignPhoenix completely transformed my career. Their practical approach with real industry projects gave me the confidence and skills I needed to land my dream job at Infosys.",
        rating: 5,
        course: "UI/UX Design Professional",
        salary: { before: "₹3.5 LPA", after: "₹12 LPA" },
        duration: "6 months",
        achievement: "300% Salary Increase",
        projects: 15,
        skills: ["Figma", "Adobe XD", "Prototyping", "User Research"],
        location: "Bangalore, India",
        gradient: "from-pink-500 to-rose-500",
        bgColor: "bg-pink-500/10",
        borderColor: "border-pink-500/20",
        experience: "Beginner to Professional",
        testimonialVideo: "https://example.com/priya-video",
        linkedIn: "https://linkedin.com/in/priya-sharma",
      },
      {
        id: 2,
        name: "Rahul Kumar",
        position: "3D Animator",
        company: "Green Gold Animation",
        avatar:
          "https://images.unsplash.com/photo-1628157346685-9822ae367e06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMGluZGlhbiUyMHByb2Zlc3Npb25hbCUyMG1hbiUyMHRlY2h8ZW58MXx8fHwxNzU5NDk4MjI5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        content:
          "The Animation & VFX course was incredibly comprehensive. Working on actual movie projects during the program gave me a professional portfolio that opened doors to Green Gold Animation.",
        rating: 5,
        course: "3D Animation & VFX Pro",
        salary: { before: "₹2.8 LPA", after: "₹10 LPA" },
        duration: "8 months",
        achievement: "Worked on 5 Movies",
        projects: 8,
        skills: ["Maya", "Blender", "After Effects", "Substance Painter"],
        location: "Mumbai, India",
        gradient: "from-blue-500 to-cyan-500",
        bgColor: "bg-blue-500/10",
        borderColor: "border-blue-500/20",
        experience: "Student to Industry Professional",
        testimonialVideo: "https://example.com/rahul-video",
        linkedIn: "https://linkedin.com/in/rahul-kumar",
      },
      {
        id: 3,
        name: "Sneha Patel",
        position: "Game Designer",
        company: "Ubisoft",
        avatar:
          "https://images.unsplash.com/photo-1681164315430-6159b2361615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBpbmRpYW4lMjB3b21hbiUyMHNvZnR3YXJlJTIwZW5naW5lZXJ8ZW58MXx8fHwxNzU5NDk4MjMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        content:
          "The game development program exceeded all my expectations. The industry connections and personalized career guidance helped me secure a position at Ubisoft.",
        rating: 5,
        course: "Game Development Masterclass",
        salary: { before: "₹4 LPA", after: "₹18 LPA" },
        duration: "10 months",
        achievement: "Lead Game Designer",
        projects: 12,
        skills: ["Unity", "Unreal Engine", "C#", "Game Design"],
        location: "Hyderabad, India",
        gradient: "from-green-500 to-emerald-500",
        bgColor: "bg-green-500/10",
        borderColor: "border-green-500/20",
        experience: "Career Switcher to Game Designer",
        testimonialVideo: "https://example.com/sneha-video",
        linkedIn: "https://linkedin.com/in/sneha-patel",
      },
      {
        id: 4,
        name: "Arjun Nair",
        position: "Motion Designer",
        company: "Freelance",
        avatar:
          "https://images.unsplash.com/photo-1564518534518-e79657852a1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHByb2Zlc3Npb25hbCUyMG1hbiUyMGNyZWF0aXZlJTIwZGVzaWduZXJ8ZW58MXx8fHwxNzU5NDk4MjM2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        content:
          "The motion graphics course was life-changing. I now work with 50+ international clients and have built a successful freelance business. The confidence boost was tremendous.",
        rating: 5,
        course: "Motion Graphics Online",
        salary: { before: "₹3 LPA", after: "₹15 LPA" },
        duration: "5 months",
        achievement: "50+ International Clients",
        projects: 200,
        skills: ["After Effects", "Cinema 4D", "Premiere Pro", "DaVinci"],
        location: "Chennai, India",
        gradient: "from-orange-500 to-red-500",
        bgColor: "bg-orange-500/10",
        borderColor: "border-orange-500/20",
        experience: "Employee to Freelancer",
        testimonialVideo: "https://example.com/arjun-video",
        linkedIn: "https://linkedin.com/in/arjun-nair",
      },
      {
        id: 5,
        name: "Kavya Reddy",
        position: "Senior Product Designer",
        company: "Flipkart",
        avatar:
          "https://images.unsplash.com/photo-1712174766230-cb7304feaafe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjB3b21hbiUyMHRlY2glMjBkZXNpZ25lciUyMHBvcnRyYWl0fGVufDF8fHx8MTc1OTQ5ODIzOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        content:
          "The product design bootcamp was exceptional. The hands-on approach with real client projects made all the difference. I got hired at Flipkart even before completing the course!",
        rating: 5,
        course: "Product Design Bootcamp",
        salary: { before: "₹5 LPA", after: "₹22 LPA" },
        duration: "7 months",
        achievement: "Promoted to Senior in 2 Years",
        projects: 25,
        skills: ["Product Strategy", "Design Systems", "A/B Testing", "Analytics"],
        location: "Bangalore, India",
        gradient: "from-purple-500 to-pink-500",
        bgColor: "bg-purple-500/10",
        borderColor: "border-purple-500/20",
        experience: "Junior to Senior Designer",
        testimonialVideo: "https://example.com/kavya-video",
        linkedIn: "https://linkedin.com/in/kavya-reddy",
      },
      {
        id: 6,
        name: "Vikram Singh",
        position: "VFX Artist",
        company: "Red Chillies VFX",
        avatar:
          "https://images.unsplash.com/photo-1681164315430-6159b2361615?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjBwcm9mZXNzaW9uYWwlMjBtYW4lMjBkZXZlbG9wZXJ8ZW58MXx8fHwxNzU5NDk4MjQyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        content:
          "Working on Bollywood movie projects during the course was incredible. The industry exposure and networking opportunities at DesignPhoenix are truly unmatched.",
        rating: 5,
        course: "3D Animation & VFX Pro",
        salary: { before: "₹3.2 LPA", after: "₹14 LPA" },
        duration: "9 months",
        achievement: "Worked on 10+ Bollywood Films",
        projects: 30,
        skills: ["Houdini", "Nuke", "Maya", "ZBrush"],
        location: "Mumbai, India",
        gradient: "from-yellow-500 to-orange-500",
        bgColor: "bg-yellow-500/10",
        borderColor: "border-yellow-500/20",
        experience: "Fresher to VFX Professional",
        testimonialVideo: "https://example.com/vikram-video",
        linkedIn: "https://linkedin.com/in/vikram-singh",
      },
    ],
    a = [
      { icon: dt, value: "5000+", label: "Students Transformed", color: "text-blue-400" },
      { icon: Yt, value: "98%", label: "Placement Success", color: "text-green-400" },
      { icon: Bt, value: "350%", label: "Avg Salary Increase", color: "text-purple-400" },
      { icon: Zt, value: "150+", label: "Partner Companies", color: "text-orange-400" },
    ];
  N.useEffect(() => {
    if (!n) return;
    const l = setInterval(() => {
      t((c) => (c + 1) % i.length);
    }, 8e3);
    return () => clearInterval(l);
  }, [i.length, n]);
  const o = i[e];
  return s.jsxs("section", {
    id: "testimonials",
    className: "py-24 relative overflow-hidden",
    children: [
      s.jsx("div", {
        className: "absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900",
        children: s.jsx("div", {
          className: "absolute inset-0 opacity-[0.03]",
          style: {
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Ccircle cx='3' cy='3' r='3'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          },
        }),
      }),
      s.jsxs("div", {
        className: "max-w-7xl mx-auto px-6 relative z-10",
        children: [
          s.jsxs(b.div, {
            className: "text-center mb-16",
            initial: { opacity: 0, y: 50 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.8 },
            children: [
              s.jsxs(b.div, {
                className:
                  "inline-flex items-center gap-3 mb-8 px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full",
                whileHover: { scale: 1.05 },
                children: [
                  s.jsx(S2, { className: "w-5 h-5 text-red-400" }),
                  s.jsx("span", {
                    className: "text-white font-medium",
                    children: "Student Success Stories",
                  }),
                ],
              }),
              s.jsxs("h2", {
                className: "text-5xl md:text-7xl font-black mb-6 leading-tight",
                children: [
                  s.jsx("span", { className: "text-white", children: "Career" }),
                  s.jsx("br", {}),
                  s.jsx("span", {
                    className:
                      "bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent",
                    children: "Transformations",
                  }),
                ],
              }),
              s.jsx("p", {
                className: "text-xl text-gray-300 max-w-3xl mx-auto",
                children:
                  "Real stories from real students who transformed their careers and achieved extraordinary success",
              }),
            ],
          }),
          s.jsxs("div", {
            className: "grid lg:grid-cols-3 gap-12 items-start",
            onMouseEnter: () => r(!1),
            onMouseLeave: () => r(!0),
            children: [
              s.jsx("div", {
                className: "lg:col-span-1 space-y-4",
                children: i.map((l, c) =>
                  s.jsxs(
                    b.div,
                    {
                      onClick: () => t(c),
                      className: `relative p-4 rounded-2xl cursor-pointer transition-all duration-500 border ${c === e ? `${l.bgColor} ${l.borderColor} scale-105` : "bg-white/5 border-white/10 hover:bg-white/10"}`,
                      whileHover: { scale: c === e ? 1.05 : 1.02 },
                      initial: { opacity: 0, x: -30 },
                      whileInView: { opacity: 1, x: 0 },
                      transition: { delay: c * 0.1 },
                      children: [
                        s.jsxs("div", {
                          className: "flex items-center gap-4",
                          children: [
                            s.jsxs("div", {
                              className: "relative",
                              children: [
                                s.jsx(kn, {
                                  src: l.avatar,
                                  alt: l.name,
                                  className:
                                    "w-16 h-16 object-cover rounded-full border-2 border-white/20",
                                }),
                                s.jsx("div", {
                                  className:
                                    "absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-2 border-white flex items-center justify-center",
                                  children: s.jsx(oa, { className: "w-3 h-3 text-white" }),
                                }),
                              ],
                            }),
                            s.jsxs("div", {
                              className: "flex-1",
                              children: [
                                s.jsx("h4", {
                                  className: "font-bold text-white mb-1",
                                  children: l.name,
                                }),
                                s.jsx("p", {
                                  className: "text-sm text-gray-300 mb-1",
                                  children: l.position,
                                }),
                                s.jsxs("p", {
                                  className: `text-xs bg-gradient-to-r ${l.gradient} bg-clip-text text-transparent font-medium`,
                                  children: ["@ ", l.company],
                                }),
                              ],
                            }),
                            s.jsxs("div", {
                              className: "text-right",
                              children: [
                                s.jsx("div", {
                                  className: "text-lg font-bold text-green-400",
                                  children: l.salary.after,
                                }),
                                s.jsx("div", {
                                  className: "text-xs text-gray-400 line-through",
                                  children: l.salary.before,
                                }),
                              ],
                            }),
                          ],
                        }),
                        c === e &&
                          s.jsx(b.div, {
                            initial: { opacity: 0, height: 0 },
                            animate: { opacity: 1, height: "auto" },
                            className: "mt-4 pt-4 border-t border-white/10",
                            children: s.jsx("div", {
                              className: "flex gap-2",
                              children: l.skills
                                .slice(0, 3)
                                .map((u) =>
                                  s.jsx(
                                    "span",
                                    {
                                      className:
                                        "px-2 py-1 bg-white/10 rounded-lg text-xs text-white",
                                      children: u,
                                    },
                                    u,
                                  ),
                                ),
                            }),
                          }),
                      ],
                    },
                    l.id,
                  ),
                ),
              }),
              s.jsx("div", {
                className: "lg:col-span-2",
                children: s.jsx(Gt, {
                  mode: "wait",
                  children: s.jsxs(
                    b.div,
                    {
                      initial: { opacity: 0, x: 50 },
                      animate: { opacity: 1, x: 0 },
                      exit: { opacity: 0, x: -50 },
                      transition: { duration: 0.6 },
                      className: "space-y-6",
                      children: [
                        s.jsx("div", {
                          className: `relative p-8 rounded-3xl ${o.bgColor} border ${o.borderColor} backdrop-blur-sm`,
                          children: s.jsxs("div", {
                            className: "grid md:grid-cols-3 gap-6 items-start",
                            children: [
                              s.jsxs("div", {
                                className: "md:col-span-1 text-center",
                                children: [
                                  s.jsx(b.div, {
                                    className: "relative inline-block mb-6",
                                    whileHover: { scale: 1.05 },
                                    children: s.jsxs("div", {
                                      className: "w-40 h-40 mx-auto relative",
                                      children: [
                                        s.jsx(kn, {
                                          src: o.avatar,
                                          alt: o.name,
                                          className:
                                            "w-full h-full object-cover rounded-2xl border-4 border-white/20",
                                        }),
                                        s.jsx(b.button, {
                                          className:
                                            "absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm rounded-2xl opacity-0 hover:opacity-100 transition-opacity duration-300",
                                          whileHover: { scale: 1.05 },
                                          children: s.jsx(ci, { className: "w-8 h-8 text-white" }),
                                        }),
                                      ],
                                    }),
                                  }),
                                  s.jsx("h3", {
                                    className: "text-2xl font-bold text-white mb-2",
                                    children: o.name,
                                  }),
                                  s.jsx("p", {
                                    className: "text-lg text-gray-300 mb-1",
                                    children: o.position,
                                  }),
                                  s.jsxs("p", {
                                    className: `text-transparent bg-gradient-to-r ${o.gradient} bg-clip-text font-semibold mb-3`,
                                    children: ["@ ", o.company],
                                  }),
                                  s.jsxs("div", {
                                    className:
                                      "flex items-center justify-center gap-2 text-sm text-gray-400 mb-4",
                                    children: [
                                      s.jsx(Zc, { className: "w-4 h-4" }),
                                      s.jsx("span", { children: o.location }),
                                    ],
                                  }),
                                  s.jsx("div", {
                                    className: "flex justify-center gap-3",
                                    children: s.jsx(b.button, {
                                      className:
                                        "w-10 h-10 bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center transition-all duration-300",
                                      whileHover: { scale: 1.1 },
                                      children: s.jsx(g2, { className: "w-4 h-4 text-white" }),
                                    }),
                                  }),
                                ],
                              }),
                              s.jsxs("div", {
                                className: "md:col-span-2 space-y-6",
                                children: [
                                  s.jsxs("div", {
                                    className: "relative",
                                    children: [
                                      s.jsx(U2, { className: "w-10 h-10 text-white/20 mb-4" }),
                                      s.jsxs("blockquote", {
                                        className:
                                          "text-xl md:text-2xl text-white leading-relaxed font-medium",
                                        children: ['"', o.content, '"'],
                                      }),
                                    ],
                                  }),
                                  s.jsxs("div", {
                                    className: "flex items-center gap-3",
                                    children: [
                                      s.jsx("div", {
                                        className: "flex gap-1",
                                        children: [...Array(o.rating)].map((l, c) =>
                                          s.jsx(
                                            jn,
                                            { className: "w-5 h-5 text-yellow-400 fill-current" },
                                            c,
                                          ),
                                        ),
                                      }),
                                      s.jsx("span", {
                                        className: "text-gray-400",
                                        children: "Perfect Rating",
                                      }),
                                    ],
                                  }),
                                  s.jsxs("div", {
                                    className: "grid grid-cols-2 gap-4",
                                    children: [
                                      s.jsxs("div", {
                                        className:
                                          "bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4",
                                        children: [
                                          s.jsx("div", {
                                            className: "text-sm text-gray-400 mb-1",
                                            children: "Career Journey",
                                          }),
                                          s.jsx("div", {
                                            className: "text-white font-semibold",
                                            children: o.experience,
                                          }),
                                        ],
                                      }),
                                      s.jsxs("div", {
                                        className:
                                          "bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl p-4",
                                        children: [
                                          s.jsx("div", {
                                            className: "text-sm text-gray-400 mb-1",
                                            children: "Course Duration",
                                          }),
                                          s.jsx("div", {
                                            className: "text-white font-semibold",
                                            children: o.duration,
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  s.jsx("div", {
                                    className: "flex flex-wrap gap-2",
                                    children: o.skills.map((l) =>
                                      s.jsx(
                                        "span",
                                        {
                                          className:
                                            "px-3 py-1 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm text-white",
                                          children: l,
                                        },
                                        l,
                                      ),
                                    ),
                                  }),
                                ],
                              }),
                            ],
                          }),
                        }),
                        s.jsxs("div", {
                          className: "grid md:grid-cols-3 gap-4",
                          children: [
                            s.jsxs("div", {
                              className:
                                "bg-red-500/10 border border-red-500/20 rounded-2xl p-6 text-center",
                              children: [
                                s.jsx("div", {
                                  className: "text-red-400 text-sm mb-2",
                                  children: "Before DesignPhoenix",
                                }),
                                s.jsx("div", {
                                  className: "text-2xl font-bold text-white mb-1",
                                  children: o.salary.before,
                                }),
                                s.jsx("div", {
                                  className: "text-gray-400 text-sm",
                                  children: "Starting Salary",
                                }),
                              ],
                            }),
                            s.jsx("div", {
                              className: "flex items-center justify-center",
                              children: s.jsx(b.div, {
                                animate: { x: [0, 10, 0] },
                                transition: { duration: 2, repeat: 1 / 0 },
                                className:
                                  "w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center",
                                children: s.jsx(Xt, { className: "w-6 h-6 text-white" }),
                              }),
                            }),
                            s.jsxs("div", {
                              className:
                                "bg-green-500/10 border border-green-500/20 rounded-2xl p-6 text-center",
                              children: [
                                s.jsx("div", {
                                  className: "text-green-400 text-sm mb-2",
                                  children: "After DesignPhoenix",
                                }),
                                s.jsx("div", {
                                  className: "text-2xl font-bold text-white mb-1",
                                  children: o.salary.after,
                                }),
                                s.jsx("div", {
                                  className: "text-gray-400 text-sm",
                                  children: o.achievement,
                                }),
                              ],
                            }),
                          ],
                        }),
                        s.jsxs("div", {
                          className: "grid md:grid-cols-2 gap-4",
                          children: [
                            s.jsxs("div", {
                              className:
                                "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6",
                              children: [
                                s.jsxs("div", {
                                  className: "flex items-center gap-3 mb-4",
                                  children: [
                                    s.jsx(e2, { className: "w-6 h-6 text-blue-400" }),
                                    s.jsx("h4", {
                                      className: "text-lg font-bold text-white",
                                      children: "Course Completed",
                                    }),
                                  ],
                                }),
                                s.jsx("p", {
                                  className: `text-transparent bg-gradient-to-r ${o.gradient} bg-clip-text font-semibold text-lg`,
                                  children: o.course,
                                }),
                              ],
                            }),
                            s.jsxs("div", {
                              className:
                                "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6",
                              children: [
                                s.jsxs("div", {
                                  className: "flex items-center gap-3 mb-4",
                                  children: [
                                    s.jsx(Nn, { className: "w-6 h-6 text-yellow-400" }),
                                    s.jsx("h4", {
                                      className: "text-lg font-bold text-white",
                                      children: "Key Achievement",
                                    }),
                                  ],
                                }),
                                s.jsx("p", {
                                  className: "text-white font-semibold text-lg",
                                  children: o.achievement,
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    },
                    e,
                  ),
                }),
              }),
            ],
          }),
          s.jsx(b.div, {
            className: "mt-20 grid grid-cols-2 md:grid-cols-4 gap-6",
            initial: { opacity: 0, y: 50 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.8, delay: 0.4 },
            children: a.map((l, c) =>
              s.jsxs(
                b.div,
                {
                  className:
                    "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6 text-center hover:bg-white/10 transition-all duration-300",
                  whileHover: { scale: 1.05, y: -5 },
                  initial: { opacity: 0, y: 30 },
                  whileInView: { opacity: 1, y: 0 },
                  transition: { delay: c * 0.1 + 0.6 },
                  children: [
                    s.jsx(b.div, {
                      animate: { y: [0, -5, 0] },
                      transition: { duration: 3, repeat: 1 / 0, delay: c * 0.5 },
                      children: s.jsx(l.icon, { className: `w-12 h-12 ${l.color} mx-auto mb-4` }),
                    }),
                    s.jsx(b.div, {
                      className: `text-4xl font-black mb-2 ${l.color}`,
                      initial: { scale: 0 },
                      whileInView: { scale: 1 },
                      transition: { delay: c * 0.1 + 0.8, type: "spring" },
                      children: l.value,
                    }),
                    s.jsx("div", { className: "text-gray-300 font-medium", children: l.label }),
                  ],
                },
                l.label,
              ),
            ),
          }),
          s.jsx(b.div, {
            className: "mt-16 text-center",
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            transition: { delay: 0.8 },
            children: s.jsxs(b.button, {
              className:
                "px-8 py-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-2xl font-semibold text-white hover:shadow-lg hover:shadow-blue-500/25 transition-all duration-300 flex items-center gap-3 mx-auto",
              whileHover: { scale: 1.05, y: -2 },
              whileTap: { scale: 0.95 },
              children: [
                s.jsx("span", { children: "Start Your Transformation Journey" }),
                s.jsx(Xt, { className: "w-5 h-5" }),
              ],
            }),
          }),
        ],
      }),
    ],
  });
}
function Sj({ addInquiry: e }) {
  const [t, n] = N.useState({ name: "", email: "", phone: "", course: "", message: "" }),
    [r, i] = N.useState(!1),
    [a, o] = N.useState(!1),
    [l, c] = N.useState(!1),
    [u, d] = N.useState({ x: 0, y: 0 }),
    [h, f] = N.useState(""),
    x = N.useRef(null);
  N.useEffect(() => {
    const p = (v) => {
      if (x.current) {
        const j = x.current.getBoundingClientRect();
        d({ x: (v.clientX - j.left) / j.width, y: (v.clientY - j.top) / j.height });
      }
    };
    return (
      document.addEventListener("mousemove", p),
      () => document.removeEventListener("mousemove", p)
    );
  }, []);
  const y = (p) => {
      n({ ...t, [p.target.name]: p.target.value });
    },
    w = async (p) => {
      if ((p.preventDefault(), i(!0), c(!1), !t.name || !t.email || !t.phone)) {
        (c(!0), i(!1));
        return;
      }
      try {
        const v = `
Name: ${t.name}
Email: ${t.email}
Phone: ${t.phone}
Course Interest: ${t.course || "Not specified"}
Message: ${t.message || "No message provided"}
      `.trim(),
          j = `mailto:yash.designphoenix@gmail.com?subject=New Inquiry from ${t.name}&body=${encodeURIComponent(v)}`;
        ((window.location.href = j),
          await new Promise((C) => setTimeout(C, 1e3)),
          e(t),
          o(!0),
          n({ name: "", email: "", phone: "", course: "", message: "" }),
          setTimeout(() => o(!1), 3e3));
      } catch {
        c(!0);
      }
      i(!1);
    },
    k = [
      {
        Icon: Zc,
        title: "Neural Hub Location",
        details: "Hosur, Tamil Nadu",
        subdetails: "Advanced Learning Center",
        gradient: "from-cyan-500 to-blue-500",
        glowColor: "cyan",
      },
      {
        Icon: Fs,
        title: "Direct Neural Link",
        details: "+91 9344945250",
        subdetails: "24/7 AI Support",
        gradient: "from-green-500 to-emerald-500",
        glowColor: "green",
      },
      {
        Icon: zs,
        title: "Digital Interface",
        details: "designphoenixavgc@gmail.com",
        subdetails: "Quantum Response Time",
        gradient: "from-purple-500 to-pink-500",
        glowColor: "purple",
      },
    ],
    g = [
      { Icon: T0, name: "Instagram", url: "#", color: "from-pink-500 to-rose-500" },
      { Icon: Yc, name: "LinkedIn", url: "#", color: "from-blue-500 to-cyan-500" },
      { Icon: E0, name: "YouTube", url: "#", color: "from-red-500 to-orange-500" },
      { Icon: Xc, name: "Facebook", url: "#", color: "from-blue-600 to-indigo-600" },
      { Icon: sr, name: "WhatsApp", url: "#", color: "from-green-500 to-teal-500" },
    ],
    m = [
      { Icon: Ls, text: "AI-Powered Learning", color: "text-cyan-400" },
      { Icon: Hs, text: "Industry Certification", color: "text-green-400" },
      { Icon: Zt, text: "100% Job Placement", color: "text-purple-400" },
      { Icon: Yt, text: "Expert Mentorship", color: "text-orange-400" },
    ];
  return s.jsxs("section", {
    id: "contact",
    className: "min-h-screen py-24 relative overflow-hidden",
    ref: x,
    children: [
      s.jsxs("div", {
        className: "absolute inset-0",
        children: [
          s.jsx("div", {
            className:
              "absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/20",
          }),
          s.jsx("div", {
            className: "absolute inset-0 opacity-20",
            style: {
              backgroundImage: `
              linear-gradient(rgba(34,211,238,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34,211,238,0.1) 1px, transparent 1px)
            `,
              backgroundSize: "100px 100px",
              transform: `translate(${u.x * 30}px, ${u.y * 30}px)`,
            },
          }),
          [...Array(15)].map((p, v) =>
            s.jsx(
              b.div,
              {
                className: "absolute w-4 h-4 border border-cyan-400/20 rounded-full",
                style: { left: `${10 + v * 6}%`, top: `${20 + Math.sin(v) * 60}%` },
                animate: { scale: [1, 1.5, 1], opacity: [0.2, 0.8, 0.2], rotate: [0, 180, 360] },
                transition: { duration: 4 + Math.random() * 2, repeat: 1 / 0, delay: v * 0.3 },
              },
              v,
            ),
          ),
          s.jsx("div", {
            className: "absolute inset-0 opacity-10",
            children: [...Array(3)].map((p, v) =>
              s.jsx(
                b.div,
                {
                  className: "absolute inset-0",
                  style: {
                    background: `radial-gradient(ellipse at ${50 + v * 20}% ${30 + v * 25}%, rgba(34,211,238,0.1) 0%, transparent 70%)`,
                  },
                  animate: { scale: [1, 1.2, 1], opacity: [0.1, 0.3, 0.1] },
                  transition: { duration: 6 + v * 2, repeat: 1 / 0, delay: v * 2 },
                },
                v,
              ),
            ),
          }),
        ],
      }),
      s.jsxs("div", {
        className: "max-w-7xl mx-auto px-5 relative z-10",
        children: [
          s.jsxs(b.div, {
            className: "text-center mb-20",
            initial: { opacity: 0, y: 50 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.8 },
            children: [
              s.jsxs(b.div, {
                className:
                  "inline-flex items-center gap-3 mb-8 px-6 py-3 bg-black/40 backdrop-blur-xl border border-cyan-500/30 rounded-full",
                animate: {
                  boxShadow: [
                    "0 0 20px rgba(34,211,238,0.3)",
                    "0 0 40px rgba(34,211,238,0.5)",
                    "0 0 20px rgba(34,211,238,0.3)",
                  ],
                },
                transition: { duration: 3, repeat: 1 / 0 },
                children: [
                  s.jsx(b.div, {
                    animate: { rotate: 360 },
                    transition: { duration: 8, repeat: 1 / 0, ease: "linear" },
                    children: s.jsx(yl, { className: "w-5 h-5 text-cyan-400" }),
                  }),
                  s.jsx("span", {
                    className: "text-white font-medium",
                    children: "Neural Communication Interface",
                  }),
                ],
              }),
              s.jsx(b.h2, {
                className: "text-5xl md:text-7xl font-black mb-6 leading-tight",
                initial: { opacity: 0, y: 30 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.2 },
                children: s.jsx("span", {
                  className:
                    "bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent",
                  children: "Connect to the Future",
                }),
              }),
              s.jsxs(b.p, {
                className: "text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto",
                initial: { opacity: 0, y: 20 },
                animate: { opacity: 1, y: 0 },
                transition: { delay: 0.4 },
                children: [
                  "Initialize your transformation into a ",
                  s.jsx("span", {
                    className: "text-cyan-400 font-semibold",
                    children: "digital creator",
                  }),
                  " through our advanced learning ecosystem",
                ],
              }),
            ],
          }),
          s.jsxs("div", {
            className: "grid grid-cols-1 lg:grid-cols-2 gap-16 items-start",
            children: [
              s.jsxs(b.div, {
                initial: { opacity: 0, x: -50 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.6 },
                children: [
                  s.jsxs("div", {
                    className: "flex items-center gap-4 mb-12",
                    children: [
                      s.jsx(b.div, {
                        animate: { rotate: 360 },
                        transition: { duration: 10, repeat: 1 / 0, ease: "linear" },
                        className:
                          "w-12 h-12 border-2 border-cyan-500/50 rounded-full flex items-center justify-center",
                        children: s.jsx(bn, { className: "w-6 h-6 text-cyan-400" }),
                      }),
                      s.jsx("h3", {
                        className:
                          "text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent",
                        children: "Neural Network Access Points",
                      }),
                    ],
                  }),
                  s.jsx("div", {
                    className: "space-y-8 mb-12",
                    children: k.map((p, v) =>
                      s.jsx(
                        b.div,
                        {
                          className: "group relative",
                          initial: { opacity: 0, y: 30 },
                          animate: { opacity: 1, y: 0 },
                          transition: { delay: 0.8 + v * 0.2 },
                          whileHover: { scale: 1.02 },
                          children: s.jsx("div", {
                            className:
                              "relative bg-black/60 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all duration-500",
                            children: s.jsxs("div", {
                              className: "flex items-center gap-6",
                              children: [
                                s.jsx(b.div, {
                                  className: `w-16 h-16 bg-gradient-to-br ${p.gradient} rounded-2xl flex items-center justify-center transition-transform duration-300`,
                                  children: s.jsx(p.Icon, { className: "w-8 h-8 text-white" }),
                                }),
                                s.jsxs("div", {
                                  className: "flex-1",
                                  children: [
                                    s.jsx("div", {
                                      className: "font-bold text-white mb-1 text-lg",
                                      children: p.title,
                                    }),
                                    s.jsx("div", {
                                      className: "text-gray-300 text-lg mb-1",
                                      children: p.details,
                                    }),
                                    s.jsx("div", {
                                      className: "text-sm text-gray-400",
                                      children: p.subdetails,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          }),
                        },
                        v,
                      ),
                    ),
                  }),
                  s.jsxs(b.div, {
                    initial: { opacity: 0, y: 30 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 1.4 },
                    children: [
                      s.jsxs("h4", {
                        className: "text-xl font-bold mb-6 flex items-center gap-3",
                        children: [
                          s.jsx(Nn, { className: "w-6 h-6 text-cyan-400" }),
                          "Social Neural Network",
                        ],
                      }),
                      s.jsx("div", {
                        className: "flex gap-4 mb-8",
                        children: g.map(({ Icon: p, name: v, color: j }, C) =>
                          s.jsx(
                            b.a,
                            {
                              href: "#",
                              className: `w-14 h-14 bg-gradient-to-br ${j} rounded-2xl flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-2`,
                              title: v,
                              whileHover: {
                                boxShadow: "0 10px 30px rgba(34,211,238,0.4)",
                                rotate: [0, -10, 10, 0],
                              },
                              transition: { duration: 0.3 },
                              children: s.jsx(p, { className: "w-7 h-7 text-white" }),
                            },
                            C,
                          ),
                        ),
                      }),
                    ],
                  }),
                  s.jsxs(b.div, {
                    className: "relative",
                    initial: { opacity: 0, y: 30 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: 1.6 },
                    children: [
                      s.jsx("div", {
                        className:
                          "absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 rounded-3xl opacity-20 blur-sm animate-pulse",
                      }),
                      s.jsxs("div", {
                        className:
                          "relative bg-black/80 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8",
                        children: [
                          s.jsxs("div", {
                            className: "flex items-center gap-3 mb-6",
                            children: [
                              s.jsx(la, { className: "w-6 h-6 text-cyan-400" }),
                              s.jsx("h4", {
                                className: "text-xl font-bold text-cyan-400",
                                children: "Neural Enhancement Package",
                              }),
                            ],
                          }),
                          s.jsx("div", {
                            className: "grid grid-cols-2 gap-6",
                            children: m.map((p, v) =>
                              s.jsxs(
                                b.div,
                                {
                                  className: "flex items-center gap-3",
                                  whileHover: { scale: 1.05 },
                                  children: [
                                    s.jsx(b.div, {
                                      animate: { rotate: [0, 360] },
                                      transition: {
                                        duration: 10,
                                        repeat: 1 / 0,
                                        ease: "linear",
                                        delay: v * 0.5,
                                      },
                                      children: s.jsx(p.Icon, { className: `w-5 h-5 ${p.color}` }),
                                    }),
                                    s.jsx("span", {
                                      className: "text-sm text-gray-300 font-medium",
                                      children: p.text,
                                    }),
                                  ],
                                },
                                v,
                              ),
                            ),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs(b.div, {
                initial: { opacity: 0, x: 50 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.8 },
                className: "relative",
                children: [
                  s.jsx("div", {
                    className:
                      "absolute -inset-0.5 bg-gradient-to-r from-cyan-500 via-purple-500 to-cyan-500 rounded-3xl opacity-30 blur-sm animate-pulse",
                  }),
                  s.jsxs("div", {
                    className:
                      "relative bg-black/80 backdrop-blur-xl border border-cyan-500/30 rounded-3xl p-8",
                    children: [
                      s.jsxs("div", {
                        className: "flex items-center gap-4 mb-8",
                        children: [
                          s.jsx(b.div, {
                            animate: { rotate: 360 },
                            transition: { duration: 8, repeat: 1 / 0, ease: "linear" },
                            className:
                              "w-10 h-10 border-2 border-cyan-500/50 rounded-full flex items-center justify-center",
                            children: s.jsx(Ls, { className: "w-5 h-5 text-cyan-400" }),
                          }),
                          s.jsx("h3", {
                            className:
                              "text-2xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent",
                            children: "Neural Interface Console",
                          }),
                        ],
                      }),
                      s.jsx(Gt, {
                        children:
                          a &&
                          s.jsx(b.div, {
                            initial: { opacity: 0, scale: 0.8 },
                            animate: { opacity: 1, scale: 1 },
                            exit: { opacity: 0, scale: 0.8 },
                            className:
                              "mb-6 p-4 bg-green-500/20 border border-green-500/50 text-green-400 rounded-2xl backdrop-blur-sm",
                            children: s.jsxs("div", {
                              className: "flex items-center gap-3",
                              children: [
                                s.jsx(Hs, { className: "w-5 h-5" }),
                                "Neural link established! We'll connect with you soon.",
                              ],
                            }),
                          }),
                      }),
                      s.jsx(Gt, {
                        children:
                          l &&
                          s.jsx(b.div, {
                            initial: { opacity: 0, scale: 0.8 },
                            animate: { opacity: 1, scale: 1 },
                            exit: { opacity: 0, scale: 0.8 },
                            className:
                              "mb-6 p-4 bg-red-500/20 border border-red-500/50 text-red-400 rounded-2xl backdrop-blur-sm",
                            children:
                              "Neural interface error: Please complete all required fields.",
                          }),
                      }),
                      s.jsxs("form", {
                        onSubmit: w,
                        className: "space-y-6",
                        children: [
                          s.jsxs(b.div, {
                            initial: { opacity: 0, y: 20 },
                            animate: { opacity: 1, y: 0 },
                            transition: { delay: 1 },
                            children: [
                              s.jsxs("label", {
                                className:
                                  "block text-cyan-300 font-medium mb-3 flex items-center gap-2",
                                children: [
                                  s.jsx(yl, { className: "w-4 h-4" }),
                                  "Neural Identity Code *",
                                ],
                              }),
                              s.jsx("input", {
                                type: "text",
                                name: "name",
                                value: t.name,
                                onChange: y,
                                onFocus: () => f("name"),
                                onBlur: () => f(""),
                                required: !0,
                                className: `w-full bg-black/40 border ${h === "name" ? "border-cyan-500" : "border-white/20"} rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:bg-black/60 transition-all duration-300 backdrop-blur-sm`,
                                placeholder: "Enter your neural identity...",
                              }),
                            ],
                          }),
                          s.jsxs(b.div, {
                            initial: { opacity: 0, y: 20 },
                            animate: { opacity: 1, y: 0 },
                            transition: { delay: 1.1 },
                            children: [
                              s.jsxs("label", {
                                className:
                                  "block text-cyan-300 font-medium mb-3 flex items-center gap-2",
                                children: [
                                  s.jsx(zs, { className: "w-4 h-4" }),
                                  "Digital Signal Address *",
                                ],
                              }),
                              s.jsx("input", {
                                type: "email",
                                name: "email",
                                value: t.email,
                                onChange: y,
                                onFocus: () => f("email"),
                                onBlur: () => f(""),
                                required: !0,
                                className: `w-full bg-black/40 border ${h === "email" ? "border-cyan-500" : "border-white/20"} rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:bg-black/60 transition-all duration-300 backdrop-blur-sm`,
                                placeholder: "your.signal@neural.net",
                              }),
                            ],
                          }),
                          s.jsxs(b.div, {
                            initial: { opacity: 0, y: 20 },
                            animate: { opacity: 1, y: 0 },
                            transition: { delay: 1.2 },
                            children: [
                              s.jsxs("label", {
                                className:
                                  "block text-cyan-300 font-medium mb-3 flex items-center gap-2",
                                children: [
                                  s.jsx(Fs, { className: "w-4 h-4" }),
                                  "Direct Neural Link *",
                                ],
                              }),
                              s.jsx("input", {
                                type: "tel",
                                name: "phone",
                                value: t.phone,
                                onChange: y,
                                onFocus: () => f("phone"),
                                onBlur: () => f(""),
                                required: !0,
                                className: `w-full bg-black/40 border ${h === "phone" ? "border-cyan-500" : "border-white/20"} rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:bg-black/60 transition-all duration-300 backdrop-blur-sm`,
                                placeholder: "Neural link frequency...",
                              }),
                            ],
                          }),
                          s.jsxs(b.div, {
                            initial: { opacity: 0, y: 20 },
                            animate: { opacity: 1, y: 0 },
                            transition: { delay: 1.3 },
                            children: [
                              s.jsxs("label", {
                                className:
                                  "block text-cyan-300 font-medium mb-3 flex items-center gap-2",
                                children: [
                                  s.jsx(Zt, { className: "w-4 h-4" }),
                                  "Learning Protocol",
                                ],
                              }),
                              s.jsxs("select", {
                                name: "course",
                                value: t.course,
                                onChange: y,
                                onFocus: () => f("course"),
                                onBlur: () => f(""),
                                className: `w-full bg-black/40 border ${h === "course" ? "border-cyan-500" : "border-white/20"} rounded-2xl px-6 py-4 text-white focus:outline-none focus:border-cyan-400 focus:bg-black/60 transition-all duration-300 backdrop-blur-sm`,
                                children: [
                                  s.jsx("option", {
                                    value: "",
                                    className: "bg-black",
                                    children: "Select neural enhancement",
                                  }),
                                  s.jsx("option", {
                                    value: "AVGC - Animation & VFX",
                                    className: "bg-black",
                                    children: "AVGC - Quantum Animation Protocol",
                                  }),
                                  s.jsx("option", {
                                    value: "UI/UX Design",
                                    className: "bg-black",
                                    children: "UI/UX - Interface Neural Design",
                                  }),
                                  s.jsx("option", {
                                    value: "Game Development",
                                    className: "bg-black",
                                    children: "Game Dev - Reality Engineering",
                                  }),
                                  s.jsx("option", {
                                    value: "Online Courses",
                                    className: "bg-black",
                                    children: "Online - Remote Neural Training",
                                  }),
                                  s.jsx("option", {
                                    value: "Workshops",
                                    className: "bg-black",
                                    children: "Workshops - Intensive Neural Boost",
                                  }),
                                ],
                              }),
                            ],
                          }),
                          s.jsxs(b.div, {
                            initial: { opacity: 0, y: 20 },
                            animate: { opacity: 1, y: 0 },
                            transition: { delay: 1.4 },
                            children: [
                              s.jsxs("label", {
                                className:
                                  "block text-cyan-300 font-medium mb-3 flex items-center gap-2",
                                children: [
                                  s.jsx(sr, { className: "w-4 h-4" }),
                                  "Neural Transmission",
                                ],
                              }),
                              s.jsx("textarea", {
                                name: "message",
                                value: t.message,
                                onChange: y,
                                onFocus: () => f("message"),
                                onBlur: () => f(""),
                                rows: 4,
                                className: `w-full bg-black/40 border ${h === "message" ? "border-cyan-500" : "border-white/20"} rounded-2xl px-6 py-4 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-400 focus:bg-black/60 transition-all duration-300 resize-vertical backdrop-blur-sm`,
                                placeholder: "Transmit your creative vision and goals...",
                              }),
                            ],
                          }),
                          s.jsx(b.button, {
                            type: "submit",
                            disabled: r,
                            className:
                              "w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl font-bold text-white disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group",
                            whileHover: { scale: 1.02, y: -2 },
                            whileTap: { scale: 0.98 },
                            initial: { opacity: 0, y: 20 },
                            animate: { opacity: 1, y: 0 },
                            transition: { delay: 1.5 },
                            children: r
                              ? s.jsxs("div", {
                                  className: "flex items-center justify-center gap-3",
                                  children: [
                                    s.jsx(b.div, {
                                      animate: { rotate: 360 },
                                      transition: { duration: 1, repeat: 1 / 0, ease: "linear" },
                                      className:
                                        "w-5 h-5 border-2 border-white/30 border-t-white rounded-full",
                                    }),
                                    "Establishing Neural Link...",
                                  ],
                                })
                              : s.jsxs("div", {
                                  className: "flex items-center justify-center gap-3",
                                  children: [
                                    s.jsx(P0, { className: "w-5 h-5" }),
                                    s.jsx("span", {
                                      className: "relative z-10",
                                      children: "Initialize Neural Connection",
                                    }),
                                    s.jsx(b.div, {
                                      className:
                                        "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent",
                                      animate: { x: ["-100%", "100%"] },
                                      transition: { duration: 2, repeat: 1 / 0, ease: "linear" },
                                    }),
                                  ],
                                }),
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
          s.jsx("div", {
            className: "absolute top-20 left-10",
            children: s.jsx(b.div, {
              animate: { rotate: 360, scale: [1, 1.2, 1] },
              transition: { duration: 8, repeat: 1 / 0, ease: "linear" },
              className:
                "w-16 h-16 border-2 border-cyan-500/30 rounded-2xl flex items-center justify-center",
              children: s.jsx(b.div, {
                animate: { rotate: -360 },
                transition: { duration: 4, repeat: 1 / 0, ease: "linear" },
                className: "w-8 h-8 bg-cyan-400/20 rounded-full",
              }),
            }),
          }),
          s.jsx("div", {
            className: "absolute bottom-32 right-16",
            children: s.jsx(b.div, {
              animate: { y: [0, -20, 0], rotate: [0, 180, 360] },
              transition: { duration: 6, repeat: 1 / 0 },
              className:
                "w-12 h-12 border border-purple-500/40 rounded-full flex items-center justify-center",
              children: s.jsx(Nn, { className: "w-6 h-6 text-purple-400" }),
            }),
          }),
          s.jsx("div", {
            className: "absolute top-1/3 right-8",
            children: s.jsx(b.div, {
              animate: { scale: [1, 1.5, 1], opacity: [0.3, 0.8, 0.3] },
              transition: { duration: 4, repeat: 1 / 0 },
              className: "w-6 h-6 bg-gradient-to-br from-cyan-400 to-purple-400 rounded-full",
            }),
          }),
        ],
      }),
    ],
  });
}
function Cj(e) {
  if (typeof document > "u") return;
  let t = document.head || document.getElementsByTagName("head")[0],
    n = document.createElement("style");
  ((n.type = "text/css"),
    t.appendChild(n),
    n.styleSheet ? (n.styleSheet.cssText = e) : n.appendChild(document.createTextNode(e)));
}
Array(12).fill(0);
let wl = 1;
class Tj {
  constructor() {
    ((this.subscribe = (t) => (
      this.subscribers.push(t),
      () => {
        const n = this.subscribers.indexOf(t);
        this.subscribers.splice(n, 1);
      }
    )),
      (this.publish = (t) => {
        this.subscribers.forEach((n) => n(t));
      }),
      (this.addToast = (t) => {
        (this.publish(t), (this.toasts = [...this.toasts, t]));
      }),
      (this.create = (t) => {
        var n;
        const { message: r, ...i } = t,
          a =
            typeof t?.id == "number" || ((n = t.id) == null ? void 0 : n.length) > 0 ? t.id : wl++,
          o = this.toasts.find((c) => c.id === a),
          l = t.dismissible === void 0 ? !0 : t.dismissible;
        return (
          this.dismissedToasts.has(a) && this.dismissedToasts.delete(a),
          o
            ? (this.toasts = this.toasts.map((c) =>
                c.id === a
                  ? (this.publish({ ...c, ...t, id: a, title: r }),
                    { ...c, ...t, id: a, dismissible: l, title: r })
                  : c,
              ))
            : this.addToast({ title: r, ...i, dismissible: l, id: a }),
          a
        );
      }),
      (this.dismiss = (t) => (
        t
          ? (this.dismissedToasts.add(t),
            requestAnimationFrame(() => this.subscribers.forEach((n) => n({ id: t, dismiss: !0 }))))
          : this.toasts.forEach((n) => {
              this.subscribers.forEach((r) => r({ id: n.id, dismiss: !0 }));
            }),
        t
      )),
      (this.message = (t, n) => this.create({ ...n, message: t })),
      (this.error = (t, n) => this.create({ ...n, message: t, type: "error" })),
      (this.success = (t, n) => this.create({ ...n, type: "success", message: t })),
      (this.info = (t, n) => this.create({ ...n, type: "info", message: t })),
      (this.warning = (t, n) => this.create({ ...n, type: "warning", message: t })),
      (this.loading = (t, n) => this.create({ ...n, type: "loading", message: t })),
      (this.promise = (t, n) => {
        if (!n) return;
        let r;
        n.loading !== void 0 &&
          (r = this.create({
            ...n,
            promise: t,
            type: "loading",
            message: n.loading,
            description: typeof n.description != "function" ? n.description : void 0,
          }));
        const i = Promise.resolve(t instanceof Function ? t() : t);
        let a = r !== void 0,
          o;
        const l = i
            .then(async (u) => {
              if (((o = ["resolve", u]), on.isValidElement(u)))
                ((a = !1), this.create({ id: r, type: "default", message: u }));
              else if (Pj(u) && !u.ok) {
                a = !1;
                const h =
                    typeof n.error == "function"
                      ? await n.error(`HTTP error! status: ${u.status}`)
                      : n.error,
                  f =
                    typeof n.description == "function"
                      ? await n.description(`HTTP error! status: ${u.status}`)
                      : n.description,
                  y = typeof h == "object" && !on.isValidElement(h) ? h : { message: h };
                this.create({ id: r, type: "error", description: f, ...y });
              } else if (u instanceof Error) {
                a = !1;
                const h = typeof n.error == "function" ? await n.error(u) : n.error,
                  f = typeof n.description == "function" ? await n.description(u) : n.description,
                  y = typeof h == "object" && !on.isValidElement(h) ? h : { message: h };
                this.create({ id: r, type: "error", description: f, ...y });
              } else if (n.success !== void 0) {
                a = !1;
                const h = typeof n.success == "function" ? await n.success(u) : n.success,
                  f = typeof n.description == "function" ? await n.description(u) : n.description,
                  y = typeof h == "object" && !on.isValidElement(h) ? h : { message: h };
                this.create({ id: r, type: "success", description: f, ...y });
              }
            })
            .catch(async (u) => {
              if (((o = ["reject", u]), n.error !== void 0)) {
                a = !1;
                const d = typeof n.error == "function" ? await n.error(u) : n.error,
                  h = typeof n.description == "function" ? await n.description(u) : n.description,
                  x = typeof d == "object" && !on.isValidElement(d) ? d : { message: d };
                this.create({ id: r, type: "error", description: h, ...x });
              }
            })
            .finally(() => {
              (a && (this.dismiss(r), (r = void 0)), n.finally == null || n.finally.call(n));
            }),
          c = () =>
            new Promise((u, d) => l.then(() => (o[0] === "reject" ? d(o[1]) : u(o[1]))).catch(d));
        return typeof r != "string" && typeof r != "number"
          ? { unwrap: c }
          : Object.assign(r, { unwrap: c });
      }),
      (this.custom = (t, n) => {
        const r = n?.id || wl++;
        return (this.create({ jsx: t(r), id: r, ...n }), r);
      }),
      (this.getActiveToasts = () => this.toasts.filter((t) => !this.dismissedToasts.has(t.id))),
      (this.subscribers = []),
      (this.toasts = []),
      (this.dismissedToasts = new Set()));
  }
}
const Fe = new Tj(),
  Mj = (e, t) => {
    const n = t?.id || wl++;
    return (Fe.addToast({ title: e, ...t, id: n }), n);
  },
  Pj = (e) =>
    e &&
    typeof e == "object" &&
    "ok" in e &&
    typeof e.ok == "boolean" &&
    "status" in e &&
    typeof e.status == "number",
  Ej = Mj,
  Dj = () => Fe.toasts,
  Aj = () => Fe.getActiveToasts(),
  Ja = Object.assign(
    Ej,
    {
      success: Fe.success,
      info: Fe.info,
      warning: Fe.warning,
      error: Fe.error,
      custom: Fe.custom,
      message: Fe.message,
      promise: Fe.promise,
      dismiss: Fe.dismiss,
      loading: Fe.loading,
    },
    { getHistory: Dj, getToasts: Aj },
  );
Cj(
  "[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}",
);
function Ij() {
  const [e, t] = N.useState(""),
    [n, r] = N.useState(!1),
    i = async (l) => {
      if ((l.preventDefault(), !e.trim())) {
        Ja.error("Please enter your email address");
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) {
        Ja.error("Please enter a valid email address");
        return;
      }
      (r(!0),
        setTimeout(() => {
          (Ja.success("Successfully subscribed to our newsletter!"), t(""), r(!1));
        }, 1e3));
    },
    a = [
      {
        title: "Quick Links",
        links: [
          { name: "Courses", href: "#courses" },
          { name: "Services", href: "#features" },
          { name: "Success Stories", href: "#testimonials" },
          { name: "Contact", href: "#contact" },
        ],
      },
      {
        title: "Courses",
        links: [
          { name: "AVGC Programs", href: "#" },
          { name: "UI/UX Design", href: "#" },
          { name: "Online Courses", href: "#" },
          { name: "Workshops", href: "#" },
        ],
      },
      {
        title: "Support",
        links: [
          { name: "Help Center", href: "#" },
          { name: "Student Portal", href: "#" },
          { name: "Career Guidance", href: "#" },
          { name: "Terms & Privacy", href: "#" },
        ],
      },
    ],
    o = (l) => {
      if (l.startsWith("#")) {
        const c = document.querySelector(l);
        c && c.scrollIntoView({ behavior: "smooth" });
      }
    };
  return s.jsx("footer", {
    className: "py-16 bg-black/50 border-t border-white/10",
    children: s.jsxs("div", {
      className: "max-w-6xl mx-auto px-5",
      children: [
        s.jsxs("div", {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12",
          children: [
            s.jsxs("div", {
              className: "lg:col-span-1",
              children: [
                s.jsxs("div", {
                  className: "flex items-center gap-3 mb-6",
                  children: [
                    s.jsx("span", { className: "text-3xl", children: "🔥" }),
                    s.jsx("span", {
                      className:
                        "text-2xl font-bold bg-gradient-to-r from-orange-500 to-pink-500 bg-clip-text text-transparent",
                      children: "DesignPhoenix",
                    }),
                  ],
                }),
                s.jsx("p", {
                  className: "text-gray-400 mb-6 leading-relaxed",
                  children:
                    "Transforming creative careers through industry-aligned education and real-world projects.",
                }),
                s.jsxs("div", {
                  className: "space-y-3",
                  children: [
                    s.jsxs("div", {
                      className: "flex items-center gap-3 text-sm",
                      children: [
                        s.jsx("span", { className: "text-green-400", children: "✓" }),
                        s.jsx("span", {
                          className: "text-gray-300",
                          children: "ISO 9001:2015 Certified",
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      className: "flex items-center gap-3 text-sm",
                      children: [
                        s.jsx("span", { className: "text-green-400", children: "✓" }),
                        s.jsx("span", {
                          className: "text-gray-300",
                          children: "NSDC Approved Courses",
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      className: "flex items-center gap-3 text-sm",
                      children: [
                        s.jsx("span", { className: "text-green-400", children: "✓" }),
                        s.jsx("span", {
                          className: "text-gray-300",
                          children: "Industry Recognition Award 2024",
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            a.map((l, c) =>
              s.jsxs(
                "div",
                {
                  children: [
                    s.jsx("h4", {
                      className: "text-orange-400 font-semibold mb-4",
                      children: l.title,
                    }),
                    s.jsx("ul", {
                      className: "space-y-3",
                      children: l.links.map((u, d) =>
                        s.jsx(
                          "li",
                          {
                            children: s.jsx("button", {
                              onClick: () => o(u.href),
                              className:
                                "text-gray-400 hover:text-orange-400 transition-colors duration-300 text-left",
                              children: u.name,
                            }),
                          },
                          d,
                        ),
                      ),
                    }),
                  ],
                },
                c,
              ),
            ),
          ],
        }),
        s.jsx("div", {
          className:
            "bg-gradient-to-r from-orange-500/10 to-pink-500/10 border border-orange-500/20 rounded-2xl p-8 mb-12",
          children: s.jsxs("div", {
            className: "text-center",
            children: [
              s.jsx("h3", { className: "text-2xl font-bold mb-4", children: "Stay Updated" }),
              s.jsx("p", {
                className: "text-gray-300 mb-6 max-w-2xl mx-auto",
                children:
                  "Subscribe to our newsletter for the latest course updates, industry insights, and success stories.",
              }),
              s.jsxs("form", {
                onSubmit: i,
                className: "flex flex-col sm:flex-row gap-4 max-w-md mx-auto",
                children: [
                  s.jsx("input", {
                    type: "email",
                    value: e,
                    onChange: (l) => t(l.target.value),
                    placeholder: "Enter your email",
                    className:
                      "flex-1 bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 transition-all duration-300",
                    disabled: n,
                  }),
                  s.jsx("button", {
                    type: "submit",
                    disabled: n,
                    className:
                      "px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 hover:-translate-y-1 font-semibold whitespace-nowrap disabled:opacity-50 disabled:cursor-not-allowed",
                    children: n ? "Subscribing..." : "Subscribe",
                  }),
                ],
              }),
            ],
          }),
        }),
        s.jsxs("div", {
          className: "flex flex-col md:flex-row justify-between items-center gap-6 mb-8",
          children: [
            s.jsxs("div", {
              className: "flex flex-col sm:flex-row gap-6 text-gray-400",
              children: [
                s.jsxs("div", {
                  className: "flex items-center gap-3",
                  children: [
                    s.jsx(Fs, { className: "w-6 h-6 text-orange-500" }),
                    s.jsx("span", { className: "text-base", children: "+91 9344945250" }),
                  ],
                }),
                s.jsxs("div", {
                  className: "flex items-center gap-3",
                  children: [
                    s.jsx(zs, { className: "w-6 h-6 text-orange-500" }),
                    s.jsx("span", {
                      className: "text-base",
                      children: "designphoenixavgc@gmail.com",
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className: "flex items-center gap-3",
                  children: [
                    s.jsx(Zc, { className: "w-6 h-6 text-orange-500" }),
                    s.jsx("span", { className: "text-base", children: "Hosur, Tamil Nadu" }),
                  ],
                }),
              ],
            }),
            s.jsx("div", {
              className: "flex gap-4",
              children: [
                { Icon: T0, name: "Instagram", color: "hover:text-pink-400" },
                { Icon: Yc, name: "LinkedIn", color: "hover:text-blue-400" },
                { Icon: E0, name: "YouTube", color: "hover:text-red-400" },
                { Icon: Xc, name: "Facebook", color: "hover:text-blue-500" },
                { Icon: sr, name: "WhatsApp", color: "hover:text-green-400" },
              ].map(({ Icon: l, name: c, color: u }, d) =>
                s.jsx(
                  "a",
                  {
                    href: "#",
                    className: `w-12 h-12 bg-white/10 hover:bg-gray-800 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 hover:-translate-y-1 ${u}`,
                    title: c,
                    children: s.jsx(l, { className: "w-6 h-6" }),
                  },
                  d,
                ),
              ),
            }),
          ],
        }),
        s.jsxs("div", {
          className: "pt-8 border-t border-white/10",
          children: [
            s.jsxs("div", {
              className:
                "flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500",
              children: [
                s.jsxs("div", {
                  className: "text-center md:text-left",
                  children: [
                    s.jsx("p", { children: "© 2024 DesignPhoenix. All rights reserved." }),
                    s.jsx("p", { className: "mt-1", children: "Designed with ❤️ in Hosur" }),
                  ],
                }),
                s.jsxs("div", {
                  className: "flex gap-6",
                  children: [
                    s.jsx("button", {
                      className: "hover:text-orange-400 transition-colors",
                      children: "Privacy Policy",
                    }),
                    s.jsx("button", {
                      className: "hover:text-orange-400 transition-colors",
                      children: "Terms of Service",
                    }),
                    s.jsx("button", {
                      className: "hover:text-orange-400 transition-colors",
                      children: "Cookie Policy",
                    }),
                  ],
                }),
              ],
            }),
            s.jsx("div", {
              className: "mt-6 pt-6 border-t border-white/5 text-center text-xs text-gray-600",
              children: s.jsxs("p", {
                children: [
                  "DesignPhoenix is a registered trademark. All course materials and content are proprietary.",
                  s.jsx("br", {}),
                  "Affiliation: Tamil Nadu Skill Development Corporation | NSDC Partner",
                ],
              }),
            }),
          ],
        }),
      ],
    }),
  });
}
function Rj({ onClose: e, onLogin: t, onSwitchToSignup: n }) {
  const [r, i] = N.useState({ email: "", password: "" }),
    [a, o] = N.useState(""),
    [l, c] = N.useState(!1),
    [u, d] = N.useState(!1),
    [h, f] = N.useState(""),
    [x, y] = N.useState(!1),
    w = (v) => {
      (i({ ...r, [v.target.name]: v.target.value }), o(""));
    },
    k = async (v) => {
      (v.preventDefault(),
        c(!0),
        o(""),
        await new Promise((C) => setTimeout(C, 500)),
        t(r.email, r.password) || o("Invalid email or password"),
        c(!1));
    },
    g = async (v) => {
      (c(!0), o(""));
      try {
        await new Promise((M) => setTimeout(M, 1500));
        const j = v === "google" ? "user@gmail.com" : "user@facebook.com";
        t(j, "social-auth") ||
          (console.log("Creating new user:", {
            email: j,
            password: "social-auth",
            name: v === "google" ? "Google User" : "Facebook User",
          }),
          alert(`Welcome! You've successfully signed in with ${v}. Your account has been created.`),
          e());
      } catch {
        o(`Failed to sign in with ${v}. Please try again.`);
      }
      c(!1);
    },
    m = (v) => {
      v.target === v.currentTarget && e();
    },
    p = async () => {
      if (!h) {
        o("Please enter your email address to reset password");
        return;
      }
      (c(!0), o(""));
      try {
        await new Promise((C) => setTimeout(C, 1500));
        const v = `
Password Reset Request

Email: ${h}
Requested: ${new Date().toLocaleString()}

Please reset the password for this account.
      `.trim(),
          j = `mailto:yash.designphoenix@gmail.com?subject=Password Reset Request - ${h}&body=${encodeURIComponent(v)}`;
        ((window.location.href = j),
          y(!0),
          setTimeout(() => {
            (d(!1), y(!1), f(""));
          }, 3e3));
      } catch {
        o("Failed to send password reset request. Please try again.");
      }
      c(!1);
    };
  return s.jsx("div", {
    className:
      "fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4",
    onClick: m,
    children: s.jsxs(b.div, {
      className:
        "bg-slate-900/95 border border-cyan-500/30 rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto relative backdrop-blur-xl",
      initial: { scale: 0.9, opacity: 0, y: 20 },
      animate: { scale: 1, opacity: 1, y: 0 },
      transition: { type: "spring", stiffness: 300, damping: 30 },
      children: [
        s.jsx("button", {
          onClick: e,
          className:
            "absolute top-4 right-4 text-gray-400 hover:text-white text-2xl transition-colors hover:rotate-90 duration-300",
          children: "×",
        }),
        s.jsxs("div", {
          className: "text-center mb-8",
          children: [
            s.jsx("h2", {
              className:
                "text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent",
              children: "Welcome Back",
            }),
            s.jsx("p", { className: "text-gray-400", children: "Sign in to your account" }),
          ],
        }),
        a &&
          s.jsx(b.div, {
            className:
              "mb-6 p-4 bg-red-500/10 border border-red-500 text-red-400 rounded-lg text-center",
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            children: a,
          }),
        s.jsxs("div", {
          className: "mb-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg",
          children: [
            s.jsx("div", {
              className: "text-sm text-blue-400 font-semibold mb-2",
              children: "Demo Credentials:",
            }),
            s.jsx("div", {
              className: "text-xs text-gray-300",
              children: s.jsx("div", { children: "Admin: admin@designphoenix.com / admin123" }),
            }),
          ],
        }),
        s.jsxs("div", {
          className: "space-y-3 mb-6",
          children: [
            s.jsxs(b.button, {
              onClick: () => g("google"),
              disabled: l,
              className:
                "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed",
              whileHover: { scale: 1.02 },
              whileTap: { scale: 0.98 },
              children: [
                s.jsx("span", { className: "text-xl", children: "🔍" }),
                s.jsx("span", { children: "Continue with Google" }),
              ],
            }),
            s.jsxs(b.button, {
              onClick: () => g("facebook"),
              disabled: l,
              className:
                "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed",
              whileHover: { scale: 1.02 },
              whileTap: { scale: 0.98 },
              children: [
                s.jsx("span", { className: "text-xl", children: "📘" }),
                s.jsx("span", { children: "Continue with Facebook" }),
              ],
            }),
          ],
        }),
        s.jsxs("div", {
          className: "my-6 flex items-center",
          children: [
            s.jsx("div", { className: "flex-1 border-t border-white/10" }),
            s.jsx("div", {
              className: "px-4 text-gray-400 text-sm",
              children: "or sign in with email",
            }),
            s.jsx("div", { className: "flex-1 border-t border-white/10" }),
          ],
        }),
        s.jsxs("form", {
          onSubmit: k,
          className: "space-y-6",
          children: [
            s.jsxs("div", {
              children: [
                s.jsx("label", {
                  className: "block text-white/80 font-medium mb-2",
                  children: "Email",
                }),
                s.jsx("input", {
                  type: "email",
                  name: "email",
                  value: r.email,
                  onChange: w,
                  required: !0,
                  className:
                    "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all duration-300",
                  placeholder: "Enter your email",
                }),
              ],
            }),
            s.jsxs("div", {
              children: [
                s.jsx("label", {
                  className: "block text-white/80 font-medium mb-2",
                  children: "Password",
                }),
                s.jsx("input", {
                  type: "password",
                  name: "password",
                  value: r.password,
                  onChange: w,
                  required: !0,
                  className:
                    "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all duration-300",
                  placeholder: "Enter your password",
                }),
              ],
            }),
            s.jsxs("div", {
              className: "flex items-center justify-between",
              children: [
                s.jsxs("label", {
                  className: "flex items-center",
                  children: [
                    s.jsx("input", { type: "checkbox", className: "sr-only" }),
                    s.jsx("div", {
                      className: "w-4 h-4 bg-white/10 border border-white/20 rounded mr-2",
                    }),
                    s.jsx("span", { className: "text-sm text-gray-400", children: "Remember me" }),
                  ],
                }),
                s.jsx("button", {
                  type: "button",
                  className: "text-sm text-cyan-500 hover:text-cyan-400 transition-colors",
                  onClick: () => d(!0),
                  children: "Forgot password?",
                }),
              ],
            }),
            s.jsx(b.button, {
              type: "submit",
              disabled: l,
              className:
                "w-full px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-1 font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden group",
              whileHover: { scale: 1.02 },
              whileTap: { scale: 0.98 },
              children: l
                ? s.jsxs("div", {
                    className: "flex items-center justify-center gap-2",
                    children: [
                      s.jsx("div", {
                        className:
                          "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin",
                      }),
                      "Signing in...",
                    ],
                  })
                : s.jsxs(s.Fragment, {
                    children: [
                      s.jsx("span", { className: "relative z-10", children: "Sign In" }),
                      s.jsx("div", {
                        className:
                          "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500",
                      }),
                    ],
                  }),
            }),
          ],
        }),
        u &&
          s.jsxs("div", {
            className: "mt-6 p-6 bg-white/5 border border-white/10 rounded-xl",
            children: [
              s.jsxs("div", {
                className: "mb-4",
                children: [
                  s.jsx("h3", {
                    className: "text-xl font-bold text-cyan-400",
                    children: "Reset Password",
                  }),
                  s.jsx("p", {
                    className: "text-sm text-gray-400 mt-1",
                    children: "Enter your email to reset your password",
                  }),
                ],
              }),
              x &&
                s.jsx(b.div, {
                  className:
                    "mb-4 p-3 bg-green-500/10 border border-green-500 text-green-400 rounded-lg text-sm",
                  initial: { opacity: 0, y: -10 },
                  animate: { opacity: 1, y: 0 },
                  children: "Password reset request sent successfully!",
                }),
              s.jsxs("div", {
                className: "space-y-4",
                children: [
                  s.jsxs("div", {
                    children: [
                      s.jsx("label", {
                        className: "block text-white/80 font-medium mb-2 text-sm",
                        children: "Email Address",
                      }),
                      s.jsx("input", {
                        type: "email",
                        value: h,
                        onChange: (v) => f(v.target.value),
                        className:
                          "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 focus:bg-white/10 transition-all duration-300",
                        placeholder: "Enter your email",
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className: "flex gap-3",
                    children: [
                      s.jsx(b.button, {
                        type: "button",
                        onClick: p,
                        disabled: l,
                        className:
                          "flex-1 px-4 py-3 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 font-semibold disabled:opacity-50 disabled:cursor-not-allowed relative overflow-hidden group",
                        whileHover: { scale: 1.02 },
                        whileTap: { scale: 0.98 },
                        children: l
                          ? s.jsxs("div", {
                              className: "flex items-center justify-center gap-2",
                              children: [
                                s.jsx("div", {
                                  className:
                                    "w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin",
                                }),
                                "Sending...",
                              ],
                            })
                          : "Send Reset Link",
                      }),
                      s.jsx("button", {
                        type: "button",
                        onClick: () => {
                          (d(!1), f(""), y(!1));
                        },
                        className:
                          "px-4 py-3 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-all duration-300",
                        children: "Cancel",
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        s.jsx("div", {
          className: "mt-8 text-center",
          children: s.jsxs("p", {
            className: "text-gray-400",
            children: [
              "Don't have an account?",
              " ",
              s.jsx("button", {
                onClick: n,
                className: "text-cyan-500 hover:text-cyan-400 transition-colors font-semibold",
                children: "Sign up",
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
function Vj({ onClose: e, onSignup: t, onSwitchToLogin: n }) {
  const [r, i] = N.useState({ name: "", email: "", phone: "", password: "", confirmPassword: "" }),
    [a, o] = N.useState({}),
    [l, c] = N.useState(!1),
    u = (y) => {
      (i({ ...r, [y.target.name]: y.target.value }),
        a[y.target.name] && o({ ...a, [y.target.name]: "" }));
    },
    d = () => {
      const y = {};
      return (
        r.name.trim() || (y.name = "Name is required"),
        r.email.trim()
          ? /\S+@\S+\.\S+/.test(r.email) || (y.email = "Email is invalid")
          : (y.email = "Email is required"),
        r.phone.trim()
          ? /^\d{10}$/.test(r.phone.replace(/\D/g, "")) || (y.phone = "Phone must be 10 digits")
          : (y.phone = "Phone is required"),
        r.password
          ? r.password.length < 6 && (y.password = "Password must be at least 6 characters")
          : (y.password = "Password is required"),
        r.password !== r.confirmPassword && (y.confirmPassword = "Passwords do not match"),
        y
      );
    },
    h = async (y) => {
      y.preventDefault();
      const w = d();
      if (Object.keys(w).length > 0) {
        o(w);
        return;
      }
      (c(!0),
        o({}),
        await new Promise((k) => setTimeout(k, 1e3)),
        t({ name: r.name, email: r.email, phone: r.phone, password: r.password }),
        c(!1));
    },
    f = async (y) => {
      (c(!0), o({}));
      try {
        (await new Promise((k) => setTimeout(k, 1500)),
          t({
            name: y === "google" ? "Google User" : "Facebook User",
            email: y === "google" ? "user@gmail.com" : "user@facebook.com",
            phone: "1234567890",
            password: "social-auth",
          }),
          alert(`Welcome! You've successfully signed up with ${y}.`));
      } catch {
        o({ general: `Failed to sign up with ${y}. Please try again.` });
      }
      c(!1);
    },
    x = (y) => {
      y.target === y.currentTarget && e();
    };
  return s.jsx("div", {
    className:
      "fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4",
    onClick: x,
    children: s.jsxs(b.div, {
      className:
        "bg-slate-900/95 border border-cyan-500/30 rounded-2xl p-8 max-w-md w-full max-h-[90vh] overflow-y-auto relative backdrop-blur-xl",
      initial: { scale: 0.9, opacity: 0, y: 20 },
      animate: { scale: 1, opacity: 1, y: 0 },
      transition: { type: "spring", stiffness: 300, damping: 30 },
      children: [
        s.jsx("button", {
          onClick: e,
          className:
            "absolute top-4 right-4 text-gray-400 hover:text-white text-2xl transition-colors hover:rotate-90 duration-300",
          children: "×",
        }),
        s.jsxs("div", {
          className: "text-center mb-8",
          children: [
            s.jsx("h2", {
              className:
                "text-3xl font-bold mb-2 bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent",
              children: "Join DesignPhoenix",
            }),
            s.jsx("p", {
              className: "text-gray-400",
              children: "Start your creative journey today",
            }),
          ],
        }),
        a.general &&
          s.jsx(b.div, {
            className:
              "mb-6 p-4 bg-red-500/10 border border-red-500 text-red-400 rounded-lg text-center",
            initial: { opacity: 0, y: -10 },
            animate: { opacity: 1, y: 0 },
            children: a.general,
          }),
        s.jsxs("div", {
          className: "space-y-3 mb-6",
          children: [
            s.jsxs(b.button, {
              onClick: () => f("google"),
              disabled: l,
              className:
                "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed",
              whileHover: { scale: 1.02 },
              whileTap: { scale: 0.98 },
              children: [
                s.jsx("span", { className: "text-xl", children: "🔍" }),
                s.jsx("span", { children: "Sign up with Google" }),
              ],
            }),
            s.jsxs(b.button, {
              onClick: () => f("facebook"),
              disabled: l,
              className:
                "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed",
              whileHover: { scale: 1.02 },
              whileTap: { scale: 0.98 },
              children: [
                s.jsx("span", { className: "text-xl", children: "📘" }),
                s.jsx("span", { children: "Sign up with Facebook" }),
              ],
            }),
          ],
        }),
        s.jsxs("div", {
          className: "my-6 flex items-center",
          children: [
            s.jsx("div", { className: "flex-1 border-t border-white/10" }),
            s.jsx("div", {
              className: "px-4 text-gray-400 text-sm",
              children: "or sign up with email",
            }),
            s.jsx("div", { className: "flex-1 border-t border-white/10" }),
          ],
        }),
        s.jsxs("form", {
          onSubmit: h,
          className: "space-y-6",
          children: [
            s.jsxs("div", {
              children: [
                s.jsx("label", {
                  className: "block text-white/80 font-medium mb-2",
                  children: "Full Name *",
                }),
                s.jsx("input", {
                  type: "text",
                  name: "name",
                  value: r.name,
                  onChange: u,
                  className: `w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:bg-white/10 transition-all duration-300 ${a.name ? "border-red-500 focus:border-red-500" : "border-white/10 focus:border-orange-500"}`,
                  placeholder: "Enter your full name",
                }),
                a.name && s.jsx("p", { className: "mt-1 text-sm text-red-400", children: a.name }),
              ],
            }),
            s.jsxs("div", {
              children: [
                s.jsx("label", {
                  className: "block text-white/80 font-medium mb-2",
                  children: "Email *",
                }),
                s.jsx("input", {
                  type: "email",
                  name: "email",
                  value: r.email,
                  onChange: u,
                  className: `w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:bg-white/10 transition-all duration-300 ${a.email ? "border-red-500 focus:border-red-500" : "border-white/10 focus:border-orange-500"}`,
                  placeholder: "Enter your email",
                }),
                a.email &&
                  s.jsx("p", { className: "mt-1 text-sm text-red-400", children: a.email }),
              ],
            }),
            s.jsxs("div", {
              children: [
                s.jsx("label", {
                  className: "block text-white/80 font-medium mb-2",
                  children: "Phone *",
                }),
                s.jsx("input", {
                  type: "tel",
                  name: "phone",
                  value: r.phone,
                  onChange: u,
                  className: `w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:bg-white/10 transition-all duration-300 ${a.phone ? "border-red-500 focus:border-red-500" : "border-white/10 focus:border-orange-500"}`,
                  placeholder: "Enter your phone number",
                }),
                a.phone &&
                  s.jsx("p", { className: "mt-1 text-sm text-red-400", children: a.phone }),
              ],
            }),
            s.jsxs("div", {
              children: [
                s.jsx("label", {
                  className: "block text-white/80 font-medium mb-2",
                  children: "Password *",
                }),
                s.jsx("input", {
                  type: "password",
                  name: "password",
                  value: r.password,
                  onChange: u,
                  className: `w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:bg-white/10 transition-all duration-300 ${a.password ? "border-red-500 focus:border-red-500" : "border-white/10 focus:border-orange-500"}`,
                  placeholder: "Create a password",
                }),
                a.password &&
                  s.jsx("p", { className: "mt-1 text-sm text-red-400", children: a.password }),
              ],
            }),
            s.jsxs("div", {
              children: [
                s.jsx("label", {
                  className: "block text-white/80 font-medium mb-2",
                  children: "Confirm Password *",
                }),
                s.jsx("input", {
                  type: "password",
                  name: "confirmPassword",
                  value: r.confirmPassword,
                  onChange: u,
                  className: `w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:bg-white/10 transition-all duration-300 ${a.confirmPassword ? "border-red-500 focus:border-red-500" : "border-white/10 focus:border-orange-500"}`,
                  placeholder: "Confirm your password",
                }),
                a.confirmPassword &&
                  s.jsx("p", {
                    className: "mt-1 text-sm text-red-400",
                    children: a.confirmPassword,
                  }),
              ],
            }),
            s.jsxs("div", {
              className: "flex items-start gap-3",
              children: [
                s.jsx("input", {
                  type: "checkbox",
                  id: "terms",
                  required: !0,
                  className:
                    "mt-1 w-4 h-4 bg-white/10 border border-white/20 rounded focus:outline-none focus:ring-2 focus:ring-orange-500",
                }),
                s.jsxs("label", {
                  htmlFor: "terms",
                  className: "text-sm text-gray-400",
                  children: [
                    "I agree to the",
                    " ",
                    s.jsx("button", {
                      type: "button",
                      className: "text-orange-500 hover:text-orange-400",
                      children: "Terms of Service",
                    }),
                    " ",
                    "and",
                    " ",
                    s.jsx("button", {
                      type: "button",
                      className: "text-orange-500 hover:text-orange-400",
                      children: "Privacy Policy",
                    }),
                  ],
                }),
              ],
            }),
            s.jsx("button", {
              type: "submit",
              disabled: l,
              className:
                "w-full px-8 py-4 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 hover:-translate-y-1 font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden group",
              children: l
                ? s.jsxs("div", {
                    className: "flex items-center justify-center gap-2",
                    children: [
                      s.jsx("div", {
                        className:
                          "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin",
                      }),
                      "Creating Account...",
                    ],
                  })
                : s.jsxs(s.Fragment, {
                    children: [
                      s.jsx("span", { className: "relative z-10", children: "Create Account" }),
                      s.jsx("div", {
                        className:
                          "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500",
                      }),
                    ],
                  }),
            }),
          ],
        }),
        s.jsxs("div", {
          className: "space-y-3 mt-6",
          children: [
            s.jsxs(b.button, {
              onClick: () => f("google"),
              disabled: l,
              className:
                "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed",
              whileHover: { scale: 1.02 },
              whileTap: { scale: 0.98 },
              children: [
                s.jsx("span", { className: "text-xl", children: "🔍" }),
                s.jsx("span", { children: "Sign up with Google" }),
              ],
            }),
            s.jsxs(b.button, {
              onClick: () => f("facebook"),
              disabled: l,
              className:
                "w-full px-4 py-3 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed",
              whileHover: { scale: 1.02 },
              whileTap: { scale: 0.98 },
              children: [
                s.jsx("span", { className: "text-xl", children: "📘" }),
                s.jsx("span", { children: "Sign up with Facebook" }),
              ],
            }),
          ],
        }),
        s.jsx("div", {
          className: "mt-8 text-center",
          children: s.jsxs("p", {
            className: "text-gray-400",
            children: [
              "Already have an account?",
              " ",
              s.jsx("button", {
                onClick: n,
                className: "text-orange-500 hover:text-orange-400 transition-colors font-semibold",
                children: "Sign in",
              }),
            ],
          }),
        }),
      ],
    }),
  });
}
function Lj({ onClose: e, onEnroll: t }) {
  const [n, r] = N.useState(1),
    [i, a] = N.useState({
      name: "",
      email: "",
      phone: "",
      course: "",
      education: "",
      experience: "",
      goals: "",
      preferredMode: "",
      startDate: "",
    }),
    [o, l] = N.useState({}),
    [c, u] = N.useState(!1),
    d = [
      "3D Animation & VFX Pro",
      "Game Development Masterclass",
      "UI/UX Design Professional",
      "Digital Comics & Illustration",
      "Product Design Bootcamp",
      "Mobile App Design",
      "Motion Graphics Online",
      "Digital Design Foundations",
    ],
    h = [
      {
        value: "online",
        label: "Online Classes",
        description: "Learn from anywhere with live sessions",
      },
      {
        value: "offline",
        label: "In-Person Classes",
        description: "Traditional classroom experience",
      },
      { value: "hybrid", label: "Hybrid Mode", description: "Combination of online and offline" },
    ],
    f = (m) => {
      (a({ ...i, [m.target.name]: m.target.value }),
        o[m.target.name] && l({ ...o, [m.target.name]: "" }));
    },
    x = (m) => {
      const p = {};
      return (
        m === 1 &&
          (i.name.trim() || (p.name = "Name is required"),
          i.email.trim()
            ? /\S+@\S+\.\S+/.test(i.email) || (p.email = "Email is invalid")
            : (p.email = "Email is required"),
          i.phone.trim()
            ? /^\d{10}$/.test(i.phone.replace(/\D/g, "")) || (p.phone = "Phone must be 10 digits")
            : (p.phone = "Phone is required")),
        m === 2 &&
          (i.course || (p.course = "Please select a course"),
          i.education.trim() || (p.education = "Educational background is required"),
          i.preferredMode || (p.preferredMode = "Please select a learning mode")),
        p
      );
    },
    y = () => {
      const m = x(n);
      if (Object.keys(m).length > 0) {
        l(m);
        return;
      }
      (l({}), r(n + 1));
    },
    w = () => {
      (r(n - 1), l({}));
    },
    k = async (m) => {
      m.preventDefault();
      const p = x(n);
      if (Object.keys(p).length > 0) {
        l(p);
        return;
      }
      (u(!0),
        await new Promise((v) => setTimeout(v, 1500)),
        t({ ...i, type: "enrollment", submittedAt: new Date().toISOString() }),
        u(!1),
        e());
    },
    g = (m) => {
      m.target === m.currentTarget && e();
    };
  return s.jsx("div", {
    className: "fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4",
    onClick: g,
    children: s.jsxs("div", {
      className:
        "bg-gray-900 border border-white/20 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto relative",
      onClick: (m) => m.stopPropagation(),
      children: [
        s.jsx("button", {
          onClick: e,
          className:
            "absolute top-4 right-4 text-gray-400 hover:text-white text-2xl transition-colors hover:rotate-90 duration-300",
          children: "×",
        }),
        s.jsxs("div", {
          className: "text-center mb-8",
          children: [
            s.jsx("h2", { className: "text-3xl font-bold mb-2", children: "Enroll Now" }),
            s.jsx("p", {
              className: "text-gray-400",
              children: "Start your creative transformation journey",
            }),
            s.jsx("div", {
              className: "flex justify-center mt-6",
              children: s.jsx("div", {
                className: "flex items-center gap-4",
                children: [1, 2, 3].map((m) =>
                  s.jsxs(
                    "div",
                    {
                      className: "flex items-center",
                      children: [
                        s.jsx("div", {
                          className: `w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold transition-all duration-300 ${n >= m ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white" : "bg-white/10 text-gray-400"}`,
                          children: m,
                        }),
                        m < 3 &&
                          s.jsx("div", {
                            className: `w-8 h-0.5 mx-2 transition-all duration-300 ${n > m ? "bg-orange-500" : "bg-white/10"}`,
                          }),
                      ],
                    },
                    m,
                  ),
                ),
              }),
            }),
          ],
        }),
        s.jsxs("form", {
          onSubmit: k,
          children: [
            n === 1 &&
              s.jsxs("div", {
                className: "space-y-6",
                children: [
                  s.jsxs("div", {
                    className: "text-center mb-6",
                    children: [
                      s.jsx("h3", {
                        className: "text-xl font-semibold text-orange-400",
                        children: "Personal Information",
                      }),
                      s.jsx("p", {
                        className: "text-gray-400 text-sm",
                        children: "Tell us about yourself",
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("label", {
                        className: "block text-white/80 font-medium mb-2",
                        children: "Full Name *",
                      }),
                      s.jsx("input", {
                        type: "text",
                        name: "name",
                        value: i.name,
                        onChange: f,
                        className: `w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:bg-white/10 transition-all duration-300 ${o.name ? "border-red-500" : "border-white/10 focus:border-orange-500"}`,
                        placeholder: "Enter your full name",
                      }),
                      o.name &&
                        s.jsx("p", { className: "mt-1 text-sm text-red-400", children: o.name }),
                    ],
                  }),
                  s.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                    children: [
                      s.jsxs("div", {
                        children: [
                          s.jsx("label", {
                            className: "block text-white/80 font-medium mb-2",
                            children: "Email *",
                          }),
                          s.jsx("input", {
                            type: "email",
                            name: "email",
                            value: i.email,
                            onChange: f,
                            className: `w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:bg-white/10 transition-all duration-300 ${o.email ? "border-red-500" : "border-white/10 focus:border-orange-500"}`,
                            placeholder: "your@email.com",
                          }),
                          o.email &&
                            s.jsx("p", {
                              className: "mt-1 text-sm text-red-400",
                              children: o.email,
                            }),
                        ],
                      }),
                      s.jsxs("div", {
                        children: [
                          s.jsx("label", {
                            className: "block text-white/80 font-medium mb-2",
                            children: "Phone *",
                          }),
                          s.jsx("input", {
                            type: "tel",
                            name: "phone",
                            value: i.phone,
                            onChange: f,
                            className: `w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:bg-white/10 transition-all duration-300 ${o.phone ? "border-red-500" : "border-white/10 focus:border-orange-500"}`,
                            placeholder: "+91 XXXXX XXXXX",
                          }),
                          o.phone &&
                            s.jsx("p", {
                              className: "mt-1 text-sm text-red-400",
                              children: o.phone,
                            }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            n === 2 &&
              s.jsxs("div", {
                className: "space-y-6",
                children: [
                  s.jsxs("div", {
                    className: "text-center mb-6",
                    children: [
                      s.jsx("h3", {
                        className: "text-xl font-semibold text-orange-400",
                        children: "Course & Learning Preferences",
                      }),
                      s.jsx("p", {
                        className: "text-gray-400 text-sm",
                        children: "Choose your path to success",
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("label", {
                        className: "block text-white/80 font-medium mb-2",
                        children: "Select Course *",
                      }),
                      s.jsxs("select", {
                        name: "course",
                        value: i.course,
                        onChange: f,
                        className: `w-full bg-white/5 border rounded-lg px-4 py-3 text-white focus:outline-none focus:bg-white/10 transition-all duration-300 ${o.course ? "border-red-500" : "border-white/10 focus:border-orange-500"}`,
                        children: [
                          s.jsx("option", { value: "", children: "Choose a course..." }),
                          d.map((m) =>
                            s.jsx("option", { value: m, className: "bg-gray-800", children: m }, m),
                          ),
                        ],
                      }),
                      o.course &&
                        s.jsx("p", { className: "mt-1 text-sm text-red-400", children: o.course }),
                    ],
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("label", {
                        className: "block text-white/80 font-medium mb-2",
                        children: "Educational Background *",
                      }),
                      s.jsx("input", {
                        type: "text",
                        name: "education",
                        value: i.education,
                        onChange: f,
                        className: `w-full bg-white/5 border rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:bg-white/10 transition-all duration-300 ${o.education ? "border-red-500" : "border-white/10 focus:border-orange-500"}`,
                        placeholder: "e.g., B.Tech Computer Science, 12th Pass, etc.",
                      }),
                      o.education &&
                        s.jsx("p", {
                          className: "mt-1 text-sm text-red-400",
                          children: o.education,
                        }),
                    ],
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("label", {
                        className: "block text-white/80 font-medium mb-2",
                        children: "Previous Experience (Optional)",
                      }),
                      s.jsx("input", {
                        type: "text",
                        name: "experience",
                        value: i.experience,
                        onChange: f,
                        className:
                          "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:bg-white/10 transition-all duration-300",
                        placeholder: "Any relevant experience in design/tech",
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("label", {
                        className: "block text-white/80 font-medium mb-3",
                        children: "Preferred Learning Mode *",
                      }),
                      s.jsx("div", {
                        className: "space-y-3",
                        children: h.map((m) =>
                          s.jsxs(
                            "label",
                            {
                              className:
                                "flex items-start gap-3 p-4 bg-white/5 border border-white/10 rounded-lg hover:bg-white/10 transition-all duration-300 cursor-pointer",
                              children: [
                                s.jsx("input", {
                                  type: "radio",
                                  name: "preferredMode",
                                  value: m.value,
                                  checked: i.preferredMode === m.value,
                                  onChange: f,
                                  className: "mt-1 w-4 h-4 text-orange-500",
                                }),
                                s.jsxs("div", {
                                  className: "flex-1",
                                  children: [
                                    s.jsx("div", {
                                      className: "font-medium text-white",
                                      children: m.label,
                                    }),
                                    s.jsx("div", {
                                      className: "text-sm text-gray-400",
                                      children: m.description,
                                    }),
                                  ],
                                }),
                              ],
                            },
                            m.value,
                          ),
                        ),
                      }),
                      o.preferredMode &&
                        s.jsx("p", {
                          className: "mt-1 text-sm text-red-400",
                          children: o.preferredMode,
                        }),
                    ],
                  }),
                ],
              }),
            n === 3 &&
              s.jsxs("div", {
                className: "space-y-6",
                children: [
                  s.jsxs("div", {
                    className: "text-center mb-6",
                    children: [
                      s.jsx("h3", {
                        className: "text-xl font-semibold text-orange-400",
                        children: "Career Goals & Final Details",
                      }),
                      s.jsx("p", {
                        className: "text-gray-400 text-sm",
                        children: "Help us personalize your learning journey",
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("label", {
                        className: "block text-white/80 font-medium mb-2",
                        children: "Career Goals (Optional)",
                      }),
                      s.jsx("textarea", {
                        name: "goals",
                        value: i.goals,
                        onChange: f,
                        rows: 4,
                        className:
                          "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-orange-500 focus:bg-white/10 transition-all duration-300 resize-vertical",
                        placeholder:
                          "Tell us about your career aspirations and what you hope to achieve...",
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    children: [
                      s.jsx("label", {
                        className: "block text-white/80 font-medium mb-2",
                        children: "Preferred Start Date",
                      }),
                      s.jsx("input", {
                        type: "date",
                        name: "startDate",
                        value: i.startDate,
                        onChange: f,
                        className:
                          "w-full bg-white/5 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-orange-500 focus:bg-white/10 transition-all duration-300",
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className:
                      "bg-gradient-to-r from-orange-500/10 to-pink-500/10 border border-orange-500/20 rounded-lg p-6",
                    children: [
                      s.jsx("h4", {
                        className: "font-semibold mb-3 text-orange-400",
                        children: "Enrollment Summary",
                      }),
                      s.jsxs("div", {
                        className: "space-y-2 text-sm",
                        children: [
                          s.jsxs("div", {
                            children: [
                              s.jsx("span", { className: "text-gray-400", children: "Name:" }),
                              " ",
                              s.jsx("span", { className: "text-white", children: i.name }),
                            ],
                          }),
                          s.jsxs("div", {
                            children: [
                              s.jsx("span", { className: "text-gray-400", children: "Course:" }),
                              " ",
                              s.jsx("span", { className: "text-white", children: i.course }),
                            ],
                          }),
                          s.jsxs("div", {
                            children: [
                              s.jsx("span", { className: "text-gray-400", children: "Mode:" }),
                              " ",
                              s.jsx("span", {
                                className: "text-white",
                                children: h.find((m) => m.value === i.preferredMode)?.label,
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
            s.jsxs("div", {
              className: "flex justify-between mt-8",
              children: [
                s.jsx("button", {
                  type: "button",
                  onClick: w,
                  className: `px-6 py-3 bg-white/10 border border-white/20 rounded-lg transition-all duration-300 hover:bg-white/20 ${n === 1 ? "opacity-50 cursor-not-allowed" : ""}`,
                  disabled: n === 1,
                  children: "Previous",
                }),
                n < 3
                  ? s.jsx("button", {
                      type: "button",
                      onClick: y,
                      className:
                        "px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 hover:-translate-y-1 font-semibold",
                      children: "Next Step",
                    })
                  : s.jsx("button", {
                      type: "submit",
                      disabled: c,
                      className:
                        "px-8 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 hover:-translate-y-1 font-semibold disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none relative overflow-hidden group",
                      children: c
                        ? s.jsxs("div", {
                            className: "flex items-center gap-2",
                            children: [
                              s.jsx("div", {
                                className:
                                  "w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin",
                              }),
                              "Submitting...",
                            ],
                          })
                        : s.jsxs(s.Fragment, {
                            children: [
                              s.jsx("span", {
                                className: "relative z-10",
                                children: "Submit Enrollment",
                              }),
                              s.jsx("div", {
                                className:
                                  "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-500",
                              }),
                            ],
                          }),
                    }),
              ],
            }),
          ],
        }),
      ],
    }),
  });
}
function _j({ database: e, setDatabase: t, logout: n, showSection: r }) {
  const [i, a] = N.useState("students"),
    o = (d, h) => {
      t((f) => ({
        ...f,
        inquiries: f.inquiries.map((x) => (x.id === d ? { ...x, status: h } : x)),
      }));
    },
    l = (d) => {
      window.confirm("Are you sure you want to delete this student?") &&
        t((h) => ({ ...h, students: h.students.filter((f) => f.id !== d) }));
    },
    c = (d) => {
      window.confirm("Are you sure you want to delete this inquiry?") &&
        t((h) => ({ ...h, inquiries: h.inquiries.filter((f) => f.id !== d) }));
    },
    u = [
      { id: "students", label: "Students", icon: "👨‍🎓" },
      { id: "courses", label: "Courses", icon: "📚" },
      { id: "inquiries", label: "Inquiries", icon: "📧" },
      { id: "analytics", label: "Analytics", icon: "📊" },
    ];
  return s.jsx("div", {
    className: "min-h-screen bg-gray-900 text-white pt-20 pb-10",
    children: s.jsxs("div", {
      className: "max-w-7xl mx-auto px-5",
      children: [
        s.jsxs("div", {
          className:
            "flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8",
          children: [
            s.jsxs("div", {
              children: [
                s.jsx("h1", { className: "text-3xl font-bold mb-2", children: "Admin Dashboard" }),
                s.jsx("p", {
                  className: "text-gray-400",
                  children: "Manage students, courses, and inquiries",
                }),
              ],
            }),
            s.jsxs("div", {
              className: "flex gap-4",
              children: [
                s.jsx("button", {
                  onClick: () => r("home"),
                  className:
                    "px-6 py-3 bg-white/10 border border-white/20 rounded-lg hover:bg-white/20 transition-all duration-300",
                  children: "Back to Site",
                }),
                s.jsx("button", {
                  onClick: n,
                  className:
                    "px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 hover:-translate-y-1",
                  children: "Logout",
                }),
              ],
            }),
          ],
        }),
        s.jsxs("div", {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8",
          children: [
            s.jsx("div", {
              className: "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6",
              children: s.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  s.jsxs("div", {
                    children: [
                      s.jsx("div", {
                        className: "text-2xl font-bold text-orange-500",
                        children: e.students.length,
                      }),
                      s.jsx("div", { className: "text-gray-400", children: "Total Students" }),
                    ],
                  }),
                  s.jsx("div", { className: "text-3xl", children: "👨‍🎓" }),
                ],
              }),
            }),
            s.jsx("div", {
              className: "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6",
              children: s.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  s.jsxs("div", {
                    children: [
                      s.jsx("div", {
                        className: "text-2xl font-bold text-blue-500",
                        children: e.courses.length,
                      }),
                      s.jsx("div", { className: "text-gray-400", children: "Active Courses" }),
                    ],
                  }),
                  s.jsx("div", { className: "text-3xl", children: "📚" }),
                ],
              }),
            }),
            s.jsx("div", {
              className: "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6",
              children: s.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  s.jsxs("div", {
                    children: [
                      s.jsx("div", {
                        className: "text-2xl font-bold text-green-500",
                        children: e.inquiries.length,
                      }),
                      s.jsx("div", { className: "text-gray-400", children: "New Inquiries" }),
                    ],
                  }),
                  s.jsx("div", { className: "text-3xl", children: "📧" }),
                ],
              }),
            }),
            s.jsx("div", {
              className: "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6",
              children: s.jsxs("div", {
                className: "flex items-center justify-between",
                children: [
                  s.jsxs("div", {
                    children: [
                      s.jsx("div", {
                        className: "text-2xl font-bold text-purple-500",
                        children: "89%",
                      }),
                      s.jsx("div", { className: "text-gray-400", children: "Completion Rate" }),
                    ],
                  }),
                  s.jsx("div", { className: "text-3xl", children: "📈" }),
                ],
              }),
            }),
          ],
        }),
        s.jsx("div", {
          className: "flex flex-wrap gap-4 mb-8",
          children: u.map((d) =>
            s.jsxs(
              "button",
              {
                onClick: () => a(d.id),
                className: `flex items-center gap-2 px-6 py-3 rounded-lg font-semibold transition-all duration-300 ${i === d.id ? "bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/25" : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 hover:text-white"}`,
                children: [s.jsx("span", { className: "text-lg", children: d.icon }), d.label],
              },
              d.id,
            ),
          ),
        }),
        s.jsxs("div", {
          className: "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6",
          children: [
            i === "students" &&
              s.jsxs("div", {
                children: [
                  s.jsxs("div", {
                    className: "flex justify-between items-center mb-6",
                    children: [
                      s.jsx("h3", {
                        className: "text-xl font-semibold",
                        children: "Enrolled Students",
                      }),
                      s.jsx("button", {
                        className:
                          "px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 hover:-translate-y-1",
                        children: "Add Student",
                      }),
                    ],
                  }),
                  s.jsx("div", {
                    className: "overflow-x-auto",
                    children: s.jsxs("table", {
                      className: "w-full",
                      children: [
                        s.jsx("thead", {
                          children: s.jsxs("tr", {
                            className: "border-b border-white/10",
                            children: [
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "ID",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Name",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Email",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Course",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Status",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Actions",
                              }),
                            ],
                          }),
                        }),
                        s.jsx("tbody", {
                          children: e.students.map((d) =>
                            s.jsxs(
                              "tr",
                              {
                                className:
                                  "border-b border-white/5 hover:bg-white/5 transition-colors",
                                children: [
                                  s.jsx("td", { className: "py-3 px-4", children: d.id }),
                                  s.jsx("td", {
                                    className: "py-3 px-4 font-medium",
                                    children: d.name,
                                  }),
                                  s.jsx("td", {
                                    className: "py-3 px-4 text-gray-400",
                                    children: d.email,
                                  }),
                                  s.jsx("td", { className: "py-3 px-4", children: d.course }),
                                  s.jsx("td", {
                                    className: "py-3 px-4",
                                    children: s.jsx("span", {
                                      className: `px-3 py-1 rounded-full text-xs font-semibold ${d.status === "Active" ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"}`,
                                      children: d.status,
                                    }),
                                  }),
                                  s.jsx("td", {
                                    className: "py-3 px-4",
                                    children: s.jsxs("div", {
                                      className: "flex gap-2",
                                      children: [
                                        s.jsx("button", {
                                          className:
                                            "px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-xs transition-colors",
                                          children: "Edit",
                                        }),
                                        s.jsx("button", {
                                          onClick: () => l(d.id),
                                          className:
                                            "px-3 py-1 bg-red-500 hover:bg-red-600 rounded text-xs transition-colors",
                                          children: "Delete",
                                        }),
                                      ],
                                    }),
                                  }),
                                ],
                              },
                              d.id,
                            ),
                          ),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            i === "courses" &&
              s.jsxs("div", {
                children: [
                  s.jsxs("div", {
                    className: "flex justify-between items-center mb-6",
                    children: [
                      s.jsx("h3", {
                        className: "text-xl font-semibold",
                        children: "Manage Courses",
                      }),
                      s.jsx("button", {
                        className:
                          "px-6 py-3 bg-gradient-to-r from-orange-500 to-pink-500 rounded-lg hover:shadow-lg hover:shadow-orange-500/25 transition-all duration-300 hover:-translate-y-1",
                        children: "Add Course",
                      }),
                    ],
                  }),
                  s.jsx("div", {
                    className: "overflow-x-auto",
                    children: s.jsxs("table", {
                      className: "w-full",
                      children: [
                        s.jsx("thead", {
                          children: s.jsxs("tr", {
                            className: "border-b border-white/10",
                            children: [
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "ID",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Course Name",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Duration",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Price",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Enrolled",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Actions",
                              }),
                            ],
                          }),
                        }),
                        s.jsx("tbody", {
                          children: e.courses.map((d) =>
                            s.jsxs(
                              "tr",
                              {
                                className:
                                  "border-b border-white/5 hover:bg-white/5 transition-colors",
                                children: [
                                  s.jsx("td", { className: "py-3 px-4", children: d.id }),
                                  s.jsx("td", {
                                    className: "py-3 px-4 font-medium",
                                    children: d.name,
                                  }),
                                  s.jsx("td", {
                                    className: "py-3 px-4 text-gray-400",
                                    children: d.duration,
                                  }),
                                  s.jsx("td", {
                                    className: "py-3 px-4 text-orange-400",
                                    children: d.price,
                                  }),
                                  s.jsxs("td", {
                                    className: "py-3 px-4",
                                    children: [d.enrolled, " students"],
                                  }),
                                  s.jsx("td", {
                                    className: "py-3 px-4",
                                    children: s.jsxs("div", {
                                      className: "flex gap-2",
                                      children: [
                                        s.jsx("button", {
                                          className:
                                            "px-3 py-1 bg-blue-500 hover:bg-blue-600 rounded text-xs transition-colors",
                                          children: "Edit",
                                        }),
                                        s.jsx("button", {
                                          className:
                                            "px-3 py-1 bg-green-500 hover:bg-green-600 rounded text-xs transition-colors",
                                          children: "View",
                                        }),
                                      ],
                                    }),
                                  }),
                                ],
                              },
                              d.id,
                            ),
                          ),
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            i === "inquiries" &&
              s.jsxs("div", {
                children: [
                  s.jsxs("div", {
                    className: "flex justify-between items-center mb-6",
                    children: [
                      s.jsx("h3", {
                        className: "text-xl font-semibold",
                        children: "Contact Inquiries",
                      }),
                      s.jsx("div", {
                        className: "flex gap-2",
                        children: s.jsxs("select", {
                          className:
                            "bg-white/10 border border-white/20 rounded-lg px-4 py-2 text-white",
                          children: [
                            s.jsx("option", { value: "", children: "All Status" }),
                            s.jsx("option", { value: "New", children: "New" }),
                            s.jsx("option", { value: "Contacted", children: "Contacted" }),
                            s.jsx("option", { value: "Enrolled", children: "Enrolled" }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  s.jsx("div", {
                    className: "overflow-x-auto",
                    children: s.jsxs("table", {
                      className: "w-full",
                      children: [
                        s.jsx("thead", {
                          children: s.jsxs("tr", {
                            className: "border-b border-white/10",
                            children: [
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Date",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Name",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Email",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Phone",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Course",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Status",
                              }),
                              s.jsx("th", {
                                className: "text-left py-3 px-4 text-gray-300",
                                children: "Actions",
                              }),
                            ],
                          }),
                        }),
                        s.jsxs("tbody", {
                          children: [
                            e.inquiries.map((d) =>
                              s.jsxs(
                                "tr",
                                {
                                  className:
                                    "border-b border-white/5 hover:bg-white/5 transition-colors",
                                  children: [
                                    s.jsx("td", {
                                      className: "py-3 px-4 text-gray-400",
                                      children: d.date,
                                    }),
                                    s.jsx("td", {
                                      className: "py-3 px-4 font-medium",
                                      children: d.name,
                                    }),
                                    s.jsx("td", {
                                      className: "py-3 px-4 text-gray-400",
                                      children: d.email,
                                    }),
                                    s.jsx("td", {
                                      className: "py-3 px-4 text-gray-400",
                                      children: d.phone,
                                    }),
                                    s.jsx("td", {
                                      className: "py-3 px-4",
                                      children: d.course || "Not specified",
                                    }),
                                    s.jsx("td", {
                                      className: "py-3 px-4",
                                      children: s.jsxs("select", {
                                        value: d.status,
                                        onChange: (h) => o(d.id, h.target.value),
                                        className:
                                          "bg-white/10 border border-white/20 rounded px-2 py-1 text-xs",
                                        children: [
                                          s.jsx("option", { value: "New", children: "New" }),
                                          s.jsx("option", {
                                            value: "Contacted",
                                            children: "Contacted",
                                          }),
                                          s.jsx("option", {
                                            value: "Enrolled",
                                            children: "Enrolled",
                                          }),
                                          s.jsx("option", { value: "Closed", children: "Closed" }),
                                        ],
                                      }),
                                    }),
                                    s.jsx("td", {
                                      className: "py-3 px-4",
                                      children: s.jsxs("div", {
                                        className: "flex gap-2",
                                        children: [
                                          s.jsx("button", {
                                            className:
                                              "px-3 py-1 bg-green-500 hover:bg-green-600 rounded text-xs transition-colors",
                                            children: "Contact",
                                          }),
                                          s.jsx("button", {
                                            onClick: () => c(d.id),
                                            className:
                                              "px-3 py-1 bg-red-500 hover:bg-red-600 rounded text-xs transition-colors",
                                            children: "Delete",
                                          }),
                                        ],
                                      }),
                                    }),
                                  ],
                                },
                                d.id,
                              ),
                            ),
                            e.inquiries.length === 0 &&
                              s.jsx("tr", {
                                children: s.jsx("td", {
                                  colSpan: 7,
                                  className: "py-8 text-center text-gray-400",
                                  children: "No inquiries yet",
                                }),
                              }),
                          ],
                        }),
                      ],
                    }),
                  }),
                ],
              }),
            i === "analytics" &&
              s.jsxs("div", {
                children: [
                  s.jsx("h3", {
                    className: "text-xl font-semibold mb-6",
                    children: "Analytics Overview",
                  }),
                  s.jsxs("div", {
                    className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8",
                    children: [
                      s.jsxs("div", {
                        className:
                          "bg-gradient-to-br from-blue-500/20 to-blue-600/20 border border-blue-500/30 rounded-2xl p-6 text-center",
                        children: [
                          s.jsx("div", {
                            className: "text-3xl font-bold text-blue-400 mb-2",
                            children: "245",
                          }),
                          s.jsx("div", { className: "text-gray-300", children: "Total Students" }),
                          s.jsx("div", {
                            className: "text-sm text-blue-400 mt-2",
                            children: "+12% this month",
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className:
                          "bg-gradient-to-br from-green-500/20 to-green-600/20 border border-green-500/30 rounded-2xl p-6 text-center",
                        children: [
                          s.jsx("div", {
                            className: "text-3xl font-bold text-green-400 mb-2",
                            children: "18",
                          }),
                          s.jsx("div", { className: "text-gray-300", children: "Active Courses" }),
                          s.jsx("div", {
                            className: "text-sm text-green-400 mt-2",
                            children: "+2 new courses",
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className:
                          "bg-gradient-to-br from-orange-500/20 to-orange-600/20 border border-orange-500/30 rounded-2xl p-6 text-center",
                        children: [
                          s.jsx("div", {
                            className: "text-3xl font-bold text-orange-400 mb-2",
                            children: "89%",
                          }),
                          s.jsx("div", { className: "text-gray-300", children: "Completion Rate" }),
                          s.jsx("div", {
                            className: "text-sm text-orange-400 mt-2",
                            children: "+3% improved",
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className:
                          "bg-gradient-to-br from-purple-500/20 to-purple-600/20 border border-purple-500/30 rounded-2xl p-6 text-center",
                        children: [
                          s.jsx("div", {
                            className: "text-3xl font-bold text-purple-400 mb-2",
                            children: "₹45L",
                          }),
                          s.jsx("div", {
                            className: "text-gray-300",
                            children: "Revenue This Month",
                          }),
                          s.jsx("div", {
                            className: "text-sm text-purple-400 mt-2",
                            children: "+25% growth",
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className: "grid grid-cols-1 lg:grid-cols-2 gap-6",
                    children: [
                      s.jsxs("div", {
                        className: "bg-white/5 border border-white/10 rounded-2xl p-6",
                        children: [
                          s.jsx("h4", {
                            className: "font-semibold mb-4",
                            children: "Popular Courses",
                          }),
                          s.jsx("div", {
                            className: "space-y-3",
                            children: e.courses
                              .sort((d, h) => h.enrolled - d.enrolled)
                              .slice(0, 5)
                              .map((d) =>
                                s.jsxs(
                                  "div",
                                  {
                                    className: "flex justify-between items-center",
                                    children: [
                                      s.jsx("span", {
                                        className: "text-gray-300",
                                        children: d.name,
                                      }),
                                      s.jsxs("span", {
                                        className: "text-orange-400 font-semibold",
                                        children: [d.enrolled, " students"],
                                      }),
                                    ],
                                  },
                                  d.id,
                                ),
                              ),
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "bg-white/5 border border-white/10 rounded-2xl p-6",
                        children: [
                          s.jsx("h4", {
                            className: "font-semibold mb-4",
                            children: "Recent Activity",
                          }),
                          s.jsxs("div", {
                            className: "space-y-3",
                            children: [
                              s.jsxs("div", {
                                className: "flex items-center gap-3",
                                children: [
                                  s.jsx("div", { className: "w-2 h-2 bg-green-500 rounded-full" }),
                                  s.jsx("span", {
                                    className: "text-gray-300 text-sm",
                                    children: "New student enrolled in UI/UX Design",
                                  }),
                                ],
                              }),
                              s.jsxs("div", {
                                className: "flex items-center gap-3",
                                children: [
                                  s.jsx("div", { className: "w-2 h-2 bg-blue-500 rounded-full" }),
                                  s.jsx("span", {
                                    className: "text-gray-300 text-sm",
                                    children: "Course completion: 3D Animation",
                                  }),
                                ],
                              }),
                              s.jsxs("div", {
                                className: "flex items-center gap-3",
                                children: [
                                  s.jsx("div", { className: "w-2 h-2 bg-orange-500 rounded-full" }),
                                  s.jsx("span", {
                                    className: "text-gray-300 text-sm",
                                    children: "New inquiry received",
                                  }),
                                ],
                              }),
                              s.jsxs("div", {
                                className: "flex items-center gap-3",
                                children: [
                                  s.jsx("div", { className: "w-2 h-2 bg-purple-500 rounded-full" }),
                                  s.jsx("span", {
                                    className: "text-gray-300 text-sm",
                                    children: "Payment received",
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
          ],
        }),
      ],
    }),
  });
}
function zj({ service: e, onBack: t }) {
  return s.jsxs("div", {
    className: "min-h-screen bg-slate-900 text-white relative overflow-x-hidden",
    children: [
      s.jsxs("div", {
        className: "fixed inset-0 pointer-events-none z-0",
        children: [
          s.jsx("div", {
            className:
              "absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10",
          }),
          s.jsx("div", {
            className: "absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl",
          }),
          s.jsx("div", {
            className:
              "absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl",
          }),
        ],
      }),
      s.jsx("div", {
        className: "relative z-10 py-12",
        children: s.jsxs("div", {
          className: "max-w-6xl mx-auto px-5",
          children: [
            s.jsxs("button", {
              onClick: t,
              className:
                "flex items-center gap-2 text-cyan-400 hover:text-cyan-300 mb-8 font-semibold transition-colors duration-300",
              children: [s.jsx(S0, { className: "w-5 h-5" }), "Back to Services"],
            }),
            s.jsxs("div", {
              className: `bg-gradient-to-br ${e.gradient} rounded-3xl p-12 mb-12 relative overflow-hidden`,
              children: [
                s.jsx("div", {
                  className: "absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent",
                }),
                s.jsx("div", {
                  className: "relative z-10",
                  children: s.jsxs("div", {
                    className: "flex items-center gap-6 mb-6",
                    children: [
                      s.jsx("div", {
                        className:
                          "w-20 h-20 bg-white/20 backdrop-blur-sm rounded-3xl flex items-center justify-center",
                        children: s.jsx("span", { className: "text-4xl", children: e.icon }),
                      }),
                      s.jsxs("div", {
                        children: [
                          s.jsx("h1", {
                            className: "text-4xl md:text-6xl font-black mb-4",
                            children: e.title,
                          }),
                          s.jsx("p", {
                            className: "text-xl text-white/90 max-w-3xl",
                            children: e.description,
                          }),
                        ],
                      }),
                    ],
                  }),
                }),
              ],
            }),
            s.jsxs("div", {
              className: "grid grid-cols-1 lg:grid-cols-3 gap-12",
              children: [
                s.jsxs("div", {
                  className: "lg:col-span-2",
                  children: [
                    s.jsxs("div", {
                      className:
                        "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-8",
                      children: [
                        s.jsx("h2", {
                          className: "text-2xl font-bold mb-6 text-cyan-400",
                          children: "Overview",
                        }),
                        s.jsx("p", {
                          className: "text-gray-300 leading-relaxed text-lg",
                          children: e.fullDescription,
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      className:
                        "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-8",
                      children: [
                        s.jsx("h2", {
                          className: "text-2xl font-bold mb-6 text-cyan-400",
                          children: "Key Benefits",
                        }),
                        s.jsx("div", {
                          className: "grid grid-cols-1 md:grid-cols-2 gap-4",
                          children: e.benefits.map((n, r) =>
                            s.jsxs(
                              "div",
                              {
                                className: "flex items-start gap-3",
                                children: [
                                  s.jsx(oa, {
                                    className: "w-6 h-6 text-green-500 flex-shrink-0 mt-0.5",
                                  }),
                                  s.jsx("span", { className: "text-gray-300", children: n }),
                                ],
                              },
                              r,
                            ),
                          ),
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      className:
                        "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8 mb-8",
                      children: [
                        s.jsx("h2", {
                          className: "text-2xl font-bold mb-6 text-cyan-400",
                          children: "Program Highlights",
                        }),
                        s.jsx("div", {
                          className: "space-y-4",
                          children: e.highlights.map((n, r) =>
                            s.jsxs(
                              "div",
                              {
                                className: "flex items-start gap-3",
                                children: [
                                  s.jsx("div", {
                                    className:
                                      "w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center flex-shrink-0",
                                    children: s.jsx("span", {
                                      className: "text-white font-bold text-sm",
                                      children: r + 1,
                                    }),
                                  }),
                                  s.jsx("span", { className: "text-gray-300", children: n }),
                                ],
                              },
                              r,
                            ),
                          ),
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      className:
                        "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-8",
                      children: [
                        s.jsx("h2", {
                          className: "text-2xl font-bold mb-6 text-cyan-400",
                          children: "How It Works",
                        }),
                        s.jsx("div", {
                          className: "space-y-6",
                          children: e.process.map((n, r) =>
                            s.jsxs(
                              "div",
                              {
                                className: "relative",
                                children: [
                                  s.jsxs("div", {
                                    className: "flex items-start gap-4",
                                    children: [
                                      s.jsx("div", {
                                        className:
                                          "w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center flex-shrink-0",
                                        children: s.jsx("span", {
                                          className: "text-white font-bold",
                                          children: r + 1,
                                        }),
                                      }),
                                      s.jsx("div", {
                                        className: "flex-1",
                                        children: s.jsx("p", {
                                          className: "text-gray-300",
                                          children: n,
                                        }),
                                      }),
                                    ],
                                  }),
                                  r < e.process.length - 1 &&
                                    s.jsx("div", {
                                      className:
                                        "absolute left-6 top-12 w-0.5 h-8 bg-gradient-to-b from-blue-500/50 to-transparent",
                                    }),
                                ],
                              },
                              r,
                            ),
                          ),
                        }),
                      ],
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className: "space-y-8",
                  children: [
                    s.jsxs("div", {
                      className:
                        "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6",
                      children: [
                        s.jsx("h3", {
                          className: "text-xl font-bold mb-4 text-cyan-400",
                          children: "Quick Info",
                        }),
                        s.jsxs("div", {
                          className: "space-y-4",
                          children: [
                            s.jsxs("div", {
                              className: "flex items-center gap-3",
                              children: [
                                s.jsx(li, { className: "w-5 h-5 text-cyan-400" }),
                                s.jsxs("div", {
                                  children: [
                                    s.jsx("div", {
                                      className: "text-sm text-gray-400",
                                      children: "Duration",
                                    }),
                                    s.jsx("div", {
                                      className: "font-semibold",
                                      children: e.duration,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            s.jsxs("div", {
                              className: "flex items-center gap-3",
                              children: [
                                s.jsx(dt, { className: "w-5 h-5 text-cyan-400" }),
                                s.jsxs("div", {
                                  children: [
                                    s.jsx("div", {
                                      className: "text-sm text-gray-400",
                                      children: "Participants",
                                    }),
                                    s.jsx("div", {
                                      className: "font-semibold",
                                      children: e.participants,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            s.jsxs("div", {
                              className: "flex items-center gap-3",
                              children: [
                                s.jsx(Yt, { className: "w-5 h-5 text-cyan-400" }),
                                s.jsxs("div", {
                                  children: [
                                    s.jsx("div", {
                                      className: "text-sm text-gray-400",
                                      children: "Certification",
                                    }),
                                    s.jsx("div", {
                                      className: "font-semibold",
                                      children: e.certification,
                                    }),
                                  ],
                                }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      className:
                        "bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl p-6",
                      children: [
                        s.jsx("h3", {
                          className: "text-xl font-bold mb-4 text-cyan-400",
                          children: "Requirements",
                        }),
                        s.jsx("div", {
                          className: "space-y-3",
                          children: e.requirements.map((n, r) =>
                            s.jsxs(
                              "div",
                              {
                                className: "flex items-start gap-3",
                                children: [
                                  s.jsx("div", {
                                    className:
                                      "w-2 h-2 bg-cyan-400 rounded-full flex-shrink-0 mt-2",
                                  }),
                                  s.jsx("span", {
                                    className: "text-gray-300 text-sm",
                                    children: n,
                                  }),
                                ],
                              },
                              r,
                            ),
                          ),
                        }),
                      ],
                    }),
                    s.jsxs("div", {
                      className:
                        "bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-2xl p-6",
                      children: [
                        s.jsx("h3", {
                          className: "text-xl font-bold mb-4",
                          children: "Ready to Get Started?",
                        }),
                        s.jsx("p", {
                          className: "text-gray-300 mb-6 text-sm",
                          children:
                            "Join thousands of students who have transformed their careers with our programs.",
                        }),
                        s.jsxs("div", {
                          className: "space-y-3",
                          children: [
                            s.jsx("button", {
                              className:
                                "w-full px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 hover:-translate-y-1 font-semibold",
                              children: "Enroll Now",
                            }),
                            s.jsx("button", {
                              className:
                                "w-full px-6 py-3 bg-transparent border border-white/30 rounded-lg hover:bg-white/10 transition-all duration-300 hover:-translate-y-1 font-semibold",
                              children: "Contact Advisor",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          ],
        }),
      }),
    ],
  });
}
const Fj = {
  "real-industry-projects": {
    id: "real-industry-projects",
    icon: "⚡",
    title: "Real Industry Projects",
    description:
      "Work on live projects from actual companies, not theoretical assignments. Build a portfolio that speaks volumes.",
    fullDescription:
      "Our Real Industry Projects program connects students with actual companies to work on live, impactful projects. This isn't about theoretical learning - it's about getting your hands dirty with real-world challenges that companies face today. You'll work directly with industry professionals, learn their workflows, and contribute to projects that get deployed and used by real users.",
    benefits: [
      "Hands-on experience with real company projects",
      "Direct mentorship from industry professionals",
      "Portfolio pieces that demonstrate actual impact",
      "Understanding of professional workflows and processes",
      "Networking opportunities with potential employers",
      "Real-world problem-solving experience",
      "Exposure to current industry tools and technologies",
      "Client communication and project management skills",
    ],
    duration: "3-6 months",
    participants: "10-15 students per batch",
    certification: "Industry Project Completion Certificate",
    highlights: [
      "Work with established companies across various industries",
      "Receive detailed feedback from experienced professionals",
      "Present your work to company stakeholders",
      "Gain insights into different business models and challenges",
      "Build a network of industry contacts",
      "Learn agile development and project management methodologies",
    ],
    requirements: [
      "Basic design or development skills",
      "Commitment to dedicate 15-20 hours per week",
      "Professional communication skills",
      "Willingness to learn new tools and technologies",
      "Ability to work in a team environment",
    ],
    process: [
      "Application and skills assessment",
      "Matching with suitable company projects",
      "Project briefing and goal setting",
      "Weekly mentorship sessions and progress reviews",
      "Final presentation to company stakeholders",
      "Portfolio development and showcase preparation",
    ],
    gradient: "from-cyan-500/20 to-blue-500/20",
  },
  "letter-of-recommendation": {
    id: "letter-of-recommendation",
    icon: "🎯",
    title: "Letter of Recommendation",
    description:
      "Receive professional recommendations from industry partners upon successful project completion.",
    fullDescription:
      "Our Letter of Recommendation program ensures that your hard work and achievements are formally recognized by industry professionals. Upon successful completion of projects and demonstrating exceptional skills, you'll receive personalized recommendation letters from our industry partners, mentors, and project leads that will significantly boost your job applications and career prospects.",
    benefits: [
      "Professional recommendations from industry leaders",
      "Enhanced credibility for job applications",
      "Detailed assessment of your skills and contributions",
      "Competitive advantage in the job market",
      "Recognition of specific achievements and projects",
      "Professional references for future opportunities",
      "LinkedIn recommendations to boost your profile",
      "Career guidance and mentorship opportunities",
    ],
    duration: "Upon project completion",
    participants: "Available to all qualifying students",
    certification: "Professional Letter of Recommendation",
    highlights: [
      "Recommendations from verified industry professionals",
      "Detailed breakdown of your skills and achievements",
      "Project-specific accomplishments highlighted",
      "Professional formatting suitable for job applications",
      "Available in both digital and physical formats",
      "Follow-up career guidance and support",
    ],
    requirements: [
      "Successful completion of at least one industry project",
      "Demonstration of professional behavior and ethics",
      "Active participation in all project activities",
      "Meeting project deadlines and quality standards",
      "Positive feedback from mentors and peers",
    ],
    process: [
      "Performance evaluation throughout the project",
      "Assessment of technical and soft skills",
      "Feedback compilation from mentors and industry partners",
      "Recommendation letter drafting and review",
      "Final approval and digital/physical delivery",
      "LinkedIn recommendation posting (if requested)",
    ],
    gradient: "from-blue-500/20 to-purple-500/20",
  },
  "guaranteed-internships": {
    id: "guaranteed-internships",
    icon: "💎",
    title: "Guaranteed Internships",
    description:
      "100% internship placement with our partner companies. Get real work experience while learning.",
    fullDescription:
      "Our Guaranteed Internships program provides 100% placement assurance with our extensive network of partner companies. This isn't just about getting any internship - we carefully match students with opportunities that align with their career goals and skill levels. You'll gain valuable work experience, earn while you learn, and have the opportunity to convert your internship into a full-time position.",
    benefits: [
      "100% internship placement guarantee",
      "Matched placements based on your skills and interests",
      "Paid internship opportunities available",
      "Mentorship throughout the internship period",
      "Potential for full-time job conversion",
      "Real work experience with reputable companies",
      "Professional network expansion",
      "Career development and skill enhancement",
    ],
    duration: "3-6 months internship",
    participants: "All eligible program graduates",
    certification: "Internship Completion Certificate",
    highlights: [
      "Partnership with 500+ companies across various industries",
      "Placement support until you secure an internship",
      "Pre-internship preparation and training",
      "Regular check-ins and support during internship",
      "Post-internship career guidance and job search assistance",
      "Alumni network access for ongoing career support",
    ],
    requirements: [
      "Completion of relevant coursework or training program",
      "Portfolio demonstrating acquired skills",
      "Professional interview skills and presentation",
      "Flexibility in location and timing",
      "Commitment to completing the full internship duration",
    ],
    process: [
      "Skills assessment and career counseling session",
      "Resume and portfolio optimization",
      "Company matching based on preferences and skills",
      "Interview preparation and mock interviews",
      "Internship placement and onboarding support",
      "Ongoing mentorship and performance tracking",
    ],
    gradient: "from-purple-500/20 to-cyan-500/20",
  },
  "avgc-specialization": {
    id: "avgc-specialization",
    icon: "🎮",
    title: "AVGC Specialization",
    description:
      "Master Animation, VFX, Gaming, and Comics with industry-standard tools and techniques.",
    fullDescription:
      "Our AVGC (Animation, Visual Effects, Gaming & Comics) Specialization program is designed to make you industry-ready in the rapidly growing digital entertainment sector. Learn from industry veterans, work with cutting-edge tools, and create portfolio pieces that showcase your expertise in animation, VFX, game development, and digital comics creation.",
    benefits: [
      "Comprehensive training in all AVGC domains",
      "Industry-standard software and tools training",
      "Portfolio development with professional-quality projects",
      "Mentorship from working industry professionals",
      "Access to high-end hardware and software",
      "Specialization tracks based on your interests",
      "Industry connections and networking opportunities",
      "Job placement assistance in entertainment industry",
    ],
    duration: "12-18 months",
    participants: "20-25 students per specialization",
    certification: "AVGC Professional Certification",
    highlights: [
      "Training on Maya, Blender, Unreal Engine, Unity, and Adobe Creative Suite",
      "Work on actual film, game, and digital media projects",
      "Guest lectures from industry professionals and studios",
      "Showcase opportunities at industry events and festivals",
      "Internships with animation studios and game companies",
      "Specialization in areas like character animation, environment art, or game programming",
    ],
    requirements: [
      "Basic computer skills and familiarity with digital tools",
      "Creative mindset and passion for digital entertainment",
      "Dedication to practice and skill development",
      "Ability to work long hours on creative projects",
      "Basic understanding of art fundamentals (preferred)",
    ],
    process: [
      "Foundation course in digital art and design principles",
      "Introduction to AVGC industry and career paths",
      "Hands-on training with industry-standard software",
      "Specialization selection and focused skill development",
      "Real project work and portfolio creation",
      "Industry internship and job placement support",
    ],
    gradient: "from-cyan-500/20 to-purple-500/20",
  },
  "personality-development": {
    id: "personality-development",
    icon: "🧠",
    title: "Personality Development",
    description:
      "Soft skills training, interview preparation, and professional communication workshops included.",
    fullDescription:
      "Our Personality Development program recognizes that technical skills alone aren't enough for career success. We provide comprehensive training in soft skills, professional communication, leadership, and personal branding to ensure you stand out in the competitive job market. This program transforms not just your technical abilities but your overall professional persona.",
    benefits: [
      "Enhanced communication and presentation skills",
      "Professional etiquette and workplace behavior training",
      "Confidence building and public speaking abilities",
      "Leadership and team management skills",
      "Personal branding and networking strategies",
      "Interview skills and salary negotiation techniques",
      "Emotional intelligence and stress management",
      "Time management and productivity optimization",
    ],
    duration: "3-4 months (ongoing)",
    participants: "All enrolled students",
    certification: "Professional Development Certificate",
    highlights: [
      "Interactive workshops and role-playing exercises",
      "Personalized coaching and feedback sessions",
      "Mock interviews with industry professionals",
      "LinkedIn profile optimization and personal branding",
      "Public speaking opportunities and presentation skills",
      "Professional photography and portfolio presentation",
    ],
    requirements: [
      "Openness to feedback and personal growth",
      "Commitment to attend all sessions and workshops",
      "Willingness to participate in group activities",
      "Basic English communication skills",
      "Professional attitude and behavior",
    ],
    process: [
      "Initial personality and skills assessment",
      "Customized development plan creation",
      "Weekly workshops on different soft skills topics",
      "Practice sessions and real-world applications",
      "Progress evaluation and continuous improvement",
      "Final assessment and certification",
    ],
    gradient: "from-blue-500/20 to-cyan-500/20",
  },
  "hybrid-learning": {
    id: "hybrid-learning",
    icon: "🌟",
    title: "Hybrid Learning",
    description:
      "Choose between online, offline, or hybrid modes. In-person workshops for hands-on experience.",
    fullDescription:
      "Our Hybrid Learning approach gives you the flexibility to learn in the way that works best for your lifestyle and learning preferences. Combine the convenience of online learning with the collaborative energy of in-person sessions. Access recorded lectures, participate in live online discussions, and attend hands-on workshops in our state-of-the-art facilities.",
    benefits: [
      "Flexible scheduling to fit your lifestyle",
      "Access to both online and offline learning resources",
      "Live interactive sessions with instructors and peers",
      "Recorded lectures for review and self-paced learning",
      "Hands-on workshops in professional-grade facilities",
      "Collaborative projects with diverse student groups",
      "Technology-enhanced learning experiences",
      "Global classroom experience with remote participants",
    ],
    duration: "Flexible based on program",
    participants: "All students across all programs",
    certification: "Program-specific certifications",
    highlights: [
      "State-of-the-art learning management system",
      "Virtual reality and augmented reality learning modules",
      "Live streaming of all in-person sessions",
      "Interactive online labs and simulation environments",
      "Flexible attendance policies for working professionals",
      "Mobile app for learning on the go",
    ],
    requirements: [
      "Reliable internet connection for online components",
      "Basic computer literacy and digital communication skills",
      "Commitment to both online and offline participation",
      "Access to required software and hardware",
      "Ability to travel for mandatory in-person sessions",
    ],
    process: [
      "Learning style assessment and mode selection",
      "Orientation to hybrid learning platform and tools",
      "Personalized schedule creation based on preferences",
      "Regular participation in both online and offline activities",
      "Progress tracking through integrated learning analytics",
      "Flexible adjustment of learning mode as needed",
    ],
    gradient: "from-purple-500/20 to-blue-500/20",
  },
};
function Hj({ showSection: e }) {
  const t = [
      {
        id: "features",
        icon: yl,
        title: "AI-Powered Services",
        description: "Next-generation learning with intelligent systems",
        gradient: "from-cyan-500 to-blue-500",
        onClick: () => e("features"),
      },
      {
        id: "courses",
        icon: Ls,
        title: "Neural Learning Paths",
        description: "Adaptive curriculum powered by machine intelligence",
        gradient: "from-purple-500 to-pink-500",
        onClick: () => e("courses"),
      },
      {
        id: "testimonials",
        icon: Nn,
        title: "Tech Success Stories",
        description: "Graduates leading the digital revolution",
        gradient: "from-green-500 to-emerald-500",
        onClick: () => e("testimonials"),
      },
    ],
    n = [
      { value: "5K+", label: "Graduates", icon: dt },
      { value: "98%", label: "Success Rate", icon: Zt },
      { value: "150+", label: "Partners", icon: bn },
      { value: "500+", label: "Live Projects", icon: Yt },
    ];
  return s.jsxs("section", {
    className: "py-24 relative overflow-hidden",
    children: [
      s.jsxs("div", {
        className:
          "absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/20",
        children: [
          s.jsx("div", {
            className: "absolute inset-0 opacity-20",
            style: {
              backgroundImage: `
              linear-gradient(rgba(34,211,238,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34,211,238,0.1) 1px, transparent 1px)
            `,
              backgroundSize: "60px 60px",
            },
          }),
          s.jsx("div", {
            className: "absolute inset-0 opacity-5",
            style: {
              backgroundImage: `
              radial-gradient(circle at 25% 25%, rgba(34,211,238,0.3) 0%, transparent 50%),
              radial-gradient(circle at 75% 75%, rgba(147,51,234,0.3) 0%, transparent 50%)
            `,
            },
          }),
        ],
      }),
      s.jsxs("div", {
        className: "max-w-6xl mx-auto px-5 relative z-10",
        children: [
          s.jsx("div", {
            className: "text-center mb-20",
            children: s.jsx(b.div, {
              className: "grid grid-cols-2 md:grid-cols-4 gap-8",
              initial: { opacity: 0, y: 30 },
              whileInView: { opacity: 1, y: 0 },
              transition: { duration: 0.6 },
              children: n.map((r, i) =>
                s.jsxs(
                  b.div,
                  {
                    className: "text-center",
                    initial: { opacity: 0, scale: 0 },
                    whileInView: { opacity: 1, scale: 1 },
                    transition: { delay: i * 0.1 },
                    whileHover: { scale: 1.05 },
                    children: [
                      s.jsx(b.div, {
                        animate: { y: [0, -5, 0] },
                        transition: { duration: 2, repeat: 1 / 0, delay: i * 0.3 },
                        children: s.jsx(r.icon, {
                          className: "w-8 h-8 text-cyan-400 mx-auto mb-3",
                        }),
                      }),
                      s.jsx("div", {
                        className: "text-3xl md:text-4xl font-black text-white mb-2",
                        children: r.value,
                      }),
                      s.jsx("div", { className: "text-gray-400 text-sm", children: r.label }),
                    ],
                  },
                  r.label,
                ),
              ),
            }),
          }),
          s.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-3 gap-8",
            children: t.map((r, i) =>
              s.jsxs(
                b.div,
                {
                  className: "group relative cursor-pointer",
                  initial: { opacity: 0, y: 50 },
                  whileInView: { opacity: 1, y: 0 },
                  transition: { delay: i * 0.2 },
                  whileHover: { y: -10 },
                  onClick: r.onClick,
                  children: [
                    s.jsx("div", {
                      className: `absolute -inset-0.5 bg-gradient-to-r ${r.gradient} rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm`,
                    }),
                    s.jsxs("div", {
                      className:
                        "relative bg-black/90 backdrop-blur-xl border border-white/10 rounded-3xl p-8 group-hover:border-transparent transition-all duration-500 text-center",
                      children: [
                        s.jsx(b.div, {
                          className: `w-16 h-16 bg-gradient-to-br ${r.gradient} rounded-2xl flex items-center justify-center mx-auto mb-6`,
                          animate: { rotate: [0, 5, -5, 0] },
                          transition: { duration: 4, repeat: 1 / 0 },
                          children: s.jsx(r.icon, { className: "w-8 h-8 text-white" }),
                        }),
                        s.jsx("h3", {
                          className:
                            "text-xl font-bold mb-3 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-cyan-400 group-hover:to-purple-400 group-hover:bg-clip-text transition-all duration-300",
                          children: r.title,
                        }),
                        s.jsx("p", {
                          className:
                            "text-gray-400 mb-6 group-hover:text-gray-300 transition-colors duration-300",
                          children: r.description,
                        }),
                        s.jsxs("div", {
                          className:
                            "flex items-center justify-center gap-2 text-cyan-400 group-hover:text-cyan-300 transition-colors duration-300",
                          children: [
                            s.jsx("span", { className: "font-semibold", children: "Explore" }),
                            s.jsx(b.div, {
                              animate: { x: [0, 5, 0] },
                              transition: { duration: 1.5, repeat: 1 / 0 },
                              children: s.jsx(Xt, { className: "w-4 h-4" }),
                            }),
                          ],
                        }),
                        s.jsx("div", {
                          className: `absolute inset-0 bg-gradient-to-r ${r.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 pointer-events-none rounded-3xl`,
                        }),
                      ],
                    }),
                  ],
                },
                r.id,
              ),
            ),
          }),
          s.jsxs(b.div, {
            className: "text-center mt-16",
            initial: { opacity: 0, y: 30 },
            whileInView: { opacity: 1, y: 0 },
            transition: { delay: 0.4 },
            children: [
              s.jsx("p", {
                className: "text-xl text-gray-300 mb-6",
                children: "Ready to start your creative journey?",
              }),
              s.jsxs(b.button, {
                onClick: () => e("contact"),
                className:
                  "px-8 py-4 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl font-bold text-white hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 flex items-center gap-3 mx-auto",
                whileHover: { scale: 1.05, y: -2 },
                whileTap: { scale: 0.95 },
                children: [
                  s.jsx(Zt, { className: "w-5 h-5" }),
                  "Get Started Today",
                  s.jsx(Xt, { className: "w-5 h-5" }),
                ],
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function Bj() {
  const e = [
    {
      icon: dt,
      value: "5000+",
      label: "Students Trained",
      description: "Across 50+ cities",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Yt,
      value: "98%",
      label: "Placement Rate",
      description: "Industry-leading success",
      color: "from-green-500 to-emerald-500",
    },
    {
      icon: bn,
      value: "150+",
      label: "Partner Companies",
      description: "Direct hiring",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Bt,
      value: "₹15L+",
      label: "Average Package",
      description: "Starting salaries",
      color: "from-orange-500 to-red-500",
    },
  ];
  return s.jsx("section", {
    className: "py-24 relative overflow-hidden bg-slate-900",
    children: s.jsxs("div", {
      className: "max-w-7xl mx-auto px-6 relative z-10",
      children: [
        s.jsxs("div", {
          className: "text-center mb-20",
          children: [
            s.jsxs("div", {
              className:
                "inline-flex items-center gap-3 mb-8 px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full",
              children: [
                s.jsx(jn, { className: "w-5 h-5 text-blue-400" }),
                s.jsx("span", {
                  className: "text-blue-400 font-medium",
                  children: "About DesignPhoenix",
                }),
              ],
            }),
            s.jsxs("h2", {
              className: "text-4xl md:text-6xl font-black mb-8 leading-tight",
              children: [
                s.jsx("span", { className: "text-white", children: "Building Creative Careers" }),
                s.jsx("br", {}),
                s.jsx("span", {
                  className:
                    "bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent",
                  children: "Since 2020",
                }),
              ],
            }),
            s.jsx("p", {
              className: "text-xl text-gray-300 max-w-4xl mx-auto leading-relaxed",
              children:
                "DesignPhoenix is India's leading creative education institute, empowering students with industry-relevant skills.",
            }),
          ],
        }),
        s.jsx("div", {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8",
          children: e.map((t, n) =>
            s.jsxs(
              b.div,
              {
                className:
                  "bg-white/5 border border-white/10 rounded-2xl p-8 text-center hover:bg-white/10 transition-colors",
                initial: { opacity: 0, y: 50 },
                whileInView: { opacity: 1, y: 0 },
                transition: { delay: n * 0.1 },
                children: [
                  s.jsx("div", {
                    className: `w-16 h-16 mx-auto mb-6 bg-gradient-to-r ${t.color} rounded-2xl flex items-center justify-center shadow-lg`,
                    children: s.jsx(t.icon, { className: "w-8 h-8 text-white" }),
                  }),
                  s.jsx("div", {
                    className: `text-4xl font-black mb-2 bg-gradient-to-r ${t.color} bg-clip-text text-transparent`,
                    children: t.value,
                  }),
                  s.jsx("h3", {
                    className: "text-xl font-bold text-white mb-2",
                    children: t.label,
                  }),
                  s.jsx("p", { className: "text-gray-400 text-sm", children: t.description }),
                ],
              },
              t.label,
            ),
          ),
        }),
      ],
    }),
  });
}
function Oj({ isOpen: e, onClose: t, videoTitle: n, videoUrl: r }) {
  const [i, a] = on.useState(!1),
    o = on.useRef(null),
    l = r || window.location.href,
    c = `Check out this demo video: ${n}`,
    u = async () => {
      try {
        (await navigator.clipboard.writeText(l), a(!0), setTimeout(() => a(!1), 2e3));
      } catch {
        try {
          o.current &&
            (o.current.select(),
            o.current.setSelectionRange(0, 99999),
            document.execCommand("copy"),
            a(!0),
            setTimeout(() => a(!1), 2e3));
        } catch {
          o.current &&
            (o.current.select(), alert("Please press Ctrl+C (or Cmd+C on Mac) to copy the link"));
        }
      }
    },
    d = [
      {
        name: "WhatsApp",
        icon: sr,
        color: "from-green-500 to-teal-500",
        url: `https://wa.me/?text=${encodeURIComponent(c + " " + l)}`,
      },
      {
        name: "Telegram",
        icon: P0,
        color: "from-blue-500 to-cyan-500",
        url: `https://t.me/share/url?url=${encodeURIComponent(l)}&text=${encodeURIComponent(c)}`,
      },
      {
        name: "Facebook",
        icon: Xc,
        color: "from-blue-600 to-indigo-600",
        url: `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(l)}`,
      },
      {
        name: "Twitter",
        icon: oj,
        color: "from-sky-500 to-blue-500",
        url: `https://twitter.com/intent/tweet?text=${encodeURIComponent(c)}&url=${encodeURIComponent(l)}`,
      },
      {
        name: "LinkedIn",
        icon: Yc,
        color: "from-blue-700 to-blue-600",
        url: `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(l)}`,
      },
      {
        name: "Email",
        icon: zs,
        color: "from-purple-500 to-pink-500",
        url: `mailto:?subject=${encodeURIComponent(c)}&body=${encodeURIComponent(l)}`,
      },
    ],
    h = (x) => {
      window.open(x, "_blank", "width=600,height=400");
    },
    f = (x) => {
      x.target === x.currentTarget && t();
    };
  return s.jsx(Gt, {
    children:
      e &&
      s.jsx(b.div, {
        className:
          "fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-[100] p-4",
        onClick: f,
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
        children: s.jsxs(b.div, {
          className:
            "bg-slate-900/95 border border-cyan-500/30 rounded-3xl p-8 max-w-lg w-full relative backdrop-blur-xl",
          initial: { scale: 0.9, opacity: 0, y: 20 },
          animate: { scale: 1, opacity: 1, y: 0 },
          exit: { scale: 0.9, opacity: 0, y: 20 },
          transition: { type: "spring", stiffness: 300, damping: 30 },
          children: [
            s.jsx("button", {
              onClick: t,
              className:
                "absolute top-4 right-4 w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-all duration-300 hover:rotate-90",
              children: s.jsx(xj, { className: "w-5 h-5 text-white" }),
            }),
            s.jsxs("div", {
              className: "text-center mb-8",
              children: [
                s.jsx(b.div, {
                  className:
                    "w-16 h-16 bg-gradient-to-br from-cyan-500 to-purple-500 rounded-2xl mx-auto mb-4 flex items-center justify-center",
                  animate: { rotate: [0, 360] },
                  transition: { duration: 20, repeat: 1 / 0, ease: "linear" },
                  children: s.jsx(P2, { className: "w-8 h-8 text-white" }),
                }),
                s.jsx("h3", {
                  className:
                    "text-3xl font-bold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent mb-2",
                  children: "Share Video",
                }),
                s.jsx("p", { className: "text-gray-400 text-sm", children: n }),
              ],
            }),
            s.jsx("div", {
              className: "grid grid-cols-3 gap-4 mb-6",
              children: d.map((x, y) =>
                s.jsxs(
                  b.button,
                  {
                    onClick: () => h(x.url),
                    className: "group relative",
                    initial: { opacity: 0, y: 20 },
                    animate: { opacity: 1, y: 0 },
                    transition: { delay: y * 0.05 },
                    whileHover: { scale: 1.05, y: -5 },
                    whileTap: { scale: 0.95 },
                    children: [
                      s.jsx("div", {
                        className: `absolute -inset-0.5 bg-gradient-to-r ${x.color} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 blur-sm`,
                      }),
                      s.jsxs("div", {
                        className:
                          "relative bg-black/60 backdrop-blur-sm border border-white/10 rounded-2xl p-4 group-hover:border-transparent transition-all duration-300",
                        children: [
                          s.jsx("div", {
                            className: `w-12 h-12 mx-auto bg-gradient-to-br ${x.color} rounded-xl flex items-center justify-center mb-2`,
                            children: s.jsx(x.icon, { className: "w-6 h-6 text-white" }),
                          }),
                          s.jsx("p", {
                            className: "text-xs text-white font-medium",
                            children: x.name,
                          }),
                        ],
                      }),
                    ],
                  },
                  x.name,
                ),
              ),
            }),
            s.jsxs(b.div, {
              className: "relative",
              initial: { opacity: 0, y: 20 },
              animate: { opacity: 1, y: 0 },
              transition: { delay: 0.3 },
              children: [
                s.jsx("div", {
                  className:
                    "absolute -inset-0.5 bg-gradient-to-r from-cyan-500 to-purple-500 rounded-2xl opacity-20 blur-sm",
                }),
                s.jsxs("div", {
                  className:
                    "relative bg-black/60 backdrop-blur-sm border border-white/10 rounded-2xl p-4",
                  children: [
                    s.jsx("label", {
                      className: "block text-cyan-300 text-sm font-medium mb-2",
                      children: "Share Link",
                    }),
                    s.jsxs("div", {
                      className: "flex gap-2",
                      children: [
                        s.jsx("input", {
                          type: "text",
                          value: l,
                          readOnly: !0,
                          className:
                            "flex-1 bg-black/40 border border-white/10 rounded-xl px-4 py-2 text-white text-sm focus:outline-none focus:border-cyan-500 transition-all duration-300",
                          ref: o,
                        }),
                        s.jsx(b.button, {
                          onClick: u,
                          className: `px-4 py-2 rounded-xl font-medium transition-all duration-300 flex items-center gap-2 ${i ? "bg-green-500 text-white" : "bg-gradient-to-r from-cyan-500 to-purple-500 text-white hover:shadow-lg hover:shadow-cyan-500/25"}`,
                          whileHover: { scale: 1.05 },
                          whileTap: { scale: 0.95 },
                          children: i
                            ? s.jsxs(s.Fragment, {
                                children: [s.jsx(r2, { className: "w-4 h-4" }), "Copied"],
                              })
                            : s.jsxs(s.Fragment, {
                                children: [s.jsx(d2, { className: "w-4 h-4" }), "Copy"],
                              }),
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
            s.jsx("p", {
              className: "text-center text-gray-400 text-xs mt-6",
              children: "Share this video with your network and inspire others",
            }),
          ],
        }),
      }),
  });
}
function Uj({ showSection: e }) {
  const [t, n] = N.useState("ui-ux"),
    [r, i] = N.useState(0),
    [a, o] = N.useState(!1),
    [l, c] = N.useState(!1),
    [u, d] = N.useState(!1),
    [h, f] = N.useState(!1),
    [x, y] = N.useState({ x: 0, y: 0 }),
    w = N.useRef(null),
    k = N.useRef(null);
  (N.useEffect(() => {
    const _ = (O) => {
      if (w.current) {
        const Ye = w.current.getBoundingClientRect();
        y({ x: (O.clientX - Ye.left) / Ye.width, y: (O.clientY - Ye.top) / Ye.height });
      }
    };
    return (
      document.addEventListener("mousemove", _),
      () => document.removeEventListener("mousemove", _)
    );
  }, []),
    N.useEffect(() => {
      (o(!1), d(!1), k.current && (k.current.pause(), (k.current.currentTime = 0)));
    }, [r, t]));
  const g = [
      {
        id: "ui-ux",
        title: "UI/UX Design",
        icon: vl,
        color: "from-blue-500 to-cyan-500",
        description: "Modern interface design workflows",
      },
      {
        id: "animation",
        title: "Animation & VFX",
        icon: dj,
        color: "from-purple-500 to-pink-500",
        description: "3D animation and visual effects",
      },
      {
        id: "game-dev",
        title: "Game Development",
        icon: C0,
        color: "from-green-500 to-emerald-500",
        description: "Interactive game creation",
      },
      {
        id: "motion",
        title: "Motion Graphics",
        icon: M0,
        color: "from-orange-500 to-red-500",
        description: "Dynamic motion design",
      },
    ],
    p = {
      "ui-ux": [
        {
          id: 1,
          title: "Mobile App Design Process",
          thumbnail:
            "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2JpbGUlMjBhcHAlMjBkZXNpZ24lMjBwcm9jZXNzfGVufDF8fHx8MTc1OTQ5ODM5M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
          duration: "12:45",
          views: "15.2K",
          level: "Intermediate",
          description: "Complete walkthrough of designing a modern mobile app interface",
        },
        {
          id: 2,
          title: "Design System Creation",
          thumbnail:
            "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjBzeXN0ZW0lMjBjcmVhdGlvbnxlbnwxfHx8fDE3NTk0OTgzOTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
          duration: "18:30",
          views: "8.7K",
          level: "Advanced",
          description: "Building scalable design systems for enterprise applications",
        },
        {
          id: 3,
          title: "User Research & Wireframing",
          thumbnail:
            "https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1c2VyJTIwcmVzZWFyY2glMjB3aXJlZnJhbWluZ3xlbnwxfHx8fDE3NTk0OTgzOTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4",
          duration: "15:20",
          views: "12.1K",
          level: "Beginner",
          description: "Understanding user needs and creating effective wireframes",
        },
      ],
      animation: [
        {
          id: 4,
          title: "3D Character Animation",
          thumbnail:
            "https://images.unsplash.com/photo-1633356122544-f134324a6cee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHwzZCUyMGNoYXJhY3RlciUyMGFuaW1hdGlvbnxlbnwxfHx8fDE3NTk0OTg0MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4",
          duration: "22:15",
          views: "9.4K",
          level: "Advanced",
          description: "Professional character rigging and animation techniques",
        },
        {
          id: 5,
          title: "VFX Compositing Masterclass",
          thumbnail:
            "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ZnglMjBjb21wb3NpdGluZyUyMG1hc3RlcmNsYXNzfGVufDF8fHx8MTc1OTQ5ODQwNXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
          duration: "28:40",
          views: "6.8K",
          level: "Expert",
          description: "Advanced compositing techniques for film and television",
        },
        {
          id: 6,
          title: "Motion Capture Integration",
          thumbnail:
            "https://images.unsplash.com/photo-1535223289827-42f1e9919769?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3Rpb24lMjBjYXB0dXJlJTIwaW50ZWdyYXRpb258ZW58MXx8fHwxNzU5NDk4NDA4fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          videoUrl: "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/Sintel.mp4",
          duration: "16:55",
          views: "11.3K",
          level: "Intermediate",
          description: "Using motion capture data for realistic character animation",
        },
      ],
      "game-dev": [
        {
          id: 7,
          title: "Unity Game Development",
          thumbnail:
            "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml0eSUyMGdhbWUlMjBkZXZlbG9wbWVudHxlbnwxfHx8fDE3NTk0OTg0MTF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/SubaruOutbackOnStreetAndDirt.mp4",
          duration: "35:20",
          views: "18.6K",
          level: "Intermediate",
          description: "Building a complete 2D platformer game from scratch",
        },
        {
          id: 8,
          title: "VR Game Design",
          thumbnail:
            "https://images.unsplash.com/photo-1617802690992-15d93263d3a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2ciUyMGdhbWUlMjBkZXNpZ258ZW58MXx8fHwxNzU5NDk4NDE0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4",
          duration: "24:10",
          views: "7.2K",
          level: "Advanced",
          description: "Creating immersive virtual reality gaming experiences",
        },
        {
          id: 9,
          title: "Game Physics & AI",
          thumbnail:
            "https://images.unsplash.com/photo-1542751371-adc38448a05e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1lJTIwcGh5c2ljcyUyMGFpfGVufDF8fHx8MTc1OTQ5ODQxN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/VolkswagenGTIReview.mp4",
          duration: "19:45",
          views: "13.4K",
          level: "Advanced",
          description: "Implementing realistic physics and intelligent AI behaviors",
        },
      ],
      motion: [
        {
          id: 10,
          title: "Logo Animation Techniques",
          thumbnail:
            "https://images.unsplash.com/photo-1626785774573-4b799315345d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsb2dvJTIwYW5pbWF0aW9uJTIwdGVjaG5pcXVlc3xlbnwxfHx8fDE3NTk0OTg0MjB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WeAreGoingOnBullrun.mp4",
          duration: "14:30",
          views: "16.8K",
          level: "Beginner",
          description: "Creating dynamic and engaging logo animations",
        },
        {
          id: 11,
          title: "Cinematic Motion Design",
          thumbnail:
            "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaW5lbWF0aWMlMjBtb3Rpb24lMjBkZXNpZ258ZW58MXx8fHwxNzU5NDk4NDIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/WhatCarCanYouGetForAGrand.mp4",
          duration: "31:15",
          views: "5.9K",
          level: "Expert",
          description: "Hollywood-style motion graphics for film and advertising",
        },
        {
          id: 12,
          title: "Interactive UI Animations",
          thumbnail:
            "https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnRlcmFjdGl2ZSUyMHVpJTIwYW5pbWF0aW9uc3xlbnwxfHx8fDE3NTk0OTg0MjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
          videoUrl:
            "https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4",
          duration: "20:25",
          views: "22.1K",
          level: "Intermediate",
          description: "Creating smooth and intuitive user interface animations",
        },
      ],
    }[t],
    v = p[r],
    j = g.find((_) => _.id === t),
    C = () => {
      i((_) => (_ + 1) % p.length);
    },
    M = () => {
      i((_) => (_ - 1 + p.length) % p.length);
    },
    S = () => {
      k.current && (a ? k.current.pause() : k.current.play(), o(!a));
    },
    R = () => {
      k.current && ((k.current.muted = !l), c(!l));
    },
    I = () => {
      k.current && k.current.requestFullscreen && k.current.requestFullscreen();
    },
    G = () => {
      if ((d(!u), !u)) {
        const _ = JSON.parse(localStorage.getItem("savedVideos") || "[]");
        (_.push(v.id), localStorage.setItem("savedVideos", JSON.stringify(_)));
      }
    },
    De = () => {
      f(!0);
    };
  return s.jsxs("section", {
    className: "min-h-screen py-24 relative overflow-hidden",
    ref: w,
    children: [
      s.jsxs("div", {
        className: "absolute inset-0",
        children: [
          s.jsx("div", {
            className:
              "absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-900/20 to-purple-900/20",
          }),
          s.jsx("div", {
            className: "absolute inset-0 opacity-10",
            style: {
              backgroundImage: `
              linear-gradient(rgba(34,211,238,0.2) 1px, transparent 1px),
              linear-gradient(90deg, rgba(34,211,238,0.2) 1px, transparent 1px)
            `,
              backgroundSize: "120px 120px",
              transform: `translate(${x.x * 20}px, ${x.y * 20}px)`,
            },
          }),
          [...Array(25)].map((_, O) =>
            s.jsx(
              b.div,
              {
                className: "absolute w-2 h-2 border border-cyan-400/30 rounded-full",
                style: { left: `${5 + O * 3.8}%`, top: `${15 + Math.sin(O * 0.6) * 70}%` },
                animate: {
                  scale: [1, 2, 1],
                  opacity: [0.2, 1, 0.2],
                  rotate: [0, 360],
                  borderColor: [
                    "rgba(34,211,238,0.3)",
                    "rgba(147,51,234,0.6)",
                    "rgba(34,211,238,0.3)",
                  ],
                },
                transition: { duration: 5 + Math.random() * 3, repeat: 1 / 0, delay: O * 0.2 },
              },
              O,
            ),
          ),
          s.jsx("div", {
            className: "absolute inset-0 opacity-10",
            children: [...Array(5)].map((_, O) =>
              s.jsx(
                b.div,
                {
                  className: "absolute inset-0",
                  style: {
                    background: `linear-gradient(${45 + O * 30}deg, rgba(34,211,238,0.1) 0%, transparent 50%, rgba(147,51,234,0.1) 100%)`,
                  },
                  animate: { rotate: [0, 360], scale: [1, 1.1, 1] },
                  transition: { duration: 15 + O * 5, repeat: 1 / 0, ease: "linear" },
                },
                O,
              ),
            ),
          }),
        ],
      }),
      s.jsxs("div", {
        className: "max-w-7xl mx-auto px-6 relative z-10",
        children: [
          s.jsxs(b.div, {
            className: "text-center mb-16",
            initial: { opacity: 0, y: 50 },
            animate: { opacity: 1, y: 0 },
            transition: { duration: 0.8 },
            children: [
              s.jsxs(b.button, {
                onClick: () => e("home"),
                className:
                  "inline-flex items-center gap-3 mb-8 px-6 py-3 bg-white/5 backdrop-blur-xl border border-white/20 rounded-full hover:bg-white/10 transition-all duration-300",
                whileHover: { scale: 1.05 },
                children: [
                  s.jsx(Gb, { className: "w-5 h-5 text-cyan-400" }),
                  s.jsx("span", { className: "text-white", children: "Back to Home" }),
                ],
              }),
              s.jsxs(b.div, {
                className:
                  "inline-flex items-center gap-3 mb-8 px-8 py-4 bg-black/60 backdrop-blur-xl border border-cyan-500/40 rounded-full relative",
                animate: {
                  boxShadow: [
                    "0 0 20px rgba(34,211,238,0.3)",
                    "0 0 40px rgba(147,51,234,0.5)",
                    "0 0 20px rgba(34,211,238,0.3)",
                  ],
                },
                transition: { duration: 3, repeat: 1 / 0 },
                children: [
                  s.jsx(b.div, {
                    animate: { rotate: 360 },
                    transition: { duration: 8, repeat: 1 / 0, ease: "linear" },
                    children: s.jsx(la, { className: "w-6 h-6 text-cyan-400" }),
                  }),
                  s.jsx("span", {
                    className: "text-white font-semibold text-lg",
                    children: "Interactive Demo Portal",
                  }),
                ],
              }),
              s.jsx("h1", {
                className: "text-5xl md:text-7xl font-black mb-8 leading-tight",
                children: s.jsx("span", {
                  className:
                    "bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent",
                  children: "Experience Our Courses",
                }),
              }),
              s.jsx("p", {
                className: "text-xl md:text-2xl text-gray-300 max-w-4xl mx-auto",
                children:
                  "Explore comprehensive video demonstrations across all our creative domains",
              }),
            ],
          }),
          s.jsx(b.div, {
            className: "flex justify-center mb-12",
            initial: { opacity: 0, y: 30 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.3 },
            children: s.jsx("div", {
              className: "flex bg-black/40 backdrop-blur-xl border border-white/20 rounded-3xl p-3",
              children: g.map((_, O) =>
                s.jsxs(
                  b.button,
                  {
                    onClick: () => {
                      (n(_.id), i(0));
                    },
                    className: `relative px-8 py-4 rounded-2xl font-semibold transition-all duration-300 flex items-center gap-4 ${t === _.id ? "text-white" : "text-gray-400 hover:text-white"}`,
                    whileHover: { scale: 1.05 },
                    whileTap: { scale: 0.95 },
                    children: [
                      t === _.id &&
                        s.jsx(b.div, {
                          className: `absolute inset-0 bg-gradient-to-r ${_.color} rounded-2xl opacity-20`,
                          layoutId: "activeCategory",
                          transition: { type: "spring", stiffness: 300, damping: 30 },
                        }),
                      s.jsx(b.div, {
                        animate: t === _.id ? { rotate: 360 } : {},
                        transition: { duration: 2, repeat: 1 / 0, ease: "linear" },
                        children: s.jsx(_.icon, { className: "w-6 h-6" }),
                      }),
                      s.jsxs("div", {
                        className: "text-left",
                        children: [
                          s.jsx("div", { className: "relative z-10 font-bold", children: _.title }),
                          s.jsx("div", {
                            className: "text-xs text-gray-400",
                            children: _.description,
                          }),
                        ],
                      }),
                    ],
                  },
                  _.id,
                ),
              ),
            }),
          }),
          s.jsxs("div", {
            className: "grid lg:grid-cols-3 gap-8 mb-12",
            children: [
              s.jsxs(b.div, {
                className: "lg:col-span-2",
                initial: { opacity: 0, x: -50 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.5 },
                children: [
                  s.jsxs("div", {
                    className: "relative",
                    children: [
                      s.jsx(b.div, {
                        className: `absolute -inset-1 bg-gradient-to-r ${j?.color} rounded-3xl opacity-30 blur-sm`,
                        animate: { scale: [1, 1.02, 1], opacity: [0.3, 0.5, 0.3] },
                        transition: { duration: 4, repeat: 1 / 0 },
                      }),
                      s.jsx("div", {
                        className:
                          "relative bg-black/80 backdrop-blur-xl border border-white/20 rounded-3xl p-2",
                        children: s.jsxs("div", {
                          className: "relative aspect-video bg-black rounded-2xl overflow-hidden",
                          children: [
                            s.jsx("video", {
                              ref: k,
                              className: "w-full h-full object-cover",
                              poster: v.thumbnail,
                              src: v.videoUrl,
                              loop: !0,
                              children: "Your browser does not support the video tag.",
                            }),
                            s.jsx("div", {
                              className:
                                "absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40 flex items-center justify-center",
                              children: s.jsx(b.button, {
                                onClick: S,
                                className:
                                  "w-20 h-20 bg-white/20 backdrop-blur-sm border border-white/30 rounded-full flex items-center justify-center hover:bg-white/30 transition-all duration-300",
                                whileHover: { scale: 1.1 },
                                whileTap: { scale: 0.9 },
                                children: a
                                  ? s.jsx(F2, { className: "w-8 h-8 text-white" })
                                  : s.jsx(ci, { className: "w-8 h-8 text-white ml-1" }),
                              }),
                            }),
                            s.jsx("div", {
                              className: "absolute top-4 left-4",
                              children: s.jsxs("div", {
                                className:
                                  "flex items-center gap-2 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full",
                                children: [
                                  s.jsx("div", {
                                    className: `w-2 h-2 ${a ? "bg-red-500 animate-pulse" : "bg-gray-500"} rounded-full`,
                                  }),
                                  s.jsx("span", {
                                    className: "text-white text-sm font-medium",
                                    children: a ? "Playing" : "Paused",
                                  }),
                                ],
                              }),
                            }),
                            s.jsxs("div", {
                              className: "absolute top-4 right-4 flex gap-2",
                              children: [
                                s.jsx(b.button, {
                                  onClick: R,
                                  className:
                                    "w-10 h-10 bg-black/60 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-black/80 transition-all duration-300",
                                  whileHover: { scale: 1.1 },
                                  children: l
                                    ? s.jsx(pj, { className: "w-4 h-4 text-white" })
                                    : s.jsx(hj, { className: "w-4 h-4 text-white" }),
                                }),
                                s.jsx(b.button, {
                                  onClick: I,
                                  className:
                                    "w-10 h-10 bg-black/60 backdrop-blur-sm border border-white/20 rounded-full flex items-center justify-center hover:bg-black/80 transition-all duration-300",
                                  whileHover: { scale: 1.1 },
                                  children: s.jsx(R2, { className: "w-4 h-4 text-white" }),
                                }),
                              ],
                            }),
                          ],
                        }),
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className: "flex items-center justify-between mt-6",
                    children: [
                      s.jsxs(b.button, {
                        onClick: M,
                        className:
                          "flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl hover:bg-white/20 transition-all duration-300",
                        whileHover: { scale: 1.05 },
                        whileTap: { scale: 0.95 },
                        children: [
                          s.jsx(S0, { className: "w-5 h-5" }),
                          s.jsx("span", {
                            className: "text-white font-medium",
                            children: "Previous",
                          }),
                        ],
                      }),
                      s.jsx("div", {
                        className: "flex gap-3",
                        children: p.map((_, O) =>
                          s.jsx(
                            b.button,
                            {
                              onClick: () => i(O),
                              className: `w-3 h-3 rounded-full transition-all duration-300 ${O === r ? `bg-gradient-to-r ${j?.color}` : "bg-white/30 hover:bg-white/50"}`,
                              whileHover: { scale: 1.2 },
                            },
                            O,
                          ),
                        ),
                      }),
                      s.jsxs(b.button, {
                        onClick: C,
                        className:
                          "flex items-center gap-3 px-6 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl hover:bg-white/20 transition-all duration-300",
                        whileHover: { scale: 1.05 },
                        whileTap: { scale: 0.95 },
                        children: [
                          s.jsx("span", { className: "text-white font-medium", children: "Next" }),
                          s.jsx(a2, { className: "w-5 h-5" }),
                        ],
                      }),
                    ],
                  }),
                ],
              }),
              s.jsxs(b.div, {
                className: "space-y-6",
                initial: { opacity: 0, x: 50 },
                animate: { opacity: 1, x: 0 },
                transition: { delay: 0.7 },
                children: [
                  s.jsxs("div", {
                    className:
                      "bg-black/40 backdrop-blur-xl border border-white/20 rounded-3xl p-6",
                    children: [
                      s.jsx("h3", {
                        className: "text-2xl font-bold text-white mb-3",
                        children: v.title,
                      }),
                      s.jsx("p", {
                        className: "text-gray-300 mb-6 leading-relaxed",
                        children: v.description,
                      }),
                      s.jsxs("div", {
                        className: "grid grid-cols-2 gap-4 mb-6",
                        children: [
                          s.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [
                              s.jsx(li, { className: "w-5 h-5 text-cyan-400" }),
                              s.jsx("span", { className: "text-white", children: v.duration }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [
                              s.jsx(_s, { className: "w-5 h-5 text-green-400" }),
                              s.jsx("span", { className: "text-white", children: v.views }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [
                              s.jsx(jn, { className: "w-5 h-5 text-yellow-400" }),
                              s.jsx("span", { className: "text-white", children: v.level }),
                            ],
                          }),
                          s.jsxs("div", {
                            className: "flex items-center gap-3",
                            children: [
                              s.jsx(dt, { className: "w-5 h-5 text-purple-400" }),
                              s.jsx("span", { className: "text-white", children: "Live" }),
                            ],
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "flex gap-3",
                        children: [
                          s.jsx(b.button, {
                            onClick: G,
                            className: `flex-1 px-4 py-3 ${u ? "bg-gradient-to-r from-green-500 to-emerald-500" : "bg-gradient-to-r from-cyan-500 to-blue-500"} rounded-2xl font-medium text-white hover:shadow-lg hover:shadow-cyan-500/25 transition-all duration-300 flex items-center justify-center gap-2`,
                            whileHover: { scale: 1.02 },
                            whileTap: { scale: 0.98 },
                            children: u
                              ? s.jsxs(s.Fragment, {
                                  children: [s.jsx(gl, { className: "w-4 h-4" }), "Saved"],
                                })
                              : s.jsxs(s.Fragment, {
                                  children: [s.jsx(xl, { className: "w-4 h-4" }), "Save"],
                                }),
                          }),
                          s.jsxs(b.button, {
                            onClick: De,
                            className:
                              "flex-1 px-4 py-3 bg-white/10 backdrop-blur-sm border border-white/20 rounded-2xl font-medium text-white hover:bg-white/20 transition-all duration-300 flex items-center justify-center gap-2",
                            whileHover: { scale: 1.02 },
                            whileTap: { scale: 0.98 },
                            children: [s.jsx(K2, { className: "w-4 h-4" }), "Share"],
                          }),
                        ],
                      }),
                    ],
                  }),
                  s.jsxs("div", {
                    className:
                      "bg-black/40 backdrop-blur-xl border border-white/20 rounded-3xl p-6",
                    children: [
                      s.jsxs("h4", {
                        className: "text-lg font-bold text-white mb-4",
                        children: ["More in ", j?.title],
                      }),
                      s.jsx("div", {
                        className: "space-y-3",
                        children: p
                          .filter((_, O) => O !== r)
                          .slice(0, 2)
                          .map((_, O) =>
                            s.jsxs(
                              b.div,
                              {
                                className:
                                  "flex gap-3 p-3 bg-white/5 rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer",
                                whileHover: { scale: 1.02 },
                                onClick: () => i(p.findIndex((Ye) => Ye.id === _.id)),
                                children: [
                                  s.jsx("div", {
                                    className:
                                      "w-16 h-12 bg-gradient-to-br from-gray-700 to-gray-800 rounded-lg flex items-center justify-center",
                                    children: s.jsx(ci, { className: "w-4 h-4 text-white" }),
                                  }),
                                  s.jsxs("div", {
                                    className: "flex-1",
                                    children: [
                                      s.jsx("h5", {
                                        className: "text-sm font-medium text-white mb-1",
                                        children: _.title,
                                      }),
                                      s.jsxs("div", {
                                        className: "flex items-center gap-3 text-xs text-gray-400",
                                        children: [
                                          s.jsx("span", { children: _.duration }),
                                          s.jsx("span", { children: "•" }),
                                          s.jsx("span", { children: _.views }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              },
                              _.id,
                            ),
                          ),
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),
        ],
      }),
      s.jsx(Oj, { isOpen: h, onClose: () => f(!1), videoTitle: v.title, videoUrl: v.videoUrl }),
    ],
  });
}
function $j({}) {
  const [e, t] = N.useState("all"),
    [n, r] = N.useState(""),
    [i, a] = N.useState([]),
    [o, l] = N.useState(null),
    c = [
      {
        id: 1,
        title: "The Future of AVGC in India: Opportunities and Growth in 2025",
        excerpt:
          "Explore how India is becoming a global hub for Animation, VFX, Gaming, and Comics with government initiatives and industry growth.",
        content: `India's AVGC sector is witnessing unprecedented growth, driven by government initiatives, global collaborations, and technological advancements. With the National Centre of Excellence for AVGC and the increasing demand for visual content, the industry is projected to reach $95 billion by 2030.

Key Growth Areas:
- Animation studios are partnering with major Hollywood and international productions
- Gaming industry growing at 38% CAGR with mobile gaming leading the charge
- VFX sector contributing to major global blockbusters
- Comics and digital art finding new audiences through webcomics and NFTs

Career Opportunities:
The AVGC sector offers diverse career paths from character designers to technical directors, with average salaries ranging from ₹3-15 lakhs for entry-level to ₹25+ lakhs for experienced professionals. The demand for skilled professionals far exceeds supply, creating excellent opportunities for trained individuals.

Government Support:
The government's AVGC Promotion Task Force and various state-level initiatives are providing infrastructure, tax benefits, and skill development programs to nurture talent and attract global investments.`,
        category: "AVGC",
        image:
          "https://images.unsplash.com/photo-1750727769935-978b2f48f49f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbmltYXRpb24lMjBzdHVkaW8lMjBjcmVhdGl2ZXxlbnwxfHx8fDE3NjYwNTg2NTl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        author: "Rajesh Kumar",
        date: "Dec 15, 2024",
        readTime: "8 min",
        views: "12.5K",
        comments: 45,
        trending: !0,
      },
      {
        id: 2,
        title: "Mastering Video Editing: Essential Skills for Modern Content Creators",
        excerpt:
          "From basic cuts to advanced color grading, learn the video editing skills that will set you apart in the competitive content creation landscape.",
        content: `Video editing has evolved from a technical skill to an art form that combines storytelling, pacing, and visual aesthetics. Modern content creators need to master both traditional editing techniques and emerging technologies.

Essential Skills for 2025:
- Non-linear editing with Adobe Premiere Pro, Final Cut Pro, and DaVinci Resolve
- Color grading and correction for cinematic looks
- Motion graphics integration using After Effects
- Audio design and mixing for professional quality
- AI-powered editing tools and workflow optimization

Industry Trends:
The rise of short-form content, vertical video, and interactive experiences requires editors to adapt quickly. Understanding platform-specific requirements for YouTube, Instagram, and TikTok is crucial.

Software Mastery:
Professional editors typically specialize in one or two primary tools while maintaining familiarity with multiple platforms. DaVinci Resolve has become industry-standard for color grading, while Adobe Premiere Pro remains the most versatile editing suite.

Career Path:
Entry-level video editors can earn ₹2-4 lakhs annually, while experienced professionals with specialized skills command ₹8-20+ lakhs. Freelance editors often earn more through project-based work.`,
        category: "Video Editing",
        image:
          "https://images.unsplash.com/photo-1744686912094-5a25e7c329b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aWRlbyUyMGVkaXRpbmclMjBwcm9kdWN0aW9ufGVufDF8fHx8MTc2NTk1MzE3MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        author: "Priya Sharma",
        date: "Dec 12, 2024",
        readTime: "10 min",
        views: "18.2K",
        comments: 67,
        trending: !0,
      },
      {
        id: 3,
        title: "Design Systems 2025: Building Scalable UI/UX Frameworks",
        excerpt:
          "Learn how leading companies create and maintain design systems that ensure consistency and accelerate product development.",
        content: `Design systems have become essential for modern product development, enabling teams to create consistent, scalable, and accessible user experiences across multiple platforms and products.

Components of a Design System:
- Design tokens for colors, typography, spacing, and other foundational elements
- Component libraries with documented usage guidelines
- Accessibility standards and WCAG compliance
- Design patterns and interaction guidelines
- Code repositories for developers

Implementation Best Practices:
Start with an audit of existing designs, establish a governance model, and build incrementally. Leading companies like Airbnb, Google, and IBM have open-sourced their design systems, providing valuable learning resources.

Tools and Technologies:
Figma has become the industry standard for design system creation and collaboration. Combined with tools like Storybook for documentation and testing, teams can maintain robust design systems that scale with organizational growth.

Career Impact:
Design system specialists are in high demand, with salaries ranging from ₹8-25 lakhs for mid to senior-level positions. This specialization combines design thinking with technical implementation skills.`,
        category: "Design",
        image:
          "https://images.unsplash.com/photo-1622784043149-82f7c74f8678?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkZXNpZ24lMjB0aGlua2luZyUyMGNyZWF0aXZlfGVufDF8fHx8MTc2NjAwNzI5MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        author: "Arjun Mehta",
        date: "Dec 10, 2024",
        readTime: "12 min",
        views: "9.8K",
        comments: 34,
        trending: !1,
      },
      {
        id: 4,
        title: "VFX Industry Insights: From Pre-Production to Final Render",
        excerpt:
          "Behind the scenes of modern VFX production, exploring workflows, tools, and techniques used in blockbuster films and streaming content.",
        content: `The VFX industry has transformed entertainment, enabling filmmakers to create impossible worlds and bring imagination to life. Modern VFX production involves complex pipelines, cutting-edge technology, and collaborative teams.

VFX Pipeline Stages:
- Pre-visualization and concept development
- Asset creation including 3D modeling and texturing
- Animation and rigging
- Lighting and rendering
- Compositing and final color correction

Industry-Standard Tools:
Autodesk Maya remains the primary 3D software for character animation and modeling. Houdini dominates in procedural effects and simulations. Nuke is the industry standard for compositing, while Arnold and RenderMan lead in rendering.

Real-World Applications:
Indian VFX studios are contributing to major global productions including Marvel films, Netflix series, and international commercials. The industry requires skilled professionals in specialized roles from matchmove artists to compositing supervisors.

Career Opportunities:
Entry-level positions start at ₹3-5 lakhs, while experienced VFX artists and supervisors earn ₹15-40+ lakhs annually. Many professionals work remotely for international studios, earning competitive global rates.`,
        category: "AVGC",
        image:
          "https://images.unsplash.com/photo-1740174459691-5b93c2fa0592?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxWRlglMjB2aXN1YWwlMjBlZmZlY3RzfGVufDF8fHx8MTc2NjA1ODY2MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        author: "Sneha Patel",
        date: "Dec 8, 2024",
        readTime: "15 min",
        views: "15.3K",
        comments: 52,
        trending: !0,
      },
      {
        id: 5,
        title: "Game Development in India: Unity vs Unreal Engine Comparison",
        excerpt:
          "Choosing the right game engine for your project? We compare the two leading platforms and their applications in the Indian gaming market.",
        content: `The Indian gaming industry is experiencing explosive growth, with mobile gaming leading the charge. Choosing between Unity and Unreal Engine is a crucial decision that impacts development workflow, performance, and career opportunities.

Unity Advantages:
- Easier learning curve for beginners
- Excellent for mobile game development
- Large asset store and community support
- Cross-platform deployment
- Widely used in Indian game studios

Unreal Engine Strengths:
- Superior graphics and visual fidelity
- Blueprint visual scripting system
- Free to use until revenue threshold
- AAA game development standard
- Excellent for PC and console games

Indian Market Context:
Mobile gaming dominates the Indian market, making Unity the more common choice for local studios. However, as console and PC gaming grows, Unreal Engine expertise becomes increasingly valuable.

Career Perspectives:
Unity developers are in higher demand due to mobile market dominance, with salaries ranging from ₹3-12 lakhs. Unreal Engine specialists, being rarer, can command ₹5-18+ lakhs, especially in emerging AAA game development sectors.`,
        category: "AVGC",
        image:
          "https://images.unsplash.com/photo-1759139681761-852dd24340df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYW1lJTIwZGV2ZWxvcG1lbnQlMjBjb2Rpbmd8ZW58MXx8fHwxNzY2MDQ3NjM5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        author: "Vikram Singh",
        date: "Dec 5, 2024",
        readTime: "11 min",
        views: "11.7K",
        comments: 41,
        trending: !1,
      },
      {
        id: 6,
        title: "UI/UX Design Trends Shaping Digital Products in 2025",
        excerpt:
          "From AI-powered interfaces to immersive experiences, discover the design trends that will define user experiences in the coming year.",
        content: `The UI/UX design landscape is rapidly evolving, driven by technological advancement, changing user expectations, and the integration of AI and machine learning into everyday digital products.

Key Trends for 2025:
- AI-powered personalization and adaptive interfaces
- Immersive 3D experiences and spatial computing
- Voice and conversational UI integration
- Minimalist design with bold typography
- Dark mode as standard, not optional
- Micro-interactions and delightful details

Accessibility First:
Modern design prioritizes inclusive experiences from the start. WCAG compliance is no longer optional, and designers must consider diverse user needs including visual, auditory, motor, and cognitive abilities.

Tools and Skills:
Figma continues to dominate collaborative design workflows. Prototyping tools like Framer and ProtoPie enable realistic interactive demos. Understanding design systems, component libraries, and design tokens is essential.

Industry Demand:
UI/UX designers are among the most sought-after professionals in tech. Entry-level designers earn ₹3-6 lakhs, while senior designers and design managers command ₹12-30+ lakhs. Product designers with strong UX research skills are especially valued.`,
        category: "Design",
        image:
          "https://images.unsplash.com/photo-1609921212029-bb5a28e60960?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFwaGljJTIwZGVzaWduJTIwd29ya3NwYWNlfGVufDF8fHx8MTc2NjA0NzUwOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
        author: "Ananya Desai",
        date: "Dec 3, 2024",
        readTime: "9 min",
        views: "14.1K",
        comments: 38,
        trending: !0,
      },
    ],
    u = [
      { id: "all", label: "All Posts", count: c.length },
      { id: "AVGC", label: "AVGC Industry", count: c.filter((f) => f.category === "AVGC").length },
      { id: "Design", label: "Design", count: c.filter((f) => f.category === "Design").length },
      {
        id: "Video Editing",
        label: "Video Editing",
        count: c.filter((f) => f.category === "Video Editing").length,
      },
    ],
    d = c.filter((f) => {
      const x = e === "all" || f.category === e,
        y =
          f.title.toLowerCase().includes(n.toLowerCase()) ||
          f.excerpt.toLowerCase().includes(n.toLowerCase());
      return x && y;
    }),
    h = (f) => {
      a((x) => (x.includes(f) ? x.filter((y) => y !== f) : [...x, f]));
    };
  return s.jsxs("section", {
    id: "blog",
    className:
      "min-h-screen py-24 relative overflow-hidden bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900",
    children: [
      s.jsxs("div", {
        className: "max-w-7xl mx-auto px-5 relative z-10",
        children: [
          s.jsxs(b.div, {
            className: "text-center mb-16",
            initial: { opacity: 0, y: 50 },
            whileInView: { opacity: 1, y: 0 },
            transition: { duration: 0.8 },
            children: [
              s.jsxs("div", {
                className:
                  "inline-flex items-center gap-3 mb-6 px-6 py-3 bg-white/5 backdrop-blur-sm border border-white/10 rounded-full",
                children: [
                  s.jsx(Bt, { className: "w-5 h-5 text-cyan-400" }),
                  s.jsx("span", {
                    className: "text-white font-medium",
                    children: "Industry Insights",
                  }),
                ],
              }),
              s.jsx("h2", {
                className: "text-5xl md:text-7xl font-black mb-8 leading-tight text-white",
                children: "Creative Industry Blog",
              }),
              s.jsx("p", {
                className: "text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed",
                children:
                  "Stay updated with the latest trends, insights, and opportunities in AVGC, Design, and Video Editing",
              }),
            ],
          }),
          s.jsxs(b.div, {
            className: "mb-12",
            initial: { opacity: 0, y: 20 },
            whileInView: { opacity: 1, y: 0 },
            transition: { delay: 0.2 },
            children: [
              s.jsxs("div", {
                className: "flex flex-col md:flex-row gap-4 items-center justify-between mb-8",
                children: [
                  s.jsxs("div", {
                    className: "relative w-full md:w-96",
                    children: [
                      s.jsx(Tf, {
                        className: "absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400",
                      }),
                      s.jsx("input", {
                        type: "text",
                        placeholder: "Search articles...",
                        value: n,
                        onChange: (f) => r(f.target.value),
                        className:
                          "w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-cyan-500 transition-all",
                      }),
                    ],
                  }),
                  s.jsxs("button", {
                    className:
                      "flex items-center gap-2 px-4 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all",
                    children: [
                      s.jsx(b2, { className: "w-5 h-5 text-cyan-400" }),
                      s.jsx("span", { className: "text-white", children: "Filters" }),
                    ],
                  }),
                ],
              }),
              s.jsx("div", {
                className: "flex flex-wrap gap-3",
                children: u.map((f) =>
                  s.jsxs(
                    b.button,
                    {
                      onClick: () => t(f.id),
                      className: `px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${e === f.id ? "bg-gradient-to-r from-cyan-500 to-blue-500 text-white" : "bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10"}`,
                      whileHover: { scale: 1.05 },
                      whileTap: { scale: 0.95 },
                      children: [f.label, " (", f.count, ")"],
                    },
                    f.id,
                  ),
                ),
              }),
            ],
          }),
          s.jsx("div", {
            className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16",
            children: s.jsx(Gt, {
              children: d.map((f, x) =>
                s.jsxs(
                  b.article,
                  {
                    className:
                      "group relative bg-slate-800/50 backdrop-blur-sm border border-white/10 rounded-2xl overflow-hidden hover:border-cyan-500/50 transition-all duration-300 cursor-pointer",
                    initial: { opacity: 0, y: 50 },
                    animate: { opacity: 1, y: 0 },
                    exit: { opacity: 0, y: -50 },
                    transition: { delay: x * 0.1 },
                    onClick: () => l(f),
                    children: [
                      s.jsxs("div", {
                        className: "relative h-48 overflow-hidden",
                        children: [
                          s.jsx(kn, {
                            src: f.image,
                            alt: f.title,
                            className:
                              "w-full h-full object-cover transition-transform duration-700 group-hover:scale-110",
                          }),
                          s.jsx("div", {
                            className:
                              "absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent",
                          }),
                          s.jsx("div", {
                            className:
                              "absolute top-4 left-4 px-3 py-1 bg-cyan-500/90 backdrop-blur-sm rounded-full text-xs font-bold text-white",
                            children: f.category,
                          }),
                          f.trending &&
                            s.jsxs("div", {
                              className:
                                "absolute top-4 right-4 px-3 py-1 bg-orange-500/90 backdrop-blur-sm rounded-full text-xs font-bold text-white flex items-center gap-1",
                              children: [s.jsx(Bt, { className: "w-3 h-3" }), "Trending"],
                            }),
                          s.jsx("button", {
                            onClick: (y) => {
                              (y.stopPropagation(), h(f.id));
                            },
                            className:
                              "absolute bottom-4 right-4 w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center hover:bg-black/80 transition-all",
                            children: i.includes(f.id)
                              ? s.jsx(gl, { className: "w-5 h-5 text-cyan-400" })
                              : s.jsx(xl, { className: "w-5 h-5 text-white" }),
                          }),
                        ],
                      }),
                      s.jsxs("div", {
                        className: "p-6",
                        children: [
                          s.jsxs("div", {
                            className: "flex items-center gap-4 mb-4 text-sm text-gray-400",
                            children: [
                              s.jsxs("div", {
                                className: "flex items-center gap-1",
                                children: [
                                  s.jsx(jf, { className: "w-4 h-4" }),
                                  s.jsx("span", { children: f.date }),
                                ],
                              }),
                              s.jsxs("div", {
                                className: "flex items-center gap-1",
                                children: [
                                  s.jsx(li, { className: "w-4 h-4" }),
                                  s.jsx("span", { children: f.readTime }),
                                ],
                              }),
                            ],
                          }),
                          s.jsx("h3", {
                            className:
                              "text-xl font-bold mb-3 text-white group-hover:text-cyan-400 transition-colors line-clamp-2",
                            children: f.title,
                          }),
                          s.jsx("p", {
                            className: "text-gray-400 mb-6 leading-relaxed text-sm line-clamp-3",
                            children: f.excerpt,
                          }),
                          s.jsxs("div", {
                            className:
                              "flex items-center justify-between pt-4 border-t border-white/10",
                            children: [
                              s.jsxs("div", {
                                className: "flex items-center gap-2",
                                children: [
                                  s.jsx(Mf, { className: "w-4 h-4 text-gray-400" }),
                                  s.jsx("span", {
                                    className: "text-sm text-gray-300",
                                    children: f.author,
                                  }),
                                ],
                              }),
                              s.jsxs("div", {
                                className: "flex items-center gap-4 text-sm text-gray-400",
                                children: [
                                  s.jsxs("div", {
                                    className: "flex items-center gap-1",
                                    children: [
                                      s.jsx(_s, { className: "w-4 h-4" }),
                                      s.jsx("span", { children: f.views }),
                                    ],
                                  }),
                                  s.jsxs("div", {
                                    className: "flex items-center gap-1",
                                    children: [
                                      s.jsx(sr, { className: "w-4 h-4" }),
                                      s.jsx("span", { children: f.comments }),
                                    ],
                                  }),
                                ],
                              }),
                            ],
                          }),
                        ],
                      }),
                      s.jsx("div", {
                        className:
                          "absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none",
                      }),
                    ],
                  },
                  f.id,
                ),
              ),
            }),
          }),
          d.length === 0 &&
            s.jsxs(b.div, {
              className: "text-center py-20",
              initial: { opacity: 0 },
              animate: { opacity: 1 },
              children: [
                s.jsx(Tf, { className: "w-16 h-16 text-gray-600 mx-auto mb-4" }),
                s.jsx("h3", {
                  className: "text-2xl font-bold text-white mb-2",
                  children: "No articles found",
                }),
                s.jsx("p", {
                  className: "text-gray-400",
                  children: "Try adjusting your search or filters",
                }),
              ],
            }),
        ],
      }),
      s.jsx(Gt, {
        children:
          o &&
          s.jsx("div", {
            className:
              "fixed inset-0 bg-black/90 backdrop-blur-sm flex items-center justify-center z-50 p-4 overflow-y-auto",
            onClick: () => l(null),
            children: s.jsxs(b.div, {
              className:
                "bg-slate-900 border border-cyan-500/30 rounded-2xl max-w-4xl w-full my-8 relative",
              initial: { scale: 0.9, opacity: 0, y: 50 },
              animate: { scale: 1, opacity: 1, y: 0 },
              exit: { scale: 0.9, opacity: 0, y: 50 },
              transition: { type: "spring", stiffness: 300, damping: 30 },
              onClick: (f) => f.stopPropagation(),
              children: [
                s.jsx("button", {
                  onClick: () => l(null),
                  className:
                    "absolute top-4 right-4 z-10 w-10 h-10 bg-black/60 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-black/80 transition-all",
                  children: "×",
                }),
                s.jsxs("div", {
                  className: "relative h-80 overflow-hidden rounded-t-2xl",
                  children: [
                    s.jsx(kn, {
                      src: o.image,
                      alt: o.title,
                      className: "w-full h-full object-cover",
                    }),
                    s.jsx("div", {
                      className:
                        "absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent",
                    }),
                    s.jsxs("div", {
                      className: "absolute bottom-6 left-6 right-6",
                      children: [
                        s.jsxs("div", {
                          className: "flex items-center gap-3 mb-4",
                          children: [
                            s.jsx("span", {
                              className:
                                "px-3 py-1 bg-cyan-500/90 backdrop-blur-sm rounded-full text-xs font-bold text-white",
                              children: o.category,
                            }),
                            o.trending &&
                              s.jsxs("span", {
                                className:
                                  "px-3 py-1 bg-orange-500/90 backdrop-blur-sm rounded-full text-xs font-bold text-white flex items-center gap-1",
                                children: [s.jsx(Bt, { className: "w-3 h-3" }), "Trending"],
                              }),
                          ],
                        }),
                        s.jsx("h2", {
                          className: "text-3xl md:text-4xl font-black text-white mb-4",
                          children: o.title,
                        }),
                        s.jsxs("div", {
                          className: "flex flex-wrap items-center gap-4 text-sm text-gray-300",
                          children: [
                            s.jsxs("div", {
                              className: "flex items-center gap-2",
                              children: [
                                s.jsx(Mf, { className: "w-4 h-4" }),
                                s.jsx("span", { children: o.author }),
                              ],
                            }),
                            s.jsxs("div", {
                              className: "flex items-center gap-2",
                              children: [
                                s.jsx(jf, { className: "w-4 h-4" }),
                                s.jsx("span", { children: o.date }),
                              ],
                            }),
                            s.jsxs("div", {
                              className: "flex items-center gap-2",
                              children: [
                                s.jsx(li, { className: "w-4 h-4" }),
                                s.jsxs("span", { children: [o.readTime, " read"] }),
                              ],
                            }),
                            s.jsxs("div", {
                              className: "flex items-center gap-2",
                              children: [
                                s.jsx(_s, { className: "w-4 h-4" }),
                                s.jsxs("span", { children: [o.views, " views"] }),
                              ],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
                s.jsxs("div", {
                  className: "p-8",
                  children: [
                    s.jsx("div", {
                      className: "prose prose-invert prose-lg max-w-none",
                      children: o.content
                        .split(
                          `

`,
                        )
                        .map((f, x) =>
                          s.jsx(
                            "p",
                            {
                              className: "text-gray-300 mb-4 leading-relaxed whitespace-pre-line",
                              children: f,
                            },
                            x,
                          ),
                        ),
                    }),
                    s.jsxs("div", {
                      className: "flex items-center gap-4 mt-8 pt-8 border-t border-white/10",
                      children: [
                        s.jsx("button", {
                          onClick: () => h(o.id),
                          className:
                            "flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all",
                          children: i.includes(o.id)
                            ? s.jsxs(s.Fragment, {
                                children: [
                                  s.jsx(gl, { className: "w-5 h-5 text-cyan-400" }),
                                  s.jsx("span", { className: "text-cyan-400", children: "Saved" }),
                                ],
                              })
                            : s.jsxs(s.Fragment, {
                                children: [
                                  s.jsx(xl, { className: "w-5 h-5 text-white" }),
                                  s.jsx("span", { className: "text-white", children: "Save" }),
                                ],
                              }),
                        }),
                        s.jsxs("button", {
                          className:
                            "flex items-center gap-2 px-6 py-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-all",
                          children: [
                            s.jsx(Y2, { className: "w-5 h-5 text-white" }),
                            s.jsx("span", { className: "text-white", children: "Share" }),
                          ],
                        }),
                        s.jsxs("button", {
                          className:
                            "flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-xl hover:shadow-lg hover:shadow-cyan-500/25 transition-all ml-auto",
                          children: [
                            s.jsx(sr, { className: "w-5 h-5 text-white" }),
                            s.jsxs("span", {
                              className: "text-white",
                              children: ["Comment (", o.comments, ")"],
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                }),
              ],
            }),
          }),
      }),
    ],
  });
}
const Wj = {
  users: [
    { id: 1, email: "admin@designphoenix.com", password: "admin123", role: "admin", name: "Admin" },
  ],
  students: [
    {
      id: 1,
      name: "Priya Sharma",
      email: "priya@email.com",
      course: "UI/UX Design",
      status: "Active",
    },
    { id: 2, name: "Rahul Kumar", email: "rahul@email.com", course: "AVGC", status: "Active" },
    {
      id: 3,
      name: "Sneha Patel",
      email: "sneha@email.com",
      course: "Game Development",
      status: "Completed",
    },
  ],
  courses: [
    { id: 1, name: "3D Animation & VFX Pro", duration: "6 Months", price: "₹75,000", enrolled: 45 },
    {
      id: 2,
      name: "UI/UX Design Professional",
      duration: "5 Months",
      price: "₹65,000",
      enrolled: 62,
    },
    { id: 3, name: "Game Development", duration: "8 Months", price: "₹85,000", enrolled: 38 },
  ],
  inquiries: [],
};
function Gj() {
  const [e, t] = N.useState(null),
    [n, r] = N.useState(Wj),
    [i, a] = N.useState(null),
    [o, l] = N.useState("home"),
    [c, u] = N.useState(null);
  (N.useEffect(() => {
    const p = localStorage.getItem("currentUser");
    p && t(JSON.parse(p));
    const v = localStorage.getItem("designPhoenixDB");
    v && r(JSON.parse(v));
  }, []),
    N.useEffect(() => {
      localStorage.setItem("designPhoenixDB", JSON.stringify(n));
    }, [n]));
  const d = (p, v) => {
      const j = n.users.find((C) => C.email === p && C.password === v);
      return j ? (t(j), localStorage.setItem("currentUser", JSON.stringify(j)), a(null), !0) : !1;
    },
    h = (p) => {
      const v = { id: n.users.length + 1, ...p, role: "student" };
      (r((j) => ({ ...j, users: [...j.users, v] })),
        t(v),
        localStorage.setItem("currentUser", JSON.stringify(v)),
        a(null));
    },
    f = () => {
      (t(null), localStorage.removeItem("currentUser"), l("home"));
    },
    x = (p) => {
      const v = {
        id: Date.now(),
        ...p,
        date: new Date().toISOString().split("T")[0],
        status: "New",
      };
      r((j) => ({ ...j, inquiries: [...j.inquiries, v] }));
    },
    y = (p) => {
      l(p);
    },
    w = (p) => {
      a(p);
    },
    k = () => {
      a(null);
    },
    g = (p) => {
      (u(p), l("service-detail"));
    },
    m = () => {
      (u(null), l("home"));
    };
  return e?.role === "admin" && o === "admin"
    ? s.jsx(_j, { database: n, setDatabase: r, logout: f, showSection: y })
    : s.jsxs("div", {
        className: "min-h-screen bg-slate-900 text-white relative overflow-x-hidden",
        children: [
          s.jsxs("div", {
            className: "fixed inset-0 pointer-events-none z-0",
            children: [
              s.jsx("div", {
                className:
                  "absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-cyan-500/10",
              }),
              s.jsx("div", {
                className:
                  "absolute top-1/4 left-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl",
              }),
              s.jsx("div", {
                className:
                  "absolute bottom-1/4 right-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl",
              }),
              s.jsx("div", {
                className:
                  "absolute top-1/2 left-1/2 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl",
              }),
            ],
          }),
          s.jsxs("div", {
            className: "relative z-10",
            children: [
              s.jsx(sy, { currentUser: e, showSection: y, openModal: w, logout: f }),
              o === "home" &&
                s.jsxs(s.Fragment, {
                  children: [
                    s.jsx(bj, { openModal: w, showSection: y }),
                    s.jsx(Bj, {}),
                    s.jsx(Hj, { showSection: y }),
                  ],
                }),
              o === "courses" && s.jsx(Nj, { openModal: w, showSection: y }),
              o === "features" && s.jsx(jj, { onServiceClick: g }),
              o === "testimonials" && s.jsx(kj, {}),
              o === "contact" && s.jsx(Sj, { addInquiry: x }),
              o === "service-detail" && c && s.jsx(zj, { service: Fj[c], onBack: m }),
              o === "demo-videos" && s.jsx(Uj, { showSection: y }),
              o === "blog" && s.jsx($j, { showSection: y }),
              s.jsx(Ij, {}),
              i === "login" &&
                s.jsx(Rj, { onClose: k, onLogin: d, onSwitchToSignup: () => a("signup") }),
              i === "signup" &&
                s.jsx(Vj, { onClose: k, onSignup: h, onSwitchToLogin: () => a("login") }),
              i === "enroll" && s.jsx(Lj, { onClose: k, onEnroll: x }),
            ],
          }),
        ],
      });
}
Bm(document.getElementById("root")).render(s.jsx(Gj, {}));
