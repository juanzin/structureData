var linkedList = /** @class */ (function () {
    function linkedList() {
        this.head = null;
        this.tail = null;
    }
    linkedList.prototype.addNode = function (node) {
        if (this.head === null) {
            this.head = node;
            this.tail = this.head;
        }
        else {
            var currentNode = this.head;
            while (currentNode.next !== null) {
                currentNode = currentNode.next;
            }
            if (currentNode.next === null) {
                node.prev = currentNode;
                currentNode.next = node;
                this.tail = currentNode;
            }
        }
    };
    linkedList.prototype.removeNode = function (search) {
        if (this.head !== null) {
            var currentNode = this.head;
            while (currentNode !== null) {
                if (currentNode.data === search) {
                    var previousNode = currentNode.prev;
                    var nextNode = currentNode.next;
                    if (previousNode !== null) {
                        previousNode.next = nextNode;
                    }
                    else {
                        this.head = nextNode;
                    }
                    break;
                }
                currentNode = currentNode.next;
            }
        }
        else {
            console.log("empty list");
        }
    };
    linkedList.prototype.searchNode = function (search) {
        var result = -1;
        if (this.head !== null) {
            var currentNode = this.head;
            while (currentNode !== null) {
                if (currentNode.data === search) {
                    result = currentNode;
                    break;
                }
                currentNode = currentNode.next;
            }
        }
        else {
            console.log("empty list");
        }
        return result;
    };
    linkedList.prototype.printList = function () {
        var currentNode = this.head;
        while (currentNode !== null) {
            console.log("node value: ", currentNode === null || currentNode === void 0 ? void 0 : currentNode.data);
            currentNode = currentNode === null || currentNode === void 0 ? void 0 : currentNode.next;
        }
    };
    return linkedList;
}());
var node = /** @class */ (function () {
    function node(data) {
        if (data === void 0) { data = ""; }
        this.data = "";
        this.next = null;
        this.prev = null;
        this.data = data;
    }
    return node;
}());
console.log("listas ligadas");
var list = new linkedList();
var node1 = new node("node 1");
var node2 = new node("node 2");
var node3 = new node("node 3");
var node4 = new node("node 4");
list.addNode(node1);
list.addNode(node2);
list.addNode(node3);
list.addNode(node4);
list.printList();
// search
console.log("search");
var mynode = list.searchNode('node 4');
console.log(mynode);
//delete
console.log("delete");
list.removeNode("node 3");
list.printList();
