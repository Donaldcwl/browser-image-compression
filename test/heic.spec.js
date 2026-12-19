/* eslint-env mocha */
import { expect } from 'chai';
import { isHeic } from '../lib/utils';

describe('HEIC input detection', () => {
  it('accepts HEIC and HEIF MIME types without a filename', () => {
    expect(isHeic({ type: 'image/heic' })).to.equal(true);
    expect(isHeic({ type: 'image/heif' })).to.equal(true);
  });

  it('uses the extension when the browser supplies no image type', () => {
    expect(isHeic({ type: '', name: 'photo.HEIC' })).to.equal(true);
    expect(isHeic({ type: 'application/octet-stream', name: 'photo.heif' })).to.equal(true);
  });

  it('leaves explicit non-HEIC types, sequences and unrelated files alone', () => {
    expect(isHeic({ type: 'image/jpeg', name: 'photo.heic' })).to.equal(false);
    expect(isHeic({ type: 'image/heic-sequence', name: 'clip.heic' })).to.equal(false);
    expect(isHeic({ type: '', name: 'photo.heic.txt' })).to.equal(false);
  });
});
