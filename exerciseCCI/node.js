var node = /** @class */ (function () {
    function node(_data) {
        this.next = null;
        this.data = _data;
    }
    node.prototype.appendNode = function (_data) {
        var newNode = new node(_data);
        var currentNode = this;
        while (currentNode.next !== null) {
            currentNode = currentNode.next;
        }
        currentNode.next = newNode;
    };
    node.prototype.printList = function () {
        var currentNode = this;
        while (currentNode !== null) {
            console.log("node value: ", currentNode.data);
            currentNode = currentNode.next;
        }
    };
    return node;
}());
// main
var list = new node(1);
list.appendNode(2);
list.appendNode(3);
list.appendNode(4);
list.appendNode(5);
list.appendNode(6);
list.printList();
console.log("new list");
// list 2
var list2 = new node(10);
list2.appendNode(11);
list2.appendNode(12);
list2.appendNode(13);
list2.appendNode(14);
list2.appendNode(15);
list2.printList();
