class node {
    key: number | string = 0;
    value: any;
    next: node | null;
    constructor(_key: number | string, _value: any) {
        this.key = _key;
        this.value = _value;
        this.next = null;
    }
}

class linkedList {
    head: node | null;
    tail: node | null;
    constructor() {
        this.head = null;
        this.tail = null;
    }

    addNode(_key: number | string, _value: any) {
        let newNode: node | null = null;
        if (_key !== undefined && _key !== null) {
            newNode = new node(_key, _value);
        }
        if(this.head === null) {
            this.head = newNode;
        } else {
            let currentNode = this.head;
            while(currentNode.next !== null) {
                currentNode = currentNode.next;
            }
            currentNode.next = newNode;
        }
        this.tail = newNode;
    }

    removeNode() {

    }

    searchNode() {

    }
}

class hashTable {
    myList: Array<any>;
    size: number;
    constructor(_size: number) {
        this.size = _size;
        this.myList = new Array(this.size);
    }

    hash(_key: string | number): number {
        let index: number = 0;
        if(typeof _key === "number") {
            index = _key % this.size;
            console.log("index: key is a number", index);
        }

        if(typeof _key === "string") {
            let sumCodes = 0;
            for(let indexChar = 0; indexChar < _key.length; indexChar++) {
                sumCodes += _key.charCodeAt(indexChar);
            }

            index = sumCodes % this.size;
            console.log("index: key is a string", index);
        }

        return index;
    }

    // simple
    addValue_simple(_key: number | string, _value: any) {
        let index: number;
        index = this.hash(_key);
        if (this.myList[index] === undefined) {
            this.myList[index] = [_key, _value];
        }
    }

    removeValue_simple(_key: number | string) {
        let index = this.hash(_key);
        this.myList[index] = undefined;
    }

    // end simple

    // chaining
    addValue_chaining(_key: number | string, _value: any) {
        let index = this.hash(_key);
        if (this.myList[index] === null || this.myList[index] === undefined) {
            let list = new linkedList();
            list.addNode(_key, _value);
            this.myList[index] = list;
        } else {
            this.myList[index].addNode(_key, _value);
        }
    }

    removeValue_chaining(_key: number | string) {
        let index = this.hash(_key);
        if (this.myList[index] !== undefined && this.myList !== null) {
            let list = this.myList[index];
            let currentNode = list.head;
            while(currentNode.key !== _key) {
                currentNode = currentNode.next;
            }
        } else {
            console.error("no data");
        }
    }

    // end chaining

    printList() {
        console.log("############## all list #############");
        for(let index = 0; index < this.size; index++) {
            console.log("key, value", this.myList[index]);
        }
    }
}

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
let chaining_hash_list = new hashTable(10);
chaining_hash_list.addValue_chaining(128, "element 1");
chaining_hash_list.addValue_chaining(200, "element 2");
chaining_hash_list.addValue_chaining("Blue", "element 3");
chaining_hash_list.addValue_chaining("Gaby", "element 4");
chaining_hash_list.addValue_chaining(300, "element 5");
chaining_hash_list.addValue_chaining(500, "element 6");
chaining_hash_list.printList();