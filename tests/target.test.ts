import { targetFor } from '../api/bugsnag';

describe('targetFor', () => {
  it('sends error reports to notify', () => {
    for (const url of ['/', '/notify', '/api/bugsnag/notify', undefined]) {
      expect(targetFor(url)).toBe('https://notify.bugsnag.com/');
    }
  });

  it('sends session reports to sessions', () => {
    for (const url of ['/sessions', '/api/bugsnag/sessions', '/api/bugsnag/sessions/', '/sessions?x=1']) {
      expect(targetFor(url)).toBe('https://sessions.bugsnag.com/');
    }
  });
});
