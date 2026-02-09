var primary_key: number = -1;
class node {
    data: number;
    key : number; 
    next: node | null;
    prev: node | null;

    constructor(_data: number) {
        this.data = _data;
        this.key = primary_key++;
        this.next = null;
        this.prev = null;
    }

    addNode(_data: number) {
        let newNode = new node(_data);
        newNode.prev = this;
        this.next = newNode;
    }

    remove() {
        let prev = this.prev;
        let next = this.next;

        if(prev !== null) {
            prev.next = next;
        }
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
           let newTailNode = new node(_data);
           if (this.tail !== null) {
               this.tail.next = newTailNode;
               this.tail = this.tail.next;
           }
        }
    }

    removeElementByKey(_key: number) {
        let currentNode = this.head;

        if (this.head !== null) {
            while(currentNode !== null) {
                if(currentNode.key === _key) {
                    currentNode.remove();
                    break;
                }
                currentNode = currentNode.next;
            }
        } else {
            console.log("there are no nodes");
        }

    }

    removeByNode(_node: node | null) {
        if (this.head !== null && _node !== null) {
            if (this.head.key === _node.key) {
                this.head = this.head.next;
            } else {
                _node.remove();
            }
        } else {
            console.error("there are no nodes");
        }
    }

    printList() {
        if(this.head === null) {
            console.log("empty list");
        } else {
            let currentNode: node | null = this.head;
            while(currentNode !== null) {
                console.log("value: ", currentNode.data);
                currentNode = currentNode.next;
            }
        }
       
    }
   
}

class Queue {
    list: linkedList;

    constructor() {
        this.list = new linkedList();
    }

    appendElement(_data: number) {
        this.list.appendElement(_data);
    }

    dropElement() {
        this.list.removeByNode(this.list.head);
    }
    printQueue() {
       this.list.printList();
    }
}

// main

let cola = new Queue();

for(let i = 0; i< 10000000; i++) {
    cola.appendElement(i);
}

for(let i = 0; i< 10000000 - 1; i++) {
    cola.dropElement();
}
cola.printQueue();


