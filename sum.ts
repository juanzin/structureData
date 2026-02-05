class tree {
	head: node;
	tail: node;
	constructor() {
		this.head = null;
		this.tail = null;
	}

	addNode(_data: any) {
		let currentNode: node;

		let newNode = new node(_data);
		if(this.head == null) {
			this.head = newNode;
			this.tail = newNode;
		} else {
			currentNode = this.head; 
			while(currentNode.nextNode !== null) {
				currentNode = currentNode.nextNode;
			}
			currentNode.addNextNode(newNode);
		}
	}

	printTree() {
		let currentNode = this.head;
		while(currentNode !== null) {
			console.log("value: ", currentNode.data);
			currentNode = currentNode.nextNode;
		}
	}
}

class node {
	data: any;
	nextNode: node;
	previousNode: node;
	constructor(_data) {
		this.data = _data;
		this.nextNode = null;
		this.previousNode = null;
	}

	addNextNode(_node: node) {
		this.nextNode = _node;
	}

	addPreviousNode(_node: node) {
		this.previousNode = _node;
	}
}



console.log("Trees");


// test code
let myTree = new tree();
myTree.addNode(1);
myTree.addNode(2);
myTree.addNode(3);
myTree.addNode(4);
myTree.addNode(5);
myTree.printTree();
