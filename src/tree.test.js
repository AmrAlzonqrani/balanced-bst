import { Tree } from './tree.js';
import { beforeEach, describe, expect } from '@jest/globals';

test('its instantiation with an array creates new instance of Tree', () => {
  expect(new Tree([1, 2, 3])).toBeInstanceOf(Tree);
});

test('throws when constructing with a value other than an array', () => {
  expect(() => new Tree(2)).toThrow('expect an array for constructing');
  expect(() => new Tree('2')).toThrow('expect an array for constructing');
  expect(() => new Tree({ 0: 32, 1: 13, 2: 14 })).toThrow(
    'expect an array for constructing'
  );
  expect(() => new Tree(undefined)).toThrow('expect an array for constructing');
  expect(() => new Tree()).toThrow('expect an array for constructing');
});

test('throws when constructing with an array that contains non-integers', () => {
  expect(() => new Tree([1, 2, 3, null])).toThrow(
    'expect an array containing integers only, for constructing'
  );
  expect(() => new Tree([1, 2, 3, 4.43])).toThrow(
    'expect an array containing integers only, for constructing'
  );
  expect(() => new Tree([1, 2, 3, '4'])).toThrow(
    'expect an array containing integers only, for constructing'
  );
  expect(() => new Tree([1, 2, 3, undefined])).toThrow(
    'expect an array containing integers only, for constructing'
  );
  expect(() => new Tree([1, 2, 3, [4]])).toThrow(
    'expect an array containing integers only, for constructing'
  );
});

