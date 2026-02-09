class node {
    data: number;
    next: node | null;
    prev: node | null;
    constructor(_data: number) {
        this.data = _data;
        this.next = null;
        this.prev = null;
    }

    addNextNode(_data: number) {
        let newNode = new node(_data);
        newNode.prev = this;
        this.next = newNode;
    }
}

class linkedList {
    head: node | null;
    tail: node | null;
    constructor() {
        this.head = null;
        this.tail = null;
    }

    addElement(_data: number) {
        if(this.head === null) {
            this.head = new node(_data);
            this.tail = this.head;
        } else {
            let newNode = new node(_data);
            newNode.prev = this.tail;
            if(this.tail !== null) {
                this.tail.next = newNode;
                this.tail = newNode;
            }
        }
    }

    removeLastElement() {
        if(this.tail !== null) {
            let prevNode = this.tail.prev;
            if(prevNode !== null) {
                prevNode.next = null;
                this.tail = prevNode;
            } else {
                this.tail = null;
                this.head = null;
            }
        } else {
            console.log("empty list");
        }
    }

    printList() {
        let currentNode = this.head;

        while (currentNode !== null) { 
            console.log("value: ", currentNode.data);
            currentNode = currentNode.next;
        }
    }

}

class stack {
    list: linkedList;
    constructor() {
        this.list = new linkedList();
    }

    add(_data: number) {
        this.list.addElement(_data);
    }

    pop() {
        this.list.removeLastElement();
    }

    printStack() {
        this.list.printList();
    }
}


// main
let pila = new stack();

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
