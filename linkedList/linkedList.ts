class linkedList {
    head: node | null = null;
    tail: node | null = null;
    constructor() {
    }

    addNode(node: node) {
        if (this.head === null) {
            this.head = node;
            this.tail = this.head;
        } else {
            let currentNode = this.head;
            while(currentNode.next !== null) {
                currentNode = currentNode.next;
            }
            if(currentNode.next === null) {
                node.prev = currentNode;
                currentNode.next = node;
                this.tail = currentNode;
            }
        }
    }

    removeNode(search: string) {
        if (this.head !== null) {
            let currentNode: node | null = this.head;
            while(currentNode !== null) {
                if(currentNode.data === search) {
                    let previousNode = currentNode.prev;
                    let nextNode = currentNode.next;
                    if(previousNode !== null) {
                        previousNode.next = nextNode;
                    } else {
                        this.head = nextNode;
                    }
                    break;
                }
                currentNode = currentNode.next;
            }
       } else {
            console.log("empty list")
       }
    }

    searchNode(search: string): node | number {
        let result: node | number = -1;
        if (this.head !== null) {
            let currentNode: node | null = this.head;
            while(currentNode !== null) {
                if(currentNode.data === search) {
                    result = currentNode;
                    break;
                }
                currentNode = currentNode.next;
            }
       } else {
            console.log("empty list")
       }

       return result;
    }

    printList() {
        let currentNode: node | null = this.head;
        while(currentNode !== null) {
            console.log("node value: ", currentNode?.data);
            currentNode = currentNode?.next;
        }
    }
}

class node {
    data: string = "";
    next: node | null = null;
    prev: node | null = null;
    constructor(data: string="") {
        this.data = data;
    }

}


console.log("listas ligadas");
let list = new linkedList();
let node1 = new node("node 1");
let node2 = new node("node 2");
let node3 = new node("node 3");
let node4 = new node("node 4");
list.addNode(node1);
list.addNode(node2);
list.addNode(node3);
list.addNode(node4);
list.printList();

// search
console.log("search");
let mynode = list.searchNode('node 4');
console.log(mynode);

//delete
console.log("delete");
list.removeNode("node 3");
list.printList(); 
