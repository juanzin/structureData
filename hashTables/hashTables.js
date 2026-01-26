var node = /** @class */ (function () {
    function node(_key, _value) {
        this.key = 0;
        this.key = _key;
        this.value = _value;
        this.next = null;
    }
    return node;
}());
var linkedList = /** @class */ (function () {
    function linkedList() {
        this.head = null;
        this.tail = null;
    }
    linkedList.prototype.addNode = function (_key, _value) {
        var newNode = null;
        if (_key !== undefined && _key !== null) {
            newNode = new node(_key, _value);
        }
        if (this.head === null) {
            this.head = newNode;
        }
        else {
            var currentNode = this.head;
            while (currentNode.next !== null) {
                currentNode = currentNode.next;
            }
            currentNode.next = newNode;
        }
        this.tail = newNode;
    };
    linkedList.prototype.removeNode = function () {
    };
    linkedList.prototype.searchNode = function () {
    };
    return linkedList;
}());
var hashTable = /** @class */ (function () {
    function hashTable(_size) {
        this.size = _size;
        this.myList = new Array(this.size);
    }
    hashTable.prototype.hash = function (_key) {
        var index = 0;
        if (typeof _key === "number") {
            index = _key % this.size;
            console.log("index: key is a number", index);
        }
        if (typeof _key === "string") {
            var sumCodes = 0;
            for (var indexChar = 0; indexChar < _key.length; indexChar++) {
                sumCodes += _key.charCodeAt(indexChar);
            }
            index = sumCodes % this.size;
            console.log("index: key is a string", index);
        }
        return index;
    };
    // simple
    hashTable.prototype.addValue_simple = function (_key, _value) {
        var index;
        index = this.hash(_key);
        if (this.myList[index] === undefined) {
            this.myList[index] = [_key, _value];
        }
    };
    hashTable.prototype.removeValue_simple = function (_key) {
        var index = this.hash(_key);
        this.myList[index] = undefined;
    };
    // end simple
    // chaining
    hashTable.prototype.addValue_chaining = function (_key, _value) {
        var index = this.hash(_key);
        if (this.myList[index] === null || this.myList[index] === undefined) {
            var list = new linkedList();
            list.addNode(_key, _value);
            this.myList[index] = list;
        }
        else {
            this.myList[index].addNode(_key, _value);
        }
    };
    hashTable.prototype.removeValue_chaining = function (_key) {
        var index = this.hash(_key);
        if (this.myList[index] !== undefined && this.myList !== null) {
            var list = this.myList[index];
            var currentNode = list.head;
            while (currentNode.key !== _key) {
                currentNode = currentNode.next;
            }
        }
        else {
            console.error("no data");
        }
    };
    // end chaining
    hashTable.prototype.printList = function () {
        console.log("############## all list #############");
        for (var index = 0; index < this.size; index++) {
            console.log("key, value", this.myList[index]);
        }
    };
    return hashTable;
}());
// simple hash list
/* let simple_hash_List = new hashTable(10);
simple_hash_List.addValue_simple(128, "element 1");
simple_hash_List.addValue_simple("blue", "element 2");
simple_hash_List.addValue_simple("Gaby", "element 3");
simple_hash_List.addValue_simple("inutil", "element 4");
simple_hash_List.printList();
simple_hash_List.removeValue_simple("inutil");
console.log("#### DESPUES DE REMOVER ####");
simple_hash_List.printList();
*/
// chaining hash list
console.log("chaining hash list");
var chaining_hash_list = new hashTable(10);
chaining_hash_list.addValue_chaining(128, "element 1");
chaining_hash_list.addValue_chaining(200, "element 2");
chaining_hash_list.addValue_chaining("Blue", "element 3");
chaining_hash_list.addValue_chaining("Gaby", "element 4");
chaining_hash_list.addValue_chaining(300, "element 5");
chaining_hash_list.addValue_chaining(500, "element 6");
chaining_hash_list.printList();
