var tree = /** @class */ (function () {
    function tree() {
        this.head = null;
        this.tail = null;
    }
    tree.prototype.addNode = function (_data) {
        var currentNode;
        var newNode = new node(_data);
        if (this.head == null) {
            this.head = newNode;
            this.tail = newNode;
        }
        else {
            currentNode = this.head;
            while (currentNode.nextNode !== null) {
                currentNode = currentNode.nextNode;
            }
            currentNode.addNextNode(newNode);
        }
    };
    tree.prototype.printTree = function () {
        var currentNode = this.head;
        while (currentNode !== null) {
            console.log("value: ", currentNode.data);
            currentNode = currentNode.nextNode;
        }
    };
    return tree;
}());
var node = /** @class */ (function () {
    function node(_data) {
        this.data = _data;
        this.nextNode = null;
        this.previousNode = null;
    }
    node.prototype.addNextNode = function (_node) {
        this.nextNode = _node;
    };
    node.prototype.addPreviousNode = function (_node) {
        this.previousNode = _node;
    };
    return node;
}());
console.log("Trees");
// test code
var myTree = new tree();
myTree.addNode(1);
myTree.addNode(2);
myTree.addNode(3);
myTree.addNode(4);
myTree.addNode(5);
myTree.printTree();
