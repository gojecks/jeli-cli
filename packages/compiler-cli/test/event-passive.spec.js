const { processEventRegistry } = require('../lib/core/event-registry');

describe('events metadata - :event-passive', () => {
    it('compiles to a plain event marked passive, so older runtimes still bind it', () => {
        const events = processEventRegistry(['touchstart touchmove:event-passive=onTouch($event)'], 'chatContainer');
        const reg = events[`'touchstart touchmove'`];
        expect(reg.type).toBe(`'event'`);
        expect(reg.passive).toBe(true);
        expect(reg.value[0].fn).toBe(`'onTouch'`);
    });

    it('leaves :event and delegate bindings without the flag', () => {
        const events = processEventRegistry(['click:event=go()', 'click-delegate:button=open()']);
        expect(events[`'click'`].passive).toBeUndefined();
        expect(events[`'click'`].target).toEqual([`'button'`]);
    });
});
