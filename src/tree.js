import { Node } from './node.js';

class Queue {
  #queue = {};
  #start = 0;
  #end = 0;

  constructor(init) {
    if (init) init.forEach((item) => this.enqueue(item));
  }

  enqueue(elm) {
    this.#queue[this.#end] = elm;
    this.#end++;
  }

  dequeue() {
    const temp = this.#queue[this.#start];
    delete this.#queue[this.#start];
    this.#start++;
    return temp;
  }

  isEmpty() {
    return this.#end - this.#start <= 0;
  }
}

export class Tree {
  #root;

  constructor(inputArr) {
    const arr = Tree.#prepareArray(inputArr);
    //remove duplicates and sort
    this.#root = Tree.#buildTree(arr, 0, arr.length - 1);
  }

  get root() {
    return this.#root;
  }

  length(root = this.#root) {
    if (root === null) return 0;
    return 1 + this.length(root.left) + this.length(root.right);
  }

  static #prepareArray(arr) {
    if (!Array.isArray(arr))
      throw new Error('expect an array for constructing');
    if (!arr.every((value) => Number.isInteger(value)))
      throw new Error(
        'expect an array containing integers only, for constructing'
      );
    if (arr.length === 0) return [];

    return Array.from(new Set(arr).values()).sort((a, b) => a - b);
  }

  static #buildTree(arr, start, end) {
    if (start > end) return null;
    const mid = Math.floor((start + end) / 2);
    const root = new Node(arr[mid]);

    root.left = Tree.#buildTree(arr, start, mid - 1);
    root.right = Tree.#buildTree(arr, mid + 1, end);

    return root;
  }

  #recFindValue(value, node = this.#root, depth = 0) {
    if (node === null) return;
    if (node.data === value) return { node, depth };

    if (node.data > value) {
      return this.#recFindValue(value, node.left, depth + 1);
    } else {
      return this.#recFindValue(value, node.right, depth + 1);
    }
  }

  includes(value) {
    if (!Number.isInteger(value)) throw new Error('expect an integer');
    return this.#recFindValue(value) ? true : false;
  }

  #recInsert(value, node = this.#root) {
    if (node.data === value) return;

    if (node.data > value) {
      if (node.left === null) {
        node.left = new Node(value);
        return;
      }
      this.#recInsert(value, node.left);
    } else {
      if (node.right === null) {
        node.right = new Node(value);
        return;
      }
      this.#recInsert(value, node.right);
    }
  }

  insert(value) {
    if (!Number.isInteger(value)) throw new Error('expect an integer');
    if (this.#root === null) {
      this.#root = new Node(value);
      return;
    }
    this.#recInsert(value);
  }

  #recDelete(value, node = this.#root) {
    if (node === null) return null;
    if (node.data === value) {
      if (node.left === null) {
        return node.right;
      }
      if (node.right === null) {
        return node.left;
      }
      node.data = this.#popSuccessor(node);
      return node;
    }

    if (node.data > value) node.left = this.#recDelete(value, node.left);
    else node.right = this.#recDelete(value, node.right);
    return node;
  }

  #popSuccessor(node) {
    let parent = node;
    let successor = node.right;
    while (successor.left !== null) {
      parent = successor;
      successor = successor.left;
    }

    if (parent === node) parent.right = successor.right;
    else parent.left = successor.right;
    return successor.data;
  }

  delete(value) {
    if (!Number.isInteger(value)) throw new Error('expect an integer');
    if (this.#root === null) return;
    this.#root = this.#recDelete(value);
  }

  levelOrderForEach(callback) {
    if (typeof callback !== 'function')
      throw new Error('expect a function as a callback');
    if (this.#root === null) return;

    const queue = new Queue();
    queue.enqueue(this.#root);

    while (!queue.isEmpty()) {
      const node = queue.dequeue();
      callback(node.data);
      if (node.left) queue.enqueue(node.left);
      if (node.right) queue.enqueue(node.right);
    }
  }

  #recLevelOrderForEach(callback, queue = new Queue([this.#root])) {
    if (queue.isEmpty()) return;

    const node = queue.dequeue();
    callback(node.data);

    if (node.left) queue.enqueue(node.left);
    if (node.right) queue.enqueue(node.right);

    this.#recLevelOrderForEach(callback, queue);
  }

  recursiveLevelOrderForEach(callback) {
    if (typeof callback !== 'function')
      throw new Error('expect a function as a callback');
    if (this.#root === null) return;

    this.#recLevelOrderForEach(callback);
  }

  #recInOrderForEach(callback, node = this.#root) {
    if (node.left) this.#recInOrderForEach(callback, node.left);
    callback(node.data);
    if (node.right) this.#recInOrderForEach(callback, node.right);
  }

  inOrderForEach(callback) {
    if (typeof callback !== 'function')
      throw new Error('expect a function as a callback');
    if (this.#root === null) return;

    this.#recInOrderForEach(callback);
  }

  #recPreOrderForEach(callback, node = this.#root) {
    callback(node.data);
    if (node.left) this.#recPreOrderForEach(callback, node.left);
    if (node.right) this.#recPreOrderForEach(callback, node.right);
  }

  preOrderForEach(callback) {
    if (typeof callback !== 'function')
      throw new Error('expect a function as a callback');
    if (this.#root === null) return;

    this.#recPreOrderForEach(callback);
  }

  #recPostOrderForEach(callback, node = this.#root) {
    if (node.left) this.#recPostOrderForEach(callback, node.left);
    if (node.right) this.#recPostOrderForEach(callback, node.right);
    callback(node.data);
  }

  postOrderForEach(callback) {
    if (typeof callback !== 'function')
      throw new Error('expect a function as a callback');
    if (this.#root === null) return;

    this.#recPostOrderForEach(callback);
  }

  #countHeight(node) {
    let leftHeight = 0;
    let rightHeight = 0;
    let balanced = true;

    if (node.left) {
      const leftCount = this.#countHeight(node.left);
      leftHeight = 1 + leftCount.height;
      if (!leftCount.balanced) balanced = false;
    }

    if (node.right) {
      const rightCount = this.#countHeight(node.right);
      rightHeight = 1 + rightCount.height;
      if (!rightCount.balanced) balanced = false;
    }

    if (Math.abs(leftHeight - rightHeight) > 1) balanced = false;
    const height = leftHeight > rightHeight ? leftHeight : rightHeight;

    return { height, balanced };
  }

  height(value) {
    if (!Number.isInteger(value)) throw new Error('expect an integer');
    const search = this.#recFindValue(value);
    if (!search) return;
    return this.#countHeight(search.node).height;
  }

  depth(value) {
    if (!Number.isInteger(value)) throw new Error('expect an integer');
    const search = this.#recFindValue(value);
    if (!search) return;
    return search.depth;
  }

  isBalanced() {
    if (this.#root === null) return true;
    return this.#countHeight(this.#root).balanced;
  }

  reBalance() {
    if (this.isBalanced()) return;
    const values = [];
    this.inOrderForEach((value) => values.push(value));
    this.#root = Tree.#buildTree(values, 0, values.length - 1);
  }
}
