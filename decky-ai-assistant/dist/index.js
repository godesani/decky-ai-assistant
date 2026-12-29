var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
};
var __copyProps = (to, from, except, desc) => {
  if (from && typeof from === "object" || typeof from === "function") {
    for (let key of __getOwnPropNames(from))
      if (!__hasOwnProp.call(to, key) && key !== except)
        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
  }
  return to;
};
var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
  // If the importer is in node compatibility mode or this is not an ESM
  // file that has been converted to a CommonJS file using a Babel-
  // compatible transform (i.e. "__esModule" has not been set), then set
  // "default" to the CommonJS "module.exports" for node compatibility.
  isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
  mod
));

// steam:react
var require_react = __commonJS({
  "steam:react"(exports, module) {
    module.exports = SP_REACT;
  }
});

// node_modules/react/cjs/react-jsx-runtime.development.js
var require_react_jsx_runtime_development = __commonJS({
  "node_modules/react/cjs/react-jsx-runtime.development.js"(exports) {
    "use strict";
    (function() {
      function getComponentNameFromType(type) {
        if (null == type) return null;
        if ("function" === typeof type)
          return type.$$typeof === REACT_CLIENT_REFERENCE ? null : type.displayName || type.name || null;
        if ("string" === typeof type) return type;
        switch (type) {
          case REACT_FRAGMENT_TYPE:
            return "Fragment";
          case REACT_PROFILER_TYPE:
            return "Profiler";
          case REACT_STRICT_MODE_TYPE:
            return "StrictMode";
          case REACT_SUSPENSE_TYPE:
            return "Suspense";
          case REACT_SUSPENSE_LIST_TYPE:
            return "SuspenseList";
          case REACT_ACTIVITY_TYPE:
            return "Activity";
          case REACT_VIEW_TRANSITION_TYPE:
            return "ViewTransition";
        }
        if ("object" === typeof type)
          switch ("number" === typeof type.tag && console.error(
            "Received an unexpected object in getComponentNameFromType(). This is likely a bug in React. Please file an issue."
          ), type.$$typeof) {
            case REACT_PORTAL_TYPE:
              return "Portal";
            case REACT_CONTEXT_TYPE:
              return type.displayName || "Context";
            case REACT_CONSUMER_TYPE:
              return (type._context.displayName || "Context") + ".Consumer";
            case REACT_FORWARD_REF_TYPE:
              var innerType = type.render;
              type = type.displayName;
              type || (type = innerType.displayName || innerType.name || "", type = "" !== type ? "ForwardRef(" + type + ")" : "ForwardRef");
              return type;
            case REACT_MEMO_TYPE:
              return innerType = type.displayName || null, null !== innerType ? innerType : getComponentNameFromType(type.type) || "Memo";
            case REACT_LAZY_TYPE:
              innerType = type._payload;
              type = type._init;
              try {
                return getComponentNameFromType(type(innerType));
              } catch (x) {
              }
          }
        return null;
      }
      function testStringCoercion(value) {
        return "" + value;
      }
      function checkKeyStringCoercion(value) {
        try {
          testStringCoercion(value);
          var JSCompiler_inline_result = false;
        } catch (e) {
          JSCompiler_inline_result = true;
        }
        if (JSCompiler_inline_result) {
          JSCompiler_inline_result = console;
          var JSCompiler_temp_const = JSCompiler_inline_result.error;
          var JSCompiler_inline_result$jscomp$0 = "function" === typeof Symbol && Symbol.toStringTag && value[Symbol.toStringTag] || value.constructor.name || "Object";
          JSCompiler_temp_const.call(
            JSCompiler_inline_result,
            "The provided key is an unsupported type %s. This value must be coerced to a string before using it here.",
            JSCompiler_inline_result$jscomp$0
          );
          return testStringCoercion(value);
        }
      }
      function getTaskName(type) {
        if (type === REACT_FRAGMENT_TYPE) return "<>";
        if ("object" === typeof type && null !== type && type.$$typeof === REACT_LAZY_TYPE)
          return "<...>";
        try {
          var name = getComponentNameFromType(type);
          return name ? "<" + name + ">" : "<...>";
        } catch (x) {
          return "<...>";
        }
      }
      function getOwner() {
        var dispatcher = ReactSharedInternals.A;
        return null === dispatcher ? null : dispatcher.getOwner();
      }
      function UnknownOwner() {
        return Error("react-stack-top-frame");
      }
      function hasValidKey(config) {
        if (hasOwnProperty.call(config, "key")) {
          var getter = Object.getOwnPropertyDescriptor(config, "key").get;
          if (getter && getter.isReactWarning) return false;
        }
        return void 0 !== config.key;
      }
      function defineKeyPropWarningGetter(props, displayName) {
        function warnAboutAccessingKey() {
          specialPropKeyWarningShown || (specialPropKeyWarningShown = true, console.error(
            "%s: `key` is not a prop. Trying to access it will result in `undefined` being returned. If you need to access the same value within the child component, you should pass it as a different prop. (https://react.dev/link/special-props)",
            displayName
          ));
        }
        warnAboutAccessingKey.isReactWarning = true;
        Object.defineProperty(props, "key", {
          get: warnAboutAccessingKey,
          configurable: true
        });
      }
      function elementRefGetterWithDeprecationWarning() {
        var componentName = getComponentNameFromType(this.type);
        didWarnAboutElementRef[componentName] || (didWarnAboutElementRef[componentName] = true, console.error(
          "Accessing element.ref was removed in React 19. ref is now a regular prop. It will be removed from the JSX Element type in a future release."
        ));
        componentName = this.props.ref;
        return void 0 !== componentName ? componentName : null;
      }
      function ReactElement(type, key, props, owner, debugStack, debugTask) {
        var refProp = props.ref;
        type = {
          $$typeof: REACT_ELEMENT_TYPE,
          type,
          key,
          props,
          _owner: owner
        };
        null !== (void 0 !== refProp ? refProp : null) ? Object.defineProperty(type, "ref", {
          enumerable: false,
          get: elementRefGetterWithDeprecationWarning
        }) : Object.defineProperty(type, "ref", { enumerable: false, value: null });
        type._store = {};
        Object.defineProperty(type._store, "validated", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: 0
        });
        Object.defineProperty(type, "_debugInfo", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: null
        });
        Object.defineProperty(type, "_debugStack", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: debugStack
        });
        Object.defineProperty(type, "_debugTask", {
          configurable: false,
          enumerable: false,
          writable: true,
          value: debugTask
        });
        Object.freeze && (Object.freeze(type.props), Object.freeze(type));
        return type;
      }
      function jsxDEVImpl(type, config, maybeKey, isStaticChildren, debugStack, debugTask) {
        var children = config.children;
        if (void 0 !== children)
          if (isStaticChildren)
            if (isArrayImpl(children)) {
              for (isStaticChildren = 0; isStaticChildren < children.length; isStaticChildren++)
                validateChildKeys(children[isStaticChildren]);
              Object.freeze && Object.freeze(children);
            } else
              console.error(
                "React.jsx: Static children should always be an array. You are likely explicitly calling React.jsxs or React.jsxDEV. Use the Babel transform instead."
              );
          else validateChildKeys(children);
        if (hasOwnProperty.call(config, "key")) {
          children = getComponentNameFromType(type);
          var keys2 = Object.keys(config).filter(function(k) {
            return "key" !== k;
          });
          isStaticChildren = 0 < keys2.length ? "{key: someKey, " + keys2.join(": ..., ") + ": ...}" : "{key: someKey}";
          didWarnAboutKeySpread[children + isStaticChildren] || (keys2 = 0 < keys2.length ? "{" + keys2.join(": ..., ") + ": ...}" : "{}", console.error(
            'A props object containing a "key" prop is being spread into JSX:\n  let props = %s;\n  <%s {...props} />\nReact keys must be passed directly to JSX without using spread:\n  let props = %s;\n  <%s key={someKey} {...props} />',
            isStaticChildren,
            children,
            keys2,
            children
          ), didWarnAboutKeySpread[children + isStaticChildren] = true);
        }
        children = null;
        void 0 !== maybeKey && (checkKeyStringCoercion(maybeKey), children = "" + maybeKey);
        hasValidKey(config) && (checkKeyStringCoercion(config.key), children = "" + config.key);
        if ("key" in config) {
          maybeKey = {};
          for (var propName in config)
            "key" !== propName && (maybeKey[propName] = config[propName]);
        } else maybeKey = config;
        children && defineKeyPropWarningGetter(
          maybeKey,
          "function" === typeof type ? type.displayName || type.name || "Unknown" : type
        );
        return ReactElement(
          type,
          children,
          maybeKey,
          getOwner(),
          debugStack,
          debugTask
        );
      }
      function validateChildKeys(node) {
        isValidElement(node) ? node._store && (node._store.validated = 1) : "object" === typeof node && null !== node && node.$$typeof === REACT_LAZY_TYPE && ("fulfilled" === node._payload.status ? isValidElement(node._payload.value) && node._payload.value._store && (node._payload.value._store.validated = 1) : node._store && (node._store.validated = 1));
      }
      function isValidElement(object) {
        return "object" === typeof object && null !== object && object.$$typeof === REACT_ELEMENT_TYPE;
      }
      var React2 = require_react(), REACT_ELEMENT_TYPE = /* @__PURE__ */ Symbol.for("react.transitional.element"), REACT_PORTAL_TYPE = /* @__PURE__ */ Symbol.for("react.portal"), REACT_FRAGMENT_TYPE = /* @__PURE__ */ Symbol.for("react.fragment"), REACT_STRICT_MODE_TYPE = /* @__PURE__ */ Symbol.for("react.strict_mode"), REACT_PROFILER_TYPE = /* @__PURE__ */ Symbol.for("react.profiler"), REACT_CONSUMER_TYPE = /* @__PURE__ */ Symbol.for("react.consumer"), REACT_CONTEXT_TYPE = /* @__PURE__ */ Symbol.for("react.context"), REACT_FORWARD_REF_TYPE = /* @__PURE__ */ Symbol.for("react.forward_ref"), REACT_SUSPENSE_TYPE = /* @__PURE__ */ Symbol.for("react.suspense"), REACT_SUSPENSE_LIST_TYPE = /* @__PURE__ */ Symbol.for("react.suspense_list"), REACT_MEMO_TYPE = /* @__PURE__ */ Symbol.for("react.memo"), REACT_LAZY_TYPE = /* @__PURE__ */ Symbol.for("react.lazy"), REACT_ACTIVITY_TYPE = /* @__PURE__ */ Symbol.for("react.activity"), REACT_VIEW_TRANSITION_TYPE = /* @__PURE__ */ Symbol.for("react.view_transition"), REACT_CLIENT_REFERENCE = /* @__PURE__ */ Symbol.for("react.client.reference"), ReactSharedInternals = React2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, hasOwnProperty = Object.prototype.hasOwnProperty, isArrayImpl = Array.isArray, createTask = console.createTask ? console.createTask : function() {
        return null;
      };
      React2 = {
        react_stack_bottom_frame: function(callStackForError) {
          return callStackForError();
        }
      };
      var specialPropKeyWarningShown;
      var didWarnAboutElementRef = {};
      var unknownOwnerDebugStack = React2.react_stack_bottom_frame.bind(
        React2,
        UnknownOwner
      )();
      var unknownOwnerDebugTask = createTask(getTaskName(UnknownOwner));
      var didWarnAboutKeySpread = {};
      exports.Fragment = REACT_FRAGMENT_TYPE;
      exports.jsx = function(type, config, maybeKey) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
          var previousStackTraceLimit = Error.stackTraceLimit;
          Error.stackTraceLimit = 10;
          var debugStackDEV = Error("react-stack-top-frame");
          Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(
          type,
          config,
          maybeKey,
          false,
          debugStackDEV,
          trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
        );
      };
      exports.jsxs = function(type, config, maybeKey) {
        var trackActualOwner = 1e4 > ReactSharedInternals.recentlyCreatedOwnerStacks++;
        if (trackActualOwner) {
          var previousStackTraceLimit = Error.stackTraceLimit;
          Error.stackTraceLimit = 10;
          var debugStackDEV = Error("react-stack-top-frame");
          Error.stackTraceLimit = previousStackTraceLimit;
        } else debugStackDEV = unknownOwnerDebugStack;
        return jsxDEVImpl(
          type,
          config,
          maybeKey,
          true,
          debugStackDEV,
          trackActualOwner ? createTask(getTaskName(type)) : unknownOwnerDebugTask
        );
      };
    })();
  }
});

// node_modules/react/jsx-runtime.js
var require_jsx_runtime = __commonJS({
  "node_modules/react/jsx-runtime.js"(exports, module) {
    "use strict";
    if (false) {
      module.exports = null;
    } else {
      module.exports = require_react_jsx_runtime_development();
    }
  }
});

// decky-ai-assistant/plugin.json
var plugin_default = { name: "Decky AI Assistant", author: "godesani", flags: [], api_version: 1, publish: { tags: ["voice", "codex", "claude", "gemini", "korean"], description: "\uC2A4\uD300\uB371\uC5D0\uC11C \uD6C4\uBA74 \uBC84\uD2BC\uC73C\uB85C \uD55C\uAD6D\uC5B4 \uC74C\uC131 \uBA85\uB839\uC744 \uBCF4\uB0B4\uC138\uC694." } };

