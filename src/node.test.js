import { Node } from './node.js';
import { expect } from '@jest/globals';

test('its instantiation creates new instance of Node', () => {
  expect(new Node()).toBeInstanceOf(Node);
});

describe('instance tests', () => {
  test('has data property with value of passed data on instantiation', () => {
    expect(new Node('data').data).toBe('data');
    expect(new Node(12.4).data).toBe(12.4);
    expect(new Node({ key: 'value' }).data).toStrictEqual({ key: 'value' });
    expect(new Node(undefined).data).toBeUndefined();
  });

  test('has left property with initial value of null', () => {
    expect(new Node().left).toBeNull();
  });

  test('has right property with initial value of null', () => {
    expect(new Node().right).toBeNull();
  });
});
