// https://github.com/JXA-Cookbook/JXA-Cookbook/wiki/

/**
 * @param {string} name
 * @returns {string}
 */
// @ts-ignore
function getEnv(name) {
  // @ts-ignore
  const env = $.NSProcessInfo.processInfo.environment.js;
  return name in env ? env[name].js : "";
}

/**
 * @param {string} name
 * @param {boolean} defaultValue
 * @returns {boolean}
 */
// @ts-ignore
function getEnvBool(name, defaultValue) {
  const value = getEnv(name).toLowerCase();
  if (value === "" || value === null || value === undefined) {
    return defaultValue;
  }
  if (value === "false" || value === "0" || value === "no") {
    return false;
  }
  return true;
}

/**
 * @param {any} obj
 */
// @ts-ignore
function log(obj) {
  console.log(obj);
}

/**
 * @param {any} obj
 * @param {boolean} [includeInherited=false]
 * @param {number} [level=0]
 * @see https://github.com/JXA-Cookbook/JXA-Cookbook/wiki/Using-JavaScript-for-Automation#running-the-debugger
 */
function props(obj, includeInherited = false, level = 0) {
  const indent = " ".repeat(level * 2);
  log(`${indent}(${typeof obj})`);
  Object.getOwnPropertyNames(obj).forEach((name) => {
    log(`${indent}${name}: ${typeof obj[name]}`);
  });
  if (includeInherited) {
    const proto = Object.getPrototypeOf(obj);
    if (proto) {
      props(proto, true, level + 1);
    }
  }
}

/**
 * @param {any} obj
 */
function pp(obj) {
  log(JSON.stringify(obj, null, 2));
}
