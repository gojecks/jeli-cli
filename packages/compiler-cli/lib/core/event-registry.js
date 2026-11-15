const helper = require('@jeli/cli/lib/utils');
const { parseAst } = require('./ast.generator');

/**
 *
 * @param {*} registry
 */
function _processEventRegistry(registry, selector) {
    return registry.reduce((accum, reg) => {
        reg = helper.stringToObjectNameValueMapping(reg, false, true);
        if (reg.type && reg.value) {
            reg.value = parseAst(reg.value, true);
            /**
             * workaroud to add quote to arguments
             */
            if (Array.isArray(reg.value)) {
                for (const ast of reg.value) {
                    if (ast.type === "'call'") {
                        parseToString(ast.args);
                    }
                }
            }
        }
        // name:event-passive=fn() - a plain event the runtime listens to passively, without preventDefault
        if (reg.type === `'event-passive'`) {
            reg.type = `'event'`;
            reg.passive = true;
        }
        // parse delegate event
        if (reg.name.includes('-')) {
            reg.name = reg.name.split('-')[0];
            reg.target = helper.removeSingleQuote(reg.type).split(',').map(str => helper.addSingleQuote(str, false));
            reg.type = `'event'`;
        }

        // attach node selector only when event is attached to directive
        if (selector) {
            reg.node = helper.addSingleQuote(selector, false);
        }

        accum[`'${reg.name}'`] = reg;
        delete reg.name;
        return accum;
    }, {});
}

function parseToString(list) {
    list.forEach((arg, idx) => {
        if (helper.typeOf(arg, 'string')) {
            list[idx] = `'${arg}'`;
        } else if (Array.isArray(arg)) {
            parseToString(arg);
        }  else if (helper.typeOf(arg, 'object')){
            Object.keys(arg).forEach(c => {
                arg[c] = helper.typeOf(arg[c], 'string') ? `'${arg[c]}'` : arg[c];
            });
        }
    });
}

module.exports = { processEventRegistry: _processEventRegistry };
