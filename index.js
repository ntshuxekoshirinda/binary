import Tree from './tree.js';

const prettyPrint = (node, prefix = '', isLeft = true) => {
  if (!node) return;
  prettyPrint(node.right, `${prefix}${isLeft ? '│   ' : '    '}`, false);
  console.log(`${prefix}${isLeft ? '└── ' : '┌── '}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? '    ' : '│   '}`, true);
};

// 1. Create Tree
const randomNums = Array.from({ length: 15 }, () => Math.floor(Math.random() * 100));
const tree = new Tree(randomNums);

// 2. Confirm Balance
console.log("Tree created. Is balanced:", tree.isBalanced());

// 3. Print Traversals
const printAll = () => {
  const results = { Level: [], Pre: [], In: [], Post: [] };
  tree.levelOrderForEach(v => results.Level.push(v));
  tree.preOrderForEach(v => results.Pre.push(v));
  tree.inOrderForEach(v => results.In.push(v));
  tree.postOrderForEach(v => results.Post.push(v));
  console.log(results);
};
printAll();

// 4. Unbalance
console.log("\nInserting values > 100...");
[105, 120, 150, 180, 200].forEach(n => tree.insert(n));
prettyPrint(tree.root);

// 5. Confirm Unbalanced
console.log("Is balanced:", tree.isBalanced());

// 6. Rebalance
console.log("\nRebalancing...");
tree.rebalance();

// 7. Final Confirm
console.log("Is balanced:", tree.isBalanced());
prettyPrint(tree.root);

// 8. Final Print
printAll();