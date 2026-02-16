var node = /** @class */ (function () {
    function node(_data) {
        this.data = _data;
        this.left = null;
        this.right = null;
        this.visited = false;
    }
    node.prototype.addLeftNode = function (_data) {
        this.left = new node(_data);
    };
    node.prototype.addRightNode = function (_data) {
        this.right = new node(_data);
    };
    return node;
}());
var BinaryTree = /** @class */ (function () {
    function BinaryTree() {
        this.root = null;
        this.size = 0;
    }
    BinaryTree.prototype.addNode = function (_data) {
        if (this.root === null) {
            this.root = new node(_data);
            this.size++;
        }
        else {
            this.addChildNode(this.root, _data);
        }
    };
    BinaryTree.prototype.addChildNode = function (_node, _data) {
        if (_data === _node.data) {
            return;
        }
        if (_data > _node.data) {
            if (_node.right === null) {
                _node.addRightNode(_data);
                this.size++;
            }
            else {
                this.addChildNode(_node.right, _data);
            }
        }
        else if (_data < _node.data) {
            if (_node.left === null) {
                _node.addLeftNode(_data);
                this.size++;
            }
            else {
                this.addChildNode(_node.left, _data);
            }
        }
    };
    BinaryTree.prototype.preOrder = function (_node) {
        if (_node !== null) {
            _node.visited = true;
            console.log("node visited: ", _node.data);
            this.preOrder(_node.left);
            this.preOrder(_node.right);
        }
        else {
            return;
        }
    };
    BinaryTree.prototype.inOrder = function (_node) {
        if (_node !== null) {
            this.inOrder(_node.left);
            _node.visited = true;
            console.log("node visited: ", _node.data);
            this.inOrder(_node.right);
        }
        else {
            return;
        }
    };
    BinaryTree.prototype.postOrder = function (_node) {
        if (_node !== null) {
            this.postOrder(_node.left);
            this.postOrder(_node.right);
            _node.visited = true;
            console.log("node visited: ", _node.data);
        }
        else {
            return;
        }
    };
    BinaryTree.prototype.traversingTrees = function (_type) {
        // depth first search
        switch (_type) {
            case 1:
                console.log("Depth first search - pre order");
                this.preOrder(this.root);
                break;
            case 2:
                console.log("Depth first search - in order");
                this.inOrder(this.root);
                break;
            case 3:
                console.log("Depth first search - post order");
                this.postOrder(this.root);
                break;
        }
    };
    BinaryTree.prototype.BFS = function () {
        var node;
        console.log("Breadth first search");
        if (this.root === null) {
            console.error("empty tree");
            return;
        }
        var queue = [];
        queue.push(this.root);
        while (queue.length > 0) {
            node = queue.shift();
            node.visited = true;
            if (node.left !== null) {
                queue.push(node.left);
            }
            if (node.right !== null) {
                queue.push(node.right);
            }
            console.log("node visited: ", node.data);
        }
    };
    BinaryTree.prototype.getSize = function () {
        console.log("------------------------");
        console.log("Number of nodes: ", this.size);
    };
    return BinaryTree;
}());
// main
var tree = new BinaryTree();
tree.addNode(10);
tree.addNode(2);
tree.addNode(4);
tree.addNode(15);
tree.addNode(0);
tree.addNode(12);
tree.addNode(20);
// tree.BFS();
/*
    1: preOrder
    2: inOrder
    3: postOrder
*/
tree.traversingTrees(2);
tree.getSize();
