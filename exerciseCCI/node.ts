// problems with this implementation:
// if the head changes, how can you fix it?

class node {
    next: node | null;
    data: number;
    constructor(_data: number) {
        this.next = null;
        this.data = _data;
    }

    appendNode(_data: number) {
        let newNode = new node(_data);
        let currentNode: any = this;
        while (currentNode.next !== null) {
            currentNode = currentNode.next;
        }

        currentNode.next = newNode;

    }

    printList() {
        let currentNode: any = this;
        while(currentNode !== null) {
            console.log("node value: ", currentNode.data);
            currentNode = currentNode.next;
        }
    }
}


// main
let list = new node(1);
list.appendNode(2);
list.appendNode(3);
list.appendNode(4);
list.appendNode(5);
list.appendNode(6);
list.printList();

console.log("new list");
// list 2
let list2 = new node(10);
list2.appendNode(11);
list2.appendNode(12);
list2.appendNode(13);
list2.appendNode(14);
list2.appendNode(15);
list2.printList();

