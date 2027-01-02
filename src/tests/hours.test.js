import { describe, it, expect } from 'vitest';
import { getShopStatus } from '../hours/shopHours.js';

describe('Louisville opening status', () => {
  it('is open Friday at 2:59 pm', () =>
    expect(getShopStatus(new Date('2027-01-01T19:59:00Z')))
      .toBe('Open now – closes at 3:00 pm'));

  it('is closed Friday at 3 pm and names Saturday opening', () =>
    expect(getShopStatus(new Date('2027-01-01T20:00:00Z')))
      .toBe('Closed – opens Saturday at 10:00 am'));

  it('says opens today when checked Saturday at 8 am', () =>
    expect(getShopStatus(new Date('2027-01-02T13:00:00Z')))
      .toBe('Closed – opens today at 10:00 am'));

  it('is closed Saturday at 2:30 pm and names Tuesday opening', () =>
    expect(getShopStatus(new Date('2027-01-02T19:30:00Z')))
      .toBe('Closed – opens Tuesday at 10:00 am'));
});
