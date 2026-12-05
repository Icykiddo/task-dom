export function appendToBody(tag, content, count) {
  for (let i = 0; i < count; i++)
  {
    const element = document.createElement(tag);
    element.textContent = content;
    document.body.append(element);
  }
}

export function generateTree(childrenCount, level) {
  function createNode(currentLevel)
  {
    const div = document.createElement('div');
    div.className = `item_${currentLevel}`;
    if (currentLevel < level)
    {
      for (let i = 0; i < childrenCount; i++)
      {
        div.append(createNode(currentLevel + 1));
      }
    }
    return div;
  }
  return createNode(1);
}

export function replaceNodes() {
  const tree = generateTree(2, 3);
  const secondLevelNodes = tree.querySelectorAll('.item_2');

  secondLevelNodes.forEach((node) => 
  {
    const section = document.createElement('section');
    section.className = node.className;
    section.append(...node.childNodes);
    node.replaceWith(section);
  });
  return tree;
}