describe('instance tests', () => {
  const makeTree = (arr = [2, 34, 1, 67, 4]) => new Tree(arr);
  const oneToTen = () => new Tree([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  const badArgs = ['2', undefined, [2, 3], { key: 2 }, 2.1];

  describe('"length" method', () => {
    test('return the tree nodes number', () => {
      expect(makeTree([]).length()).toBe(0);
      expect(makeTree().length()).toBe(5);
      expect(makeTree([1]).length()).toBe(1);
      expect(makeTree([1, 55, 4]).length()).toBe(3);
    });
  });

  describe('"includes" method', () => {
    test('returns true for existing values', () => {
      const tree = makeTree();
      expect(tree.includes(67)).toBe(true);
    });

    test('returns false for non-existing values', () => {
      const tree = makeTree();
      expect(tree.includes(3)).toBe(false);
    });

    test('throws for invalid search values', () => {
      const tree = makeTree();
      badArgs.forEach((arg) => {
        expect(() => tree.includes(arg)).toThrow('expect an integer');
      });
    });
  });

  describe('"insert" method', () => {
    test('inserts the given value in the tree', () => {
      const tree = makeTree([1, 2, 3]);
      tree.insert(4);

      expect(tree.root.right.right.data).toBe(4);
      expect(tree.length()).toBe(4);

      tree.insert(0);
      expect(tree.root.left.left.data).toBe(0);
      expect(tree.length()).toBe(5);
    });

    test('ignores already existing values', () => {
      const tree = makeTree([1, 2, 3]);
      tree.insert(1);
      tree.insert(2);
      tree.insert(3);

      expect(tree.length()).toBe(3);
    });

    test('inserts the passed value as the root if root is null (tree is empty)', () => {
      const tree = makeTree([]);
      tree.insert(2);

      expect(tree.length()).toBe(1);
      expect(tree.root.data).toBe(2);
    });

    test('throws for invalid values', () => {
      const tree = makeTree();
      badArgs.forEach((arg) => {
        expect(() => tree.insert(arg)).toThrow('expect an integer');
      });
    });
  });

  describe('"delete" method', () => {
    let tree;
    beforeEach(() => {
      tree = oneToTen();
    });
    //│           ┌── 10
    //│       ┌── 9
    //│   ┌── 8
    //│   │   │   ┌── 7
    //│   │   └── 6
    //└── 5
    //    │       ┌── 4
    //    │   ┌── 3
    //    └── 2
    //        └── 1

    test('deletes a leaf node', () => {
      tree.delete(1);

      expect(tree.length()).toBe(9);
      expect(tree.root.left.left).toBeNull();
      expect(tree.includes(1)).toBe(false);
    });

    test('deletes a node with one child node', () => {
      tree.delete(6);

      expect(tree.length()).toBe(9);
      expect(tree.includes(6)).toBe(false);
      expect(tree.root.right.left.data).toBe(7);
    });

    test('deletes a node with two children nodes', () => {
      tree.delete(2);

      expect(tree.length()).toBe(9);
      expect(tree.includes(2)).toBe(false);
      expect(tree.root.left.data).toBe(3);
    });

    test('deletes the root node', () => {
      tree.delete(5);

      expect(tree.length()).toBe(9);
      expect(tree.includes(5)).toBe(false);
      expect(tree.root.data).toBe(6);
      expect(tree.root.right.left.data).toBe(7);
    });

    test('does nothing for unfounded values', () => {
      tree.delete(12);
      expect(tree.length()).toBe(10);
    });

    test('does nothing if the tree is empty', () => {
      const tree = makeTree([]);
      tree.delete(2);
      expect(tree.root).toBeNull();
    });

    test('throws for invalid values', () => {
      badArgs.forEach((arg) => {
        expect(() => tree.delete(arg)).toThrow('expect an integer');
      });
    });
  });

  describe('"levelOrderForEach" method', () => {
    let tree;
    beforeEach(() => {
      tree = oneToTen();
    });
    //│           ┌── 10
    //│       ┌── 9
    //│   ┌── 8
    //│   │   │   ┌── 7
    //│   │   └── 6
    //└── 5
    //    │       ┌── 4
    //    │   ┌── 3
    //    └── 2
    //        └── 1

    test('performs the passed callback function for each node data in the tree while iterating using level-order traversal (breadth-first)', () => {
      let result = [];
      tree.levelOrderForEach((val) => result.push(val));
      expect(result).toStrictEqual([5, 2, 8, 1, 3, 6, 9, 4, 7, 10]);
    });

    test('returns undefined for an empty tree (root is null)', () => {
      expect(new Tree([]).levelOrderForEach((val) => val)).toBeUndefined();
    });

    test('only accepts functions as an argument', () => {
      badArgs.forEach((arg) => {
        expect(() => tree.levelOrderForEach(arg)).toThrow(
          'expect a function as a callback'
        );
      });
      expect(() => tree.levelOrderForEach(3)).toThrow(
        'expect a function as a callback'
      );
    });
  });

  describe('"recursiveLevelOrderForEach" method', () => {
    let tree;
    beforeEach(() => {
      tree = oneToTen();
    });
    //│           ┌── 10
    //│       ┌── 9
    //│   ┌── 8
    //│   │   │   ┌── 7
    //│   │   └── 6
    //└── 5
    //    │       ┌── 4
    //    │   ┌── 3
    //    └── 2
    //        └── 1

    test('performs the passed callback function for each node data in the tree while iterating using level-order traversal (breadth-first)', () => {
      let result = [];
      tree.recursiveLevelOrderForEach((val) => result.push(val));
      expect(result).toStrictEqual([5, 2, 8, 1, 3, 6, 9, 4, 7, 10]);
    });

    test('returns undefined for an empty tree (root is null)', () => {
      expect(
        new Tree([]).recursiveLevelOrderForEach((val) => val)
      ).toBeUndefined();
    });

    test('only accepts functions as an argument', () => {
      badArgs.forEach((arg) => {
        expect(() => tree.recursiveLevelOrderForEach(arg)).toThrow(
          'expect a function as a callback'
        );
      });
      expect(() => tree.recursiveLevelOrderForEach(3)).toThrow(
        'expect a function as a callback'
      );
    });
  });

  describe('"inOrderForEach" method', () => {
    let tree;
    beforeEach(() => {
      tree = oneToTen();
    });
    //│           ┌── 10
    //│       ┌── 9
    //│   ┌── 8
    //│   │   │   ┌── 7
    //│   │   └── 6
    //└── 5
    //    │       ┌── 4
    //    │   ┌── 3
    //    └── 2
    //        └── 1

    test('performs the passed callback function for each node data in the tree while iterating using in-order traversal', () => {
      let result = [];
      tree.inOrderForEach((val) => result.push(val));
      expect(result).toStrictEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
    });

    test('returns undefined for an empty tree (root is null)', () => {
      expect(new Tree([]).inOrderForEach((val) => val)).toBeUndefined();
    });

    test('only accepts functions as an argument', () => {
      badArgs.forEach((arg) => {
        expect(() => tree.inOrderForEach(arg)).toThrow(
          'expect a function as a callback'
        );
      });
      expect(() => tree.inOrderForEach(3)).toThrow(
        'expect a function as a callback'
      );
    });
  });

  describe('"preOrderForEach" method', () => {
    let tree;
    beforeEach(() => {
      tree = oneToTen();
    });
    //│           ┌── 10
    //│       ┌── 9
    //│   ┌── 8
    //│   │   │   ┌── 7
    //│   │   └── 6
    //└── 5
    //    │       ┌── 4
    //    │   ┌── 3
    //    └── 2
    //        └── 1

    test('performs the passed callback function for each node data in the tree while iterating using pre-order traversal', () => {
      let result = [];
      tree.preOrderForEach((val) => result.push(val));
      expect(result).toStrictEqual([5, 2, 1, 3, 4, 8, 6, 7, 9, 10]);
    });

    test('returns undefined for an empty tree (root is null)', () => {
      expect(new Tree([]).preOrderForEach((val) => val)).toBeUndefined();
    });

    test('only accepts functions as an argument', () => {
      badArgs.forEach((arg) => {
        expect(() => tree.preOrderForEach(arg)).toThrow(
          'expect a function as a callback'
        );
      });
      expect(() => tree.preOrderForEach(3)).toThrow(
        'expect a function as a callback'
      );
    });
  });

  describe('"postOrderForEach" method', () => {
    let tree;
    beforeEach(() => {
      tree = oneToTen();
    });
    //│           ┌── 10
    //│       ┌── 9
    //│   ┌── 8
    //│   │   │   ┌── 7
    //│   │   └── 6
    //└── 5
    //    │       ┌── 4
    //    │   ┌── 3
    //    └── 2
    //        └── 1

    test('performs the passed callback function for each node data in the tree while iterating using post-order traversal', () => {
      let result = [];
      tree.postOrderForEach((val) => result.push(val));
      expect(result).toStrictEqual([1, 4, 3, 2, 7, 6, 10, 9, 8, 5]);
    });

    test('returns undefined for an empty tree (root is null)', () => {
      expect(new Tree([]).postOrderForEach((val) => val)).toBeUndefined();
    });

    test('only accepts functions as an argument', () => {
      badArgs.forEach((arg) => {
        expect(() => tree.postOrderForEach(arg)).toThrow(
          'expect a function as a callback'
        );
      });
      expect(() => tree.postOrderForEach(3)).toThrow(
        'expect a function as a callback'
      );
    });
  });

  describe('"height" method', () => {
    let tree;
    beforeEach(() => {
      tree = oneToTen();
    });
    //│           ┌── 10
    //│       ┌── 9
    //│   ┌── 8
    //│   │   │   ┌── 7
    //│   │   └── 6
    //└── 5
    //    │       ┌── 4
    //    │   ┌── 3
    //    └── 2
    //        └── 1

    test('returns the height for the node which its data value equals the passed value', () => {
      expect(tree.height(8)).toBe(2);
      expect(tree.height(2)).toBe(2);
    });

    test('returns zero, when called with the value of a leaf node data', () => {
      expect(tree.height(1)).toBe(0);
      expect(tree.height(7)).toBe(0);
    });

    test('returns the tree height when called with the value of the root data', () => {
      expect(tree.height(tree.root.data)).toBe(3);

      const oneNode = new Tree([2]);
      expect(oneNode.height(oneNode.root.data)).toBe(0);
    });

    test('returns undefined for unfounded values', () => {
      expect(tree.height(11)).toBeUndefined();
    });

    test('throws for invalid values', () => {
      badArgs.forEach((arg) => {
        expect(() => tree.height(arg)).toThrow('expect an integer');
      });
    });
  });

  describe('"depth" method', () => {
    let tree;
    beforeEach(() => {
      tree = oneToTen();
    });
    //│           ┌── 10
    //│       ┌── 9
    //│   ┌── 8
    //│   │   │   ┌── 7
    //│   │   └── 6
    //└── 5
    //    │       ┌── 4
    //    │   ┌── 3
    //    └── 2
    //        └── 1

    test('returns the depth for the node which its data value equals the passed value', () => {
      expect(tree.depth(3)).toBe(2);
      expect(tree.depth(6)).toBe(2);
      expect(tree.depth(10)).toBe(3);
    });

    test('returns zero, when called with the value of the root data', () => {
      expect(tree.depth(tree.root.data)).toBe(0);
    });

    test('returns undefined for unfounded values', () => {
      expect(tree.depth(11)).toBeUndefined();
    });

    test('throws for invalid values', () => {
      badArgs.forEach((arg) => {
        expect(() => tree.depth(arg)).toThrow('expect an integer');
      });
    });
  });

  describe('"isBalanced" method', () => {
    test('returns true for a balanced tree', () => {
      expect(oneToTen().isBalanced()).toBe(true);
      expect(makeTree().isBalanced()).toBe(true);
      expect(makeTree([1, 44, 3, 23, 38, 12, 45, 29, 8]).isBalanced()).toBe(
        true
      );
    });

    test('returns true for an empty tree', () => {
      expect(new Tree([]).isBalanced()).toBe(true);
    });

    test('returns false for imbalanced tree', () => {
      const tree = oneToTen();
      tree.insert(23);
      tree.insert(33);
      tree.insert(43);
      tree.insert(50);

      expect(tree.isBalanced()).toBe(false);
    });
  });

  describe('"reBalance" method', () => {
    test('re-balances an imbalanced tree', () => {
      const tree = oneToTen();
      tree.insert(23);
      tree.insert(33);
      tree.insert(43);
      tree.insert(50);

      expect(tree.isBalanced()).toBe(false);
      tree.reBalance();
      expect(tree.isBalanced()).toBe(true);
    });

    test('does nothing for balanced tree', () => {
      const tree = oneToTen();
      tree.reBalance();

      expect(tree.isBalanced()).toBe(true);
    });
  });
});
