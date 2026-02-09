var primary_key = -1;
var node = /** @class */ (function () {
    function node(_data) {
        this.data = _data;
        this.key = primary_key++;
        this.next = null;
        this.prev = null;
    }
    node.prototype.addNode = function (_data) {
        var newNode = new node(_data);
        newNode.prev = this;
        this.next = newNode;
    };
    node.prototype.remove = function () {
        var prev = this.prev;
        var next = this.next;
        if (prev !== null) {
            prev.next = next;
        }
    };
    return node;
}());
var linkedList = /** @class */ (function () {
    function linkedList() {
        this.head = null;
        this.tail = null;
    }
    linkedList.prototype.appendElement = function (_data) {
        if (this.head === null) {
            this.head = new node(_data);
            this.tail = this.head;
        }
        else {
            var newTailNode = new node(_data);
            if (this.tail !== null) {
                this.tail.next = newTailNode;
                this.tail = this.tail.next;
            }
        }
    };
    linkedList.prototype.removeElementByKey = function (_key) {
        var currentNode = this.head;
        if (this.head !== null) {
            while (currentNode !== null) {
                if (currentNode.key === _key) {
                    currentNode.remove();
                    break;
                }
                currentNode = currentNode.next;
            }
        }
        else {
            console.log("there are no nodes");
        }
    };
    linkedList.prototype.removeByNode = function (_node) {
        if (this.head !== null && _node !== null) {
            if (this.head.key === _node.key) {
                this.head = this.head.next;
            }
            else {
                _node.remove();
            }
        }
        else {
            console.error("there are no nodes");
        }
    };
    linkedList.prototype.printList = function () {
        if (this.head === null) {
            console.log("empty list");
        }
        else {
            var currentNode = this.head;
            while (currentNode !== null) {
                console.log("value: ", currentNode.data);
                currentNode = currentNode.next;
            }
        }
    };
    return linkedList;
}());
var Queue = /** @class */ (function () {
    function Queue() {
        this.list = new linkedList();
    }
    Queue.prototype.appendElement = function (_data) {
        this.list.appendElement(_data);
    };
    Queue.prototype.dropElement = function () {
        this.list.removeByNode(this.list.head);
    };
    Queue.prototype.printQueue = function () {
        this.list.printList();
    };
    return Queue;
}());
// main
var cola = new Queue();
for (var i = 0; i < 10000000; i++) {
    cola.appendElement(i);
}
for (var i = 0; i < 10000000 - 1; i++) {
    cola.dropElement();
}
cola.printQueue();
