var primary_key = 1;
var node = /** @class */ (function () {
    function node(_data) {
        this.data = _data;
        this.next = null;
        this.prev = null;
        this.key = primary_key++;
    }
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
            var newNode = new node(_data);
            newNode.prev = this.tail;
            if (this.tail !== null) {
                this.tail.next = newNode;
                this.tail = this.tail.next;
            }
            else {
                console.error("tail node is null, something is working wrong");
            }
        }
    };
    linkedList.prototype.removeElement = function (_key) {
        var _a;
        var currentNode = this.head;
        if (((_a = this.head) === null || _a === void 0 ? void 0 : _a.key) === _key) {
            this.head = this.head.next;
            return;
        }
        while (currentNode !== null) {
            if (currentNode.key === _key) {
                var prevNode = currentNode.prev;
                if (prevNode !== null) {
                    prevNode.next = currentNode.next;
                }
                return;
            }
            currentNode = currentNode.next;
        }
        console.log("node was not found");
    };
    linkedList.prototype.getElement = function (_key) {
        var currentNode = this.head;
        while (currentNode !== null) {
            if (currentNode.key === _key) {
                console.log("node found: ", currentNode);
                return;
            }
            currentNode = currentNode.next;
        }
        console.log("node was not found");
    };
    linkedList.prototype.getElementByValue = function (_value) {
        var currentNode = this.head;
        while (currentNode !== null) {
            if (currentNode.data === _value) {
                console.log("node found: ", currentNode);
                return;
            }
            currentNode = currentNode.next;
        }
        console.log("node was not found");
    };
    linkedList.prototype.printList = function () {
        var currentNode = this.head;
        while (currentNode !== null) {
            console.log("Value: ", currentNode.data);
            currentNode = currentNode.next;
        }
    };
    return linkedList;
}());
var hashTable = /** @class */ (function () {
    function hashTable(_size) {
        this.size = _size;
        this.list = new Array(this.size);
    }
    hashTable.prototype.getIndex = function (_key) {
        var index = -1;
        if (typeof _key === "number") {
            index = _key % this.size;
        }
        else if (typeof _key === "string") {
            var sumCodes = 0;
            for (var indexChar = 0; indexChar < _key.length; indexChar++) {
                sumCodes = sumCodes + _key.charCodeAt(indexChar);
            }
            index = sumCodes % this.size;
        }
        return index;
    };
    hashTable.prototype.addElement = function (_key, _value) {
        var index = this.getIndex(_key);
        if (this.list[index] === undefined) {
            var lkList = new linkedList();
            lkList.appendElement(_value);
            this.list[index] = lkList;
        }
        else {
            this.list[index].appendElement(_value);
        }
    };
    hashTable.prototype.getElement = function (_key, _value) {
        var index = this.getIndex(_key);
        if (this.list[index] !== undefined) {
            this.list[index].getElementByValue(_value);
        }
        else {
            console.error("there are no values");
        }
    };
    hashTable.prototype.printListAtIndex = function (_index) {
        if (this.list[_index] !== undefined) {
            this.list[_index].printList();
        }
        else {
            console.error("there are no values");
        }
    };
    hashTable.prototype.printFullList = function () {
        for (var i = 0; i < this.size; i++) {
            console.log("---INDEX: ", i);
            this.printListAtIndex(i);
        }
    };
    return hashTable;
}());
// main
var myHash = new hashTable(5);
myHash.addElement(1, 10);
myHash.addElement(2, 20);
myHash.addElement("a", 30);
myHash.addElement("b", 30);
myHash.printFullList();
console.log("GETTING ELEMENT");
myHash.getElement("a", 30);
