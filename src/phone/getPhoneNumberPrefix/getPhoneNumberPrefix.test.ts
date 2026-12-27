import { describe, expect, it } from 'vitest';
import { getPhoneNumberPrefix } from './getPhoneNumberPrefix.js';

describe('Extract PhoneNumber Prefix', () => {
  it('Should return the prefix', () => {
    expect(getPhoneNumberPrefix('09022002580')).toEqual('902');
    expect(getPhoneNumberPrefix('09122002580')).toEqual('912');
    expect(getPhoneNumberPrefix('09981000000')).toEqual('998');
    expect(getPhoneNumberPrefix('09123200007')).toEqual('912');
    expect(getPhoneNumberPrefix('09300880440')).toEqual('930');
    expect(getPhoneNumberPrefix('09000880440')).toEqual('900');
  });

  it('Should return the prefix with 98 or +98', () => {
    expect(getPhoneNumberPrefix('+989022002580')).toEqual('902');
    expect(getPhoneNumberPrefix('989122002580')).toEqual('912');
  });

  it('Should return nothing', () => {
    expect(getPhoneNumberPrefix('000989022002580')).toEqual('');
  });
});
