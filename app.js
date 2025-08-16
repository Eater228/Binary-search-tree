import prompts from "prompts";
import treeify from "treeify";

class Vertex {
  constructor(value) {
    this.value = value;
    this.left = null;
    this.right = null;
  }
}

class BST {
  constructor() {
    this.root = null;
  }

  find(value) {
    return this._findRecursive(this.root, value);
  }

  _findRecursive(vertex, value) {
    if (vertex === null) {
      return false;
    }
    if (value < vertex.value) {
      return this._findRecursive(vertex.left, value);
    } else if (value > vertex.value) {
      return this._findRecursive(vertex.right, value);
    } else {
      return true;
    }
  }

  insert(value) {
    this.root = this._insertRecursive(this.root, value);
    return this.root;
  }

  _insertRecursive(vertex, value) {
    if (vertex === null) {
      return new Vertex(value);
    }
    if (value < vertex.value) {
      vertex.left = this._insertRecursive(vertex.left, value);
    } else if (value > vertex.value) {
      vertex.right = this._insertRecursive(vertex.right, value);
    }

    return vertex;
  }

  showAll() {
    return this._showAll(this.root);
  }

  _showAll(vertex) {
    if (vertex === null) {
      return [];
    }
    return {
      root: vertex.value,
      left: this._showAll(vertex.left),
      right: this._showAll(vertex.right),
    };
  }

  delete(value) {
    this.root = this._deleteRecursive(this.root, value);
    if (this.root === null) {
      return "Tree is empty after deletion";
    }
    return "Deleted successfully";
  }

  _deleteRecursive(vertex, value) {
    if (vertex === null) {
      return null;
    }
    if (value < vertex.value) {
      vertex.left = this._deleteRecursive(vertex.left, value);
      return vertex;
    } else if (value > vertex.value) {
      vertex.right = this._deleteRecursive(vertex.right, value);
      return vertex;
    } else {
      // Node to delete found
      if (vertex.left === null && vertex.right === null) {
        return null; // Case 1: No children
      }
      if (vertex.left === null) {
        return vertex.right; // Case 2: One child (right)
      }
      if (vertex.right === null) {
        return vertex.left; // Case 2: One child (left)
      }
      // Case 3: Two children
      const minValue = this._findMin(vertex.right);
      vertex.value = minValue;
      vertex.right = this._deleteRecursive(vertex.right, minValue);
    }
    return vertex;
  }

  _findMin(vertex) {
    while (vertex.left !== null) {
      vertex = vertex.left;
    }
    return vertex.value;
  }
}

function twoSum(array, target) {
  const tree = new BST();
  array = array.map(Number); // перетворення рядків в числа

  for (let i = 0; i < array.length; i++) {
    if (tree.find(target - array[i])) {
      console.log(`Pair found: ${array[i]}, ${target - array[i]}`);
      return true;
    }

    tree.insert(array[i]);
  }

  return false;
}

function createBSTFromArray(array) {
  const bst = new BST();
  for (let i = 0; i < array.length; i++) {
    bst.insert(array[i]);
  }
  return bst;
}

// interface
(async function main() {
  console.log("Binary Search Tree (BST) Interactive Interface");
    const bst = createBSTFromArray([37, 24, 12, 25, 88, 55, 201, 120, 109, 111, 110, 115]);
    console.log(treeify.asTree(bst.showAll(), true));
  while (true) {
    const response = await prompts({
      type: "number",
      name: "value",
      message:
        "\n1: Insert value into BST\n2: Find value in BST\n3: Show all\n4: delete\n5: Test two sum\n6: Exit\n",
      onState: (state) => {
        if (state.aborted) process.exit(); // вихід при ESC або Ctrl+C
      },
    });

    if (response.value === undefined) break;
    switch (response.value) {
      case 1:
        const insertResponse = await prompts({
          type: "number",
          name: "value",
          message: "Enter a value to insert into the BST:",
        });
        bst.insert(insertResponse.value);
        break;
      case 2:
        const findResponse = await prompts({
          type: "number",
          name: "value",
          message: "Enter a value to find in the BST:",
        });
        console.log(bst.find(findResponse.value));
        break;
      case 3:
        console.log(treeify.asTree(bst.showAll(), true));
        break;
      case 4:
        const deleteResponse = await prompts({
          type: "number",
          name: "value",
          message: "Enter a value to delete from the BST:",
        });
        console.log(bst.delete(deleteResponse.value));
        break;
      case 5:
        const arrayResponse = await prompts({
          type: "list",
          name: "values",
          message: "Enter an array of numbers (comma separated):",
          separator: ",", // роздільник (за замовчуванням ",")
        });
        const twoSumResponse = await prompts({
          type: "number",
          name: "target",
          message: "Enter a target sum for the two sum test:",
        });
        console.log(twoSum(arrayResponse.values, twoSumResponse.target));
        break;
      case 6:
        process.exit();
      default:
        break;
    } 
  }
})();
