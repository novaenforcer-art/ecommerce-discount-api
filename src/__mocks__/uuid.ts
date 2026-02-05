export const v4 = jest.fn(() => 'test-uuid-' + Math.random().toString(36).substr(2, 9));
export const MAX = 'ffffffff-ffff-ffff-ffff-ffffffffffff';
export const NIL = '00000000-0000-0000-0000-000000000000';
export const validate = jest.fn(() => true);
export const version = jest.fn(() => 4);
