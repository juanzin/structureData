var node = /** @class */ (function () {
    function node(_data) {
        this.data = _data;
        this.next = null;
        this.prev = null;
    }
    node.prototype.addNextNode = function (_data) {
        var newNode = new node(_data);
        newNode.prev = this;
        this.next = newNode;
    };
    return node;
}());
var linkedList = /** @class */ (function () {
    function linkedList() {
        this.head = null;
        this.tail = null;
    }
    linkedList.prototype.addElement = function (_data) {
        if (this.head === null) {
            this.head = new node(_data);
            this.tail = this.head;
        }
        else {
            var newNode = new node(_data);
            newNode.prev = this.tail;
            if (this.tail !== null) {
                this.tail.next = newNode;
                this.tail = newNode;
            }
        }
    };
    linkedList.prototype.removeLastElement = function () {
        if (this.tail !== null) {
            var prevNode = this.tail.prev;
            if (prevNode !== null) {
                prevNode.next = null;
                this.tail = prevNode;
            }
            else {
                this.tail = null;
                this.head = null;
            }
        }
        else {
            console.log("empty list");
        }
    };
    linkedList.prototype.printList = function () {
        var currentNode = this.head;
        while (currentNode !== null) {
            console.log("value: ", currentNode.data);
            currentNode = currentNode.next;
        }
    };
    return linkedList;
}());
var stack = /** @class */ (function () {
    function stack() {
        this.list = new linkedList();
    }
    stack.prototype.add = function (_data) {
        this.list.addElement(_data);
    };
    stack.prototype.pop = function () {
        this.list.removeLastElement();
    };
    stack.prototype.printStack = function () {
        this.list.printList();
    };
    return stack;
}());
// main
var pila = new stack();
pila.add(1);
pila.add(2);
pila.add(3);
pila.add(4);
pila.add(5);
pila.printStack();
console.log("removing elements");
pila.pop();
pila.pop();
pila.pop();
pila.pop();
pila.pop();
pila.pop();
pila.pop();
pila.printStack();
pila.add(1);
pila.add(2);
pila.printStack();
console.log("removing elements");
pila.pop();
pila.printStack();
