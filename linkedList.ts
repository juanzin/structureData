var primary_key = 1;
class node {
    data: number;
    key: number;
    next: node | null;
    prev: node | null;
    constructor(_data: number) {
        this.data = _data;
        this.next = null;
        this.prev = null;
        this.key = primary_key++;
    }

}

class linkedList {
    head: node | null;
    tail: node | null;
    constructor() {
        this.head = null;
        this.tail = null;
    }

    appendElement(_data: number) {
        if(this.head === null) {
            this.head = new node(_data);
            this.tail = this.head;
        } else {
            let newNode = new node(_data);
            newNode.prev = this.tail;
            if(this.tail !== null) {
                this.tail.next = newNode;
                this.tail = this.tail.next;
            } else {
                console.error("tail node is null, something is working wrong");
            }
        }
    }

    removeElement(_key: number) {
        let currentNode = this.head;

        if(this.head?.key === _key) {
            this.head = this.head.next;
            return;
        }

        while(currentNode !== null) {
            if(currentNode.key === _key) {
                let prevNode = currentNode.prev;
                if(prevNode !== null) {
                    prevNode.next = currentNode.next;
                }
                return;
            }
            currentNode = currentNode.next;
        }

        console.log("node was not found");
    }

    getElement(_key: number) {
        let currentNode = this.head;

        while(currentNode !== null) {
            if(currentNode.key === _key) {
                console.log("node found: ", currentNode);
                return;
            }
            currentNode = currentNode.next;
        }

        console.log("node was not found");
    }

    getElementByValue(_value: number) {
        let currentNode = this.head;

        while(currentNode !== null) {
            if(currentNode.data === _value) {
                console.log("node found: ", currentNode);
                return;
            }
            currentNode = currentNode.next;
        }

        console.log("node was not found");
    }

    printList() {
        let currentNode = this.head;

        while(currentNode !== null) {
            console.log("Value: ", currentNode.data);

            currentNode = currentNode.next;
        }
    }
}



class hashTable {
    list: any [];
    size: number;
    constructor(_size: number) {
        this.size = _size;
        this.list = new Array(this.size);
    }

    private getIndex(_key: number | string): number {
        let index: number = -1;
        if( typeof _key === "number") {
            index = _key % this.size;
        } else if(typeof _key === "string"){
            let sumCodes = 0;

            for(let indexChar = 0; indexChar < _key.length; indexChar++) {
                sumCodes = sumCodes + _key.charCodeAt(indexChar);
            }

            index = sumCodes % this.size;
        }

        return index;
    }

    addElement(_key: number | string, _value: number) {
        let index = this.getIndex(_key);
        if (this.list[index] === undefined) {
            let lkList = new linkedList();
            lkList.appendElement(_value);
            this.list[index] = lkList;
        } else {
             this.list[index].appendElement(_value);
        }
    }

    getElement(_key: number | string, _value: number) {
         let index = this.getIndex(_key);
        if (this.list[index] !== undefined) {
            this.list[index].getElementByValue(_value);
        } else {
            console.error("there are no values");
        }   
    }

    printListAtIndex(_index: number) {
        if(this.list[_index] !== undefined) {
            this.list[_index].printList();
        } else {
            console.error("there are no values");
        }
    }

    printFullList() {
        for(let i = 0; i < this.size; i++) {
            console.log("---INDEX: ", i);
            this.printListAtIndex(i);
        }
    }
}


// main

let myHash = new hashTable(5);
myHash.addElement(1, 10);
myHash.addElement(2, 20);
myHash.addElement("a", 30);
myHash.addElement("b", 30);

myHash.printFullList();

console.log("GETTING ELEMENT");
myHash.getElement("a", 30);