class node {
    data: number;
    left: node | null;
    right: node | null;
    visited: boolean;

    constructor(_data: number) {
        this.data  = _data;
        this.left = null;
        this.right = null;
        this.visited = false;
    }

    addLeftNode(_data: number) {
        this.left = new node(_data);
    }

    addRightNode(_data: number) {
        this.right = new node(_data);
    }
}


class BinaryTree {
    root: node | null;
    size: number;
    constructor() {
        this.root = null;
        this.size = 0;
    }

    addNode(_data: number) {
        if(this.root === null) {
            this.root = new node(_data);
            this.size++;
        } else {
            this.addChildNode(this.root, _data);
        }
    }

    addChildNode(_node: node, _data: number) {
        if (_data === _node.data) {
            return;
        }
        if(_data > _node.data) {
            if(_node.right === null) {
                _node.addRightNode(_data);
                this.size++;
            } else {
                this.addChildNode(_node.right, _data);
            }
        } else if(_data < _node.data) {
            if(_node.left === null) {
                _node.addLeftNode(_data);
                this.size++;
            } else {
                this.addChildNode(_node.left, _data);
            }
        }
    }

    preOrder(_node: node | null) {
        if(_node !== null) {
            _node.visited = true;
            console.log("node visited: ", _node.data);
            this.preOrder(_node.left);
            this.preOrder(_node.right);
        } else {
            return;
        }
    }

    inOrder(_node: node | null) {
        if(_node !== null) {
            this.inOrder(_node.left);
            _node.visited = true;
            console.log("node visited: ", _node.data);
            this.inOrder(_node.right);
        } else {
            return;
        }
    }

    postOrder(_node: node | null) {
        if(_node !== null) {
            this.postOrder(_node.left);
            this.postOrder(_node.right);
            _node.visited = true;
            console.log("node visited: ", _node.data);
        } else {
            return;
        }
    }

    traversingTrees(_type: number) {
        // depth first search
        switch (_type) {
            case 1: 
                console.log("Depth first search - pre order");
                this.preOrder(this.root);
                break;
            case 2:
                console.log("Depth first search - in order");
                this.inOrder(this.root);
                break;
            case 3:
                console.log("Depth first search - post order");
                this.postOrder(this.root);
                break;
        }
    }

    BFS() {
        let node: node;
        console.log("Breadth first search");
        if(this.root === null) {
            console.error("empty tree");
            return;
        }
        let queue: any = [];
        queue.push(this.root);

        while(queue.length > 0) {
            node = queue.shift();
            node.visited = true;
            if(node.left !== null) {
                queue.push(node.left);
            }

            if(node.right !== null) {
                queue.push(node.right);
            }

            console.log("node visited: ", node.data);
        }
    }

    getSize() {
        console.log("------------------------");
        console.log("Number of nodes: ", this.size);
    }
}


// main
let tree = new BinaryTree();
tree.addNode(10);
tree.addNode(2);
tree.addNode(4);
tree.addNode(15);
tree.addNode(0);
tree.addNode(12);
tree.addNode(20);
// tree.BFS();
/*
    1: preOrder
    2: inOrder
    3: postOrder
*/
tree.traversingTrees(2);
tree.getSize();