// node_modules/@decky/api/dist/index.js
var manifest = plugin_default;
var API_VERSION = 2;
if (!manifest?.name) {
  throw new Error("[@decky/api]: Failed to find plugin manifest.");
}
var internalAPIConnection = window.__DECKY_SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED_deckyLoaderAPIInit;
if (!internalAPIConnection) {
  throw new Error("[@decky/api]: Failed to connect to the loader as as the loader API was not initialized. This is likely a bug in Decky Loader.");
}
var api;
try {
  api = internalAPIConnection.connect(API_VERSION, manifest.name);
} catch {
  api = internalAPIConnection.connect(1, manifest.name);
  console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version 1. Some features may not work.`);
}
if (api._version != API_VERSION) {
  console.warn(`[@decky/api] Requested API version ${API_VERSION} but the running loader only supports version ${api._version}. Some features may not work.`);
}
var call = api.call;
var callable = api.callable;
var addEventListener = api.addEventListener;
var removeEventListener = api.removeEventListener;
var routerHook = api.routerHook;
var toaster = api.toaster;
var openFilePicker = api.openFilePicker;
var executeInTab = api.executeInTab;
var injectCssIntoTab = api.injectCssIntoTab;
var removeCssFromTab = api.removeCssFromTab;
var fetchNoCors = api.fetchNoCors;
var getExternalResourceURL = api.getExternalResourceURL;
var useQuickAccessVisible = api.useQuickAccessVisible;
var definePlugin = (fn) => {
  return (...args) => {
    return fn(...args);
  };
};

// node_modules/@decky/ui/dist/logger.js
var bgStyle1 = "background: #16a085; color: black;";
var log = (name, ...args) => {
  console.log(`%c @decky/ui %c ${name} %c`, bgStyle1, "background: #1abc9c; color: black;", "background: transparent;", ...args);
};
var group = (name, ...args) => {
  console.group(`%c @decky/ui %c ${name} %c`, bgStyle1, "background: #1abc9c; color: black;", "background: transparent;", ...args);
};
var groupEnd = (name, ...args) => {
  console.groupEnd();
  if (args?.length > 0)
    console.log(`^ %c @decky/ui %c ${name} %c`, bgStyle1, "background: #1abc9c; color: black;", "background: transparent;", ...args);
};
var debug = (name, ...args) => {
  console.debug(`%c @decky/ui %c ${name} %c`, bgStyle1, "background: #1abc9c; color: black;", "color: blue;", ...args);
};
var warn = (name, ...args) => {
  console.warn(`%c @decky/ui %c ${name} %c`, bgStyle1, "background: #ffbb00; color: black;", "color: blue;", ...args);
};
var error = (name, ...args) => {
  console.error(`%c @decky/ui %c ${name} %c`, bgStyle1, "background: #FF0000;", "background: transparent;", ...args);
};
var Logger = class {
  constructor(name) {
    this.name = name;
    this.name = name;
  }
  log(...args) {
    log(this.name, ...args);
  }
  debug(...args) {
    debug(this.name, ...args);
  }
  warn(...args) {
    warn(this.name, ...args);
  }
  error(...args) {
    error(this.name, ...args);
  }
  group(...args) {
    group(this.name, ...args);
  }
  groupEnd(...args) {
    groupEnd(this.name, ...args);
  }
};
var logger_default = Logger;

// node_modules/@decky/ui/dist/module-system.js
var logger = new logger_default("Modules");
var modules = /* @__PURE__ */ new Map();
var moduleScopes = /* @__PURE__ */ new Map();
var findModule = (filter) => {
  for (const m of modules.values()) {
    if (m.default && filter(m.default))
      return m.default;
    if (filter(m))
      return m;
  }
};
var findModuleDetailsByExport = (filter, minExports) => {
  for (const [id, m] of modules) {
    if (!m)
      continue;
    for (const mod of [m.default, m]) {
      if (typeof mod !== "object")
        continue;
      if (mod == window)
        continue;
      if (minExports && Object.keys(mod).length < minExports)
        continue;
      for (let exportName in mod) {
        if (mod?.[exportName]) {
          try {
            const filterRes = filter(mod[exportName], exportName);
            if (filterRes) {
              return [mod, mod[exportName], exportName, id];
            } else {
              continue;
            }
          } catch (e) {
            logger.warn("Module filter threw exception: ", e, "Filter: ", filter);
          }
        }
      }
    }
  }
  return [void 0, void 0, void 0, void 0];
};
var findModuleByExport = (filter, minExports) => {
  return findModuleDetailsByExport(filter, minExports)?.[0];
};
var findModuleExport = (filter, minExports) => {
  return findModuleDetailsByExport(filter, minExports)?.[1];
};
var findScopeDetailsByVar = (filter, minExports) => {
  for (const [id, m] of moduleScopes) {
    if (!m)
      continue;
    for (const mod of [m.default, m]) {
      if (typeof mod !== "object")
        continue;
      if (mod == window)
        continue;
      if (minExports && Object.keys(mod).length < minExports)
        continue;
      for (let varName in mod) {
        if (mod?.[varName]) {
          try {
            const filterRes = filter(mod[varName], varName);
            if (filterRes) {
              return [mod, mod[varName], varName, id];
            } else {
              continue;
            }
          } catch (e) {
            if (!e?.startsWith?.("TypeError: Function.prototype.toString requires that 'this' be a Function"))
              logger.warn("Scope filter threw exception:", e, "Filter: ", filter, mod?.[varName]);
          }
        }
      }
    }
  }
  return [void 0, void 0, void 0, void 0];
};
var findVar = (filter, minVars) => {
  return findScopeDetailsByVar(filter, minVars)?.[1];
};

// node_modules/@decky/ui/dist/common-modules.js
var CommonUIModule = findModule((m) => {
  if (typeof m !== "object")
    return false;
  for (let prop in m) {
    if (m[prop]?.contextType?._currentValue && Object.keys(m).length > 60)
      return true;
  }
  return false;
});
var IconsModule = findModuleExport((e) => e?.ABXYButton && e?.VR) || findModuleByExport((e) => e?.toString && /Spinner\),children:\[\(0,\w+\.jsx\)\("path",\{d:"M18 /.test(e.toString?.()) || /Spinner\)}\)?,.\.createElement\(\"path\",{d:\"M18 /.test(e.toString?.()));
var ReactRouter = findModuleByExport((e) => e.computeRootMatch);

// node_modules/@decky/ui/dist/utils/classData/index.js
var achievementClasses = {
  "ListTitle": "",
  "AchievementListItemBase": "",
  "Container": "",
  "Content": "",
  "Right": "",
  "Footer": "",
  "AchievementDescription": "",
  "AchievementGlobalPercentage": "",
  "InBody": "",
  "UnlockDate": "",
  "AlignEnd": "",
  "ProgressBar": "",
  "ProgressCount": "",
  "HiddenAchievementContent": "",
  "FriendAchievementFooter": "",
  "GlobalPercentage": "",
  "UserUnlockDateTime": "",
  "HeaderText": "",
  "GlobalAchievementListItem": "",
  "UnlockContainer": "",
  "Info": "",
  "Title": "",
  "Description": "",
  "Percent": "",
  "ImageContainer": "",
  "ProgressFill": "",
  "SpoilerWarning": "",
  "Hidden": "",
  "ComparisonAchieverColumn": "",
  "ComparisonAchieverInfo": "",
  "ProgressLabel": "",
  "Secondary": "",
  "AvatarContainer": "",
  "Unachieved": ""
};
var achievementListClasses = {
  "ListTitle": "",
  "AchievementListItemBase": "",
  "Container": "",
  "Content": "",
  "Right": "",
  "Footer": "",
  "AchievementDescription": "",
  "AchievementGlobalPercentage": "",
  "InBody": "",
  "UnlockDate": "",
  "AlignEnd": "",
  "ProgressBar": "",
  "ProgressCount": "",
  "HiddenAchievementContent": "",
  "FriendAchievementFooter": "",
  "GlobalPercentage": "",
  "UserUnlockDateTime": "",
  "HeaderText": "",
  "GlobalAchievementListItem": "",
  "UnlockContainer": "",
  "Info": "",
  "Title": "",
  "Description": "",
  "Percent": "",
  "ImageContainer": "",
  "ProgressFill": "",
  "SpoilerWarning": "",
  "Hidden": "",
  "ComparisonAchieverColumn": "",
  "ComparisonAchieverInfo": "",
  "ProgressLabel": "",
  "Secondary": "",
  "AvatarContainer": "",
  "Unachieved": ""
};
var achievementPageClasses = {
  "ListTitle": "",
  "AchievementListItemBase": "",
  "Container": "",
  "Content": "",
  "Right": "",
  "Footer": "",
  "AchievementDescription": "",
  "AchievementGlobalPercentage": "",
  "InBody": "",
  "UnlockDate": "",
  "AlignEnd": "",
  "ProgressBar": "",
  "ProgressCount": "",
  "HiddenAchievementContent": "",
  "FriendAchievementFooter": "",
  "GlobalPercentage": "",
  "UserUnlockDateTime": "",
  "HeaderText": "",
  "GlobalAchievementListItem": "",
  "UnlockContainer": "",
  "Info": "",
  "Title": "",
  "Description": "",
  "Percent": "",
  "ImageContainer": "",
  "ProgressFill": "",
  "SpoilerWarning": "",
  "Hidden": "",
  "ComparisonAchieverColumn": "",
  "ComparisonAchieverInfo": "",
  "ProgressLabel": "",
  "Secondary": "",
  "AvatarContainer": "",
  "Unachieved": "",
  "AchievementsPage": "",
  "Page": "",
  "Nav": "",
  "GlobalButton": "",
  "UserContext": "",
  "Text": "",
  "AchievementTabs": "",
  "Background": "",
  "BackgroundScroll": "",
  "Blur": "",
  "HeaderImage": "",
  "PinnedView": "",
  "CompareButtonContainer": "",
  "FriendAchievementsListHeader": "",
  "ToggleContainer": "",
  "NotOwnedMessage": "",
  "MyAchievementsHeader": "",
  "Label": "",
  "HeaderContainer": "",
  "PerfectGame": "",
  "PinnedViewTabs": "",
  "ErrorContainer": "",
  "ErrorTitle": "",
  "ErrorButtons": "",
  "SortableAchievementsList": "",
  "SortableUserAchievementInner": "",
  "SortableUserAchievement": "",
  "DragHandle": ""
};
var appActionButtonClasses = {
  "PlayButtonContainer": "",
  "ShowingStreaming": "",
  "LongButton": "",
  "ShowStreaming": "",
  "ShutdownAppButton": "",
  "ForceShutdownButton": "",
  "Disabled": "",
  "WaitingForShutdownSpinner": "",
  "ButtonChild": "",
  "ButtonText": "",
  "StreamingSelector": "",
  "Green": "",
  "PlayButton": "",
  "NoAction": "",
  "ThrobberContainer": "",
  "Throbber": "",
  "HasRemoteText": "",
  "RemotePlayTextContainer": "",
  "PlayBarShowing": "",
  "ButtonRemoteText": "",
  "ButtonThrobberPadding": "",
  "StreamingContextMenuItem": "",
  "StreamingCallout": "",
  "StreamingCalloutMessageContainer": "",
  "StreamingCalloutMessage": "",
  "RemotePlayAnywhereDescription": "",
  "LaunchMultipleAppsDialog": "",
  "SaveWarning": "",
  "StreamingTargetLabel": ""
};
var appDetailsClasses = {
  "Container": "",
  "ScrollContainer": "",
  "PreventScrolling": "",
  "InnerContainer": "",
  "Glassy": "",
  "PlayBar": "",
  "ShowPlayBar": "",
  "Header": "",
  "HeaderLoaded": "",
  "AppDetailsOverviewPanel": ""
};
var basicAppDetailsSectionStylerClasses = {
  "Header": "",
  "AppDetailsContent": "",
  "AppDetailsContainer": "",
  "AppDetailsRoot": "",
  "GameInfoContainer": "",
  "GameInfoQuickLinks": "",
  "GameInfoCollections": "",
  "CollectionsHeaderContainer": "",
  "CollectionsHeader": "",
  "CollectionsHeaderHR": "",
  "PlaySection": "",
  "ActionRow": "",
  "AppDetailSectionList": "",
  "AppActionButton": "",
  "ActionButtonAndStatusPanel": "",
  "AppButtons": "",
  "InvertFocusedIcon": "",
  "DeckVerifiedFeedbackContainer": "",
  "DeckVerifiedFeedbackDetailsCtn": "",
  "DeckVerifiedFeedbackConfirmationContainer": "",
  "DeckVerifiedFeedbackButton": "",
  "Deemphasize": "",
  "DeckVerifiedFeedbackQuestion": "",
  "DeckVerifiedFeedbackConfirmation": "",
  "GameFrameRateReportingTitle": ""
};
var focusRingClasses = {
  "FocusRingRoot": "",
  "FocusRing": "",
  "DebugFocusRing": "",
  "FocusRingOnHiddenItem": ""
};
var footerClasses = {
  "BasicFooter": "",
  "FooterLegend": "",
  "QuickAccessFooter": "",
  "Opaque": "",
  "Relative": "",
  "FloatingVRFooter": "",
  "Spacer": "",
  "PillShapedIcon": "",
  "ScreenReaderEnabledMessage": ""
};
var gamepadDialogClasses = {
  "GamepadDialogContent": "",
  "GamepadDialogContent_InnerWidth": "",
  "Field": "",
  "Button": "",
  "NoMinWidth": "",
  "ActiveAndUnfocused": "",
  "StandaloneFieldSeparator": "",
  "InlineWrapShiftsChildrenBelow": "",
  "Background": "",
  "Classic": "",
  "StandardPadding": "",
  "CompactPadding": "",
  "WithBottomSeparatorStandard": "",
  "WithBottomSeparatorThick": "",
  "HighlightOnFocus": "",
  "Clickable": "",
  "Disabled": "",
  "WithBottomSeparator": "",
  "FieldChildrenWithIcon": "",
  "FieldChildrenInner": "",
  "FieldClickTarget": "",
  "FieldIcon": "",
  "Front": "",
  "BeforeChildren": "",
  "FieldLeftColumn": "",
  "WithChildrenBelow": "",
  "ChildrenWidthGrow": "",
  "FieldRightColumn": "",
  "FieldLabelRow": "",
  "VerticalAlignCenter": "",
  "ExtraPaddingOnChildrenBelow": "",
  "ChildrenWidthFixed": "",
  "FieldLabel": "",
  "FieldLabelValue": "",
  "FieldDescription": "",
  "ModalPosition": "",
  "VR": "",
  "FooterVisible": "",
  "WithStandardPadding": "",
  "NoHeaderPadding": "",
  "ModalClickToDismiss": "",
  "slideInAnimation": "",
  "ScrollWithin": "",
  "BasicTextInput": "",
  "Toggle": "",
  "ToggleRail": "",
  "On": "",
  "ToggleSwitch": "",
  "LabelFieldValue": "",
  "DropDownControlButtonContents": "",
  "DropDownRow": "",
  "IconContainer": "",
  "Label": "",
  "ControlsListOuterPanel": "",
  "StandardSpacing": "",
  "ExtraSpacing": "",
  "ItemMaxSizeDesktop": "",
  "AlignRight": "",
  "AlignLeft": "",
  "AlignCenter": "",
  "FullWidth": "",
  "ControlsListChild": "",
  "BottomButtons": "",
  "TextareaWrapper": "",
  "Textarea": ""
};
var gamepadLibraryClasses = {
  "GamepadLibrary": "",
  "CollectionContents": "",
  "CollectionHeader": "",
  "ComingSoon": "",
  "AppGridFilterText": "",
  "AppGridFilterHeaderAsButton": "",
  "AppGridFilterHeader": "",
  "VRLibraryFilterGroup": "",
  "VRSubTabFilterContainer": ""
};
var gamepadSliderClasses = {
  "WithDefaultValue": "",
  "SliderControl": "",
  "SliderHasNotches": "",
  "SliderTrackDark": "",
  "SliderHandleContainer": "",
  "SliderHandle": "",
  "VerticalLineSliderHandle": "",
  "ParenSliderHandle": "",
  "Left": "",
  "Icon": "",
  "SliderNotchContainer": "",
  "SliderNotch": "",
  "AlignToEnds": "",
  "SliderNotchLabel": "",
  "AlignToLeft": "",
  "AlignToRight": "",
  "SliderNotchTick": "",
  "TickActive": "",
  "LabelText": "",
  "DescriptionValue": "",
  "DescriptionValueText": "",
  "EditableValue": "",
  "FakeEditableValue": "",
  "CompoundSlider": "",
  "CompoundSliderContainer": "",
  "CompoundSliderSubSliderLabelContainer": "",
  "CompoundSliderSubSliderLabelPositioner": "",
  "CompoundSliderSubSliderLabel": "",
  "CompoundSliderSubSliderLabelInternal": "",
  "DefaultValueTickContainer": "",
  "DefaultValueTick": ""
};
var libraryAssetImageClasses = {
  "Container": "",
  "PortraitImage": "",
  "LandscapeImage": "",
  "GreyBackground": "",
  "CustomImage": "",
  "Image": "",
  "Visibility": "",
  "Visible": "",
  "Hidden": "",
  "NoTransitions": "",
  "DemoBanner": "",
  "Title": "",
  "ShowDemoBanner": "",
  "LongTitles": "",
  "Short": ""
};
var mainBrowserClasses = {
  "MainBrowserContainer": "",
  "ExternalBrowserContainer": "",
  "MicroTxnContainer": "",
  "Visible": "",
  "MainBrowser": "",
  "AllowUnderlay": "",
  "URLBar": "",
  "StatusIcon": "",
  "NavigationButton": "",
  "Disabled": "",
  "Toggled": "",
  "URL": "",
  "URLInput": "",
  "InputSupportLevel": "",
  "RequireTouchscreenLabel": "",
  "Browser": ""
};
var mainMenuAppRunningClasses = {
  "ViewPlaceholder": "",
  "Fullscreen": "",
  "Container": "",
  "IsVirtualKeyboardShown": "",
  "ExitAnchor": "",
  "Menu": "",
  "VR": "",
  "ItemLabel": "",
  "Item": "",
  "Active": "",
  "ItemIcon": "",
  "ActiveDot": "",
  "Blocked": "",
  "Unselectable": "",
  "RunningAppIcon": "",
  "FooterBoxShadow": "",
  "RunnningAppSeparator": "",
  "CurrentUserAvatar": "",
  "MainMenuEmbedded": "",
  "ScrollMask": "",
  "Collapsible": "",
  "HideMask": "",
  "Visible": "",
  "AppRunningControls": "",
  "NavigationColumn": "",
  "NavigationBox": "",
  "NavigationMenuItem": "",
  "Disabled": "",
  "SwitchAppsTitle": "",
  "SelectableAppWindow": "",
  "NavigationMenuItemSeparator": "",
  "AppColumn": "",
  "FocusedColumn": "",
  "AppColumnContent": "",
  "ActiveContent": "",
  "CurrentGameBackground": "",
  "CurrentGameLogo": "",
  "CurrentGameTitle": "",
  "OverlayAchievements": "",
  "OverlayGuides": "",
  "OverlayNotes": "",
  "OverlayInplaceBrowser": "",
  "OverlayGR": ""
};
var playSectionClasses = {
  "Container": "",
  "PlayBar": "",
  "StickyHeader": "",
  "InnerContainer": "",
  "Row": "",
  "ActionSection": "",
  "InPage": "",
  "StatusAndStats": "",
  "PermanentlyUnavailable": "",
  "PlayBarLabel": "",
  "GameStatsSection": "",
  "DetailsSection": "",
  "StatusNameContainer": "",
  "PlayBarIconAndGame": "",
  "PlayBarGameName": "",
  "PlayBarGameIcon": "",
  "RightControls": "",
  "AppButtonsContainer": "",
  "GameInfoButton": "",
  "Arrow": "",
  "MenuButton": "",
  "MenuActive": "",
  "FavoriteButton": "",
  "Favorited": "",
  "ControllerConfigButton": "",
  "DotDotDot": "",
  "InfoIcon": "",
  "Downloading": "",
  "DetailsSectionStatus": "",
  "OfflineMode": "",
  "ComingSoon": "",
  "DetailsSectionExtra": "",
  "DetailsProgressContainer": "",
  "DownloadProgressBar": "",
  "OnlyDownloadBar": "",
  "DownloadPaused": "",
  "DetailsProgressBar": "",
  "PortraitBar": "",
  "InvalidPlatform": "",
  "Icons": "",
  "Icon": "",
  "SuperimposedGridItems": "",
  "Visible": "",
  "GameStat": "",
  "CloudIconSVG": "",
  "AchievementSVG": "",
  "GameStatIcon": "",
  "GameStatIconForced": "",
  "GameStatRight": "",
  "MiniAchievements": "",
  "AchievementProgressRow": "",
  "AchievementCountLabel": "",
  "ClickablePlayBarItem": "",
  "HideWhenNarrow": "",
  "PlayBarDetailLabel": "",
  "Playtime": "",
  "PlaytimeIcon": "",
  "PlaytimeIconForced": "",
  "LastPlayed": "",
  "LastPlayedInfo": "",
  "RecentlyUpdated": "",
  "RecentlyUpdatedIcon": "",
  "RecentlyUpdatedText": "",
  "RecentlyUpdatedLink": "",
  "SharedLibrary": "",
  "AvatarAndPersona": "",
  "ChooseButton": "",
  "OldSharingWarning": "",
  "Glassy": "",
  "StickyHeaderShadow": "",
  "PlayBarCloudStatusContainer": "",
  "CloudStatusIcon": "",
  "CloudSynching": "",
  "CloudStatusLabel": "",
  "CloudStatusDownloading": "",
  "CloudStatusUploading": "",
  "CloudStatusRow": "",
  "CloudSyncProblem": "",
  "ClaimButtonContainer": "",
  "LongButton": "",
  "ShowStreaming": "",
  "ButtonText": "",
  "ClaimButton": "",
  "LaunchOptionCallout": "",
  "LaunchOptionCalloutMessageContainer": "",
  "LaunchOptionCalloutMessage": "",
  "ControllerSupportInfo": "",
  "ControllerSupportRow": "",
  "MenuButtonContainer": "",
  "PrivateAppActiveIndicator": "",
  "FeatureHidden": "",
  "AppDetailsSelectedBeta": ""
};
var quickAccessControlsClasses = {
  "PanelSection": "",
  "PanelSectionTitle": "",
  "Text": "",
  "PanelSectionRow": "",
  "Label": "",
  "QuickAccessNotifications": "",
  "VR": "",
  "EmptyNotifications": "",
  "LowBattery": "",
  "ReallyLow": "",
  "LowBatteryGauge": "",
  "Remaining": "",
  "BatterySectionContainer": "",
  "BatteryIcon": "",
  "BatteryPercentageLabel": "",
  "BatteryDetailsLabels": "",
  "BatteryProjectedValue": "",
  "BatteryProjectedLabel": ""
};
var quickAccessMenuClasses = {
  "ViewPlaceholder": "",
  "FullHeight": "",
  "Expanded": "",
  "QuickAccessMenuEmbedded": "",
  "QuickAccessMenuEmbeddedContainer": "",
  "Title": "",
  "Container": "",
  "VR": "",
  "OOBE": "",
  "QuickAccessMenu": "",
  "HeaderContainer": "",
  "BottomTabs": "",
  "TabList": "",
  "Tabs": "",
  "TabsWithFooter": "",
  "Tab": "",
  "Selected": "",
  "VoiceTab": "",
  "Blocked": "",
  "TabPanelHidden": "",
  "FriendsTitle": "",
  "FriendsListTabPanel": "",
  "PanelOuterNav": "",
  "PanelExitAnchor": "",
  "TabGroupPanel": "",
  "FooterBoxShadow": "",
  "Footer": "",
  "AllTabContents": "",
  "ContentTransition": "",
  "ActiveTab": "",
  "Up": "",
  "Enter": "",
  "EnterActive": "",
  "Exit": "",
  "ExitActive": "",
  "Down": "",
  "KeyboardButton": ""
};
var scrollClasses = {
  "ScrollY": "",
  "ScrollX": "",
  "ScrollBoth": ""
};
var scrollPanelClasses = {
  "ScrollY": "",
  "ScrollX": "",
  "ScrollBoth": ""
};
var searchBarClasses = {
  "SearchAndTitleContainer": "",
  "ShowingSearch": "",
  "VR": "",
  "ShowingTitle": "",
  "SearchIconLeft": "",
  "WhiteBackground": "",
  "SearchIconRight": "",
  "ForceExpanded": "",
  "IconMovesOnHover": "",
  "SearchFieldBackground": "",
  "SearchBox": "",
  "Visible": ""
};
var staticClasses = {
  "ViewPlaceholder": "",
  "FullHeight": "",
  "Expanded": "",
  "QuickAccessMenuEmbedded": "",
  "QuickAccessMenuEmbeddedContainer": "",
  "Title": "",
  "Container": "",
  "VR": "",
  "OOBE": "",
  "QuickAccessMenu": "",
  "HeaderContainer": "",
  "BottomTabs": "",
  "TabList": "",
  "Tabs": "",
  "TabsWithFooter": "",
  "Tab": "",
  "Selected": "",
  "VoiceTab": "",
  "Blocked": "",
  "TabPanelHidden": "",
  "FriendsListTabPanel": "",
  "PanelOuterNav": "",
  "PanelExitAnchor": "",
  "TabGroupPanel": "",
  "FooterBoxShadow": "",
  "Footer": "",
  "AllTabContents": "",
  "ContentTransition": "",
  "ActiveTab": "",
  "Up": "",
  "Enter": "",
  "EnterActive": "",
  "Exit": "",
  "ExitActive": "",
  "Down": "",
  "KeyboardButton": ""
};
var steamSpinnerClasses = {
  "LoadingStatus": "",
  "Spacer": "",
  "ExtraSpace": "",
  "Container": "",
  "Small": "",
  "Medium": "",
  "GamepadUI": "",
  "SpinnerLoaderContainer": "",
  "BigPictureBoot": "",
  "Black": ""
};
var updaterFieldClasses = {
  "OOBEUpdateStatusContainer": "",
  "UpdateScreen": "",
  "UpdatePanel": "",
  "BannerContainer": "",
  "Banner": "",
  "CurrentStatus": "",
  "TotalUpdateSize": "",
  "ProgressInfoContainer": "",
  "TimeRemaining": "",
  "BatteryLowWarning": "",
  "ProgressStatus": "",
  "UpdateStatusContainer": "",
  "UpdaterFieldStatusSuccess": "",
  "UpdaterFieldStatusApplying": "",
  "TextContainer": "",
  "ApplyingText": "",
  "UpdateBytesRemaining": "",
  "Label": "",
  "Numerator": "",
  "Separator": "",
  "Denominator": "",
  "PatchNotes": "",
  "PostedTime": "",
  "EventDetailTitle": "",
  "EventDetailsBody": "",
  "InsufficientBatteryText": "",
  "UnsupportedHardwareWarning": "",
  "Title": "",
  "Text": ""
};
var vrDashboardClasses = {
  "PopupBody": "",
  "DashboardBar": "",
  "DynamicWidth": "",
  "BarSurface": "",
  "Bookend": "",
  "BarSurfaceSection": "",
  "SmallButtonSection": "",
  "Tabs": "",
  "Right": "",
  "Tray": "",
  "SmallBarButtons": "",
  "EmptySpace": "",
  "Item": "",
  "Clickable": "",
  "Highlight": "",
  "Inner": "",
  "BatteryIconHeaderItem": "",
  "Active": "",
  "AddWindowButton": "",
  "AvatarButton": "",
  "MenuVisible": "",
  "FocusRingHint": "",
  "Avatar": "",
  "ClickAnimation": "",
  "ClickPop": "",
  "BarTabs": "",
  "FadeLeft": "",
  "FadeRight": "",
  "BarTab": "",
  "Selected": "",
  "OldColors": "",
  "Badge": "",
  "Icon": "",
  "OverlayIcon": "",
  "AppIcon": "",
  "SteamSVG": "",
  "DashboardBarPopupContents": "",
  "FullHeight": "",
  "QuickAccessPopupContents": "",
  "VolumePopup": "",
  "ExitVRIcon": "",
  "ExitVRText": "",
  "QuickAccessPopupTitle": "",
  "QuickAccessPopupPanel": "",
  "BottomFade": "",
  "ClickableSliderIcon": "",
  "DashboardBarPopupList": "",
  "DashboardBarPopupListHeader": "",
  "DashboardBarPopupListFooter": "",
  "DashboardBarPopupListScrollRegion": "",
  "FadeTop": "",
  "FadeBottom": "",
  "DashboardBarPopupSectionStack": "",
  "DashboardBarPopupListScrollPanel": "",
  "DashboardBarPopupListItem": "",
  "ListItemCheckbox": "",
  "Checked": "",
  "BarPopupStack": "",
  "FullWidth": "",
  "QuickAccessButton": "",
  "HasAvatar": "",
  "Time": "",
  "Icons": "",
  "StatusItem": "",
  "Friends": ""
};
var toastClasses = {
  "StandardTemplateContainer": "",
  "Timestamp": "",
  "StandardTemplate": "",
  "PinnedTemplate": "",
  "StandardLogoDimensions": "",
  "Content": "",
  "Header": "",
  "Icon": "",
  "Title": "",
  "StandardNotificationDescription": "",
  "StandardNotificationSubText": "",
  "Body": "",
  "ShortLogoDimensions": "",
  "NewIndicator": "",
  "ShortTemplate": "",
  "TwoLine": "",
  "FullWidth": "",
  "WithSuffix": "",
  "BodyText": "",
  "BodySuffix": ""
};
var tabsClasses = {
  "GamepadTabbedPage": "",
  "CanBeHeaderBackground": "",
  "IsUnderHeader": "",
  "TabHeaderRowWrapper": "",
  "ScrolledDown": "",
  "AnimateDownwardExpansion": "",
  "ExpandFadeDownwards": "",
  "OverlayPinnedView": "",
  "Pinned": "",
  "Tab": "",
  "Selected": "",
  "TabRow": "",
  "TabRowTabs": "",
  "BleedGlyphs": "",
  "TabsRowScroll": "",
  "FixCenterAlignScroll": "",
  "HasAddon": "",
  "RightAddon": "",
  "TabTitle": "",
  "LeftAddon": "",
  "TabCount": "",
  "Active": "",
  "TabBadge": "",
  "TabCountBadge": "",
  "TabDotBadge": "",
  "TabRowSpacer": "",
  "Glyphs": "",
  "Show": "",
  "Arrows": "",
  "TabContents": "",
  "ContentTransition": "",
  "TabContentsScroll": "",
  "Floating": "",
  "HasBelowHeaderTabs": "",
  "Right": "",
  "Enter": "",
  "EnterActive": "",
  "Exit": "",
  "ExitActive": "",
  "Left": "",
  "TabIcon": "",
  "SortAndFilterContainer": "",
  "SortAndFilterButton": ""
};
var mappings = {
  "11255874": {
    "achievementClasses": {
      "ListTitle": "_1kKW4iW2soI- U94j0sTfTwQ-",
      "AchievementListItemBase": "_98IB94spva4- _22-6xg3VajA-",
      "Container": "yynG27oQm4U-",
      "Content": "DWq1gCb5dGw- T-dHAYRCQio-",
      "Right": "lUdNe2ir-RA- t8PHwJxo9wE-",
      "Footer": "diRnviSt0ss- rG8yzT5u2TI- hoil-yRfkMw-",
      "AchievementDescription": "q7GIqpBwCrc- k0xsJVKzTTs- qtmHE1-0r3o-",
      "AchievementGlobalPercentage": "zJS-nKy4j-4- sCnUCcmPWrc-",
      "InBody": "TxzFNc64j-U- _67SpGjhHjxs-",
      "UnlockDate": "SuBmJd66pXc- Bw3dvbxlerY-",
      "AlignEnd": "pKhs1-G7jh0- etQ3mQJhLp4- SSEpc8l5U04-",
      "ProgressBar": "CNYU6XOCNVU- _15CTGmgjiYg-",
      "ProgressCount": "_5f3QkoSSbs8- X5QNRu-HrK0-",
      "HiddenAchievementContent": "GVpXgbE60tk- x-k1SH-zui8- IryQCxexsoI-",
      "FriendAchievementFooter": "HDLfhxhu5M4- kVUXJ2J6JdQ-",
      "GlobalPercentage": "_7ai3Zps3bN4- KHNAkQ8Hj1E-",
      "UserUnlockDateTime": "LaCH2liPfRk- _4qbdCfY6-q8-",
      "HeaderText": "TuIjUkJZcfA- EKg3DT4F2ew-",
      "GlobalAchievementListItem": "MJvNunuREPE- zJ4RpK6jARw-",
      "UnlockContainer": "QiN2Z-4iUtY- d6Ic68bXEgo-",
      "Info": "_2zUG3h44U0k- OrIBhFeDwpI-",
      "Title": "tDzL6L5-2N8-",
      "Description": "_2Ln1U7XsWGs- WPXwnrn16CQ-",
      "Percent": "GsLtJPzSf1w- ghher0jY-OA-",
      "ImageContainer": "ij4xyT7v0Qg- _0UkgXENamWc-",
      "ProgressFill": "qB3n0TXyDbU- Q9ExVcFnTZs-",
      "SpoilerWarning": "Ya-yXZaoRmo- cNoM3Z1zVQk-",
      "Hidden": "J0XvaMSSnio- d8-cWaBUSYM-",
      "ComparisonAchieverColumn": "xd6KpaPfudA- _6ZE-Qqv7a0I-",
      "ComparisonAchieverInfo": "_6W-H-yNF-ks- cXaF0TLy2HU-",
      "ProgressLabel": "LOJLgpHF3Nw- HjSto8YnpuA-",
      "Secondary": "_5RUfdCnLcps- F7OWUnvBYhA-",
      "AvatarContainer": "RulqRZOJLg0- _3ze8WwR78WE-",
      "Unachieved": "uPYJTi2a2ac- _4zgHrEhJ1Ew-"
    },
    "achievementListClasses": {
      "ListTitle": "_1kKW4iW2soI- U94j0sTfTwQ-",
      "AchievementListItemBase": "_98IB94spva4- _22-6xg3VajA-",
      "Container": "yynG27oQm4U-",
      "Content": "DWq1gCb5dGw- T-dHAYRCQio-",
      "Right": "lUdNe2ir-RA- t8PHwJxo9wE-",
      "Footer": "diRnviSt0ss- rG8yzT5u2TI- hoil-yRfkMw-",
      "AchievementDescription": "q7GIqpBwCrc- k0xsJVKzTTs- qtmHE1-0r3o-",
      "AchievementGlobalPercentage": "zJS-nKy4j-4- sCnUCcmPWrc-",
      "InBody": "TxzFNc64j-U- _67SpGjhHjxs-",
      "UnlockDate": "SuBmJd66pXc- Bw3dvbxlerY-",
      "AlignEnd": "pKhs1-G7jh0- etQ3mQJhLp4- SSEpc8l5U04-",
      "ProgressBar": "CNYU6XOCNVU- _15CTGmgjiYg-",
      "ProgressCount": "_5f3QkoSSbs8- X5QNRu-HrK0-",
      "HiddenAchievementContent": "GVpXgbE60tk- x-k1SH-zui8- IryQCxexsoI-",
      "FriendAchievementFooter": "HDLfhxhu5M4- kVUXJ2J6JdQ-",
      "GlobalPercentage": "_7ai3Zps3bN4- KHNAkQ8Hj1E-",
      "UserUnlockDateTime": "LaCH2liPfRk- _4qbdCfY6-q8-",
      "HeaderText": "TuIjUkJZcfA- EKg3DT4F2ew-",
      "GlobalAchievementListItem": "MJvNunuREPE- zJ4RpK6jARw-",
      "UnlockContainer": "QiN2Z-4iUtY- d6Ic68bXEgo-",
      "Info": "_2zUG3h44U0k- OrIBhFeDwpI-",
      "Title": "tDzL6L5-2N8-",
      "Description": "_2Ln1U7XsWGs- WPXwnrn16CQ-",
      "Percent": "GsLtJPzSf1w- ghher0jY-OA-",
      "ImageContainer": "ij4xyT7v0Qg- _0UkgXENamWc-",
      "ProgressFill": "qB3n0TXyDbU- Q9ExVcFnTZs-",
      "SpoilerWarning": "Ya-yXZaoRmo- cNoM3Z1zVQk-",
      "Hidden": "J0XvaMSSnio- d8-cWaBUSYM-",
      "ComparisonAchieverColumn": "xd6KpaPfudA- _6ZE-Qqv7a0I-",
      "ComparisonAchieverInfo": "_6W-H-yNF-ks- cXaF0TLy2HU-",
      "ProgressLabel": "LOJLgpHF3Nw- HjSto8YnpuA-",
      "Secondary": "_5RUfdCnLcps- F7OWUnvBYhA-",
      "AvatarContainer": "RulqRZOJLg0- _3ze8WwR78WE-",
      "Unachieved": "uPYJTi2a2ac- _4zgHrEhJ1Ew-"
    },
    "achievementPageClasses": {
      "ListTitle": "_1kKW4iW2soI- U94j0sTfTwQ-",
      "AchievementListItemBase": "_98IB94spva4- _22-6xg3VajA-",
      "Container": "pZTrbFaHidY-",
      "Content": "DWq1gCb5dGw- T-dHAYRCQio-",
      "Right": "lUdNe2ir-RA- t8PHwJxo9wE-",
      "Footer": "diRnviSt0ss- rG8yzT5u2TI- hoil-yRfkMw-",
      "AchievementDescription": "q7GIqpBwCrc- k0xsJVKzTTs- qtmHE1-0r3o-",
      "AchievementGlobalPercentage": "zJS-nKy4j-4- sCnUCcmPWrc-",
      "InBody": "TxzFNc64j-U- _67SpGjhHjxs-",
      "UnlockDate": "SuBmJd66pXc- Bw3dvbxlerY-",
      "AlignEnd": "pKhs1-G7jh0- etQ3mQJhLp4- SSEpc8l5U04-",
      "ProgressBar": "CNYU6XOCNVU- _15CTGmgjiYg-",
      "ProgressCount": "_5f3QkoSSbs8- X5QNRu-HrK0-",
      "HiddenAchievementContent": "GVpXgbE60tk- x-k1SH-zui8- IryQCxexsoI-",
      "FriendAchievementFooter": "HDLfhxhu5M4- kVUXJ2J6JdQ-",
      "GlobalPercentage": "_7ai3Zps3bN4- KHNAkQ8Hj1E-",
      "UserUnlockDateTime": "LaCH2liPfRk- _4qbdCfY6-q8-",
      "HeaderText": "TuIjUkJZcfA- EKg3DT4F2ew-",
      "GlobalAchievementListItem": "MJvNunuREPE- zJ4RpK6jARw-",
      "UnlockContainer": "QiN2Z-4iUtY- d6Ic68bXEgo-",
      "Info": "_2zUG3h44U0k- OrIBhFeDwpI-",
      "Title": "i1DfO67Q98g-",
      "Description": "_2Ln1U7XsWGs- WPXwnrn16CQ-",
      "Percent": "GsLtJPzSf1w- ghher0jY-OA-",
      "ImageContainer": "ij4xyT7v0Qg- _0UkgXENamWc-",
      "ProgressFill": "qB3n0TXyDbU- Q9ExVcFnTZs-",
      "SpoilerWarning": "Ya-yXZaoRmo- cNoM3Z1zVQk-",
      "Hidden": "J0XvaMSSnio- d8-cWaBUSYM-",
      "ComparisonAchieverColumn": "xd6KpaPfudA- _6ZE-Qqv7a0I-",
      "ComparisonAchieverInfo": "_6W-H-yNF-ks- cXaF0TLy2HU-",
      "ProgressLabel": "LOJLgpHF3Nw- HjSto8YnpuA-",
      "Secondary": "_5RUfdCnLcps- F7OWUnvBYhA-",
      "AvatarContainer": "RulqRZOJLg0- _3ze8WwR78WE-",
      "Unachieved": "uPYJTi2a2ac- _4zgHrEhJ1Ew-",
      "AchievementsPage": "_0QXPdJFkA68-",
      "Page": "_7erpyTxwY6o-",
      "Nav": "NObG4iKzMMI-",
      "GlobalButton": "CvdlekGc5jY-",
      "UserContext": "X1aRKiDF3-w-",
      "Text": "PItKbEYis-o-",
      "AchievementTabs": "WBQbEjeAHww-",
      "Background": "LGdQvqwvKH0-",
      "BackgroundScroll": "IkiqcWl992Y-",
      "Blur": "NYhhgdwnhZQ-",
      "HeaderImage": "tzL1DKRs41s-",
      "PinnedView": "_9hKPqKYRGGc-",
      "CompareButtonContainer": "HU174aj2ckY-",
      "FriendAchievementsListHeader": "guFBzzqhkDA-",
      "ToggleContainer": "QXFgCtxilS4-",
      "NotOwnedMessage": "g35R-2a4mZw-",
      "MyAchievementsHeader": "sb-0QQQJ2mw-",
      "Label": "ZH-Zbms0opk-",
      "HeaderContainer": "yzJsncLwG2A-",
      "PerfectGame": "nv5SmASSHVY-",
      "PinnedViewTabs": "Cm4uBaLsJgk-",
      "ErrorContainer": "pQ7mq3TTiRQ-",
      "ErrorTitle": "Ldl6frGsJKI-",
      "ErrorButtons": "HtX7bbsRNBc-",
      "SortableAchievementsList": "E98mCzxEyfc-",
      "SortableUserAchievementInner": "cx-n9BCtyRI-",
      "SortableUserAchievement": "_6M9-8j0-cHI-",
      "DragHandle": "tjkkwGr2qog-"
    },
    "appActionButtonClasses": {
      "PlayButtonContainer": "-hiWGIFEsJs-",
      "ShowingStreaming": "_9gONNZuvStI-",
      "LongButton": "_1cLeEDx6ycg-",
      "ShowStreaming": "EMtUOLq5BM4-",
      "ShutdownAppButton": "NqRpsQEXuPQ-",
      "ForceShutdownButton": "hgYC-yH-53U-",
      "Disabled": "_8cNcWBbOI1g-",
      "WaitingForShutdownSpinner": "_0BiwMPEFM0k-",
      "ButtonChild": "ucMtLnTJ6s4-",
      "ButtonText": "YlC8r-Sh-6g-",
      "StreamingSelector": "HAmKIz4fv-I-",
      "Green": "ylRSLFomuFU-",
      "PlayButton": "KdVXoRuMVqo-",
      "NoAction": "WYJU657NZBk-",
      "ThrobberContainer": "yLvFcwvnFu4-",
      "Throbber": "F4W02kYiFoA-",
      "HasRemoteText": "qY8FGGFrg8o-",
      "RemotePlayTextContainer": "uDTwGHZ27dA-",
      "PlayBarShowing": "-o3pqJqqWxU-",
      "ButtonRemoteText": "lLQSn7BkKug-",
      "ButtonThrobberPadding": "MgdAo5DAWSY-",
      "StreamingContextMenuItem": "P9ceUY7fjA8-",
      "StreamingCallout": "_9UBiZVasje4-",
      "StreamingCalloutMessageContainer": "bFIBlG0sZlA-",
      "StreamingCalloutMessage": "vNip8YQcfFY-",
      "RemotePlayAnywhereDescription": "_737HfhGYVPY-",
      "LaunchMultipleAppsDialog": "_2u1TyLsVXpE-",
      "SaveWarning": "_-8azJTZBFDU-",
      "StreamingTargetLabel": "qCTKI6SgwRg-"
    },
    "appDetailsClasses": {
      "Container": "Rt1W3uXgXFk-",
      "ScrollContainer": "shMQ9aPAAXY-",
      "PreventScrolling": "RNf0uXjyRKw-",
      "InnerContainer": "aqfOaplliDM-",
      "Glassy": "xJCu416q0eo-",
      "PlayBar": "_6Skb7ujdQCY-",
      "ShowPlayBar": "Jxod30MWUFY-",
      "Header": "tBc3IiNaaho-",
      "HeaderLoaded": "OyGUXCyow0Y-",
      "AppDetailsOverviewPanel": "tDK2Pg6-zpk-"
    },
    "basicAppDetailsSectionStylerClasses": {
      "Header": "jdyWG-sjefU-",
      "AppDetailsContent": "_1Kd8Fj2p4IA-",
      "AppDetailsContainer": "hKFZHHtKR24-",
      "AppDetailsRoot": "FxbXgQP6ze4-",
      "GameInfoContainer": "_072Cjg6r-Qw-",
      "GameInfoQuickLinks": "xc0Can-I23Y-",
      "GameInfoCollections": "-NafhA2h6Fc-",
      "CollectionsHeaderContainer": "NTxuxkt05rQ-",
      "CollectionsHeader": "_3sXzx7PW-SY-",
      "CollectionsHeaderHR": "mkXDnr5sw6U-",
      "PlaySection": "XzQVNZx-stM-",
      "ActionRow": "wQlggxDDlMM-",
      "AppDetailSectionList": "_072Cjg6r-Qw- _8CCwlT98wRE-",
      "AppActionButton": "_6zRTHazBDxM-",
      "ActionButtonAndStatusPanel": "_1ZeidD2r-wo-",
      "AppButtons": "XsaXvMN2zqk-",
      "InvertFocusedIcon": "wC4lQcRkAX0-",
      "DeckVerifiedFeedbackContainer": "RDbIgAKqR-E-",
      "DeckVerifiedFeedbackDetailsCtn": "BMOSFbOgQaI-",
      "DeckVerifiedFeedbackConfirmationContainer": "tGbGaunWcf0-",
      "DeckVerifiedFeedbackButton": "_7flllsOPSg4-",
      "Deemphasize": "tYpmz1ZuxQg-",
      "DeckVerifiedFeedbackQuestion": "SJfSFPUhv7M-",
      "DeckVerifiedFeedbackConfirmation": "uQAgc33AvKY-",
      "GameFrameRateReportingTitle": "AwEjf4ecRS8-"
    },
    "focusRingClasses": {
      "FocusRingRoot": "_-5HDHEcJvzI-",
      "FocusRing": "bXqaBMkoZYQ-",
      "DebugFocusRing": "_-1XKPob6-3c-",
      "FocusRingOnHiddenItem": "CNmM8EjeTxQ-"
    },
    "footerClasses": {
      "BasicFooter": "_7byyHZsSfW4-",
      "FooterLegend": "Yxmu0m3ras8-",
      "QuickAccessFooter": "oLvmrIFWfh8-",
      "Opaque": "_5mYUk7reqcQ-",
      "Relative": "kjnwrGIjBtg-",
      "FloatingVRFooter": "Z-Bi821ijvY-",
      "Spacer": "aWCEIK8DcZQ-",
      "PillShapedIcon": "_7QELCtv5OPg-",
      "ScreenReaderEnabledMessage": "HJ3E-632saY-"
    },
    "gamepadDialogClasses": {
      "GamepadDialogContent": "lEqqqt0n--k-",
      "GamepadDialogContent_InnerWidth": "LfGMZCNzH20-",
      "Field": "kwxrGJQL5-4-",
      "Button": "VCubv9Yx4Q0-",
      "NoMinWidth": "uEtMgVXHnQo-",
      "ActiveAndUnfocused": "dxKJuO1hiLQ-",
      "StandaloneFieldSeparator": "PZj-hOZa3Q8-",
      "InlineWrapShiftsChildrenBelow": "JWxNjd0AnXw-",
      "Background": "-ELZx7BKnW4-",
      "Classic": "-EO4FT59VAE-",
      "StandardPadding": "yEWiNUJm9rE-",
      "CompactPadding": "Lp7SIUigpfY-",
      "WithBottomSeparatorStandard": "CF7n8ePpMiI-",
      "WithBottomSeparatorThick": "MYSrDGxxWHs-",
      "HighlightOnFocus": "ypXE1Kh2LZY-",
      "Clickable": "DEO4wTNKBQY-",
      "Disabled": "tZJ0p3KkoMw-",
      "WithBottomSeparator": "_-6ASh12ZsBo-",
      "FieldChildrenWithIcon": "d9idqOcUtlU-",
      "FieldChildrenInner": "BS96L19566Q-",
      "FieldClickTarget": "lerXdW0rJx4-",
      "FieldIcon": "-mv7APUvgY0-",
      "Front": "g1VEgslk2-k-",
      "BeforeChildren": "p1s7AZ5q4Ao-",
      "FieldLeftColumn": "KCUAMncpiAg-",
      "WithChildrenBelow": "_9pFiF1gbI9o-",
      "ChildrenWidthGrow": "eM2QEVfngbM-",
      "FieldRightColumn": "VG45c-H2PHw-",
      "FieldLabelRow": "bQjqavPfRH4-",
      "VerticalAlignCenter": "FMpWcLvqFIY-",
      "ExtraPaddingOnChildrenBelow": "umeu-qXKQjo-",
      "ChildrenWidthFixed": "_85iACv78fHc-",
      "FieldLabel": "ApdBYSq-TZo-",
      "FieldLabelValue": "jKcZfoWTIco-",
      "FieldDescription": "_7IQ7dO6JJsQ-",
      "ModalPosition": "_4UYxIKgcQq4-",
      "VR": "_92AC1lv53VI-",
      "FooterVisible": "P3v2mjrES6c-",
      "WithStandardPadding": "S9g96mcfmi4-",
      "NoHeaderPadding": "WZzEh-SQnS4-",
      "ModalClickToDismiss": "BffT7IQWKYg-",
      "slideInAnimation": "lLuNx2UE5xM-",
      "ScrollWithin": "_3voolpCtr6w-",
      "BasicTextInput": "UyZdvt4zZpI-",
      "Toggle": "afIqIzaVohw-",
      "ToggleRail": "mF7P-GaWW84-",
      "On": "kYWJ-fTvdPQ-",
      "ToggleSwitch": "MGJwtg4H5Gw-",
      "LabelFieldValue": "ls-795tDYbY-",
      "DropDownControlButtonContents": "O6SsL9fKklo-",
      "DropDownRow": "_1rODb2Uc1Tw-",
      "IconContainer": "RHmYDq-2N-A-",
      "Label": "ju-UDC3AXEA-",
      "ControlsListOuterPanel": "nXfSwUfMNG0-",
      "StandardSpacing": "ekxT6PeL5ks-",
      "ExtraSpacing": "v3covqW1fis-",
      "ItemMaxSizeDesktop": "gTjATirka8Y-",
      "AlignRight": "ABpWqwPRxjo-",
      "AlignLeft": "_6M0V7laGEWg-",
      "AlignCenter": "d0EakOJDrII-",
      "FullWidth": "uaD7cyI7zCE-",
      "ControlsListChild": "-Bhx7w1DZSA-",
      "BottomButtons": "_3hRhxB634VE-",
      "TextareaWrapper": "zRC7XaDPwrE-",
      "Textarea": "_8wZT5dUg-Ls-"
    },
    "gamepadLibraryClasses": {
      "GamepadLibrary": "g6lu19dQygE-",
      "CollectionContents": "vEIvKoYq8qs-",
      "CollectionHeader": "PNZ2fB7iYSk-",
      "ComingSoon": "_7qo3iqHGiwQ-",
      "AppGridFilterText": "SYVDcoSTD5s-",
      "AppGridFilterHeaderAsButton": "hcPylqWcW34-",
      "AppGridFilterHeader": "ApqpAtrM3PE-",
      "VRLibraryFilterGroup": "yW7B1hgxInI-",
      "VRSubTabFilterContainer": "nelH-Q-aFXE-"
    },
    "gamepadSliderClasses": {
      "WithDefaultValue": "v-Z71UJwoeE- nkkrIPE8sMg-",
      "SliderControl": "HsioiS8tolM- KNxX-kGdm9o-",
      "SliderHasNotches": "amoqVtEqkzM- _9OhRX6t6zK0-",
      "SliderTrackDark": "_064mqllehJ0- qEzDRyeQf4Y-",
      "SliderHandleContainer": "_0-HS3A7ajm4- -u9-WvCqWdQ-",
      "SliderHandle": "_1MCEBwX9aDk- IbP2BX0EgtE-",
      "VerticalLineSliderHandle": "BAxvn17x9dE- DGEn10uZwi8-",
      "ParenSliderHandle": "_4fkFHifv83g- Ljnxcf38yKM-",
      "Left": "dNORf-cVwV8- _6b-DGrIr3Ug-",
      "Icon": "y7Fyqdbk0WM- ZME2AWtXl20-",
      "SliderNotchContainer": "MG-bKpXBaVY- eOdk-LHIMm4-",
      "SliderNotch": "yUOhceFAk-c- GxeMEEaXEzw-",
      "AlignToEnds": "L6aX6lNYkBQ- wvCkwvBgxiA- XgaCbAGyYqI-",
      "SliderNotchLabel": "bLnc4svVHkM- lIytNTWn4Pk-",
      "AlignToLeft": "JtuvOS1ZPD0- HjkZQ3DhcyY-",
      "AlignToRight": "ODeyFZ01cgg- AKnN4tSh6qA-",
      "SliderNotchTick": "_8QUbXerP35s- gHaVJYKSHf8-",
      "TickActive": "Bn3jk5M5rr0- _8Y7WQLLRzd0- Z69Xu2rg-jE-",
      "LabelText": "_9NUL7pDqdlI- XFburG8hitA-",
      "DescriptionValue": "mA3CQrjmNSA- _4Oy5nGKs-t4-",
      "DescriptionValueText": "EmppAFlVcd4- Ri-zi2oE1tA-",
      "EditableValue": "j2YrMR9hDME- O2LZUCHtubo-",
      "FakeEditableValue": "oylEDEXxd0k- TmeBekwP4cI-",
      "CompoundSlider": "rWj49Kc43eE- DHd1mrOgenc-",
      "CompoundSliderContainer": "SOCVIgNFc8Q- kuFZsg6PKFw-",
      "CompoundSliderSubSliderLabelContainer": "_9XKxg7u6vBk- DoJMMQBzDoQ-",
      "CompoundSliderSubSliderLabelPositioner": "lTR84E8w-fM- _9L99dtCRZe8-",
      "CompoundSliderSubSliderLabel": "_3N7jdKv05Dw- Sn5DUJ0Fsu4-",
      "CompoundSliderSubSliderLabelInternal": "Ns-2I9SmOro- _17GNu4-7FRQ-",
      "DefaultValueTickContainer": "fabcIwFUsS8- ou5AKMwS240-",
      "DefaultValueTick": "iCZ9qGvSyRk- W9nH3NN6-oY-"
    },
    "libraryAssetImageClasses": {
      "Container": "pkvzFzigwfA-",
      "PortraitImage": "_0I3QFsDDOjQ-",
      "LandscapeImage": "x2N19gZL-3A-",
      "GreyBackground": "dm2610l2nmE-",
      "CustomImage": "_4MaUAN-eLtY-",
      "Image": "K8IaOsBnrKc-",
      "Visibility": "dinkfHEjtCU-",
      "Visible": "lscFlVVPwOY-",
      "Hidden": "JjojbqT-r9U-",
      "NoTransitions": "_6Z2VeoG4J14-",
      "DemoBanner": "U9IFKQAEHGM-",
      "Title": "tzjnPisLJmE-",
      "ShowDemoBanner": "Bl9rktl-9nc-",
      "LongTitles": "PEumdPIErw0-",
      "Short": "Hws2Ycy-bdo-"
    },
    "mainBrowserClasses": {
      "MainBrowserContainer": "JDJ3yDVjCXk-",
      "ExternalBrowserContainer": "lv-z7JQ4NN0-",
      "MicroTxnContainer": "T487w3V-Lj8-",
      "Visible": "KmcBTbidjuY-",
      "MainBrowser": "y2glpatjHI0-",
      "AllowUnderlay": "OYxcm-3wxHQ-",
      "URLBar": "_4EgtEY3VZio-",
      "StatusIcon": "stNc7kjWBtk-",
      "NavigationButton": "GsXWYArwpeQ-",
      "Disabled": "m00qCyu6puQ- ILN1PeHz4vU-",
      "Toggled": "_3BTD-bn9E30- f34X7-henoo-",
      "URL": "w0TsUIVBGH8-",
      "URLInput": "S-3zYBqg0t4-",
      "InputSupportLevel": "GdpNdDgQaxs-",
      "RequireTouchscreenLabel": "LclJ8yQor7c-",
      "Browser": "BffT7IQWKYg-"
    },
    "mainMenuAppRunningClasses": {
      "ViewPlaceholder": "_7PzRaygbYHk-",
      "Fullscreen": "VJusf5EzK-g- cvGaNJ8d6qI- _3FEhYVFYlLs-",
      "Container": "hNQj9mD6qL8-",
      "IsVirtualKeyboardShown": "q6fMA9hkMdM-",
      "ExitAnchor": "gotdUBCftrw-",
      "Menu": "MpPJsmTR8Mc-",
      "VR": "nJb6Jf1jg10-",
      "ItemLabel": "zAWgbOhGjXE-",
      "Item": "NUH730g8h9I-",
      "Active": "bCx-VmWQX-8-",
      "ItemIcon": "Myk2cPn2rso-",
      "ActiveDot": "Ulsx99PMD-Q-",
      "Blocked": "gEjtQQJhqck-",
      "Unselectable": "U6bsgmM38d8-",
      "RunningAppIcon": "kNgVDfwS9EE-",
      "FooterBoxShadow": "P41edQ8xWzM-",
      "RunnningAppSeparator": "n7eH1ndcL00-",
      "CurrentUserAvatar": "_0d7t6lEVmvg-",
      "MainMenuEmbedded": "JJAFf8jtUy8-",
      "ScrollMask": "_5aJxP5wMWhs-",
      "Collapsible": "vGke91NhUCY-",
      "HideMask": "sayitC9Wum8-",
      "Visible": "_8eea1CbdLuQ-",
      "AppRunningControls": "I2XeLpihqu0-",
      "NavigationColumn": "RdBSsYl-aoM-",
      "NavigationBox": "OHlciJW1nQQ-",
      "NavigationMenuItem": "IPKWJkwOuVw-",
      "Disabled": "RZzG8v9ESLw-",
      "SwitchAppsTitle": "XYpNTpLI-7Q-",
      "SelectableAppWindow": "QXtTfU-nVpw-",
      "NavigationMenuItemSeparator": "S6BCirrnYl4-",
      "AppColumn": "phRmOfd9fks-",
      "FocusedColumn": "NEct4UR5Zgs-",
      "AppColumnContent": "_12q8tfXxCDU-",
      "ActiveContent": "rtqzV-kkYN8-",
      "CurrentGameBackground": "jGhPFOJetmw-",
      "CurrentGameLogo": "_4PE5OS2tbGk-",
      "CurrentGameTitle": "h-b30y70-Qg-",
      "OverlayAchievements": "_5aS7TMB35j4-",
      "OverlayGuides": "AQpX-h0idzM-",
      "OverlayNotes": "AQpX-h0idzM-",
      "OverlayInplaceBrowser": "mA3zjb8FCiA-",
      "OverlayGR": "AQpX-h0idzM-"
    },
    "playSectionClasses": {
      "Container": "Aq5NYlWgszU-",
      "PlayBar": "nXL8r1X8zLo-",
      "StickyHeader": "Lh7dHPO6x9M-",
      "InnerContainer": "gQL2XzFZqMo-",
      "Row": "NSmu54j2n44-",
      "ActionSection": "_1U-YrJoaZK4-",
      "InPage": "xs-pwV5Sklo-",
      "StatusAndStats": "r-2mVh4ikSM-",
      "PermanentlyUnavailable": "HALrQy5HkTs-",
      "PlayBarLabel": "uTs6uvkNsJc-",
      "GameStatsSection": "DX26wbzR1iU-",
      "DetailsSection": "BkCP3Dor30Q-",
      "StatusNameContainer": "Uk-wRb-fCww-",
      "PlayBarIconAndGame": "NVloNz72g-c-",
      "PlayBarGameName": "nottVSCFmRA-",
      "PlayBarGameIcon": "zhzFqFL3K2s-",
      "RightControls": "adOMewsWMfo-",
      "AppButtonsContainer": "gEMzlQsynR0-",
      "GameInfoButton": "kJ-NVF-rUdg-",
      "Arrow": "E9zcpqgtz2A-",
      "MenuButton": "_9bDYflwE-1c-",
      "MenuActive": "sCtpdj7UagM-",
      "FavoriteButton": "_5cKft2zKqVk-",
      "Favorited": "gLDZUI-y-C4-",
      "ControllerConfigButton": "a2fZdFfqFXY-",
      "DotDotDot": "nGfNdi7nHMw-",
      "InfoIcon": "tMwH4OMRDHk-",
      "Downloading": "Q-xJecbcT9g-",
      "DetailsSectionStatus": "zOWB94-jnpk-",
      "OfflineMode": "zdSn5eaWyAM-",
      "ComingSoon": "K0Dx861ojiY-",
      "DetailsSectionExtra": "Gs-i30Kj9q4-",
      "DetailsProgressContainer": "WIWglS74Z0M-",
      "DownloadProgressBar": "T4YpUXaO7a0-",
      "OnlyDownloadBar": "WlhhEvArQWs-",
      "DownloadPaused": "_7drFEJh0t5M-",
      "DetailsProgressBar": "kEXFYX9Rzf8-",
      "PortraitBar": "dZ3o-Np9w-Q-",
      "InvalidPlatform": "cj4rze66giA-",
      "Icons": "kI4N-jciIno-",
      "Icon": "dkeB0hs-n7s-",
      "SuperimposedGridItems": "zYBiAqKq8tI-",
      "Visible": "JSJnzULAMjE-",
      "GameStat": "pcJlQbCSw0s-",
      "CloudIconSVG": "MM-IDQ0LGKM-",
      "AchievementSVG": "_8UtT01H9PIw-",
      "GameStatIcon": "mm2G4jPX0l0-",
      "GameStatIconForced": "yiOeIxYkHYk-",
      "GameStatRight": "gQw-04bIsx0-",
      "MiniAchievements": "HKa8vVMXnTk-",
      "AchievementProgressRow": "gTxtccuW20w-",
      "AchievementCountLabel": "RNU2HDS6Af4-",
      "ClickablePlayBarItem": "_9hyz-9vyZWQ-",
      "HideWhenNarrow": "GqNV3MJ9--k-",
      "PlayBarDetailLabel": "_2a1N51LfkC0-",
      "Playtime": "lMK7gi3by4c-",
      "PlaytimeIcon": "_27C9eHxUmTE-",
      "PlaytimeIconForced": "dVJ6UkNGIqg-",
      "LastPlayed": "-VCaHeSjjEY-",
      "LastPlayedInfo": "_4EzdSLE1Rtk-",
      "RecentlyUpdated": "gvwe9jwfRS8-",
      "RecentlyUpdatedIcon": "_43-6D-mu-Hc-",
      "RecentlyUpdatedText": "dkwxVoaXzoc-",
      "RecentlyUpdatedLink": "RT2LB0xqeCU-",
      "SharedLibrary": "_9qK8flCJvd4-",
      "AvatarAndPersona": "xVHV9pm5WhU-",
      "ChooseButton": "V2DqfA7PCew-",
      "OldSharingWarning": "aDPpudE8dbg-",
      "Glassy": "_1SWAgrbh1FA-",
      "StickyHeaderShadow": "D9tzc6towgs-",
      "PlayBarCloudStatusContainer": "YvbUiZ0gOVA-",
      "CloudStatusIcon": "P5EjdmRjmj0-",
      "CloudSynching": "-iwRb5dqNlw-",
      "CloudStatusLabel": "_3mmwkeZuHuQ-",
      "CloudStatusDownloading": "CZVZUdvYCBo-",
      "CloudStatusUploading": "X7RG8ij9NYk-",
      "CloudStatusRow": "_705czaYU-Ik-",
      "CloudSyncProblem": "H6ihgnZPsKc-",
      "ClaimButtonContainer": "LZqXGpsosg4-",
      "LongButton": "uMT-fvptock-",
      "ShowStreaming": "EMtUOLq5BM4- d6ZkFHy3YVo-",
      "ButtonText": "_9-DK1503M8c-",
      "ClaimButton": "-YWIHa-tKEw-",
      "LaunchOptionCallout": "_1ShrrzlSFao-",
      "LaunchOptionCalloutMessageContainer": "-vQmKynWDMg-",
      "LaunchOptionCalloutMessage": "qQaxEmGoqQY-",
      "ControllerSupportInfo": "xxbySpsch7Y-",
      "ControllerSupportRow": "TLM4DKE9Y68-",
      "MenuButtonContainer": "_97yCnK7DYb8-",
      "PrivateAppActiveIndicator": "vVf8-FxYAQQ-",
      "FeatureHidden": "qozH2zjxVj0-",
      "AppDetailsSelectedBeta": "UzK4F70KR9Y-"
    },
    "quickAccessControlsClasses": {
      "PanelSection": "cGtmpwuGgRg-",
      "PanelSectionTitle": "_9wgVBRkm6zw-",
      "Text": "yBEtdT3lf6U-",
      "PanelSectionRow": "_9JrFoR36S-s-",
      "Label": "_8U5wvrRFQ-8-",
      "QuickAccessNotifications": "_1kAI3Rhcm7A-",
      "VR": "_37VVAHGVbCc-",
      "EmptyNotifications": "cIYRXEVET-4-",
      "LowBattery": "QCa0sWFbKlk-",
      "ReallyLow": "BgbrEBEsd6Y-",
      "LowBatteryGauge": "_2viJlu9cEvw-",
      "Remaining": "oEjHw1q8Cb4-",
      "BatterySectionContainer": "lkSrSaKmFFo-",
      "BatteryIcon": "l-rDYsOPUnQ-",
      "BatteryPercentageLabel": "ulFglWu9zwQ-",
      "BatteryDetailsLabels": "fxnJELGtGFs-",
      "BatteryProjectedValue": "e4aBEVu0wVo-",
      "BatteryProjectedLabel": "pABbpnhDLJU-"
    },
    "quickAccessMenuClasses": {
      "ViewPlaceholder": "vAH3wKorak0-",
      "FullHeight": "nCn4C6x8X-Y-",
      "Expanded": "Zvt57afU2Ro-",
      "QuickAccessMenuEmbedded": "zubxFHIEp78-",
      "QuickAccessMenuEmbeddedContainer": "vYF-4RrLdq4-",
      "Title": "ldDpFgRYF7Q-",
      "Container": "z-7owsLBLxU-",
      "VR": "WyVkf6zYHgY-",
      "OOBE": "oryzRkeWAA4-",
      "QuickAccessMenu": "QC-urYkMmYw-",
      "HeaderContainer": "YZfb6ARmfIo-",
      "BottomTabs": "myiSAkthHRg-",
      "TabList": "LT92abXnh-k-",
      "Tabs": "l4IWPS38dy4-",
      "TabsWithFooter": "gRF0g3JN7oM-",
      "Tab": "TjZx2D7-FNc-",
      "Selected": "B6ml0O2d8aA-",
      "VoiceTab": "gmqvVUzQ-RM-",
      "Blocked": "NwpyC-qFoyU-",
      "TabPanelHidden": "RGbvvOSDDJ0-",
      "FriendsTitle": "_5I4FxrqdUSk-",
      "FriendsListTabPanel": "nRAfuE2eRx4-",
      "PanelOuterNav": "rh1qtZZfYpM-",
      "PanelExitAnchor": "t8xGvC8YJug-",
      "TabGroupPanel": "n-PUfsImslU-",
      "FooterBoxShadow": "zPKBLLssmN4-",
      "Footer": "_3xa93BJUPAo-",
      "AllTabContents": "HFx-ZP9bR7k-",
      "ContentTransition": "_9mKkKtGEh1o-",
      "ActiveTab": "HmvrechlQ5w-",
      "Up": "IKYlFlRmLzs-",
      "Enter": "mefU85uQarM-",
      "EnterActive": "TlGTL0fZJRA-",
      "Exit": "kXmb78BCq2g-",
      "ExitActive": "dxqelh7eGgw-",
      "Down": "_4uT0h-3LOZA-",
      "KeyboardButton": "LXhZzzzRD0Y-"
    },
    "scrollClasses": {
      "ScrollY": "_2bMiEsk5eQU-",
      "ScrollX": "rifDlMuk-r8-",
      "ScrollBoth": "WbXmiUakQYk-"
    },
    "scrollPanelClasses": {
      "ScrollY": "_2bMiEsk5eQU-",
      "ScrollX": "rifDlMuk-r8-",
      "ScrollBoth": "WbXmiUakQYk-"
    },
    "searchBarClasses": {
      "SearchAndTitleContainer": "xoD0HmS4Uks-",
      "ShowingSearch": "_1W2RNq2s5io-",
      "VR": "Le6Bxul-H1k-",
      "ShowingTitle": "aPqIdONMzWY-",
      "SearchIconLeft": "n5-7ebhCqZE-",
      "WhiteBackground": "_5Q30t2I8sJU-",
      "SearchIconRight": "_2oGxKi-LGu4-",
      "ForceExpanded": "NmQANejKHEI-",
      "IconMovesOnHover": "_6oSz7j-78PM-",
      "SearchFieldBackground": "KJ6oUP9jROg-",
      "SearchBox": "vGRvdhutMFg-",
      "Visible": "xeq5l-yLSvU-"
    },
    "staticClasses": {
      "ViewPlaceholder": "vAH3wKorak0-",
      "FullHeight": "nCn4C6x8X-Y-",
      "Expanded": "Zvt57afU2Ro-",
      "QuickAccessMenuEmbedded": "zubxFHIEp78-",
      "QuickAccessMenuEmbeddedContainer": "vYF-4RrLdq4-",
      "Title": "ldDpFgRYF7Q-",
      "Container": "z-7owsLBLxU-",
      "VR": "WyVkf6zYHgY-",
      "OOBE": "oryzRkeWAA4-",
      "QuickAccessMenu": "QC-urYkMmYw-",
      "HeaderContainer": "YZfb6ARmfIo-",
      "BottomTabs": "myiSAkthHRg-",
      "TabList": "LT92abXnh-k-",
      "Tabs": "l4IWPS38dy4-",
      "TabsWithFooter": "gRF0g3JN7oM-",
      "Tab": "TjZx2D7-FNc-",
      "Selected": "B6ml0O2d8aA-",
      "VoiceTab": "gmqvVUzQ-RM-",
      "Blocked": "NwpyC-qFoyU-",
      "TabPanelHidden": "RGbvvOSDDJ0-",
      "FriendsListTabPanel": "nRAfuE2eRx4-",
      "PanelOuterNav": "rh1qtZZfYpM-",
      "PanelExitAnchor": "t8xGvC8YJug-",
      "TabGroupPanel": "n-PUfsImslU-",
      "FooterBoxShadow": "zPKBLLssmN4-",
      "Footer": "_3xa93BJUPAo-",
      "AllTabContents": "HFx-ZP9bR7k-",
      "ContentTransition": "_9mKkKtGEh1o-",
      "ActiveTab": "HmvrechlQ5w-",
      "Up": "IKYlFlRmLzs-",
      "Enter": "mefU85uQarM-",
      "EnterActive": "TlGTL0fZJRA-",
      "Exit": "kXmb78BCq2g-",
      "ExitActive": "dxqelh7eGgw-",
      "Down": "_4uT0h-3LOZA-",
      "KeyboardButton": "LXhZzzzRD0Y-"
    },
    "steamSpinnerClasses": {
      "LoadingStatus": "_0R2teCjQnX0-",
      "Spacer": "_7s2uh8nCmA4-",
      "ExtraSpace": "uNC6S-Mtdus-",
      "Container": "bOE8Shi4bNA-",
      "Small": "u2hG82azhSk-",
      "Medium": "_7GFHzsxC8gc-",
      "GamepadUI": "e905T5ZJRuY-",
      "SpinnerLoaderContainer": "ToVqP8nsCN8-",
      "BigPictureBoot": "NILaKbPZKhU-",
      "Black": "qZpfPTXTrbE-"
    },
    "updaterFieldClasses": {
      "OOBEUpdateStatusContainer": "vZrX--aN-JQ-",
      "UpdateScreen": "zT1JvftqEEg-",
      "UpdatePanel": "JEskya55-20-",
      "BannerContainer": "jVdvgoGKbj0-",
      "Banner": "ArG-hnXHd1k-",
      "CurrentStatus": "gYwd0-6077Q-",
      "TotalUpdateSize": "Q8Pac5mQ7ng-",
      "ProgressInfoContainer": "Ezo2y2rzG48-",
      "TimeRemaining": "EcBHdggO3xA-",
      "BatteryLowWarning": "EuQWEc5Vgbs-",
      "ProgressStatus": "AcLZzrPpIEs-",
      "UpdateStatusContainer": "tKXfCP3dwuw-",
      "UpdaterFieldStatusSuccess": "_-7xYaXeQDEY-",
      "UpdaterFieldStatusApplying": "eUR0rytX1Vg-",
      "TextContainer": "eVNs6z7-XX4-",
      "ApplyingText": "G9CWMRpK0b0-",
      "UpdateBytesRemaining": "_5NfPjiIYaTo-",
      "Label": "hdl1Xc7NMl8-",
      "Numerator": "tXc-LacuGeE-",
      "Separator": "gIpWuF-e2Tw-",
      "Denominator": "WMW2TKHE7gw-",
      "PatchNotes": "lhSTyrG7LJ0-",
      "PostedTime": "xeTO09ynuY0-",
      "EventDetailTitle": "KHMOydIQBK8-",
      "EventDetailsBody": "FrSAq2S4sgc-",
      "InsufficientBatteryText": "wHMEXS9d4zo-",
      "UnsupportedHardwareWarning": "JP4VLNv-dIA-",
      "Title": "fwj1prfLcwI-",
      "Text": "judkNVDI3a4-"
    },
    "vrDashboardClasses": {
      "PopupBody": "tuKBXIJ4WG8-",
      "DashboardBar": "BstMTJr1luw-",
      "DynamicWidth": "RLnbdRB8cdM-",
      "BarSurface": "X3myue4-4og-",
      "Bookend": "MIjZcRaD324-",
      "BarSurfaceSection": "grkdUVnRxkw-",
      "SmallButtonSection": "CUK-7iLJNuQ-",
      "Tabs": "RNMpjgLNq-0-",
      "Right": "xoMuT6cha2Y-",
      "Tray": "l6ENZO-hdOo-",
      "SmallBarButtons": "x7-KwMMfT0c-",
      "EmptySpace": "gsiDbVcoEyg-",
      "Item": "aFR9OQw68CA-",
      "Clickable": "HWXBFD3PQd4-",
      "Highlight": "OV5YACVJEns-",
      "Inner": "yaacKDh5ABE-",
      "BatteryIconHeaderItem": "ZVoivqhLGAg-",
      "Active": "BjBtPsjbotc-",
      "AddWindowButton": "gvXmZeMxxFM-",
      "AvatarButton": "fS3qERS7kuE-",
      "MenuVisible": "bXAB5MlZXhM-",
      "FocusRingHint": "xeUYJggm8-Y-",
      "Avatar": "lhX9ZmHy3h8-",
      "ClickAnimation": "R6iropF91A0-",
      "ClickPop": "vAJGseoyekc-",
      "BarTabs": "MGPfVM6eIOQ-",
      "FadeLeft": "YJ-IC1-P0V0-",
      "FadeRight": "vjDkUJBoegM-",
      "BarTab": "vB-gJjpurf8-",
      "Selected": "GymDzMmmOLI-",
      "OldColors": "wa-yvnNR6Tc-",
      "Badge": "PU3trVteEPA-",
      "Icon": "WuSZk-JnVII-",
      "OverlayIcon": "jbL0aFOtH1s-",
      "AppIcon": "wtTXmiMm6SE-",
      "SteamSVG": "ifAsUFanaEg-",
      "DashboardBarPopupContents": "BcPo9AVQ9aY-",
      "FullHeight": "vfQse-S3or8-",
      "QuickAccessPopupContents": "Su2COMjZMX0-",
      "VolumePopup": "Ua2QQTGnsvI-",
      "ExitVRIcon": "B5UeP0cik4E-",
      "ExitVRText": "VH6c-EJiZfg-",
      "QuickAccessPopupTitle": "_3oJ2O-kUZhI-",
      "QuickAccessPopupPanel": "wY3K3w6gGeg-",
      "BottomFade": "e-vWjUaeWyQ-",
      "ClickableSliderIcon": "pKDnqEDQShg-",
      "DashboardBarPopupList": "zfToCbRmg14-",
      "DashboardBarPopupListHeader": "XA5P1Y-cdxs-",
      "DashboardBarPopupListFooter": "Ct7a3MHSRo4-",
      "DashboardBarPopupListScrollRegion": "wcS-lUeL-BE-",
      "FadeTop": "_4884-hc3ZH0-",
      "FadeBottom": "SdF4GbSiIQE-",
      "DashboardBarPopupSectionStack": "PEal2mJ1MUE-",
      "DashboardBarPopupListScrollPanel": "W-xJfg-C7gY-",
      "DashboardBarPopupListItem": "WAl4Go9XbdQ-",
      "ListItemCheckbox": "jySuVuPHnic-",
      "Checked": "_1-rNK-y27vw-",
      "BarPopupStack": "ASqs7V-Wc88-",
      "FullWidth": "SDSD3z1Z18E-",
      "QuickAccessButton": "NqRk7iTcX3k-",
      "HasAvatar": "_2A8xFIuP814-",
      "Time": "j9ZasN2EzZY-",
      "Icons": "-W8VMWM5CqM-",
      "StatusItem": "mQyWDUiqoYw-",
      "Friends": "a75gAXIL4ko-"
    },
    "toastClasses": {
      "StandardTemplateContainer": "TGHZjszXouA-",
      "Timestamp": "_6e5Lw2oBEA8-",
      "StandardTemplate": "WRvk-2z-S7U-",
      "PinnedTemplate": "nvOZwARKtWQ-",
      "StandardLogoDimensions": "XA47jRZ-kl4-",
      "Content": "_5TOP1rhjK9g-",
      "Header": "cfYT-RvHPnk-",
      "Icon": "X7vR4UwyQ10-",
      "Title": "YhW9H-T-Hto-",
      "StandardNotificationDescription": "uxNRiRH0W-8-",
      "StandardNotificationSubText": "ts49d7c2wyQ-",
      "Body": "iq-v-asRRbU-",
      "ShortLogoDimensions": "BXKoUPp7c7k-",
      "NewIndicator": "dNwwI424aTg-",
      "ShortTemplate": "kg8VJS07NZk-",
      "TwoLine": "_5OrWG-2Mx14-",
      "FullWidth": "Dcsg7SLpVF8-",
      "WithSuffix": "Mx1dwYBxHfo-",
      "BodyText": "_8zZun04K77E-",
      "BodySuffix": "rK6Z0uFfmRo-"
    },
    "tabsClasses": {
      "GamepadTabbedPage": "zlF-Nsad4p4-",
      "CanBeHeaderBackground": "CzMbRypEWbQ-",
      "IsUnderHeader": "Ow-vcu4p5Vk-",
      "TabHeaderRowWrapper": "k18sWxCDbgs-",
      "ScrolledDown": "-lZeM6FxbKY-",
      "AnimateDownwardExpansion": "unCtv8DFVco-",
      "ExpandFadeDownwards": "T2Trud2gPr0-",
      "OverlayPinnedView": "RhE3-Jaaffk-",
      "Pinned": "_3YVjUqbGwAQ-",
      "Tab": "ClGEWqq4TSI-",
      "Selected": "PCyR5hQQwH4-",
      "TabRow": "JeCIcIztz4Q-",
      "TabRowTabs": "tBioPWX97m8-",
      "BleedGlyphs": "SApIqtBY0xI-",
      "TabsRowScroll": "_43vG9Tj0HyY-",
      "FixCenterAlignScroll": "-PAlFCKxOLc-",
      "HasAddon": "qq3CwPqGXrM-",
      "RightAddon": "_8nZQxslrqTA-",
      "TabTitle": "V5JAbE91lds-",
      "LeftAddon": "XkuUDbaZb3s-",
      "TabCount": "_9ePNrYr6PfY-",
      "Active": "rlT-Iqr2hpg-",
      "TabBadge": "_3-pmEmE5lX0-",
      "TabCountBadge": "wc3O7kF3-yc-",
      "TabDotBadge": "_9A8FDueYSu4-",
      "TabRowSpacer": "iHMaoRdNzsQ-",
      "Glyphs": "aeX2o5a--Zk-",
      "Show": "nyBPGLsicQg-",
      "Arrows": "VXvzGm9XzQI-",
      "TabContents": "w1mFrfsGzvk-",
      "ContentTransition": "lIFCeJFMxRM-",
      "TabContentsScroll": "IhXWgd3Tz5k-",
      "Floating": "aGwg7w7PEM0-",
      "HasBelowHeaderTabs": "Motc3zF2H4c-",
      "Right": "NNkAPsAe9Ao-",
      "Enter": "JAprd8Nv0io-",
      "EnterActive": "_8bbZmwEAma4-",
      "Exit": "HTe6IrQG1So-",
      "ExitActive": "owcILG-U0xY-",
      "Left": "tIBj2yAHMQg-",
      "TabIcon": "S9hh3I3AyQc-",
      "SortAndFilterContainer": "ciEw7v-fKPE-",
      "SortAndFilterButton": "NqX05vKPKLk-"
    }
  }
};
var ver = parseInt(window.CLSTAMP);
var targetVer = Object.keys(mappings).map((k) => parseInt(k)).findLast((v) => v <= ver);
var data = mappings[targetVer.toString()];
achievementClasses = data["achievementClasses"];
achievementListClasses = data["achievementListClasses"];
achievementPageClasses = data["achievementPageClasses"];
appActionButtonClasses = data["appActionButtonClasses"];
appDetailsClasses = data["appDetailsClasses"];
basicAppDetailsSectionStylerClasses = data["basicAppDetailsSectionStylerClasses"];
focusRingClasses = data["focusRingClasses"];
footerClasses = data["footerClasses"];
gamepadDialogClasses = data["gamepadDialogClasses"];
gamepadLibraryClasses = data["gamepadLibraryClasses"];
gamepadSliderClasses = data["gamepadSliderClasses"];
libraryAssetImageClasses = data["libraryAssetImageClasses"];
mainBrowserClasses = data["mainBrowserClasses"];
mainMenuAppRunningClasses = data["mainMenuAppRunningClasses"];
playSectionClasses = data["playSectionClasses"];
quickAccessControlsClasses = data["quickAccessControlsClasses"];
quickAccessMenuClasses = data["quickAccessMenuClasses"];
scrollClasses = data["scrollClasses"];
scrollPanelClasses = data["scrollPanelClasses"];
searchBarClasses = data["searchBarClasses"];
staticClasses = data["staticClasses"];
steamSpinnerClasses = data["steamSpinnerClasses"];
updaterFieldClasses = data["updaterFieldClasses"];
vrDashboardClasses = data["vrDashboardClasses"];
toastClasses = data["toastClasses"];
tabsClasses = data["tabsClasses"];

// node_modules/@decky/ui/dist/utils/react/react.js
var import_react = __toESM(require_react());
function createPropListRegex(propList, fromStart = true, toEnd = false) {
  let regexString = fromStart ? "(?:const|let){" : "";
  propList.forEach((prop, propIdx) => {
    regexString += `"?${prop}"?:[a-zA-Z_$]{1,2}`;
    if (propIdx < propList.length - 1) {
      regexString += ",";
    }
  });
  if (toEnd)
    regexString += "}";
  return new RegExp(regexString);
}
var INTERNAL_HOOKS = window.SP_REACT?.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED?.ReactCurrentDispatcher.current || Object.values(window.SP_REACT?.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE).find((p) => p?.useEffect);

// node_modules/@decky/ui/dist/components/ButtonItem.js
var buttonItemRegex = createPropListRegex(["highlightOnFocus", "childrenContainerWidth"], false);
var ButtonItem = Object.values(CommonUIModule).find((mod) => mod?.render?.toString && buttonItemRegex.test(mod.render.toString()) && mod?.render?.toString?.().includes("childrenLayout"));

// node_modules/@decky/ui/dist/components/Dropdown.js
var import_jsx_runtime = __toESM(require_jsx_runtime());
var Dropdown = Object.values(CommonUIModule).find((mod) => mod?.prototype?.SetSelectedOption && mod?.prototype?.BuildMenu);
var dropdownItemRegex = createPropListRegex(["dropDownControlRef", "description"], false);
var DropdownItemInternal = Object.values(CommonUIModule).find((mod) => mod?.toString && dropdownItemRegex.test(mod.toString()));
var DropdownItem = ((args) => (0, import_jsx_runtime.jsx)(DropdownItemInternal, { childrenContainerWidth: "min", ...args }));

// node_modules/@decky/ui/dist/components/Wrappers.js
var createDivWrapper = findModuleExport((e) => typeof e == "function" && /return [a-zA-Z0-9_$]+\.forwardRef\(function\([a-zA-Z0-9_$]+,[a-zA-Z0-9_$]+\){return.*role:/.test(e?.toString()));

// node_modules/@decky/ui/dist/components/Panel.js
var PanelSection = findVar((v) => typeof v == "function" && createPropListRegex(["title", "children"], true, true).test(v.toString()) && v.toString().includes(".spinner"));
var PanelSectionRow = createDivWrapper(quickAccessControlsClasses.PanelSectionRow);

// node_modules/@decky/ui/dist/components/TextField.js
var TextField = Object.values(CommonUIModule).find((mod) => mod?.validateUrl && mod?.validateEmail);

// node_modules/@decky/ui/dist/components/ToggleField.js
var ToggleField = Object.values(CommonUIModule).find((mod) => mod?.render?.toString?.()?.includes("ToggleField`,"));

// index.jsx
var React = SP_REACT;
var { useState: useState2, useEffect } = React;
var status = callable("state");
var act = callable("action");
var names = { codex: "OpenAI Codex", claude: "Claude Code", gemini: "Google Gemini" };
var apps = { codex: "ChatGPT", claude: "Claude", gemini: "Antigravity" };
var providers = Object.entries(names).map(([data2, label]) => ({ data: data2, label }));
var keys = ["L4", "R4", "L5", "R5"];
var options = keys.concat(keys.flatMap((k, i) => keys.slice(i + 1).map((m) => k + " + " + m))).map((data2) => ({ data: data2, label: data2 }));
var mic = /* @__PURE__ */ React.createElement("svg", { width: "22", height: "22", viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: "2", strokeLinecap: "round" }, /* @__PURE__ */ React.createElement("rect", { x: "9", y: "2", width: "6", height: "12", rx: "3" }), /* @__PURE__ */ React.createElement("path", { d: "M5 10a7 7 0 0 0 14 0M12 17v5M9 22h6" }));
var latest;
var subs = /* @__PURE__ */ new Set();
var busy = false;
function sync(s) {
  if (latest && s.rev !== latest.rev && s.on && s.phase !== "\uB300\uAE30 \uC911") {
    try {
      toaster.toast({ title: "Decky AI Assistant", body: s.phase === "\uBA85\uB839 \uD655\uC778" ? "\uC778\uC2DD \uC644\uB8CC \xB7 \uB370\uD0A4\uC5D0\uC11C \uD655\uC778\uD558\uC138\uC694" : s.phase, duration: 2300 });
    } catch {
    }
  }
  latest = s;
  subs.forEach((f) => f(s));
}
async function refresh() {
  if (busy) return;
  busy = true;
  try {
    sync(await status());
  } catch {
  } finally {
    busy = false;
  }
}
var line = { fontSize: 13, lineHeight: 1.5, overflowWrap: "anywhere", whiteSpace: "pre-wrap" };
function Panel() {
  const [s, set] = useState2(latest), [text, edit] = useState2(latest?.text || ""), [pending, wait] = useState2(false), [err, error2] = useState2(""), [confirm, ask] = useState2("");
  useEffect(() => {
    subs.add(set);
    refresh();
    act("refresh", null).then(sync).catch(() => {
    });
    return () => {
      subs.delete(set);
    };
  }, []);
  useEffect(() => {
    edit(s?.text || "");
    ask("");
  }, [s?.text, s?.on, s?.provider]);
  async function send(op, v = null) {
    if (pending) return;
    ask("");
    wait(true);
    error2("");
    try {
      sync(await act(op, v));
    } catch {
      error2("\uC5F0\uACB0 \uC624\uB958 \xB7 \uB370\uD0A4\uB97C \uB2E4\uC2DC \uC5F4\uC5B4 \uC8FC\uC138\uC694");
    } finally {
      wait(false);
    }
  }
  function button(label, op, value = null, disabled = false) {
    return /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement(ButtonItem, { layout: "below", disabled: pending || disabled, onClick: () => send(op, value) }, label));
  }
  function guarded(label, hint, op, value = null) {
    return confirm === op ? /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement("div", { style: line }, hint)), button("\uD655\uC778\uD558\uACE0 \uC9C4\uD589", op, value), /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement(ButtonItem, { layout: "below", onClick: () => ask("") }, "\uCDE8\uC18C"))) : /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement(ButtonItem, { layout: "below", disabled: pending, onClick: () => ask(op) }, label));
  }
  if (!s) return /* @__PURE__ */ React.createElement(PanelSection, null, "\uC2A4\uD300\uB371 \uC5F0\uACB0 \uC911\u2026");
  const rec = s.phase === "\uB179\uC74C \uC911", working = ["\uD55C\uAD6D\uC5B4 \uC778\uC2DD \uC911", "\uB2F5\uBCC0 \uC900\uBE44 \uC911"].includes(s.phase);
  const hot = s.keys.join(" + ");
  return /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(PanelSection, null, /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement(DropdownItem, { label: "AI \uC120\uD0DD", rgOptions: providers, selectedOption: s.provider, disabled: pending || working || rec || s.remote, onChange: (v) => send("provider", v.data) })), s.provider === "gemini" && s.models.length > 0 && /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement(DropdownItem, { label: "Gemini \uBAA8\uB378", rgOptions: s.models.map((data2) => ({ label: data2, data: data2 })), selectedOption: s.model, disabled: pending || working, onChange: (v) => send("model", v.data) })), /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement(ToggleField, { label: "AI \uCF1C\uAE30", checked: s.on, disabled: pending, onChange: (b) => send(b ? "on" : "off") })), /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement("div", { style: { width: "100%", background: rec ? "#552335" : "#142432", padding: 12, borderRadius: 9, boxSizing: "border-box" } }, /* @__PURE__ */ React.createElement("div", { style: { display: "flex", alignItems: "center", gap: 8, color: rec ? "#ffb9b9" : "#80ead7", fontWeight: 650 } }, mic, pending ? "\uCC98\uB9AC \uC911\u2026" : s.phase), /* @__PURE__ */ React.createElement("div", { style: { ...line, marginTop: 6, color: "#ccd9e5" } }, err || (s.on ? s.hid ? hot + " \uB204\uB978 \uCC44 \uB9D0\uD558\uACE0 \uB193\uAE30" : "\uD6C4\uBA74 \uBC84\uD2BC \uC5F0\uACB0 \uB300\uAE30 \xB7 \uD654\uBA74 \uBC84\uD2BC \uC0AC\uC6A9" : s.phase === "\uAEBC\uC9D0" ? s.accounts[s.provider] + " \xB7 \uCF1C\uBA74 \uB2E8\uCD95\uD0A4\uB97C \uC4F8 \uC218 \uC788\uC5B4\uC694." : s.phase)))), s.on && s.voice && button(rec ? "\uB179\uC74C \uB05D\uB0B4\uAE30" : working ? "\uC791\uC5C5 \uC911\uC9C0" : "\uD55C\uAD6D\uC5B4\uB85C \uB9D0\uD558\uAE30", rec ? "stop" : working ? "cancel" : "record"), s.on && !working && !rec && /* @__PURE__ */ React.createElement(React.Fragment, null, /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement(TextField, { label: "\uBA85\uB839 \uD655\uC778 \xB7 \uC218\uC815", value: text, onChange: (e) => {
    edit(e.target.value);
    ask("");
  } })), button(names[s.provider] + "\uC5D0 \uBB3B\uAE30", "ask", text, !text.trim()), s.answer && /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement("div", { style: { ...line, borderLeft: "3px solid #67dbc4", paddingLeft: 10 } }, s.answer)), text.trim() && guarded("\uC791\uC5C5 \uD3F4\uB354\uC5D0 \uC4F0\uAE30\u2026", "\uC120\uD0DD\uD55C AI\uAC00 tasks \uD3F4\uB354\uC5D0\uC11C \uD30C\uC77C\uC744 \uBCC0\uACBD\uD560 \uC218 \uC788\uC2B5\uB2C8\uB2E4. \uBA85\uB839\uC744 \uD655\uC778\uD558\uC138\uC694.", "write", text))), /* @__PURE__ */ React.createElement(PanelSection, { title: "\uACC4\uC815 \uBC0F \uC124\uCE58" }, /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement("div", { style: { ...line, width: "100%" } }, providers.map((x) => /* @__PURE__ */ React.createElement("div", { key: x.data, style: { display: "flex", justifyContent: "space-between", padding: "4px 0" } }, /* @__PURE__ */ React.createElement("span", null, x.label), /* @__PURE__ */ React.createElement("span", { style: { color: s.accounts[x.data] === "\uB85C\uADF8\uC778\uB428" ? "#80ead7" : "#e3c89d" } }, s.accounts[x.data]))), /* @__PURE__ */ React.createElement("div", { style: { marginTop: 6 } }, "\uD55C\uAD6D\uC5B4 \uC74C\uC131 \uC778\uC2DD \xB7 ", s.voice ? "\uC124\uCE58\uB428" : "\uBBF8\uC124\uCE58"))), button("\uB85C\uADF8\uC778 \uC0C1\uD0DC \uC0C8\uB85C\uACE0\uCE68", "refresh"), s.desktop ? /* @__PURE__ */ React.createElement(React.Fragment, null, guarded(names[s.provider] + " \uC124\uCE58 \uBC0F \uB85C\uADF8\uC778\u2026", "Konsole\uC5D0\uC11C \uACF5\uC2DD CLI \uC124\uCE58 \uB610\uB294 \uBE0C\uB77C\uC6B0\uC800 \uB85C\uADF8\uC778\uC744 \uC9C4\uD589\uD569\uB2C8\uB2E4. \uC644\uB8CC \uD6C4 \uC0C8\uB85C\uACE0\uCE68\uD558\uC138\uC694.", "setup", s.provider), !s.voice && button("\uAE30\uAE30 \uB0B4 \uC74C\uC131 \uC778\uC2DD \uC124\uCE58", "setup", "voice"), s.provider === "claude" && button("Claude \uD3F4\uB354 \uC2E0\uB8B0 \uD655\uC778", "setup", "trust")) : /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement("div", { style: line }, "\uC124\uCE58\uC640 \uB85C\uADF8\uC778\uC740 \uB370\uC2A4\uD06C\uD1B1 \uBAA8\uB4DC\uC5D0\uC11C \uC9C4\uD589\uD558\uC138\uC694. \uC571 \uBAA9\uB85D\uC5D0\uC11C Decky AI Assistant\uB97C \uCC3E\uAC70\uB098 \uC548\uB0B4\uC11C\uC758 Konsole \uBA85\uB839\uC744 \uC0AC\uC6A9\uD558\uC138\uC694."))), /* @__PURE__ */ React.createElement(PanelSection, { title: "\uC74C\uC131 \uC124\uC815" }, /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement(DropdownItem, { label: "\uD6C4\uBA74 \uB2E8\uCD95\uD0A4", selectedOption: hot, rgOptions: options, onChange: (v) => send("key", v.data.split(" + ")) })), /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement(ToggleField, { label: "\uB2F5\uBCC0 \uC77D\uC5B4 \uC8FC\uAE30", checked: s.tts, onChange: (v) => send("tts", v) })), /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement("div", { style: line }, "\uCD5C\uB300 20\uCD08 \xB7 \uAE30\uAE30\uC5D0\uC11C \uC74C\uC131 \uC778\uC2DD \uD6C4 \uD655\uC778\uD55C \uBA85\uB839\uC744 \uC120\uD0DD\uD55C AI\uB85C \uBCF4\uB0C5\uB2C8\uB2E4. \uAC8C\uC784\uC758 \uAE30\uC874 \uBC84\uD2BC \uB3D9\uC791\uC740 \uC720\uC9C0\uB429\uB2C8\uB2E4."))), (s.on || s.remote) && /* @__PURE__ */ React.createElement(PanelSection, { title: apps[s.provider] + " \uC6D0\uACA9 \uC5F0\uACB0 \xB7 \uC2E4\uD5D8 \uAE30\uB2A5" }, /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement("div", { style: line }, s.provider === "codex" ? "\uD3F0\uC5D0\uC11C ChatGPT \u2192 Codex \uC6D0\uACA9 \uC5F0\uACB0 \u2192 \uCF54\uB4DC \uC785\uB825. \uAC19\uC740 \uACC4\uC815\uACFC \uC6CC\uD06C\uC2A4\uD398\uC774\uC2A4\uB97C \uC0AC\uC6A9\uD558\uC138\uC694." : s.provider === "claude" ? "\uB370\uC2A4\uD06C\uD1B1 \uB85C\uADF8\uC778 \uBA54\uB274\uC758 5\uBC88\uC5D0\uC11C \uD3F4\uB354\uB97C \uBA3C\uC800 \uD655\uC778\uD558\uC138\uC694. \uD3F0\uC758 Claude \u2192 Code\uC5D0\uC11C \uC138\uC158\uC744 \uC120\uD0DD\uD558\uC138\uC694." : "\uAC19\uC740 Google \uACC4\uC815\uC758 Antigravity \uBAA8\uBC14\uC77C \uC571\uC5D0\uC11C Remote Control\uC744 \uC5F4\uACE0 \uC2A4\uD300\uB371\uC744 \uC120\uD0DD\uD558\uC138\uC694.")), s.on && guarded(s.remote ? s.provider === "codex" ? "\uC0C8 \uC5F0\uACB0 \uCF54\uB4DC \uBC1C\uAE09" : "\uC5F0\uACB0 \uC548\uB0B4 \uB2E4\uC2DC \uBCF4\uAE30" : "\uD734\uB300\uD3F0 \uC5F0\uACB0 \uCF1C\uAE30\u2026", "\uC120\uD0DD\uD55C \uC11C\uBE44\uC2A4\uC5D0 \uC6D0\uACA9 \uC81C\uC5B4\uB97C \uD5C8\uC6A9\uD569\uB2C8\uB2E4. \uBCF8\uC778 \uAE30\uAE30\uB9CC \uC5F0\uACB0\uD558\uC138\uC694. \uC6D0\uACA9 \uC791\uC5C5\uC740 \uBCC4\uB3C4 \uAD8C\uD55C\uC744 \uC0AC\uC6A9\uD569\uB2C8\uB2E4. \uC885\uB8CC \uC2DC \uB2E4\uB978 \uC138\uC158\uB3C4 \uC911\uB2E8\uB420 \uC218 \uC788\uC2B5\uB2C8\uB2E4.", "pair"), s.code && /* @__PURE__ */ React.createElement(PanelSectionRow, null, /* @__PURE__ */ React.createElement("div", { style: { ...line, fontSize: 19 } }, s.code)), s.remote && button("\uC6D0\uACA9 \uC5F0\uACB0 \uC885\uB8CC", "disconnect"), s.on && button("\uB2E4\uC2DC \uC2DC\uC791 \xB7 \uC6D0\uACA9 \uC885\uB8CC", "restart")));
}
var index_default = definePlugin(() => {
  refresh();
  const timer = setInterval(() => {
    if (latest?.on || subs.size) refresh();
  }, 800);
  return { name: "Decky AI Assistant", titleView: /* @__PURE__ */ React.createElement("div", null, "Decky AI Assistant"), content: /* @__PURE__ */ React.createElement(Panel, null), icon: mic, onDismount() {
    clearInterval(timer);
    subs.clear();
  } };
});
export {
  index_default as default
};
/*! Bundled license information:

react/cjs/react-jsx-runtime.development.js:
  (**
   * @license React
   * react-jsx-runtime.development.js
   *
   * Copyright (c) Meta Platforms, Inc. and affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
