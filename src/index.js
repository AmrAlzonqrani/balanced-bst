import { Tree } from './tree.js';

const randomNumbers = [21, 43, 44, 1, 29, 7, 12, 3, 56, 3];
const tree = new Tree(randomNumbers);

console.log('is initially balanced:', tree.isBalanced());

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
};

console.log('   ');
prettyPrint(tree.root);
console.log('   ');
console.log('level order:');
tree.levelOrderForEach(console.log);
console.log('___');

console.log('in order:');
tree.inOrderForEach(console.log);
console.log('___');

console.log('pre order:');
tree.preOrderForEach(console.log);
console.log('___');

console.log('post order:');
tree.postOrderForEach(console.log);
console.log('___');

tree.insert(102);
tree.insert(1939);
tree.insert(231);
tree.insert(12832);
tree.insert(123456789);

console.log('is balanced after multiple insertion:', tree.isBalanced());
tree.reBalance();
console.log('is balanced after re-balancing:', tree.isBalanced());

console.log('   ');
prettyPrint(tree.root);
console.log('   ');
console.log('level order:');
tree.levelOrderForEach(console.log);
console.log('___');

console.log('in order:');
tree.inOrderForEach(console.log);
console.log('___');

console.log('pre order:');
tree.preOrderForEach(console.log);
console.log('___');

console.log('post order:');
tree.postOrderForEach(console.log);
console.log('___');
