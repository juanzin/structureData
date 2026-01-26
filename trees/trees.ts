class node {
    leftNode: node | null;
    rightNode: node | null;
    data: any;

    constructor(_data: any = {}) {
        this.leftNode = null;
        this.rightNode = null;
        this.data = _data;
    }
}


class tree {
    root: node | null;
    constructor() {
        this.root = null;
    }

    addNode(_data: any) {
        if(this.root === null) {
            this.root = new node(_data);
        } else {
            let currentNode = this.root;

            while(currentNode.leftNode !== null) {

            }
        }
    }
}