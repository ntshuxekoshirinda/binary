import Node from './node.js';

export default class Tree {
  constructor(array) {
    this.root = this.buildTree(array);
  }

  buildTree(array) {
    const sortedUnique = [...new Set(array)].sort((a, b) => a - b);

    const recursiveBuild = (arr, start, end) => {
      if (start > end) return null;
      const mid = Math.floor((start + end) / 2);
      const node = new Node(arr[mid]);
      node.left = recursiveBuild(arr, start, mid - 1);
      node.right = recursiveBuild(arr, mid + 1, end);
      return node;
    };

    return recursiveBuild(sortedUnique, 0, sortedUnique.length - 1);
  }

  insert(value) {
    const insertNode = (node, value) => {
      if (node === null) return new Node(value);
      if (value < node.data) node.left = insertNode(node.left, value);
      else if (value > node.data) node.right = insertNode(node.right, value);
      return node;
    };
    this.root = insertNode(this.root, value);
  }

  deleteItem(value) {
    const removeNode = (node, value) => {
      if (node === null) return null;
      if (value < node.data) {
        node.left = removeNode(node.left, value);
      } else if (value > node.data) {
        node.right = removeNode(node.right, value);
      } else {
        if (node.left === null) return node.right;
        if (node.right === null) return node.left;
        node.data = this._minValue(node.right);
        node.right = removeNode(node.right, node.data);
      }
      return node;
    };
    this.root = removeNode(this.root, value);
  }

  _minValue(node) {
    let min = node.data;
    while (node.left !== null) {
      min = node.left.data;
      node = node.left;
    }
    return min;
  }

  includes(value) {
    let current = this.root;
    while (current !== null) {
      if (value === current.data) return true;
      current = value < current.data ? current.left : current.right;
    }
    return false;
  }

  levelOrderForEach(callback) {
    if (!callback) throw new Error("Callback required");
    const queue = [this.root];
    while (queue.length > 0) {
      const node = queue.shift();
      if (node) {
        callback(node.data);
        if (node.left) queue.push(node.left);
        if (node.right) queue.push(node.right);
      }
    }
  }

  inOrderForEach(callback, node = this.root) {
    if (!callback) throw new Error("Callback required");
    if (!node) return;
    this.inOrderForEach(callback, node.left);
    callback(node.data);
    this.inOrderForEach(callback, node.right);
  }

  preOrderForEach(callback, node = this.root) {
    if (!callback) throw new Error("Callback required");
    if (!node) return;
    callback(node.data);
    this.preOrderForEach(callback, node.left);
    this.preOrderForEach(callback, node.right);
  }

  postOrderForEach(callback, node = this.root) {
    if (!callback) throw new Error("Callback required");
    if (!node) return;
    this.postOrderForEach(callback, node.left);
    this.postOrderForEach(callback, node.right);
    callback(node.data);
  }

  height(value) {
    const findNode = (node, val) => {
      if (!node) return null;
      if (node.data === val) return node;
      return val < node.data ? findNode(node.left, val) : findNode(node.right, val);
    };
    const getHeight = (n) => {
      if (!n) return -1;
      return Math.max(getHeight(n.left), getHeight(n.right)) + 1;
    };
    const target = findNode(this.root, value);
    return target ? getHeight(target) : undefined;
  }

  depth(value) {
    let depth = 0;
    let current = this.root;
    while (current !== null) {
      if (value === current.data) return depth;
      current = value < current.data ? current.left : current.right;
      depth++;
    }
    return undefined;
  }

  isBalanced(node = this.root) {
    if (!node) return true;
    const checkHeight = (n) => {
      if (!n) return -1;
      return Math.max(checkHeight(n.left), checkHeight(n.right)) + 1;
    };
    const diff = Math.abs(checkHeight(node.left) - checkHeight(node.right));
    return diff <= 1 && this.isBalanced(node.left) && this.isBalanced(node.right);
  }

  rebalance() {
    const nodes = [];
    this.inOrderForEach((val) => nodes.push(val));
    this.root = this.buildTree(nodes);
  }
}